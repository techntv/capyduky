// Online play: players in the same land see each other through a room (window.claude or the shim).

export function installOnline() {
  // ---- online play: players in the same land see each other (room capability, Claude link only)
  this.online = { room: null, user: null, land: null, landName: '', peers: [], names: {}, sentAt: 0, last: '' };
  this.onlineReady = null;
  this.onlineInit = () => {
    if (this.onlineReady) return this.onlineReady;
    const use = (n) => { try { return window.claude && typeof window.claude.use === 'function' ? window.claude.use(n).catch(() => null) : Promise.resolve(null); } catch (e) { return Promise.resolve(null); } };
    this.onlineReady = use('room').then((room) => { this.online.room = room; return room; });
    return this.onlineReady;
  };
  this.EMOS = ['😀', '😂', '😍', '👍', '🎉', '❤️', '😮', '😢'];
  this.makeBots = () => { const pool = ['Bông', 'Mochi', 'Đậu Đỏ', 'Sữa Chua', 'Bánh Bao', 'Kẹo Dẻo', 'Trà Đá', 'Xíu Mại', 'Su Kem', 'Bơ Sữa'], out = []; for (let i = 0; i < 2; i++) out.push({ n: pool.splice(Math.floor(Math.random() * pool.length), 1)[0], coins: 3 + Math.floor(Math.random() * 30), coinAt: 0, em: '', et: 0, emoAt: 0, gap: 0 }); return out; };
  this.playSolo = () => { this.leaveLand(); this.setState({ playOnline: false, onlineAsk: false, onlineMsg: '' }); };
  this.playerName = (() => { try { return (localStorage.getItem('capyDuKy.name') || '').slice(0, 16); } catch (e) { return ''; } })();
  this.nameText = this.playerName;
  this.setNameInput = (el) => { if (el) { this.nameInput = el; if (!el.value && this.nameText) el.value = this.nameText; } };
  this.onNameInput = (e) => { this.nameText = (e && e.target && e.target.value) || ''; if (this.state.onlineMsg) this.setState({ onlineMsg: '' }); };
  this.onNameKey = (e) => { if (e && e.key === 'Enter') { e.preventDefault(); this.joinOnline(); } };
  this.playOnlineFn = () => {
    this.ensureAudio(); this.sfx('ui');
    this.leaveLand();
    this.setState({ playOnline: false, onlineAsk: true, onlineMsg: '' });
    setTimeout(() => { try { if (this.nameInput) { this.nameInput.value = this.nameText || ''; this.nameInput.focus(); } } catch (e) {} }, 50);
  };
  this.joinOnline = () => {
    const nm = String(this.nameText || (this.nameInput && this.nameInput.value) || '').replace(/\s+/g, ' ').trim().slice(0, 16);
    if (!nm) { this.setState({ onlineMsg: this.L('Bạn hãy đặt tên trước nhé!', 'Please choose a name first!') }); try { this.nameInput && this.nameInput.focus(); } catch (e) {} return; }
    this.playerName = nm; this.nameText = nm; this.online.last = '';
    try { localStorage.setItem('capyDuKy.name', nm); } catch (e) {}
    this.setState({ onlineMsg: this.L('Đang kết nối…', 'Connecting…') });
    this.onlineInit().then((room) => {
      if (!room) { this.setState({ playOnline: false, onlineAsk: false, onlineMsg: this.L('Chưa chơi online được ở đây: chỉ có khi mở game bằng link Claude và đã đăng nhập. Bạn đang chơi một mình.', "Online play isn't available here: it only works on the Claude link while signed in. You're playing solo.") }); return; }
      this.sfx('win');
      this.setState({ playOnline: true, onlineAsk: false, onlineMsg: this.L('Chào ' + nm + '! Chọn thiết bị bên dưới rồi vào vùng đất là thấy các bạn đang chơi cùng vùng.', 'Hi ' + nm + '! Pick your device below, then enter a land to see everyone playing there.') });
    });
  };
  this.setPwInput = (el) => { if (el) this.pwInput = el; };
  this.onPwInput = (e) => { this.pwText = (e && e.target && e.target.value) || ''; if (this.state.pwMsg) this.setState({ pwMsg: '' }); };
  this.onPwKey = (e) => { if (e && e.key === 'Enter') { e.preventDefault(); this.checkPw(); } else if (e && e.key === 'Escape') this.closePw(); };
  this.closePw = () => this.setState({ adminAuth: false, pwMsg: '' });
  this.checkPw = () => {
    const v = String(this.pwText || (this.pwInput && this.pwInput.value) || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/\s+/g, '');
    this.ensureAudio();
    if (v !== 'capybarahongchaymui') { this.sfx('bump'); this.setState({ pwMsg: this.L('Sai mật mã rồi', 'Wrong password') }); return; }
    this.setState({ adminAuth: false, pwMsg: '' });
    this.redeem('__ADMIN_OK__');
  };
  // secrets: tap the walking capybara 5 times -> adventure vest; tap the sky decorations 5 times -> golden sparkles
  this.secretTap = (slot, itemId) => {
    const now = Date.now(), t = (this.secretTaps = this.secretTaps || {});
    if (!t[slot] || now - t[slot].at > 2500) t[slot] = { n: 0, at: now };
    t[slot].at = now; t[slot].n += 1;
    this.ensureAudio(); this.sfx('ui');
    if (t[slot].n < 5) return;
    t[slot].n = 0;
    if (((this.state.wardrobe || {}).owned || {})[itemId]) return;
    this.ownWear(itemId); this.sfx('win');
    this.setState({ eggToast: true, eggItem: itemId });
    clearTimeout(this._eggT); this._eggT = setTimeout(() => this.setState({ eggToast: false }), 4500);
  };
  this.tapCapy = () => this.secretTap('capy', 'adventureVest');
  this.tapSky = () => this.secretTap('sky', 'goldSparkle');
  this.openCode = () => { this.codeText = ''; this.setState({ codeOpen: true, codeMsg: '', codeOk: false }); setTimeout(() => { try { if (this.codeInput) this.codeInput.focus(); } catch (e) {} }, 50); };
  this.closeCode = () => this.setState({ codeOpen: false, codeMsg: '' });
  this.setCodeInput = (el) => { if (el) this.codeInput = el; };
  this.onCodeInput = (e) => { this.codeText = (e && e.target && e.target.value) || ''; if (this.state.codeMsg) this.setState({ codeMsg: '' }); };
  this.onCodeKey = (e) => { if (e && e.key === 'Enter') { e.preventDefault(); this.redeemCode(); } else if (e && e.key === 'Escape') this.closeCode(); };
  this.redeemCode = () => this.redeem(this.codeText || (this.codeInput && this.codeInput.value) || '');
  this.pickVi = () => this.setLang('vi');
  this.useVi = () => { try { window.localStorage.setItem('capyDuKy.lang', 'vi'); } catch (e) {} this.setState({ lang: 'vi' }); };
  this.useEn = () => { try { window.localStorage.setItem('capyDuKy.lang', 'en'); } catch (e) {} this.setState({ lang: 'en' }); };
  this.pickEn = () => this.setLang('en');
}

export class OnlineMethods {
  // ---- online: one named room per land
  enterLand(li) {
    if (!this.state.playOnline) { this.leaveLand(); return; }
    const name = 'capy-land-' + li;
    if (this.online.land && this.online.landName === name) return;
    this.onlineInit().then(async (room) => {
      if (!room || !this.state.playOnline) return;
      this.leaveLand();
      try {
        const r = await room.join(name);
        this.online.land = r; this.online.landName = name; this.online.last = '';
        r.onPeers((ch) => {
          this.online.peers = ch.peers.filter((pp) => pp.kind === 'viewer' && !pp.isMe);
          this.setState({ onlineCount: this.online.peers.length + 1 });
        }, () => { this.online.land = null; this.online.peers = []; this.setState({ onlineCount: 0 }); });
      } catch (e) { this.online.land = null; }
    });
  }

  leaveLand() {
    const r = this.online.land;
    this.online.land = null; this.online.landName = ''; this.online.peers = [];
    if (r) { try { r.leave().catch(() => {}); } catch (e) {} }
    if (this.state.onlineCount) this.setState({ onlineCount: 0 });
  }

  // what this player looks like, sent ~10 times a second while playing online
  sendOnline(sc) {
    const r = this.online.land; if (!r || !sc || !sc.player) return;
    const now = performance.now(); if (now - this.online.sentAt < 100) return;
    const p = sc.player, tk = (o) => (o ? o.texture.key : '');
    const pres = { n: this.playerName || '', x: Math.round(p.x), y: Math.round(p.y), f: p.flipX ? 1 : 0, fr: p.texture.key, s: +p.scaleX.toFixed(2), lv: sc.li,
      h: tk(sc.costume), hx: sc.costumeOff ? sc.costumeOff[0] : 0, hy: sc.costumeOff ? sc.costumeOff[1] : 0, hs: sc.costumeFixed ? 1 : 0,
      b: sc.shirtKey || '', fc: tk(sc.beard), bg: tk(sc.bagSpr), sk: sc.shoe ? sc.shoeKind || '' : '', sc: sc.shoe ? sc.shoeColor || '' : '', em: sc.myEmo ? sc.myEmo.em : '', et: sc.myEmo ? sc.myEmo.et : 0 };
    const key = JSON.stringify(pres);
    if (key === this.online.last && now - this.online.sentAt < 2000) return;
    this.online.last = key; this.online.sentAt = now;
    r.presence(pres).catch(() => {});
  }
}
