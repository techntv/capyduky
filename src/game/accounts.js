// Accounts: sign-in/create forms, the cloud save (window.claude db or the shim), password hashing and per-account local saves.

export function installAccounts() {
  // ---- accounts (saved in this browser): each account keeps its own copy of every capyDuKy.* save
  this.account = null; this.authName = ''; this.authPw = '';
  this.setAuthName = (el) => { if (el) this.authNameEl = el; };
  this.setAuthPw = (el) => { if (el) this.authPwEl = el; };
  this.onAuthName = (e) => { this.authName = (e && e.target && e.target.value) || ''; if (this.state.authMsg) this.setState({ authMsg: '' }); };
  this.onAuthPw = (e) => { this.authPw = (e && e.target && e.target.value) || ''; if (this.state.authMsg) this.setState({ authMsg: '' }); };
  this.onAuthKey = (e) => { if (e && e.key === 'Enter') { e.preventDefault(); this.authGo(); } };
  const openAuth = (mode) => {
    this.ensureAudio(); this.sfx('ui');
    this.authName = ''; this.authPw = '';
    this.setState({ authMode: mode, authMsg: '' });
    setTimeout(() => { try { if (this.authNameEl) { this.authNameEl.value = ''; this.authNameEl.focus(); } if (this.authPwEl) this.authPwEl.value = ''; } catch (e) {} }, 50);
  };
  this.openLogin = () => openAuth('login');
  this.openCreate = () => openAuth('create');
  this.authBack = () => this.setState({ authMode: '', authMsg: '' });
  this.authGo = () => this.doAuth();
  this.logout = () => {
    this.saveAccount(true);
    this.account = null; this._lastSave = '';
    this.leaveLand(); this.stopMusic();
    this.useData({});
    this.setState({ homeSetOpen: false, screen: 'auth', authMode: '', authMsg: '', welcome: '' });
  };
  this._accT = setInterval(() => this.saveAccount(), 1500);
  this._accHide = () => this.saveAccount(true);
  try { window.addEventListener('pagehide', this._accHide); document.addEventListener('visibilitychange', this._accHide); } catch (e) {}
  try { window.addEventListener('hashchange', () => { this.setState({ candles: this.loadCandles() }); setTimeout(() => this.checkCapyDay(), 300); }); } catch (e) {}
}

export class AccountMethods {
  // browser storage can be blocked or wiped (some app previews, private windows): fall back to memory so the game still runs
  lsSetup() {
    let ok = false;
    try { const ls = window.localStorage; ls.setItem('capyDuKy.__t', '1'); ok = ls.getItem('capyDuKy.__t') === '1'; ls.removeItem('capyDuKy.__t'); } catch (e) {}
    this.lsOK = ok;
    if (ok) return;
    const m = new Map();
    const mem = { getItem: (k) => (m.has(String(k)) ? m.get(String(k)) : null), setItem: (k, v) => { m.set(String(k), String(v)); }, removeItem: (k) => { m.delete(String(k)); }, key: (i) => Array.from(m.keys())[i] ?? null, clear: () => m.clear() };
    Object.defineProperty(mem, 'length', { get: () => m.size });
    try { Object.defineProperty(window, 'localStorage', { configurable: true, get: () => mem }); } catch (e) {}
  }

  // accounts are also kept online (db) when the game runs on the Claude link, so they survive cleared storage and other devices
  cloudDb() {
    if (!this._dbP) this._dbP = (async () => { try { return window.claude && typeof window.claude.use === 'function' ? await window.claude.use('db') : null; } catch (e) { return null; } })();
    return this._dbP;
  }

  cloudPath(id) { let hex = ''; try { hex = Array.from(new TextEncoder().encode(id)).map((b) => b.toString(16).padStart(2, '0')).join(''); } catch (e) { hex = id.replace(/[^a-z0-9]/g, '_'); } return 'capyAccounts/a' + hex.slice(0, 180); }

  // undefined = no online save here, null = no such account online
  async cloudGet(id) {
    const db = await this.cloudDb(); if (!db) return undefined;
    try {
      const snap = await Promise.race([db.doc(this.cloudPath(id)).get(), new Promise((res, rej) => setTimeout(() => rej(new Error('timeout')), 8000))]);
      return snap && snap.exists ? (db.login ? { exists: true } : snap.data()) : null; // own server: hash stays server-side, see doAuth
    } catch (e) { return undefined; }
  }

  cloudPut(id, rec) {
    this.cloudDb().then((db) => {
      if (!db) return;
      if (this._cloudBusy) { this._cloudNext = [id, rec]; return; }
      this._cloudBusy = true;
      db.doc(this.cloudPath(id)).set(rec).catch(() => {}).then(() => {
        this._cloudBusy = false; const n = this._cloudNext; this._cloudNext = null; if (n) this.cloudPut(n[0], n[1]);
      });
    });
  }

  accKeys() {
    const out = [];
    try { const ls = window.localStorage; for (let i = 0; i < ls.length; i++) { const k = ls.key(i); if (k && k.indexOf('capyDuKy.') === 0 && k !== 'capyDuKy.accounts') out.push(k); } } catch (e) {}
    return out;
  }

  loadAccounts() { try { return JSON.parse(window.localStorage.getItem('capyDuKy.accounts') || '{}') || {}; } catch (e) { return {}; } }

  saveAccounts(a) { try { window.localStorage.setItem('capyDuKy.accounts', JSON.stringify(a)); } catch (e) {} }

  // copy this browser's current save into the signed-in account
  saveAccount(force) {
    if (!this.account) return;
    const data = {};
    try { this.accKeys().forEach((k) => { data[k] = window.localStorage.getItem(k); }); } catch (e) { return; }
    const js = JSON.stringify(data), now = Date.now();
    const a = this.loadAccounts(), id = this.account.toLowerCase();
    if (!a[id]) return;
    if (js !== this._lastSave) {
      a[id].data = data; a[id].savedAt = now;
      this.saveAccounts(a); this._lastSave = js; this._cloudDirty = true;
    }
    if (this._cloudDirty && (force === true || now - (this._cloudAt || 0) > 4000)) {
      this._cloudAt = now; this._cloudDirty = false;
      this.cloudPut(id, { name: a[id].name, h: a[id].h, data: a[id].data || {}, savedAt: a[id].savedAt || now });
    }
  }

  // replace this browser's save with an account's save, then refresh everything on screen
  useData(data) {
    try {
      const ls = window.localStorage;
      this.accKeys().forEach((k) => ls.removeItem(k));
      Object.keys(data || {}).forEach((k) => { if (k.indexOf('capyDuKy.') === 0 && k !== 'capyDuKy.accounts' && typeof data[k] === 'string') ls.setItem(k, data[k]); });
    } catch (e) {}
    try { this.evOverride = window.localStorage.getItem('capyDuKy.evMode') || ''; } catch (e) { this.evOverride = ''; }
    try { this.playerName = (window.localStorage.getItem('capyDuKy.name') || '').slice(0, 16); } catch (e) { this.playerName = ''; }
    this.nameText = this.playerName;
    if (this.mT2) clearTimeout(this.mT2); this.mStopBattle();
    this.mGame = this.mLoad();
    if (this.mkLoad) this.mkLoad();
    this.setState({ m: this.mGame, mode: this.loadMode() || 'desktop', unlocked: this.loadUnlocked(), wallet: this.loadWallet(), candles: this.loadCandles(), wardrobe: this.loadWardrobe(), bag: this.loadJSON('capyDuKy.bag', { smoothie: 0, pwings: 0, cake: 0 }), xu: this.loadXu(), playOnline: false, onlineAsk: false, onlineMsg: '' });
  }

  async hashPw(id, pw) {
    const txt = 'capyDuKy|' + id + '|' + pw;
    try {
      const buf = await window.crypto.subtle.digest('SHA-256', new TextEncoder().encode(txt));
      return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, '0')).join('');
    } catch (e) {
      let h = 2166136261; for (let i = 0; i < txt.length; i++) { h ^= txt.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; }
      return 'f' + h.toString(16);
    }
  }

  async doAuth() {
    if (this._authBusy) return;
    const nf = (t) => { try { return t.normalize('NFC'); } catch (e) { return t; } };
    const name = nf(String(this.authName || (this.authNameEl && this.authNameEl.value) || '')).replace(/\s+/g, ' ').trim().slice(0, 16);
    const rawPw = String(this.authPw || (this.authPwEl && this.authPwEl.value) || ''), pw = nf(rawPw);
    this.ensureAudio();
    const fail = (vi, en) => { this._authBusy = false; this.sfx('bump'); this.setState({ authMsg: vi + ' · ' + en }); };
    const create = this.state.authMode === 'create';
    if (!name) return fail('Hãy nhập tên tài khoản', 'Type your name');
    if (!pw) return fail('Hãy nhập mật khẩu', 'Type your password');
    if (create && pw.length < 4) return fail('Mật khẩu cần ít nhất 4 ký tự', 'Password needs at least 4 characters');
    const id = name.toLowerCase();
    this._authBusy = true;
    this.setState({ authMsg: 'Đang kiểm tra… · Checking…' });
    const accs = this.loadAccounts(), local = accs[id]; let cloud = await this.cloudGet(id);
    const h = await this.hashPw(id, pw), hRaw = rawPw === pw ? h : await this.hashPw(id, rawPw);
    if (create) {
      if (local || cloud) return fail('Tên này đã có người dùng rồi, hãy chọn tên khác', 'That name is taken, pick another');
      const first = Object.keys(accs).length === 0;
      accs[id] = { name, h, data: {}, created: Date.now() };
      this.saveAccounts(accs);
      if (!first) this.useData({}); // the very first account keeps the progress already on this device
      this.account = name; this._lastSave = ''; this.saveAccount(true);
    } else {
      if (cloud && cloud.exists === true) { // own server: it checks the password and returns the save without the hash
        let r = null; try { r = await (await this.cloudDb()).login(this.cloudPath(id), h, hRaw); } catch (e) {}
        if (r && !r.ok) return fail('Sai mật khẩu rồi', 'Wrong password');
        cloud = r ? Object.assign(r.rec || {}, { h: r.matched === 'hRaw' ? hRaw : h }) : undefined; // network error: offline login
      }
      const rec = cloud || local;
      if (!rec) {
        if (cloud === undefined) return fail('Không tìm thấy tài khoản này trên trình duyệt này. Nếu bạn tạo tài khoản ở link khác (link Claude và link Netlify là hai nơi riêng) hãy mở đúng link đó.', 'No such account in this browser. If you made it on another link, open that link.');
        return fail('Không tìm thấy tài khoản này. Kiểm tra lại tên nhé!', 'No account with that name. Check the spelling!');
      }
      const okPw = (x) => x && (x.h === h || x.h === hRaw);
      if (!okPw(rec) && !okPw(local)) return fail('Sai mật khẩu rồi', 'Wrong password');
      // use whichever save is newer: this browser's or the online one
      const lt = (local && local.savedAt) || 0, ct = (cloud && cloud.savedAt) || 0;
      const best = cloud && ct >= lt ? cloud : local || cloud;
      accs[id] = { name: rec.name || name, h: rec.h, data: best.data || {}, savedAt: Math.max(lt, ct) || Date.now(), created: (local && local.created) || Date.now() };
      this.saveAccounts(accs);
      this.useData(accs[id].data || {});
      this.account = accs[id].name; this._lastSave = '';
      if (cloud === null || lt > ct) { this._cloudDirty = true; this.saveAccount(true); }
    }
    this._authBusy = false;
    if (!this.playerName) { this.playerName = this.account; this.nameText = this.account; }
    this.authName = ''; this.authPw = '';
    this.sfx('win');
    this.setState({ screen: 'lang', authMode: '', authMsg: '', welcome: create ? 'Tạo tài khoản thành công! Chào ' + this.account + ' · Account created!' : 'Đăng nhập thành công! Chào ' + this.account + ' · Signed in!' });
  }
}
