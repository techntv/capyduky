// Capy Studio: make, browse and play 2D/3D games, with computer players and online friends.
import threeUrl from 'three/build/three.min.js?url';

export function installStudio() {
  this.openStudio = () => {
    const app = this; try { app.ensureAudio(); app.sfx('uiOpen'); } catch (e) {}
    if (document.getElementById('capy-st')) return;
    const L = (vi, en) => app.L(vi, en);
    const sfx = (n) => { try { app.sfx(n); } catch (e) {} };
    const LS = { get: (k, d) => { try { const v = JSON.parse(window.localStorage.getItem(k) || 'null'); return v == null ? d : v; } catch (e) { return d; } }, set: (k, v) => { try { window.localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} } };
    const rid = () => { let s = ''; for (let i = 0; i < 10; i++) s += 'abcdefghijklmnopqrstuvwxyz0123456789'[Math.floor(Math.random() * 36)]; return s; };
    let myId = ''; try { myId = window.localStorage.getItem('capyDuKy.tyId') || ''; } catch (e) {}
    if (!/^[a-z0-9]{10}$/.test(myId)) { myId = rid(); try { window.localStorage.setItem('capyDuKy.tyId', myId); } catch (e) {} }
    let myName = ''; try { myName = (window.localStorage.getItem('capyDuKy.name') || '').slice(0, 16); } catch (e) {}
    if (!myName) myName = String(app.playerName || '').slice(0, 16) || ('Capy ' + myId.slice(0, 3).toUpperCase());
    const BADCH = new RegExp('[' + String.fromCharCode(0) + '-' + String.fromCharCode(31) + String.fromCharCode(127) + '-' + String.fromCharCode(159) + String.fromCharCode(0x200b) + '-' + String.fromCharCode(0x200f) + String.fromCharCode(0x2028) + '-' + String.fromCharCode(0x202e) + String.fromCharCode(0x2060) + '-' + String.fromCharCode(0x206f) + String.fromCharCode(0xfeff) + ']', 'g');
    const clean = (s, n) => String(s == null ? '' : s).replace(BADCH, '').replace(/\s+/g, ' ').trim().slice(0, n);
    const useCap = (n) => { try { return window.claude && typeof window.claude.use === 'function' ? window.claude.use(n).catch(() => null) : Promise.resolve(null); } catch (e) { return Promise.resolve(null); } };
    const NET = { db: null, room: null };
    const dbP = useCap('db').then((d) => { NET.db = d; return d; });
    const roomP = useCap('room').then((r) => { NET.room = r; return r; });

    // ---------- palette
    const COLORS = ['#ff9bb8', '#ffd36e', '#a6e8b0', '#8fd0ff', '#c9a2ff', '#ffffff', '#b07a4a', '#6b7a8f'];
    const TOOLS = [
      { k: 'b', vi: 'Khối', en: 'Block', ic: '🧱' }, { k: 'h', vi: 'Gai (mất tim)', en: 'Spikes (lose a heart)', ic: '⚠️' }, { k: 'p', vi: 'Lò xo', en: 'Spring', ic: '🟨' },
      { k: 'c', vi: 'Xu', en: 'Coin', ic: '🪙' }, { k: 'd0', vi: 'Hoa', en: 'Flower', ic: '🌸' }, { k: 'd1', vi: 'Cây', en: 'Tree', ic: '🌳' }, { k: 'd2', vi: 'Nấm', en: 'Mushroom', ic: '🍄' },
      { k: 'd3', vi: 'Sao', en: 'Star', ic: '⭐' }, { k: 'g', vi: 'Đích', en: 'Goal', ic: '🚩' }, { k: 's', vi: 'Xuất phát', en: 'Start', ic: '🏁' }, { k: 'x', vi: 'Tẩy', en: 'Eraser', ic: '🧽' }
    ];
    const DECO = { d0: '🌸', d1: '🌳', d2: '🍄', d3: '⭐', g: '🚩', s: '🏁' };
    const isSolid = (c) => !!c && (c[0] === 'b' || c === 'p');
    const validCode = (c) => typeof c === 'string' && (/^b[0-7]$/.test(c) || /^(h|p|c|g|s|d[0-3])$/.test(c));
    const W2 = 80, H2 = 20, N3 = 24, H3 = 16;
    const toCells = (arr, mode) => { const m = new Map(); (Array.isArray(arr) ? arr : []).slice(0, 4000).forEach((a) => { if (!Array.isArray(a)) return; const c = a[a.length - 1]; if (!validCode(c)) return;
      if (mode === '3d') { const [x, y, z] = a.map((v) => v | 0); if (x >= 0 && x < N3 && z >= 0 && z < N3 && y >= 0 && y < H3) m.set(x + ',' + y + ',' + z, c); }
      else { const [x, y] = a.map((v) => v | 0); if (x >= 0 && x < W2 && y >= 0 && y < H2) m.set(x + ',' + y, c); } }); return m; };
    const fromCells = (m) => Array.from(m.entries()).map(([k, c]) => k.split(',').map(Number).concat([c]));
    const newCells = (mode) => {
      const m = new Map();
      if (mode === '3d') { for (let x = 9; x < 15; x++) for (let z = 9; z < 15; z++) if ((x + z) % 2) m.set(x + ',0,' + z, 'b0'); m.set('3,0,3', 's'); m.set('20,0,20', 'g'); m.set('6,0,6', 'd1'); m.set('12,1,12', 'c'); }
      else { for (let x = 0; x < 24; x++) { m.set(x + ',0', 'b6'); m.set(x + ',1', 'b2'); } m.set('2,2', 's'); m.set('21,2', 'g'); m.set('8,2', 'd0'); m.set('12,4', 'c'); m.set('16,2', 'h'); }
      return m;
    };
    // built-in sample games made by the computer players
    const SAMPLES = (() => {
      const a = new Map(); for (let x = 0; x < 70; x++) { if (x % 11 === 7 || x % 11 === 8) continue; a.set(x + ',0', 'b6'); a.set(x + ',1', 'b0'); }
      [[5, 4], [14, 5], [26, 6], [38, 4], [50, 5], [60, 7]].forEach(([x, y]) => { for (let i = 0; i < 3; i++) a.set((x + i) + ',' + y, 'b4'); a.set((x + 1) + ',' + (y + 1), 'c'); });
      [12, 23, 34, 45, 56].forEach((x) => a.set(x + ',2', 'h')); a.set('30,2', 'p'); a.set('2,2', 's'); a.set('67,2', 'g'); [3, 10, 20, 33, 47, 62].forEach((x, i) => a.set(x + ',2', 'd' + (i % 4)));
      const b = new Map(); for (let i = 0; i < 10; i++) { const x = 3 + i * 2, z = 3 + (i % 2) * 3, y = Math.min(i, 6); b.set(x + ',' + y + ',' + z, 'b' + (i % 5)); if (i % 3 === 2) b.set(x + ',' + (y + 1) + ',' + z, 'c'); }
      b.set('2,0,3', 's'); b.set('22,6,6', 'b1'); b.set('22,7,6', 'g'); for (let x = 5; x < 20; x += 4) b.set(x + ',0,12', 'h'); b.set('10,0,16', 'p'); b.set('15,0,18', 'd1'); b.set('4,0,18', 'd0'); b.set('18,0,4', 'd2');
      return [{ gid: 'sample0001', name: 'Capy Hồng', mode: '2d', an: '🤖 Bánh Bao', aid: 'bot', cells: fromCells(a), plays: 128, likes: 31, sample: true },
        { gid: 'sample0002', name: 'Đảo Kẹo 3D', mode: '3d', an: '🤖 Mochi', aid: 'bot', cells: fromCells(b), plays: 96, likes: 24, sample: true }];
    })();


    // ---------- computer players publish a new game every 5 minutes (sometimes 10 or 15 when they are "out of ideas")
    const rng = (seed) => () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let x = Math.imul(seed ^ (seed >>> 15), 1 | seed); x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x; return ((x ^ (x >>> 14)) >>> 0) / 4294967296; };
    const BOT_EPOCH = Date.UTC(2026, 11, 16, 0, 0, 0), MIN = 60000;
    const botSchedule = (now) => {
      // deterministic for everyone: the same games appear at the same times on every device
      const out = []; let tt = BOT_EPOCH, i = 0;
      while (true) { const r = rng(9001 + i)(); const gap = r < 0.6 ? 5 : r < 0.85 ? 10 : 15; const nt = tt + gap * MIN; if (nt > now) return { list: out, next: nt }; tt = nt; out.push({ i, t: tt }); if (out.length > 30) out.shift(); i++; }
    };
    const BOT_AUTHORS = ['Bánh Bao', 'Mochi', 'Đậu Đỏ', 'Sữa Chua', 'Kẹo Dẻo', 'Trà Đá', 'Xíu Mại', 'Su Kem', 'Bơ Sữa', 'Bông'];
    const NAME_A = ['Đảo', 'Rừng', 'Lâu Đài', 'Núi', 'Thành Phố', 'Hang', 'Cầu', 'Vườn', 'Biển', 'Tháp'], NAME_B = ['Kẹo', 'Mây', 'Bánh Bao', 'Dâu', 'Sao', 'Capy', 'Trà Sữa', 'Cầu Vồng', 'Kem', 'Nấm'];
    const genBotGame = (i, t) => {
      const R = rng(777 + i * 31), ri = (a, b) => a + Math.floor(R() * (b - a + 1)), pick = (a) => a[Math.floor(R() * a.length)];
      const mode = R() < 0.5 ? '2d' : '3d', m = new Map();
      if (mode === '2d') {
        const len = ri(45, 75); let h = 2, x = 0; const col = 'b' + ri(0, 7), top = 'b' + pick([2, 0, 3, 4, 1]);
        m.set('2,' + h, 's');
        while (x < len) {
          const seg = ri(4, 9);
          for (let k = 0; k < seg && x < len; k++, x++) { for (let y = 0; y < h - 1; y++) m.set(x + ',' + y, col); m.set(x + ',' + (h - 1), top);
            if (x > 5 && k > 0 && k < seg - 1 && R() < 0.12) m.set(x + ',' + h, 'h'); else if (R() < 0.12) m.set(x + ',' + h, 'd' + ri(0, 3));
            if (R() < 0.1) m.set(x + ',' + (h + 2), 'c'); }
          let gapped = false; if (x > 6 && x < len - 6 && R() < 0.55) { x += ri(1, 3); gapped = true; }
          h = Math.max(2, Math.min(7, h + ri(-2, gapped ? 1 : 2)));
          if (R() < 0.35 && x < len - 8) { const py = h + ri(3, 4), px = x + ri(0, 2); for (let k = 0; k < 3; k++) m.set((px + k) + ',' + py, 'b' + ri(0, 7)); m.set((px + 1) + ',' + (py + 1), 'c'); m.set((px - 1) + ',' + h, 'p'); }
        }
        for (let y = 0; y < h; y++) for (let k = 0; k < 3; k++) m.set((x + k) + ',' + y, y === h - 1 ? top : col);
        m.set((x + 1) + ',' + h, 'g'); Array.from(m.keys()).forEach((k) => { if (m.get(k) === 's' && k !== '2,2') m.delete(k); });
        // make sure the start stands on ground
        m.set('2,2', 's'); m.set('2,1', top); m.set('2,0', col);
      } else {
        let x = ri(2, 4), z = ri(2, 4), y = 0, dir = R() < 0.5 ? [1, 0] : [0, 1];
        m.set(x + ',0,' + z, 's'); const cols = [ri(0, 7), ri(0, 7)];
        for (let s = 0; s < ri(14, 22); s++) {
          if (R() < 0.3) dir = R() < 0.5 ? [dir[1], dir[0]] : [-dir[1], -dir[0]];
          let nx = x + dir[0] * 2, nz = z + dir[1] * 2; if (nx < 1 || nx > N3 - 2 || nz < 1 || nz > N3 - 2) { dir = [-dir[0], -dir[1]]; nx = x + dir[0] * 2; nz = z + dir[1] * 2; }
          if (nx < 1 || nx > N3 - 2 || nz < 1 || nz > N3 - 2) { nx = x; nz = z; }
          const ny = Math.min(H3 - 3, Math.max(0, y + (R() < 0.55 ? 1 : 0)));
          x = nx; z = nz; y = ny; m.set(x + ',' + y + ',' + z, 'b' + cols[s % 2]);
          if (R() < 0.3) m.set(x + ',' + (y + 1) + ',' + z, 'c'); else if (R() < 0.15 && y > 0) m.set(x + ',' + (y + 1) + ',' + z, 'd3');
        }
        m.set(x + ',' + (y + 1) + ',' + z, 'g');
        for (let k = 0; k < ri(10, 22); k++) { const hx = ri(0, N3 - 1), hz = ri(0, N3 - 1), key = hx + ',0,' + hz; if (!m.has(key) && !m.has(hx + ',1,' + hz) && Math.hypot(hx - 3, hz - 3) > 3) m.set(key, R() < 0.6 ? 'h' : 'd' + ri(0, 2)); }
        if (R() < 0.5) { const px = ri(4, 20), pz = ri(4, 20); if (!m.has(px + ',0,' + pz)) m.set(px + ',0,' + pz, 'p'); }
      }
      const age = Math.max(0, (Date.now() - t) / MIN);
      return { gid: 'botg' + i.toString(36).padStart(6, '0'), name: pick(NAME_A) + ' ' + pick(NAME_B) + (mode === '3d' ? ' 3D' : ''), mode, an: '🤖 ' + pick(BOT_AUTHORS), aid: 'bot', cells: fromCells(m), plays: Math.floor(age * (0.4 + R())) + ri(0, 3), likes: Math.floor(age * R() * 0.3), t, sample: true, bot: true };
    };
    // ---------- overlay + screens
    const ov = document.createElement('div'); ov.id = 'capy-st';
    ov.style.cssText = 'position:fixed;inset:0;z-index:99999;background:#fdf3ff;overflow:hidden;font-family:"Trebuchet MS",sans-serif;color:#3b2a52;user-select:none;-webkit-user-select:none';
    const css = document.createElement('style');
    css.textContent = '#capy-st .sb{border:3px solid #3b2a52;border-radius:12px;font:inherit;font-weight:700;font-size:16px;color:#3b2a52;padding:7px 12px;cursor:pointer;box-shadow:0 3px 0 #3b2a52;background:#fff}' +
      '#capy-st .sb:active{transform:translateY(2px);box-shadow:0 1px 0 #3b2a52}#capy-st .card{border:3px solid #3b2a52;border-radius:14px;background:#fff;padding:10px;box-shadow:0 4px 0 #3b2a52}' +
      '#capy-st input,#capy-st textarea{border:3px solid #3b2a52;border-radius:10px;padding:7px 9px;font:inherit;font-size:16px;color:#3b2a52;min-width:0;user-select:text;-webkit-user-select:text}' +
      '#capy-st .chip{display:inline-block;border:2px solid #3b2a52;border-radius:9px;padding:1px 7px;font-size:13px;font-weight:700;background:#fff8ec}' +
      '#capy-st .toast{position:absolute;left:50%;top:14px;transform:translateX(-50%);z-index:30;background:#7ed08a;color:#fff;border:3px solid #2f6b3a;border-radius:12px;padding:5px 14px;font-weight:700;transition:opacity .3s;pointer-events:none;max-width:90%;text-align:center}';
    ov.appendChild(css);
    const body = document.createElement('div'); body.style.cssText = 'position:absolute;inset:0'; ov.appendChild(body);
    const toast = document.createElement('div'); toast.className = 'toast'; toast.style.opacity = '0'; ov.appendChild(toast);
    let toastT = 0; const say = (t, bad) => { toast.textContent = t; toast.style.background = bad ? '#ff8fae' : '#7ed08a'; toast.style.borderColor = bad ? '#b03a5e' : '#2f6b3a'; toast.style.opacity = '1'; clearTimeout(toastT); toastT = setTimeout(() => { toast.style.opacity = '0'; }, 2400); };
    document.body.appendChild(ov);
    const el = (tag, cssText, txt, parent) => { const e = document.createElement(tag); if (cssText) e.style.cssText = cssText; if (txt != null) e.textContent = txt; if (parent) parent.appendChild(e); return e; };
    const btn = (txt, bg, fn, parent, extra) => { const b = el('button', 'background:' + (bg || '#fff') + ';' + (extra || ''), txt, parent); b.type = 'button'; b.className = 'sb'; b.onclick = (e) => { e.stopPropagation(); sfx('ui'); fn(e); }; return b; };
    let cur = null; let alive = true;
    const show = (fn, ...a) => { if (cur && cur.dispose) { try { cur.dispose(); } catch (e) {} } body.textContent = ''; cur = fn(...a) || null; };
    const close = () => { if (!alive) return; alive = false; if (cur && cur.dispose) { try { cur.dispose(); } catch (e) {} } ov.remove(); sfx('uiBack'); };
    const page = (title, back) => {
      const wrap = el('div', 'position:absolute;inset:0;overflow:auto;padding:14px 12px 30px;box-sizing:border-box;display:flex;flex-direction:column;align-items:center;gap:12px', null, body);
      const top = el('div', 'width:100%;max-width:620px;display:flex;align-items:center;gap:8px', null, wrap);
      btn(L('← Quay lại', '← Back'), '#e8deff', back, top);
      el('h2', 'margin:0;flex:1;font-size:24px;text-align:center', title, top); el('span', 'width:90px', '', top);
      const col = el('div', 'width:100%;max-width:620px;display:flex;flex-direction:column;gap:10px', null, wrap);
      return col;
    };
    const drafts = () => { const d = LS.get('capyDuKy.stDrafts', []); return Array.isArray(d) ? d.filter((x) => x && /^[a-z0-9]{10}$/.test(x.id)) : []; };
    const saveDraft = (dr) => { const all = drafts().filter((x) => x.id !== dr.id); all.unshift({ id: dr.id, gid: dr.gid || '', name: clean(dr.name, 30) || 'Capy game', mode: dr.mode, cells: fromCells(dr.cells), t: Date.now() }); LS.set('capyDuKy.stDrafts', all.slice(0, 12)); };

    // ---------- HOME
    const home = () => {
      const col = page('🎬 Capies Studio', close);
      el('div', 'text-align:center;font-size:16px', L('Tự làm trò chơi 2D hoặc 3D, đăng lên cho bạn bè chơi và bình luận!', 'Build your own 2D or 3D game, publish it and let friends play and comment!'), col);
      btn('🎮 ' + L('Chơi trò của người khác', "Play others' games"), '#8fd0ff', () => show(browse), col, 'font-size:22px;padding:18px');
      btn('🛠️ ' + L('Tạo trò chơi', 'Create a game'), '#a6e8b0', () => show(create), col, 'font-size:22px;padding:18px');
      const nr = el('div', 'display:flex;gap:6px;align-items:center', null, col); el('b', '', L('Tên của bạn:', 'Your name:'), nr);
      const inp = el('input', 'flex:1', null, nr); inp.maxLength = 16; inp.value = myName;
      btn(L('Lưu', 'Save'), '#ffd36e', () => { const v = clean(inp.value, 16); if (!v) return; myName = v; try { window.localStorage.setItem('capyDuKy.name', v); } catch (e) {} say(L('Đã lưu tên', 'Name saved')); }, nr);
    };

    // ---------- CREATE
    const create = () => {
      const col = page('🛠️ ' + L('Tạo trò chơi', 'Create a game'), () => show(home));
      el('b', 'font-size:18px', L('Chọn kiểu trò chơi mới:', 'Pick a new game type:'), col);
      const row = el('div', 'display:flex;gap:10px', null, col);
      const nw = (mode) => show(editor, { id: rid(), gid: '', name: L('Trò của ', 'Game by ') + myName, mode, cells: newCells(mode) });
      btn('🟦 2D\n' + L('Nhảy qua màn', 'Side-scroller'), '#ffd36e', () => nw('2d'), row, 'flex:1;font-size:20px;padding:18px;white-space:pre-line');
      btn('🧊 3D\n' + L('Giống Roblox', 'Like Roblox'), '#c9a2ff', () => nw('3d'), row, 'flex:1;font-size:20px;padding:18px;white-space:pre-line');
      const ds = drafts();
      el('b', 'font-size:18px;margin-top:8px', '📂 ' + L('Trò của mình', 'My games') + ' (' + ds.length + ')', col);
      if (!ds.length) el('div', 'font-size:15px;color:#6b4f8a', L('Chưa có trò nào. Bấm 2D hoặc 3D để bắt đầu!', 'No games yet. Tap 2D or 3D to start!'), col);
      ds.forEach((d) => {
        const c = el('div', 'display:flex;align-items:center;gap:8px', null, el('div', '', null, col)); c.parentNode.className = 'card';
        const inf = el('div', 'flex:1;min-width:0', null, c); el('b', 'display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap', d.name, inf);
        el('span', '', (d.mode === '3d' ? '🧊 3D' : '🟦 2D') + (d.gid ? ' · 🚀 ' + L('đã đăng', 'published') : ''), inf).className = 'chip';
        btn('✏️ ' + L('Sửa', 'Edit'), '#a6e8b0', () => show(editor, { id: d.id, gid: d.gid, name: d.name, mode: d.mode === '3d' ? '3d' : '2d', cells: toCells(d.cells, d.mode) }), c);
        btn('🗑️', '#ffd1e6', () => { if (!confirm(L('Xoá trò này khỏi máy?', 'Delete this game from this device?'))) return; LS.set('capyDuKy.stDrafts', drafts().filter((x) => x.id !== d.id)); show(create); }, c);
      });
    };

    // ---------- BROWSE
    const browse = () => {
      const col = page('🎮 ' + L('Trò của mọi người', "Everyone's games"), () => show(home));
      const st = el('div', 'font-size:15px;color:#6b4f8a', L('Đang tải…', 'Loading…'), col);
      const nextC = el('div', 'align-self:center;font-weight:700', '', col); nextC.className = 'chip';
      const list = el('div', 'display:flex;flex-direction:column;gap:10px', null, col);
      const ago = (tt) => { const m2 = Math.max(0, Math.floor((Date.now() - tt) / MIN)); return m2 < 1 ? L('vừa xong', 'just now') : m2 < 60 ? m2 + L(' phút trước', ' min ago') : Math.floor(m2 / 60) + L(' giờ trước', ' h ago'); };
      const sch = botSchedule(Date.now()); const botGames = sch.list.slice().reverse().slice(0, 20).map((s) => genBotGame(s.i, s.t));
      const tick = () => { const left = Math.max(0, sch.next - Date.now()); if (left <= 0) { show(browse); return; } nextC.textContent = '🆕 ' + L('Trò mới của người máy sau ', 'Next computer-made game in ') + Math.floor(left / 60000) + ':' + String(Math.floor(left / 1000) % 60).padStart(2, '0'); };
      const iv = setInterval(tick, 1000); tick();
      const card = (g) => {
        const c = el('div', 'display:flex;align-items:center;gap:10px;cursor:pointer', null, list); c.className = 'card';
        el('div', 'font-size:34px', g.mode === '3d' ? '🧊' : '🟦', c);
        const inf = el('div', 'flex:1;min-width:0', null, c); el('b', 'display:block;font-size:18px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap', g.name, inf);
        el('div', 'font-size:14px', L('của ', 'by ') + g.an + (g.aid === myId ? ' (' + L('bạn', 'you') + ')' : ''), inf);
        const isNew = g.t && Date.now() - g.t < 5 * MIN;
        el('div', 'font-size:13px;color:#6b4f8a', (isNew ? '🆕 ' + L('Mới', 'New') + '  ·  ' : '') + '▶ ' + (g.plays || 0) + '  ·  ❤️ ' + (g.likes || 0) + (g.bot ? '  ·  ' + ago(g.t) : g.sample ? '  ·  ' + L('trò mẫu', 'sample') : ''), inf);
        if (isNew) c.style.background = '#fffbe0';
        btn('▶', '#a6e8b0', () => show(gamePage, g), c);
        c.onclick = () => show(gamePage, g);
      };
      dbP.then((db) => {
        if (!alive) return;
        if (!db) { st.textContent = L('Trò của bạn bè chỉ hiện khi mở game bằng link Claude và đã đăng nhập. Đây là trò của người máy:', "Friends' games only show on the Claude link while signed in. Here are the computer players' games:"); botGames.concat(SAMPLES).forEach(card); return; }
        db.collection('stGames').orderBy('t', 'desc').limit(60).get().then((snap) => {
          if (!alive) return;
          const gs = snap.docs.map((d) => { const x = d.data() || {}; return { gid: d.id, name: clean(x.name, 30) || 'Capy game', mode: x.mode === '3d' ? '3d' : '2d', an: clean(x.an, 16) || 'Capy', aid: typeof x.aid === 'string' ? x.aid : '', cells: x.cells, plays: Math.max(0, x.plays | 0), likes: Math.max(0, x.likes | 0), t: +x.t || 0 }; }).filter((g) => /^[a-z0-9]{10}$/.test(g.gid));
          st.textContent = '';
          gs.concat(botGames).sort((a, b) => (b.t || 0) - (a.t || 0)).concat(SAMPLES).forEach(card);
        }).catch(() => { st.textContent = L('Không tải được danh sách bạn bè. Trò của người máy:', "Could not load friends' games. Computer players' games:"); botGames.concat(SAMPLES).forEach(card); });
      });
      return { dispose: () => clearInterval(iv) };
    };

    // ---------- GAME PAGE: play, like, comments
    const gamePage = (g) => {
      const col = page(g.mode === '3d' ? '🧊 3D' : '🟦 2D', () => show(browse));
      const c = el('div', 'display:flex;flex-direction:column;gap:8px', null, col); c.className = 'card';
      el('b', 'font-size:24px', g.name, c);
      el('div', 'font-size:15px', L('Người làm: ', 'Made by: ') + g.an + (g.aid === myId ? ' 👑 ' + L('(bạn là Admin)', '(you are Admin)') : ''), c);
      const stats = el('div', 'font-size:14px;color:#6b4f8a', '▶ ' + (g.plays || 0) + L(' lượt chơi', ' plays') + '  ·  ❤️ ' + (g.likes || 0), c);
      const row = el('div', 'display:flex;gap:8px', null, c);
      btn('▶ ' + L('Chơi', 'Play'), '#a6e8b0', () => show(play, g, { back: () => show(gamePage, g) }), row, 'flex:1;font-size:20px');
      const liked = LS.get('capyDuKy.stLiked', []);
      const lb = btn((liked.indexOf(g.gid) >= 0 ? '💖 ' : '🤍 ') + L('Thích', 'Like'), '#ffd1e6', () => {
        const lk = LS.get('capyDuKy.stLiked', []); if (lk.indexOf(g.gid) >= 0) return;
        lk.push(g.gid); LS.set('capyDuKy.stLiked', lk.slice(-300)); g.likes = (g.likes || 0) + 1; lb.textContent = '💖 ' + L('Thích', 'Like'); stats.textContent = '▶ ' + (g.plays || 0) + L(' lượt chơi', ' plays') + '  ·  ❤️ ' + g.likes;
        if (NET.db && !g.sample) NET.db.doc('stGames/' + g.gid).update({ likes: g.likes }).catch(() => {});
      }, row);
      // comments
      const cc = el('div', 'display:flex;flex-direction:column;gap:8px', null, col); cc.className = 'card';
      el('b', 'font-size:18px', '💬 ' + L('Bình luận', 'Comments'), cc);
      const lst = el('div', 'display:flex;flex-direction:column;gap:6px', null, cc);
      const addC = (cm) => { const d = el('div', 'border:2px solid #3b2a52;border-radius:10px;padding:5px 8px;background:#fff8ec', null, lst); el('b', '', (cm.id === g.aid ? '👑 Admin · ' : '') + cm.n + ': ', d); el('span', '', cm.text, d); };
      const form = el('div', 'display:flex;gap:6px', null, cc);
      const inp = el('input', 'flex:1', null, form); inp.maxLength = 120; inp.placeholder = L('Viết bình luận…', 'Write a comment…');
      const send = () => {
        const tx = clean(inp.value, 120); if (!tx) return;
        if (!NET.db || g.sample) { addC({ n: myName, id: myId, text: tx }); inp.value = ''; if (!NET.db) say(L('Bình luận chỉ lưu online trên link Claude', 'Comments are saved only on the Claude link'), true); return; }
        NET.db.collection('stComments').add({ gid: g.gid, n: myName, id: myId, text: tx, t: Date.now() }).then(() => { inp.value = ''; load(); }).catch(() => say(L('Chưa gửi được (cần quyền Người đóng góp)', 'Could not post (Contributor access needed)'), true));
      };
      btn(L('Gửi', 'Send'), '#8fd0ff', send, form); inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') send(); });
      const load = () => {
        lst.textContent = '';
        if (g.sample) { const R = rng(g.gid.length + (g.t | 0) % 9973), CM = [L('Trò này vui quá!', 'This is so fun!'), L('Khó ghê, mình rơi hoài 😂', 'So hard, I keep falling 😂'), L('Đẹp quá!', 'So pretty!'), L('Mình về đích rồi nè!', 'I made it to the goal!'), L('Làm thêm màn nữa đi!', 'Make another level!')], NM = ['🤖 Đậu Đỏ', '🤖 Kẹo Dẻo', '🤖 Su Kem', '🤖 Trà Đá'];
          const n = 1 + Math.floor(R() * 3); for (let k = 0; k < n; k++) addC({ n: NM[Math.floor(R() * NM.length)], id: '', text: CM[Math.floor(R() * CM.length)] }); addC({ n: g.an, id: g.aid, text: L('Cảm ơn bạn đã chơi nha!', 'Thanks for playing!') }); return; }
        if (!NET.db) { el('div', 'font-size:14px;color:#6b4f8a', L('Mở bằng link Claude để xem bình luận.', 'Open on the Claude link to see comments.'), lst); return; }
        NET.db.collection('stComments').where('gid', '==', g.gid).limit(200).get().then((snap) => {
          const cs = snap.docs.map((d) => { const x = d.data() || {}; return { n: clean(x.n, 16) || 'Capy', id: typeof x.id === 'string' ? x.id : '', text: clean(x.text, 120), t: +x.t || 0 }; }).filter((x) => x.text).sort((a, b) => b.t - a.t);
          lst.textContent = ''; if (!cs.length) el('div', 'font-size:14px;color:#6b4f8a', L('Chưa có bình luận nào.', 'No comments yet.'), lst); cs.forEach(addC);
        }).catch(() => {});
      };
      dbP.then(() => { if (alive) load(); });
    };

    // ---------- three.js loader
    const needThree = (cb) => { if (window.THREE) { cb(); return; } const sc = document.createElement('script'); sc.src = threeUrl; sc.onload = cb; sc.onerror = () => say(L('Không tải được 3D, kiểm tra mạng nhé', 'Could not load 3D, check your connection'), true); document.head.appendChild(sc); };

    // ---------- shared 2D drawing
    const drawCapy2 = (x, ctx, px, py, s, face, tint) => {
      // px,py: bottom-centre in screen px; s: cell size
      const w = s * 0.9, h = s * 0.62, bx = px - w / 2, by = py - h;
      x.fillStyle = tint || '#c98a5a'; x.fillRect(bx, by, w, h);
      const hx = face > 0 ? bx + w * 0.62 : bx - w * 0.12; x.fillRect(hx, by - h * 0.35, w * 0.5, h * 0.75);
      x.fillStyle = '#7a4a2a'; x.fillRect(hx + w * (face > 0 ? 0.08 : 0.32), by - h * 0.5, w * 0.1, h * 0.18);
      x.fillStyle = '#2b2340'; x.fillRect(hx + w * (face > 0 ? 0.3 : 0.1), by - h * 0.15, w * 0.08, w * 0.08);
      x.fillStyle = '#e8b48a'; x.fillRect(face > 0 ? hx + w * 0.36 : hx, by + h * 0.05, w * 0.14, h * 0.25);
      x.fillStyle = '#7a4a2a'; x.fillRect(bx + w * 0.1, py - h * 0.12, w * 0.16, h * 0.12); x.fillRect(bx + w * 0.7, py - h * 0.12, w * 0.16, h * 0.12);
    };
    const drawCell2 = (x, c, sx, sy, s, t) => {
      if (c[0] === 'b') { const col = COLORS[+c[1]] || COLORS[0]; x.fillStyle = col; x.fillRect(sx, sy, s, s); x.fillStyle = 'rgba(0,0,0,.14)'; x.fillRect(sx, sy + s * 0.8, s, s * 0.2); x.fillStyle = 'rgba(255,255,255,.35)'; x.fillRect(sx, sy, s, s * 0.14); x.strokeStyle = 'rgba(59,42,82,.35)'; x.lineWidth = 1; x.strokeRect(sx + 0.5, sy + 0.5, s - 1, s - 1); }
      else if (c === 'h') { x.fillStyle = '#e8475a'; for (let i = 0; i < 3; i++) { x.beginPath(); x.moveTo(sx + i * s / 3, sy + s); x.lineTo(sx + (i + 0.5) * s / 3, sy + s * 0.25); x.lineTo(sx + (i + 1) * s / 3, sy + s); x.fill(); } }
      else if (c === 'p') { x.fillStyle = '#ffd23f'; x.fillRect(sx, sy + s * 0.55, s, s * 0.45); x.fillStyle = '#ff7a1a'; x.fillRect(sx + s * 0.1, sy + s * 0.4, s * 0.8, s * 0.16); }
      else if (c === 'c') { const r = s * 0.3 * (0.7 + 0.3 * Math.abs(Math.cos(t / 300))); x.fillStyle = '#ffd23f'; x.beginPath(); x.ellipse(sx + s / 2, sy + s / 2, r, s * 0.3, 0, 0, Math.PI * 2); x.fill(); x.strokeStyle = '#b07800'; x.lineWidth = 2; x.stroke(); }
      else if (DECO[c]) { x.font = Math.round(s * 0.85) + 'px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = '#3b2a52'; x.fillText(DECO[c], sx + s / 2, sy + s / 2 + 1); }
    };
    const nameTag = (x, txt, cx, y, admin) => { x.font = 'bold 13px "Trebuchet MS",sans-serif'; const w = x.measureText(txt).width + 12; x.fillStyle = admin ? '#ffe08a' : 'rgba(255,255,255,.92)'; x.strokeStyle = '#3b2a52'; x.lineWidth = 2; x.beginPath(); if (x.roundRect) x.roundRect(cx - w / 2, y - 18, w, 18, 6); else x.rect(cx - w / 2, y - 18, w, 18); x.fill(); x.stroke(); x.fillStyle = '#3b2a52'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(txt, cx, y - 9); };
    const bubble2 = (x, txt, cx, y) => { x.font = '14px "Trebuchet MS",sans-serif'; const w = Math.min(240, x.measureText(txt).width + 16); x.fillStyle = '#fff'; x.strokeStyle = '#3b2a52'; x.lineWidth = 2; x.beginPath(); if (x.roundRect) x.roundRect(cx - w / 2, y - 26, w, 24, 8); else x.rect(cx - w / 2, y - 26, w, 24); x.fill(); x.stroke(); x.fillStyle = '#3b2a52'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(txt.length > 32 ? txt.slice(0, 31) + '…' : txt, cx, y - 14); };

    // ---------- EDITOR
    const editor = (dr) => {
      const disp = [];
      const wrap = el('div', 'position:absolute;inset:0;display:flex;flex-direction:column', null, body);
      const top = el('div', 'display:flex;gap:6px;align-items:center;padding:8px;flex-wrap:wrap;background:#fff8ec;border-bottom:3px solid #3b2a52;z-index:2', null, wrap);
      btn('←', '#e8deff', () => { saveDraft(dr); show(create); }, top);
      const nameIn = el('input', 'flex:1;min-width:110px', null, top); nameIn.maxLength = 30; nameIn.value = dr.name; nameIn.oninput = () => { dr.name = nameIn.value; };
      el('span', '', dr.mode === '3d' ? '🧊 3D' : '🟦 2D', top).className = 'chip';
      btn('💾 ' + L('Lưu', 'Save'), '#ffd36e', () => { saveDraft(dr); say(L('Đã lưu vào máy', 'Saved on this device')); }, top);
      btn('▶ ' + L('Thử', 'Test'), '#a6e8b0', () => { saveDraft(dr); show(play, { gid: dr.gid || 'test', name: clean(dr.name, 30) || 'Capy game', mode: dr.mode, cells: fromCells(dr.cells), an: myName, aid: myId }, { test: true, back: () => show(editor, dr) }); }, top);
      btn('🚀 ' + L('Đăng', 'Publish'), '#8fd0ff', () => {
        const arr = fromCells(dr.cells); if (!arr.some((a) => a[a.length - 1] === 's')) { say(L('Cần đặt 🏁 Xuất phát trước', 'Place a 🏁 Start first'), true); return; }
        if (!NET.db) { say(L('Đăng trò chỉ có khi mở bằng link Claude và đã đăng nhập', 'Publishing only works on the Claude link while signed in'), true); return; }
        if (!dr.gid) dr.gid = rid(); const nm = clean(dr.name, 30) || 'Capy game';
        const ref = NET.db.doc('stGames/' + dr.gid);
        ref.get().then((s0) => { const old = s0.exists ? s0.data() || {} : {}; return ref.set({ name: nm, mode: dr.mode, cells: arr, an: myName, aid: myId, plays: old.plays | 0, likes: old.likes | 0, t: Date.now() }); })
          .then(() => { saveDraft(dr); say('🚀 ' + L('Đã đăng! Mọi người có thể chơi rồi', 'Published! Everyone can play it now')); sfx('win'); })
          .catch(() => say(L('Chưa đăng được (cần quyền Người đóng góp)', 'Could not publish (Contributor access needed)'), true));
      }, top);
      const stage = el('div', 'position:relative;flex:1;overflow:hidden;touch-action:none;background:#bfe6ff', null, wrap);
      const pal = el('div', 'display:flex;gap:5px;padding:6px;overflow-x:auto;background:#fff8ec;border-top:3px solid #3b2a52;z-index:2;align-items:center', null, wrap);
      let tool = 'b', color = 0;
      const tb = {};
      TOOLS.forEach((t) => { const b = btn(t.ic, '#fff', () => { tool = t.k; mark(); hint.textContent = L(t.vi, t.en); }, pal, 'font-size:22px;padding:4px 8px;flex:none'); b.title = L(t.vi, t.en); tb[t.k] = b; });
      const sw = el('div', 'display:flex;gap:3px;flex:none;margin-left:4px', null, pal);
      const cs = COLORS.map((c, i) => { const b = el('button', 'width:28px;height:28px;border:3px solid #3b2a52;border-radius:8px;background:' + c + ';cursor:pointer;flex:none', null, sw); b.type = 'button'; b.onclick = () => { color = i; tool = 'b'; mark(); }; return b; });
      const mark = () => { Object.keys(tb).forEach((k) => { tb[k].style.background = k === tool ? '#ffd36e' : '#fff'; }); cs.forEach((b, i) => { b.style.outline = tool === 'b' && i === color ? '3px solid #ff5a7a' : 'none'; }); };
      mark();
      const hint = el('div', 'position:absolute;left:8px;bottom:8px;background:rgba(255,255,255,.9);border:2px solid #3b2a52;border-radius:9px;padding:2px 8px;font-size:13px;font-weight:700;z-index:2;pointer-events:none', L('Khối', 'Block'), stage);
      el('div', 'position:absolute;right:8px;bottom:8px;background:rgba(255,255,255,.9);border:2px solid #3b2a52;border-radius:9px;padding:2px 8px;font-size:12px;z-index:2;pointer-events:none;max-width:55%', dr.mode === '3d' ? L('Chạm để đặt · kéo để xoay · 2 ngón/lăn chuột để phóng to', 'Tap to place · drag to rotate · pinch/wheel to zoom') : L('Chạm để đặt · kéo để cuộn màn', 'Tap to place · drag to scroll'), stage);
      const codeNow = () => (tool === 'b' ? 'b' + color : tool);
      const putCell = (key, code) => {
        if (code === 'x') { dr.cells.delete(key); return true; }
        if (dr.cells.size >= 3000 && !dr.cells.has(key)) { say(L('Đã đủ 3000 ô rồi', 'Reached 3000 cells'), true); return false; }
        if (code === 's') Array.from(dr.cells.entries()).forEach(([k, c]) => { if (c === 's') dr.cells.delete(k); });
        dr.cells.set(key, code); return true;
      };
      if (dr.mode === '3d') edit3d(dr, stage, codeNow, putCell, disp); else edit2d(dr, stage, codeNow, putCell, disp);
      return { dispose: () => { saveDraft(dr); disp.forEach((f) => { try { f(); } catch (e) {} }); } };
    };

    const edit2d = (dr, stage, codeNow, putCell, disp) => {
      const cv = el('canvas', 'position:absolute;inset:0;width:100%;height:100%;display:block', null, stage); const x = cv.getContext('2d');
      let S = 32, camX = 0, raf = 0, run = true;
      const fit = () => { const r = stage.getBoundingClientRect(), dpr = Math.min(2, window.devicePixelRatio || 1); cv.width = Math.max(10, r.width * dpr); cv.height = Math.max(10, r.height * dpr); x.setTransform(dpr, 0, 0, dpr, 0, 0); S = Math.max(22, Math.min(44, r.height / 13)); };
      fit();
      const draw = (t) => {
        if (!run) return; raf = requestAnimationFrame(draw);
        const r = stage.getBoundingClientRect(); if (Math.abs(r.width * Math.min(2, window.devicePixelRatio || 1) - cv.width) > 2) fit();
        const Wp = r.width, Hp = r.height; const gy = Hp - 8;
        x.fillStyle = '#bfe6ff'; x.fillRect(0, 0, Wp, Hp);
        x.strokeStyle = 'rgba(59,42,82,.12)'; x.lineWidth = 1;
        for (let i = Math.floor(camX); i <= camX + Wp / S + 1; i++) { const sx = (i - camX) * S; x.beginPath(); x.moveTo(sx, gy - H2 * S); x.lineTo(sx, gy); x.stroke(); }
        for (let j = 0; j <= H2; j++) { const sy = gy - j * S; x.beginPath(); x.moveTo(0, sy); x.lineTo(Wp, sy); x.stroke(); }
        x.fillStyle = 'rgba(232,71,90,.25)'; x.fillRect((W2 - camX) * S, 0, 4, Hp);
        dr.cells.forEach((c, k) => { const [cx, cy] = k.split(',').map(Number); const sx = (cx - camX) * S, sy = gy - (cy + 1) * S; if (sx < -S || sx > Wp) return; drawCell2(x, c, sx, sy, S, t); });
      };
      raf = requestAnimationFrame(draw);
      let down = null;
      const cellAt = (e) => { const r = cv.getBoundingClientRect(); const gy = r.height - 8; return [Math.floor((e.clientX - r.left) / S + camX), Math.floor((gy - (e.clientY - r.top)) / S)]; };
      cv.addEventListener('pointerdown', (e) => { down = { x: e.clientX, y: e.clientY, cam: camX, moved: false }; try { cv.setPointerCapture(e.pointerId); } catch (er) {} });
      cv.addEventListener('pointermove', (e) => { if (!down) return; const dx = e.clientX - down.x; if (Math.abs(dx) > 8) down.moved = true; if (down.moved) camX = Math.max(0, Math.min(W2 - 4, down.cam - dx / S)); });
      cv.addEventListener('pointerup', (e) => { if (down && !down.moved) { const [cx, cy] = cellAt(e); if (cx >= 0 && cx < W2 && cy >= 0 && cy < H2) { if (putCell(cx + ',' + cy, codeNow())) sfx('bump'); } } down = null; });
      cv.addEventListener('wheel', (e) => { camX = Math.max(0, Math.min(W2 - 4, camX + (e.deltaY + e.deltaX) / S)); e.preventDefault(); }, { passive: false });
      disp.push(() => { run = false; cancelAnimationFrame(raf); });
    };

    // ---------- 3D helpers (scene, meshes for a cell)
    const make3d = (stage, disp) => {
      const T = window.THREE;
      const ren = new T.WebGLRenderer({ antialias: true }); ren.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2)); ren.shadowMap.enabled = true;
      const NEWCM = parseInt(T.REVISION, 10) >= 152;
      ren.domElement.style.cssText = 'position:absolute;left:0;top:0;width:100%;height:100%;display:block;touch-action:none'; stage.appendChild(ren.domElement);
      const s = new T.Scene(); s.background = new T.Color('#bfe6ff'); s.fog = new T.Fog('#d8f0ff', 60, 140);
      const cam = new T.PerspectiveCamera(55, 1, 0.1, 300);
      s.add(new T.HemisphereLight('#ffffff', '#d9c4cf', NEWCM ? 0.75 : 0.6)); const sun = new T.DirectionalLight('#fff4e0', NEWCM ? 0.8 : 0.55); sun.position.set(-10, 30, 20); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -20, right: 20, top: 20, bottom: -20 }); sun.target.position.set(12, 0, 12); s.add(sun); s.add(sun.target);
      const mats = {}; const M = (c) => mats[c] || (mats[c] = new T.MeshLambertMaterial({ color: c }));
      const geo = { box: new T.BoxGeometry(1, 1, 1) };
      const tex = (cv) => { const t = new T.CanvasTexture(cv); if (NEWCM && T.SRGBColorSpace) t.colorSpace = T.SRGBColorSpace; return t; };
      const base = new T.Mesh(new T.BoxGeometry(N3, 1, N3), M('#9fe0a8')); base.position.set(N3 / 2, -0.5, N3 / 2); base.receiveShadow = true; s.add(base);
      const grass = new T.Mesh(new T.PlaneGeometry(300, 300), M('#bfe8c4')); grass.rotation.x = -Math.PI / 2; grass.position.y = -3; s.add(grass);
      const part = (g, w, h, d, c, X, Y, Z) => { const m = new T.Mesh(new T.BoxGeometry(w, h, d), M(c)); m.position.set(X, Y, Z); m.castShadow = true; m.receiveShadow = true; g.add(m); return m; };
      const cellMesh = (code, X, Y, Z) => {
        const g = new T.Group(); g.position.set(X + 0.5, Y, Z + 0.5);
        if (code[0] === 'b') { const m = new T.Mesh(geo.box, M(COLORS[+code[1]] || COLORS[0])); m.position.y = 0.5; m.castShadow = true; m.receiveShadow = true; g.add(m); }
        else if (code === 'h') { part(g, 1, 0.3, 1, '#c0392b', 0, 0.15, 0); for (let i = 0; i < 4; i++) { const cn = new T.Mesh(new T.ConeGeometry(0.18, 0.5, 6), M('#e8475a')); cn.position.set((i % 2 ? 0.22 : -0.22), 0.55, (i < 2 ? 0.22 : -0.22)); g.add(cn); } }
        else if (code === 'p') { part(g, 1, 0.5, 1, '#ffd23f', 0, 0.25, 0); part(g, 0.8, 0.12, 0.8, '#ff7a1a', 0, 0.56, 0); }
        else if (code === 'c') { const m = new T.Mesh(new T.CylinderGeometry(0.3, 0.3, 0.08, 16), M('#ffd23f')); m.rotation.x = Math.PI / 2; m.position.y = 0.5; g.add(m); g.userData.spin = m; }
        else if (code === 'd0') { part(g, 0.08, 0.5, 0.08, '#4fae66', 0, 0.25, 0); const f = new T.Mesh(new T.SphereGeometry(0.2, 8, 8), M('#ff9bb8')); f.position.y = 0.55; g.add(f); }
        else if (code === 'd1') { part(g, 0.25, 0.8, 0.25, '#8b5a3c', 0, 0.4, 0); part(g, 0.9, 0.8, 0.9, '#7ed08a', 0, 1.1, 0); }
        else if (code === 'd2') { part(g, 0.2, 0.4, 0.2, '#fff3e0', 0, 0.2, 0); const c = new T.Mesh(new T.SphereGeometry(0.35, 10, 8, 0, Math.PI * 2, 0, Math.PI / 2), M('#e8475a')); c.position.y = 0.4; g.add(c); }
        else if (code === 'd3') { const st = new T.Mesh(new T.OctahedronGeometry(0.35), M('#ffe14a')); st.position.y = 0.55; g.add(st); g.userData.spin = st; }
        else if (code === 'g') { part(g, 0.1, 1.8, 0.1, '#ffffff', 0, 0.9, 0); part(g, 0.6, 0.4, 0.05, '#e8475a', 0.32, 1.55, 0); part(g, 0.9, 0.1, 0.9, '#ffd36e', 0, 0.05, 0); }
        else if (code === 's') { part(g, 0.9, 0.1, 0.9, '#7ed08a', 0, 0.05, 0); part(g, 0.5, 0.12, 0.5, '#ffffff', 0, 0.12, 0); }
        return g;
      };
      const capyModel = (body, hat) => {
        const g = new T.Group(); const add = (w, h, d, c, X, Y, Z) => part(g, w, h, d, c, X, Y, Z);
        add(1.6, 1.1, 2, body, 0, 0.95, 0); add(1.3, 1.1, 1.2, body, 0, 1.6, 1.1); add(0.9, 0.6, 0.5, '#e8b48a', 0, 1.4, 1.75);
        add(0.18, 0.18, 0.05, '#2b2340', -0.35, 1.85, 1.71); add(0.18, 0.18, 0.05, '#2b2340', 0.35, 1.85, 1.71); add(0.25, 0.25, 0.25, '#7a4a2a', -0.45, 2.25, 0.9); add(0.25, 0.25, 0.25, '#7a4a2a', 0.45, 2.25, 0.9);
        [[-0.5, 0.2, 0.6], [0.5, 0.2, 0.6], [-0.5, 0.2, -0.6], [0.5, 0.2, -0.6]].forEach((l) => add(0.4, 0.5, 0.4, '#7a4a2a', l[0], l[1], l[2]));
        if (hat) { add(1.35, 0.35, 1.25, hat, 0, 2.3, 1.05); add(1.35, 0.12, 0.5, hat, 0, 2.15, 1.8); }
        const outer = new T.Group(); g.scale.set(0.42, 0.42, 0.42); g.position.y = -0.08; outer.add(g); return outer;
      };
      const label = (txt, bg, fg) => {
        const c = document.createElement('canvas'), x = c.getContext('2d'); x.font = 'bold 40px "Trebuchet MS",sans-serif'; const w = Math.ceil(x.measureText(txt).width + 40); c.width = Math.min(1024, w); c.height = 64;
        x.fillStyle = bg; x.strokeStyle = '#3b2a52'; x.lineWidth = 6; x.beginPath(); if (x.roundRect) x.roundRect(3, 3, c.width - 6, 58, 18); else x.rect(3, 3, c.width - 6, 58); x.fill(); x.stroke();
        x.font = 'bold 40px "Trebuchet MS",sans-serif'; x.fillStyle = fg; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(txt, c.width / 2, 34);
        const sp = new T.Sprite(new T.SpriteMaterial({ map: tex(c), depthTest: false, transparent: true })); sp.renderOrder = 9; sp.scale.set(c.width / 140, 64 / 140, 1); return sp;
      };
      let sw = 0, sh = 0;
      const fit = () => { const w = stage.clientWidth, h = stage.clientHeight; if (!w || !h || (w === sw && h === sh)) return; sw = w; sh = h; ren.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); };
      disp.push(() => { try { ren.dispose(); ren.forceContextLoss && ren.forceContextLoss(); } catch (e) {} });
      return { T, ren, s, cam, M, cellMesh, capyModel, label, base, fit };
    };
    const orbit = (dom, o) => {
      // o: {yaw, pitch, dist, onTap(e)} ; drag rotates, pinch/wheel zooms, short tap calls onTap
      const ptrs = {}; let p0 = 0, d0 = 0, down = null;
      dom.addEventListener('pointerdown', (e) => { ptrs[e.pointerId] = { x: e.clientX, y: e.clientY }; try { dom.setPointerCapture(e.pointerId); } catch (er) {} const k = Object.keys(ptrs); if (k.length === 1) down = { x: e.clientX, y: e.clientY, moved: false }; if (k.length === 2) { const a = ptrs[k[0]], b = ptrs[k[1]]; p0 = Math.hypot(a.x - b.x, a.y - b.y) || 1; d0 = o.dist; if (down) down.moved = true; } e.preventDefault(); });
      dom.addEventListener('pointermove', (e) => { const p = ptrs[e.pointerId]; if (!p) return; const k = Object.keys(ptrs);
        if (k.length >= 2) { p.x = e.clientX; p.y = e.clientY; const a = ptrs[k[0]], b = ptrs[k[1]]; o.dist = Math.max(o.min || 6, Math.min(o.max || 60, d0 * p0 / (Math.hypot(a.x - b.x, a.y - b.y) || 1))); return; }
        const dx = e.clientX - p.x, dy = e.clientY - p.y; p.x = e.clientX; p.y = e.clientY; if (down && Math.hypot(e.clientX - down.x, e.clientY - down.y) > 8) down.moved = true;
        if (down && down.moved) { o.yaw -= dx * 0.008; o.pitch = Math.max(0.12, Math.min(1.45, o.pitch + dy * 0.005)); } });
      const up = (e) => { const was = ptrs[e.pointerId]; delete ptrs[e.pointerId]; if (was && down && !down.moved && !Object.keys(ptrs).length && o.onTap) o.onTap(e); if (!Object.keys(ptrs).length) down = null; };
      dom.addEventListener('pointerup', up); dom.addEventListener('pointercancel', (e) => { delete ptrs[e.pointerId]; down = null; });
      dom.addEventListener('wheel', (e) => { o.dist = Math.max(o.min || 6, Math.min(o.max || 60, o.dist * (e.deltaY > 0 ? 1.1 : 0.9))); e.preventDefault(); }, { passive: false });
    };

    const edit3d = (dr, stage, codeNow, putCell, disp) => {
      const loading = el('div', 'position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:20px;font-weight:700', L('Đang mở 3D…', 'Loading 3D…'), stage);
      let run = true; disp.push(() => { run = false; });
      needThree(() => {
        if (!run || !alive) return; loading.remove();
        const W = make3d(stage, disp), T = W.T;
        const grid = new T.GridHelper(N3, N3, '#3b2a52', '#6b8a70'); grid.position.set(N3 / 2, 0.01, N3 / 2); grid.material.opacity = 0.35; grid.material.transparent = true; W.s.add(grid);
        const meshes = new Map();
        const add = (k, c) => { const [X, Y, Z] = k.split(',').map(Number); const g = W.cellMesh(c, X, Y, Z); g.userData.key = k; W.s.add(g); meshes.set(k, g); };
        dr.cells.forEach((c, k) => add(k, c));
        const ghost = new T.Mesh(new T.BoxGeometry(1.02, 1.02, 1.02), new T.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.35, depthWrite: false })); ghost.visible = false; W.s.add(ghost);
        const o = { yaw: -0.6, pitch: 0.75, dist: 30, min: 6, max: 60 };
        const ray = new T.Raycaster(), v2 = new T.Vector2();
        const pick = (e) => {
          const r = W.ren.domElement.getBoundingClientRect(); v2.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1); ray.setFromCamera(v2, W.cam);
          const objs = Array.from(meshes.values()).concat([W.base]); const hits = ray.intersectObjects(objs, true); if (!hits.length) return null;
          const h = hits[0]; let obj = h.object; while (obj && !obj.userData.key && obj !== W.base) obj = obj.parent;
          if (obj === W.base || !obj) { const X = Math.floor(h.point.x), Z = Math.floor(h.point.z); return { place: [X, 0, Z], erase: null }; }
          const [X, Y, Z] = obj.userData.key.split(',').map(Number);
          const n = h.face ? h.face.normal.clone().transformDirection(h.object.matrixWorld) : new T.Vector3(0, 1, 0);
          const ax = Math.abs(n.x), ay = Math.abs(n.y), az = Math.abs(n.z);
          const d = ay >= ax && ay >= az ? [0, Math.sign(n.y), 0] : ax >= az ? [Math.sign(n.x), 0, 0] : [0, 0, Math.sign(n.z)];
          return { place: [X + d[0], Y + d[1], Z + d[2]], erase: obj.userData.key };
        };
        o.onTap = (e) => {
          const p = pick(e); if (!p) return; const code = codeNow();
          if (code === 'x') { if (p.erase) { putCell(p.erase, 'x'); const m = meshes.get(p.erase); if (m) { W.s.remove(m); meshes.delete(p.erase); } sfx('bump'); } return; }
          const [X, Y, Z] = p.place; if (X < 0 || X >= N3 || Z < 0 || Z >= N3 || Y < 0 || Y >= H3) return;
          const k = X + ',' + Y + ',' + Z;
          if (code === 's') meshes.forEach((m, kk) => { if (dr.cells.get(kk) === 's') { W.s.remove(m); meshes.delete(kk); } });
          if (!putCell(k, code)) return; const old = meshes.get(k); if (old) { W.s.remove(old); meshes.delete(k); } add(k, code); sfx('bump');
          ghost.position.set(X + 0.5, Y + 0.5, Z + 0.5); ghost.visible = true; ghostT = 0.4;
        };
        orbit(W.ren.domElement, o);
        let ghostT = 0, last = performance.now(), raf = 0;
        const loop = (now) => { if (!run) return; raf = requestAnimationFrame(loop); const dt = Math.min(0.1, (now - last) / 1000); last = now; W.fit();
          const c = new T.Vector3(N3 / 2, 0, N3 / 2); W.cam.position.set(c.x + Math.sin(o.yaw) * Math.cos(o.pitch) * o.dist, Math.sin(o.pitch) * o.dist, c.z + Math.cos(o.yaw) * Math.cos(o.pitch) * o.dist); W.cam.lookAt(c);
          meshes.forEach((m) => { if (m.userData.spin) m.userData.spin.rotation.y += dt * 2; });
          if (ghostT > 0) { ghostT -= dt; if (ghostT <= 0) ghost.visible = false; }
          W.ren.render(W.s, W.cam); };
        raf = requestAnimationFrame(loop); disp.push(() => cancelAnimationFrame(raf));
      });
    };

    // ---------- PLAY (2D and 3D), with online friends, admin tag and chat
    const play = (g, opt) => {
      opt = opt || {}; const disp = []; const mode = g.mode === '3d' ? '3d' : '2d';
      const cells = toCells(g.cells, mode);
      const wrap = el('div', 'position:absolute;inset:0', null, body);
      const stage = el('div', 'position:absolute;inset:0;touch-action:none;background:#bfe6ff', null, wrap);
      const hud = el('div', 'position:absolute;left:8px;right:8px;top:8px;display:flex;gap:6px;flex-wrap:wrap;align-items:center;z-index:3;pointer-events:none', null, wrap);
      const back = btn('←', '#e8deff', () => opt.back ? opt.back() : show(browse), hud, 'pointer-events:auto');
      const hearts = el('span', 'font-size:18px', '', hud); hearts.className = 'chip';
      const coinsC = el('span', 'font-size:18px', '', hud); coinsC.className = 'chip';
      const timeC = el('span', 'font-size:18px', '', hud); timeC.className = 'chip';
      const title = el('span', 'font-size:14px', g.name + (opt.test ? ' · ' + L('thử', 'test') : ''), hud); title.className = 'chip';
      const peopleC = el('span', 'font-size:14px;display:none', '', hud); peopleC.className = 'chip';
      void back;
      // controls
      const joy = el('div', 'position:absolute;left:18px;bottom:18px;width:112px;height:112px;border-radius:50%;background:rgba(255,255,255,.5);border:3px solid rgba(59,42,82,.5);z-index:3;touch-action:none', null, wrap);
      const knob = el('i', 'position:absolute;left:34px;top:34px;width:40px;height:40px;border-radius:50%;background:#fff;border:3px solid #3b2a52;pointer-events:none', null, joy);
      const jb = el('button', 'position:absolute;right:18px;bottom:24px;width:88px;height:88px;border-radius:50%;background:#ffad42;border:4px solid #3b2a52;color:#3b2a52;font:inherit;font-weight:800;font-size:18px;box-shadow:0 5px 0 #3b2a52;z-index:3;touch-action:none', L('NHẢY', 'JUMP'), wrap); jb.type = 'button';
      let jx = 0, jz = 0, jid = null, jumpReq = false; const keys = {};
      const jmove = (e) => { const r = joy.getBoundingClientRect(); let dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2); const d = Math.hypot(dx, dy), mx = 40; if (d > mx) { dx *= mx / d; dy *= mx / d; } jx = dx / mx; jz = dy / mx; knob.style.transform = 'translate(' + dx + 'px,' + dy + 'px)'; };
      joy.addEventListener('pointerdown', (e) => { jid = e.pointerId; try { joy.setPointerCapture(e.pointerId); } catch (er) {} jmove(e); e.preventDefault(); });
      joy.addEventListener('pointermove', (e) => { if (e.pointerId === jid) jmove(e); });
      const jend = (e) => { if (e.pointerId === jid) { jid = null; jx = jz = 0; knob.style.transform = ''; } }; joy.addEventListener('pointerup', jend); joy.addEventListener('pointercancel', jend);
      jb.addEventListener('pointerdown', (e) => { jumpReq = true; e.preventDefault(); });
      const kd = (e) => { if (e.target && e.target.tagName === 'INPUT') return; keys[e.key.toLowerCase()] = true; if (e.key === ' ' || e.key.indexOf('Arrow') === 0) e.preventDefault(); };
      const ku = (e) => { keys[e.key.toLowerCase()] = false; };
      window.addEventListener('keydown', kd); window.addEventListener('keyup', ku);
      disp.push(() => { window.removeEventListener('keydown', kd); window.removeEventListener('keyup', ku); });
      // chat
      const chatBox = el('div', 'position:absolute;left:8px;top:58px;width:min(300px,62%);display:flex;flex-direction:column;gap:3px;z-index:3;pointer-events:none', null, wrap);
      const cform = el('div', 'position:absolute;left:50%;bottom:12px;transform:translateX(-50%);display:flex;gap:4px;z-index:4;width:min(360px,calc(100% - 260px));min-width:150px', null, wrap);
      const cin = el('input', 'flex:1;font-size:14px;padding:5px 8px', null, cform); cin.maxLength = 80; cin.placeholder = L('Nhắn tin…', 'Message…');
      const logLine = (who, txt, admin) => { const d = el('div', 'background:' + (admin ? 'rgba(255,224,138,.95)' : 'rgba(255,255,255,.92)') + ';border:2px solid #3b2a52;border-radius:9px;padding:2px 7px;font-size:13px;transition:opacity .6s', null, chatBox); el('b', '', who + ': ', d); d.appendChild(document.createTextNode(txt)); while (chatBox.children.length > 5) chatBox.removeChild(chatBox.firstChild); setTimeout(() => { d.style.opacity = '0'; setTimeout(() => d.remove(), 700); }, 12000); };
      const me = { msg: '', mt: 0 };
      const iAmAdmin = g.aid === myId;
      const myTag = (iAmAdmin ? '👑 Admin · ' : '') + myName;
      const sendMsg = () => { const tx = clean(cin.value, 80); if (!tx) return; cin.value = ''; me.msg = tx; me.mt = Date.now(); logLine(myTag, tx, iAmAdmin); sfx('ui'); cin.blur(); };
      btn('💬', '#d9f2ff', sendMsg, cform, 'padding:4px 8px'); cin.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); sendMsg(); } e.stopPropagation(); });
      // online room
      const NETR = { r: null, peers: {}, sentAt: 0, last: '' };
      const online = !opt.test && !g.sample && /^[a-z0-9]{10}$/.test(g.gid);
      if (online) {
        roomP.then(async (room) => {
          if (!room || !alive) return;
          try { const r = await room.join('st-' + g.gid); if (!alive) { r.leave().catch(() => {}); return; } NETR.r = r;
            r.onPeers((ch) => { const seen = {}; let n = 1; ch.peers.forEach((p) => { if (!p || p.kind !== 'viewer' || p.sameTab) return; const pr = p.presence || {}; if (typeof pr.x !== 'number' || typeof pr.y !== 'number') return; n++; seen[p.peer] = 1;
              const q = NETR.peers[p.peer] || (NETR.peers[p.peer] = { x: pr.x, y: pr.y, z: +pr.z || 0, mk: undefined });
              q.tx = Math.max(-5, Math.min(100, pr.x)); q.ty = Math.max(-10, Math.min(40, pr.y)); q.tz = Math.max(-5, Math.min(40, +pr.z || 0)); q.f = pr.f === -1 ? -1 : 1; q.ry = +pr.ry || 0;
              q.name = clean(pr.n, 16) || 'Capy'; q.admin = pr.id === g.aid && !!g.aid; q.tag = (q.admin ? '👑 Admin · ' : '') + q.name;
              const mk = typeof pr.m === 'string' && pr.m ? pr.m + '|' + pr.mt : ''; if (mk && mk !== q.mk) { const first = q.mk === undefined; q.mk = mk; q.msg = clean(pr.m, 80); if (!first) { q.msgAt = performance.now(); logLine(q.tag, q.msg, q.admin); } } else if (!mk) q.mk = '';
            }); Object.keys(NETR.peers).forEach((k) => { if (!seen[k]) { if (NETR.peers[k].drop) NETR.peers[k].drop(); delete NETR.peers[k]; } }); peopleC.textContent = '👥 ' + n; peopleC.style.display = n > 1 ? '' : 'none'; }, () => {});
          } catch (e) {}
        });
        disp.push(() => { try { NETR.r && NETR.r.leave().catch(() => {}); } catch (e) {} NETR.r = null; });
        dbP.then((db) => { if (db) db.doc('stGames/' + g.gid).update({ plays: (g.plays | 0) + 1 }).then(() => { g.plays = (g.plays | 0) + 1; }).catch(() => {}); });
      }
      const sendPres = (pres) => { const r = NETR.r; if (!r) return; const now = performance.now(); if (now - NETR.sentAt < 100) return; const p = Object.assign(pres, { n: myName, id: myId, m: me.msg, mt: me.mt }); const k = JSON.stringify(p); if (k === NETR.last && now - NETR.sentAt < 3000) return; NETR.last = k; NETR.sentAt = now; r.presence(p).catch(() => {}); };
      // game state
      let hp = 3, coins = 0, t0 = performance.now(), done = false, inv = 0; const got = new Set();
      const totalCoins = Array.from(cells.values()).filter((c) => c === 'c').length;
      const hudUp = () => { hearts.textContent = '❤️'.repeat(Math.max(0, hp)) + '🤍'.repeat(Math.max(0, 3 - hp)); coinsC.textContent = '🪙 ' + coins + '/' + totalCoins; };
      hudUp();
      const endScreen = (win) => {
        done = true; sfx(win ? 'win' : 'hurt');
        const sc = el('div', 'position:absolute;inset:0;background:rgba(59,42,82,.45);display:flex;align-items:center;justify-content:center;z-index:10', null, wrap);
        const c = el('div', 'display:flex;flex-direction:column;gap:10px;align-items:center;min-width:240px', null, sc); c.className = 'card';
        el('b', 'font-size:26px', win ? '🎉 ' + L('Về đích!', 'You made it!') : '💔 ' + L('Hết tim rồi!', 'Out of hearts!'), c);
        el('div', 'font-size:16px', '⏱ ' + ((performance.now() - t0) / 1000).toFixed(1) + 's  ·  🪙 ' + coins + '/' + totalCoins, c);
        btn('🔁 ' + L('Chơi lại', 'Play again'), '#a6e8b0', () => show(play, g, opt), c);
        btn(L('Thoát', 'Exit'), '#e8deff', () => (opt.back ? opt.back() : show(browse)), c);
      };
      let spawn = null; cells.forEach((c, k) => { if (c === 's') spawn = k.split(',').map(Number); });
      const hurt = (respawn) => { if (inv > 0 || done) return; hp -= 1; inv = 1.2; hudUp(); sfx('hurt'); if (hp <= 0) { endScreen(false); return; } respawn(); };
      const tick = (now) => { timeC.textContent = '⏱ ' + ((now - t0) / 1000).toFixed(0) + 's'; };
      if (mode === '2d') play2d(); else play3d();

      function play2d() {
        const cv = el('canvas', 'position:absolute;inset:0;width:100%;height:100%;display:block', null, stage); const x = cv.getContext('2d');
        let S = 32, run = true, raf = 0, last = performance.now(), camX = 0;
        const sp0 = spawn ? [spawn[0] + 0.5, spawn[1]] : [2, 3];
        const P = { x: sp0[0], y: sp0[1], vx: 0, vy: 0, w: 0.8, h: 0.62, f: 1, on: false };
        const respawn = () => { P.x = sp0[0]; P.y = sp0[1]; P.vx = P.vy = 0; };
        const cellC = (cx, cy) => cells.get(cx + ',' + cy);
        const solid = (cx, cy) => isSolid(cellC(cx, cy));
        const fit = () => { const r = stage.getBoundingClientRect(), dpr = Math.min(2, window.devicePixelRatio || 1); cv.width = Math.max(10, r.width * dpr); cv.height = Math.max(10, r.height * dpr); x.setTransform(dpr, 0, 0, dpr, 0, 0); S = Math.max(24, Math.min(46, r.height / 12)); };
        fit();
        const loop = (now) => {
          if (!run) return; raf = requestAnimationFrame(loop);
          const r = stage.getBoundingClientRect(); if (Math.abs(r.width * Math.min(2, window.devicePixelRatio || 1) - cv.width) > 2) fit();
          const dt = Math.min(0.033, (now - last) / 1000); last = now; if (!done) tick(now); if (inv > 0) inv -= dt;
          if (!done) {
            let mx = jx; if (keys['arrowleft'] || keys['a']) mx -= 1; if (keys['arrowright'] || keys['d']) mx += 1; mx = Math.max(-1, Math.min(1, mx));
            P.vx = mx * 6.5; if (mx) P.f = mx > 0 ? 1 : -1;
            if ((jumpReq || keys[' '] || keys['arrowup'] || keys['w'] || jz < -0.6) && P.on) { P.vy = 11.5; P.on = false; sfx('ui'); } jumpReq = false;
            P.vy = Math.max(-20, P.vy - 30 * dt);
            // x
            P.x += P.vx * dt;
            { const y0 = Math.floor(P.y + 0.01), y1 = Math.floor(P.y + P.h - 0.01);
              if (P.vx > 0) { const cx = Math.floor(P.x + P.w / 2); for (let cy = y0; cy <= y1; cy++) if (solid(cx, cy)) { P.x = cx - P.w / 2 - 0.001; break; } }
              if (P.vx < 0) { const cx = Math.floor(P.x - P.w / 2); for (let cy = y0; cy <= y1; cy++) if (solid(cx, cy)) { P.x = cx + 1 + P.w / 2 + 0.001; break; } } }
            P.x = Math.max(P.w / 2, Math.min(W2 - P.w / 2, P.x));
            // y
            P.y += P.vy * dt; P.on = false;
            { const x0 = Math.floor(P.x - P.w / 2 + 0.01), x1 = Math.floor(P.x + P.w / 2 - 0.01);
              if (P.vy <= 0) { const cy = Math.floor(P.y); for (let cx = x0; cx <= x1; cx++) if (solid(cx, cy)) { P.y = cy + 1; if (cellC(cx, cy) === 'p') { P.vy = 17; sfx('grow'); } else { P.vy = 0; P.on = true; } break; } }
              else { const cy = Math.floor(P.y + P.h); for (let cx = x0; cx <= x1; cx++) if (solid(cx, cy)) { P.y = cy - P.h - 0.001; P.vy = 0; break; } } }
            if (P.y < -3) hurt(respawn);
            // touching cells
            const xa = Math.floor(P.x - P.w / 2 + 0.05), xb = Math.floor(P.x + P.w / 2 - 0.05), ya = Math.floor(P.y - 0.05), yb = Math.floor(P.y + P.h - 0.05);
            for (let cx = xa; cx <= xb; cx++) for (let cy = ya; cy <= yb; cy++) { const c = cellC(cx, cy), k = cx + ',' + cy; if (!c) continue;
              if (c === 'h') hurt(respawn); else if (c === 'c' && !got.has(k)) { got.add(k); coins++; hudUp(); sfx('coin'); } else if (c === 'g' && !done) endScreen(true); }
          }
          // draw
          const Wp = r.width, Hp = r.height, gy = Hp - Math.min(140, Hp * 0.24);
          camX += ((P.x - Wp / S / 2) - camX) * Math.min(1, dt * 6); camX = Math.max(0, Math.min(W2 - Wp / S, camX));
          const camY = Math.max(0, P.y - (gy / S) * 0.5);
          const sky = x.createLinearGradient(0, 0, 0, Hp); sky.addColorStop(0, '#bfe6ff'); sky.addColorStop(1, '#fde7f3'); x.fillStyle = sky; x.fillRect(0, 0, Wp, Hp);
          x.fillStyle = 'rgba(255,255,255,.7)'; for (let i = 0; i < 6; i++) { const cx = ((i * 230 - camX * S * 0.3) % (Wp + 300) + Wp + 300) % (Wp + 300) - 150; x.beginPath(); x.ellipse(cx, 60 + (i % 3) * 40, 60, 18, 0, 0, Math.PI * 2); x.fill(); }
          const toS = (wx, wy) => [(wx - camX) * S, gy - (wy - camY) * S];
          x.fillStyle = '#c8a27a'; x.fillRect(0, gy + camY * S, Wp, Hp); x.fillStyle = '#a6e8b0'; x.fillRect(0, gy + camY * S, Wp, 6);
          cells.forEach((c, k) => { if (c === 'c' && got.has(k)) return; const [cx, cy] = k.split(',').map(Number); const [sx, sy] = toS(cx, cy + 1); if (sx < -S || sx > Wp || sy < -S || sy > Hp) return; drawCell2(x, c, sx, sy, S, now); });
          Object.keys(NETR.peers).forEach((k) => { const q = NETR.peers[k]; q.x += (q.tx - q.x) * 0.3; q.y += (q.ty - q.y) * 0.3; const [sx, sy] = toS(q.x, q.y); x.globalAlpha = 0.85; drawCapy2(x, x, sx, sy, S, q.f, '#b88a5c'); x.globalAlpha = 1; nameTag(x, q.tag, sx, sy - S * 0.9, q.admin); if (q.msgAt && now - q.msgAt < 5000) bubble2(x, q.msg, sx, sy - S * 0.9 - 20); });
          const [px, py] = toS(P.x, P.y); if (!(inv > 0 && Math.floor(now / 90) % 2)) drawCapy2(x, x, px, py, S, P.f); nameTag(x, myTag, px, py - S * 0.9, iAmAdmin);
          if (me.mt && Date.now() - me.mt < 5000) bubble2(x, me.msg, px, py - S * 0.9 - 20);
          sendPres({ x: Math.round(P.x * 100) / 100, y: Math.round(P.y * 100) / 100, f: P.f });
        };
        raf = requestAnimationFrame(loop);
        disp.push(() => { run = false; cancelAnimationFrame(raf); });
      }

      function play3d() {
        const loading = el('div', 'position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:20px;font-weight:700', L('Đang mở 3D…', 'Loading 3D…'), stage);
        let run = true; disp.push(() => { run = false; });
        needThree(() => {
          if (!run || !alive) return; loading.remove();
          const W = make3d(stage, disp), T = W.T;
          const meshes = new Map(); cells.forEach((c, k) => { if (c === 's') return; const [X, Y, Z] = k.split(',').map(Number); const m = W.cellMesh(c, X, Y, Z); W.s.add(m); meshes.set(k, m); });
          const sp0 = spawn ? [spawn[0] + 0.5, spawn[1], spawn[2] + 0.5] : [2.5, 0, 2.5];
          const P = { x: sp0[0], y: sp0[1], z: sp0[2], vy: 0, on: false, ry: 0 };
          const pm = W.capyModel('#c98a5a', '#ff5a7a'); W.s.add(pm);
          const tag = W.label(myTag, iAmAdmin ? '#ffe08a' : '#ffffff', '#3b2a52'); tag.position.y = 1.35; pm.add(tag);
          let myBub = null, myBubK = '';
          const respawn = () => { P.x = sp0[0]; P.y = sp0[1]; P.z = sp0[2]; P.vy = 0; };
          const R = 0.33, HH = 0.85;
          const solid = (i, j, k) => { if (j < 0) return j === -1 && i >= 0 && i < N3 && k >= 0 && k < N3; return isSolid(cells.get(i + ',' + j + ',' + k)); };
          const hitBox = (x0, y0, z0) => { for (let i = Math.floor(x0 - R); i <= Math.floor(x0 + R - 1e-6); i++) for (let j = Math.floor(y0); j <= Math.floor(y0 + HH - 1e-6); j++) for (let k = Math.floor(z0 - R); k <= Math.floor(z0 + R - 1e-6); k++) if (solid(i, j, k)) return [i, j, k]; return null; };
          const o = { yaw: Math.atan2(-(N3 / 2 - P.x), -(N3 / 2 - P.z)) || 0.6, pitch: 0.55, dist: 9, min: 4, max: 24 }; P.ry = o.yaw + Math.PI; orbit(W.ren.domElement, o);
          let last = performance.now(), raf = 0;
          const loop = (now) => {
            if (!run) return; raf = requestAnimationFrame(loop); W.fit();
            const dt = Math.min(0.05, (now - last) / 1000); last = now; if (!done) tick(now); if (inv > 0) inv -= dt;
            if (!done) {
              let mx = jx, mz = jz; if (keys['arrowleft'] || keys['a']) mx -= 1; if (keys['arrowright'] || keys['d']) mx += 1; if (keys['arrowup'] || keys['w']) mz -= 1; if (keys['arrowdown'] || keys['s']) mz += 1;
              const fx = -Math.sin(o.yaw), fz = -Math.cos(o.yaw), rx = Math.cos(o.yaw), rz = -Math.sin(o.yaw);
              let wx = rx * mx - fx * mz, wz = rz * mx - fz * mz; const ml = Math.hypot(wx, wz); if (ml > 1) { wx /= ml; wz /= ml; }
              const sp = 5;
              if (ml > 0.05) P.ry = Math.atan2(wx, wz);
              let nx = P.x + wx * sp * dt; if (hitBox(nx, P.y + 0.01, P.z)) nx = P.x; P.x = nx;
              let nz = P.z + wz * sp * dt; if (hitBox(P.x, P.y + 0.01, nz)) nz = P.z; P.z = nz;
              if ((jumpReq || keys[' ']) && P.on) { P.vy = 8.5; P.on = false; sfx('ui'); } jumpReq = false;
              P.vy = Math.max(-25, P.vy - 24 * dt);
              const ny = P.y + P.vy * dt; const hb = hitBox(P.x, ny, P.z); P.on = false;
              if (hb) { if (P.vy <= 0) { P.y = hb[1] + 1; const c = cells.get(hb[0] + ',' + hb[1] + ',' + hb[2]); if (c === 'p') { P.vy = 13; sfx('grow'); } else { P.vy = 0; P.on = true; } } else { P.y = hb[1] - HH - 0.001; P.vy = 0; } } else P.y = ny;
              if (P.y < -8) hurt(respawn);
              for (let i = Math.floor(P.x - R); i <= Math.floor(P.x + R); i++) for (let j = Math.floor(P.y - 0.05); j <= Math.floor(P.y + HH); j++) for (let k = Math.floor(P.z - R); k <= Math.floor(P.z + R); k++) {
                const key = i + ',' + j + ',' + k, c = cells.get(key); if (!c) continue;
                if (c === 'h') hurt(respawn); else if (c === 'c' && !got.has(key)) { got.add(key); coins++; hudUp(); sfx('coin'); const m = meshes.get(key); if (m) m.visible = false; } else if (c === 'g' && !done) endScreen(true);
              }
            }
            pm.position.set(P.x, P.y, P.z); pm.rotation.y = P.ry; pm.visible = !(inv > 0 && Math.floor(now / 90) % 2);
            meshes.forEach((m) => { if (m.userData.spin) m.userData.spin.rotation.y += dt * 2.5; });
            // my chat bubble
            const bk = me.mt && Date.now() - me.mt < 5000 ? me.msg + me.mt : '';
            if (bk !== myBubK) { myBubK = bk; if (myBub) { pm.remove(myBub); myBub = null; } if (bk) { myBub = W.label('💬 ' + me.msg, '#ffffff', '#3b2a52'); myBub.position.y = 1.95; pm.add(myBub); } }
            // friends
            Object.keys(NETR.peers).forEach((k) => { const q = NETR.peers[k];
              if (!q.m) { q.m = W.capyModel('#b88a5c', '#5fb8e8'); W.s.add(q.m); q.lb = null; q.lbt = ''; q.drop = () => W.s.remove(q.m); }
              q.x += (q.tx - q.x) * 0.3; q.y += (q.ty - q.y) * 0.3; q.z += (q.tz - q.z) * 0.3; q.m.position.set(q.x, q.y, q.z); q.m.rotation.y = q.ry;
              if (q.lbt !== q.tag) { if (q.lb) q.m.remove(q.lb); q.lb = W.label(q.tag, q.admin ? '#ffe08a' : '#ffffff', '#3b2a52'); q.lb.position.y = 1.35; q.m.add(q.lb); q.lbt = q.tag; }
              const qb = q.msgAt && now - q.msgAt < 5000 ? q.mk : ''; if (qb !== q.bk) { q.bk = qb; if (q.bub) { q.m.remove(q.bub); q.bub = null; } if (qb) { q.bub = W.label('💬 ' + q.msg, '#ffffff', '#3b2a52'); q.bub.position.y = 1.95; q.m.add(q.bub); } }
            });
            const c = new T.Vector3(P.x, P.y + 0.8, P.z); W.cam.position.set(c.x + Math.sin(o.yaw) * Math.cos(o.pitch) * o.dist, c.y + Math.sin(o.pitch) * o.dist, c.z + Math.cos(o.yaw) * Math.cos(o.pitch) * o.dist); W.cam.lookAt(c);
            W.ren.render(W.s, W.cam);
            sendPres({ x: Math.round(P.x * 100) / 100, y: Math.round(P.y * 100) / 100, z: Math.round(P.z * 100) / 100, ry: Math.round(P.ry * 100) / 100 });
          };
          raf = requestAnimationFrame(loop); disp.push(() => cancelAnimationFrame(raf));
        });
      }
      return { dispose: () => disp.forEach((f) => { try { f(); } catch (e) {} }) };
    };

    app.__st = { botSchedule, genBotGame, show, home, browse, create, editor, play, gamePage, SAMPLES, cur: () => cur, toCells, newCells, myId: () => myId };
    show(home);
  };
  this.openMukbang = () => { this.ensureAudio(); this.sfx('uiOpen'); if (this.mk.view !== 'table' && !this.mk.jelly && !this.mk.tea && !this.mk.work) this.mk.view = 'table'; this.mk.msg = ''; this.setState({ screen: 'mukbang' }); };
  this.closeMukbang = () => { clearInterval(this.mkFridgeT); clearInterval(this.mkBoilT); if (this.mk.work && this.mk.work.boiling) { this.mk.work.boiling = false; } clearTimeout(this.mkShopT); if (this.mk.eat && this.mk.eat.live) { if (this.mk.eat.mart) { this.mk.eat.plates.forEach((x) => { if (x.id && x.done < x.bites) this.mk.pantry.unshift(x.id); }); this.mk.eat.mart = false; this.mkSave(); } this.mk.eat.plates = []; this.mk.eat.live = false; } if (this.mk.shop && this.mk.shop.thanks) this.mk.pantry = this.mk.shop.items.concat(this.mk.pantry); this.mk.shop = null; this.mk.cart = []; this.mk.cartTag = []; this.mkLiveStop(); this.mk.jelly = null; this.mk.view = 'table'; this.setState({ screen: 'games' }); };
  this.mkGo = (v) => () => { this.ensureAudio(); this.sfx('ui'); this.mk.view = v; this.mk.msg = ''; if (v === 'market') { this.mk.cart = []; this.mk.cartTag = []; this.mk.shop = this.mkShopNew(); } this.mkRender(); };
  this.mkToTable = this.mkGo('table'); this.mkToMarket = this.mkGo('market'); this.mkToSell = this.mkGo('sell');
}
