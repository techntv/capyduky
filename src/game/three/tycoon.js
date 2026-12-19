// Capy Tycoon (3D shop builder): machines, shirts, rebirth themes, computer players and visits.
import threeUrl from 'three/build/three.min.js?url';
import { SHIRTS, THEMES } from './tycoon-data.js';

export function installTycoon() {
  this.openTycoon = (opts) => {
    const VIS = opts && opts.visit && (/^[a-z0-9]{10}$/.test(String(opts.visit.id || '')) || /^bot[01]$/.test(String(opts.visit.id || ''))) ? opts.visit : null;
    const app = this; try { app.ensureAudio(); app.sfx('uiOpen'); } catch (e) {}
    if (document.getElementById('capy-ty')) return;
    const L = (vi, en) => app.L(vi, en);
    const SKEY = 'capyDuKy.tycoon';
    const ITEMS = [
      { id: 'm1', vi: 'Máy Trà Sữa', en: 'Milk Tea Machine', price: 0, kind: 'mac', x: -10.5, col: '#ffb3cf', tea: '#e8c8a8', val: 5, sec: 2.2 },
      { id: 'm2', vi: 'Máy Khoai Môn', en: 'Taro Machine', price: 50, kind: 'mac', x: -7.5, col: '#c9a2ff', tea: '#c9a2ff', val: 8, sec: 2.4 },
      { id: 'gate', vi: 'Cổng Topping x2', en: 'Topping Gate x2', price: 150, kind: 'gate' },
      { id: 'm3', vi: 'Máy Xoài', en: 'Mango Machine', price: 300, kind: 'mac', x: -4.5, col: '#ffd36e', tea: '#ffd36e', val: 12, sec: 2.6 },
      { id: 'cash', vi: 'Capy Thu Ngân', en: 'Capy Cashier', price: 500, kind: 'cashier', bonus: 0.15 },
      { id: 'tables', vi: 'Bàn ghế khách', en: 'Guest Tables', price: 700, kind: 'tables', bonus: 0.1 },
      { id: 'm4', vi: 'Máy Đường Đen', en: 'Brown Sugar Machine', price: 1200, kind: 'mac', x: -1.5, col: '#b07a4a', tea: '#b88a5c', val: 18, sec: 2.8 },
      { id: 'fast', vi: 'Băng chuyền nhanh', en: 'Fast Conveyor', price: 2000, kind: 'fast' },
      { id: 'm5', vi: 'Máy Matcha', en: 'Matcha Machine', price: 3500, kind: 'mac', x: 4.5, col: '#9ad27a', tea: '#b5e08f', val: 45, sec: 3 },
      { id: 'deco', vi: 'Vườn hoa', en: 'Flower Garden', price: 5000, kind: 'deco', bonus: 0.1 },
      { id: 'm6', vi: 'Máy Cầu Vồng', en: 'Rainbow Machine', price: 8000, kind: 'mac', x: 7.5, col: '#ff9bb8', tea: 'rainbow', val: 90, sec: 3.2 },
      { id: 'sign', vi: 'Bảng hiệu sao', en: 'Star Sign', price: 12000, kind: 'sign', bonus: 0.2 }
    ];
    const SPOTS = [[-10.5, 1.5], [-6, 1.5], [-1.5, 1.5], [-10.5, 6.5], [-6, 6.5], [-1.5, 6.5]];
    const PATS = {};
    const drawPat = (key) => {
      if (PATS[key]) return PATS[key];
      const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d');
      const fill = (col) => { g.fillStyle = col; g.fillRect(0, 0, 64, 64); };
      const dot = (x, y, r, col) => { g.fillStyle = col; g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill(); };
      if (key === 'plain') { fill('#8fd0ff'); g.fillStyle = '#6fb6ea'; g.fillRect(0, 0, 64, 6); }
      else if (key === 'pink') { fill('#ff9bb8'); g.fillStyle = '#ffc6d6'; g.fillRect(0, 0, 64, 6); dot(32, 34, 7, '#ff6b8a'); dot(27, 30, 4, '#ff6b8a'); dot(37, 30, 4, '#ff6b8a'); }
      else if (key === 'dots') { fill('#ffffff'); for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) dot(8 + x * 16 + (y % 2) * 8, 8 + y * 16, 4.5, ['#ff6b8a', '#5fb8e8', '#ffd36e', '#7ed08a'][(x + y) % 4]); }
      else if (key === 'flower') { fill('#3cc3b5'); const fl = (x, y, col) => { for (let k = 0; k < 5; k++) { const a = k * 1.2566; dot(x + Math.cos(a) * 5, y + Math.sin(a) * 5, 3.6, col); } dot(x, y, 2.6, '#ffe14a'); };
        fl(14, 14, '#ff9bb8'); fl(46, 20, '#ffffff'); fl(28, 44, '#ff6b8a'); fl(54, 52, '#ffd36e'); fl(6, 50, '#ffffff'); g.fillStyle = '#2b8f66'; g.fillRect(30, 18, 8, 3); g.fillRect(40, 40, 8, 3); }
      else if (key === 'stripe') { fill('#ffffff'); g.fillStyle = '#ff5a7a'; for (let i = 0; i < 64; i += 16) g.fillRect(i, 0, 8, 64); }
      else if (key === 'rainbow') { ['#ff6b8a', '#ffad42', '#ffe14a', '#7ed08a', '#5fb8e8', '#b48cff'].forEach((col, i) => { g.fillStyle = col; g.fillRect(0, Math.floor(i * 64 / 6), 64, 11); }); }
      else if (key === 'star') { fill('#3b4f9a'); const st = (x, y) => { g.fillStyle = '#ffe14a'; g.beginPath(); for (let k = 0; k < 10; k++) { const r = k % 2 ? 2.5 : 6, a = k * Math.PI / 5 - Math.PI / 2; g.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); } g.fill(); }; st(16, 16); st(48, 28); st(24, 48); st(54, 56); }
      PATS[key] = c; return c;
    };
    let sv = { cash: 0, vault: 0, owned: [], reb: 0, shirts: [], wear: '' };
    try { const o = JSON.parse(window.localStorage.getItem(SKEY) || 'null'); if (o && typeof o === 'object') sv = Object.assign(sv, o); } catch (e) {}
    if (!Array.isArray(sv.owned)) sv.owned = []; if (!Array.isArray(sv.shirts)) sv.shirts = [];
    const own = sv;
    // computer players: 2 bots with their own shops, kept on this device and simulated while you are away
    const BKEY = 'capyDuKy.tyBots';
    const BOTN = ['Bông', 'Mochi', 'Đậu Đỏ', 'Sữa Chua', 'Bánh Bao', 'Kẹo Dẻo', 'Trà Đá', 'Xíu Mại', 'Su Kem', 'Bơ Sữa'];
    let botRecs = []; try { botRecs = JSON.parse(window.localStorage.getItem(BKEY) || '[]') || []; } catch (e) {}
    if (!Array.isArray(botRecs) || botRecs.length !== 2) { const pool = BOTN.slice(); botRecs = [0, 1].map(() => { const n = pool.splice(Math.floor(Math.random() * pool.length), 1)[0]; const k = 1 + Math.floor(Math.random() * 4); return { n, reb: 0, owned: ITEMS.slice(0, k).map((x) => x.id), cash: Math.floor(Math.random() * 200), vault: 0, total: 0, t: Date.now(), ct: 0, sk: ['plain', 'pink', 'dots', 'flower', 'stripe', 'star'][Math.floor(Math.random() * 6)] }; }); }
    botRecs.forEach((r) => { r.n = String(r.n || 'Capy').slice(0, 12); r.shirts = []; r.wear = ''; if (!Array.isArray(r.owned)) r.owned = []; ['cash', 'vault', 'total', 'reb', 'ct'].forEach((k) => { r[k] = Math.max(0, +r[k] || 0); }); if (!r.t) r.t = Date.now(); });
    const BASE = { m1: [5, 2.2, 1], m2: [8, 2.4, 1], m3: [12, 2.6, 1], m4: [18, 2.8, 1], m5: [45, 3, 0], m6: [90, 3.2, 0] }, BON = { cash: 0.15, tables: 0.1, deco: 0.1, sign: 0.2 };
    const botRate = (r) => { const has = (id) => r.owned.indexOf(id) >= 0; let v = 0, m = 1; Object.keys(BASE).forEach((id) => { if (has(id)) { const b = BASE[id]; v += b[0] * (b[2] && has('gate') ? 2 : 1) / b[1]; } }); Object.keys(BON).forEach((id) => { if (has(id)) m += BON[id]; }); return v * m * (1 + r.reb); };
    const botStep = (r) => { const nx = ITEMS.find((x) => r.owned.indexOf(x.id) < 0); if (nx) { if (r.cash >= nx.price) { r.cash -= nx.price; r.owned.push(nx.id); return true; } } else if (r.cash >= 20000 * (1 + r.reb)) { r.reb += 1; r.cash = 0; r.vault = 0; r.owned = ['m1']; return true; } return false; };
    const simBot = (r, secs) => { secs = Math.min(secs, 3 * 3600); if (!(secs > 0)) return; const step = Math.max(1, secs / 3000); for (let tt = 0; tt < secs; tt += step) { const inc = botRate(r) * step * 0.35; r.vault += inc; r.total += inc; r.ct += step; if (r.ct >= 35) { r.ct = 0; r.cash += Math.round(r.vault); r.vault = 0; } let g = 0; while (botStep(r) && g++ < 20); } r.vault = Math.round(r.vault); r.total = Math.round(r.total); r.cash = Math.round(r.cash); };
    const saveBots = () => { try { window.localStorage.setItem(BKEY, JSON.stringify(botRecs.map((r) => ({ n: r.n, reb: r.reb, owned: r.owned, cash: Math.round(r.cash), vault: Math.round(r.vault), total: Math.round(r.total), t: r.t, ct: r.ct, sk: r.sk })))); } catch (e) {} };
    const VBOT = VIS && /^bot[01]$/.test(VIS.id) ? +VIS.id.slice(3) : -1;
    botRecs.forEach((r) => { simBot(r, (Date.now() - r.t) / 1000); r.t = Date.now(); }); saveBots();
    if (VBOT >= 0) sv = botRecs[VBOT];
    else if (VIS) { const d = VIS.data || {}; sv = { cash: 0, vault: 0, reb: Math.max(0, Math.min(999, parseInt(d.reb, 10) || 0)), owned: (Array.isArray(d.owned) ? d.owned : []).filter((x) => typeof x === 'string').slice(0, 20), shirts: [], wear: '' }; }
    const TH = THEMES[(sv.reb || 0) % THEMES.length], NEXT = THEMES[((sv.reb || 0) + 1) % THEMES.length];
    ['m1', 'm2', 'm3', 'm4', 'm5', 'm6'].forEach((id, k) => { const it = ITEMS.find((x) => x.id === id); const m = TH.m[k]; it.vi = m[0]; it.en = m[1]; it.col = m[2]; it.tea = m[3]; });
    { const gi = ITEMS.find((x) => x.id === 'gate'); gi.vi = TH.gate[0]; gi.en = TH.gate[1]; }
    const save = () => { try { window.localStorage.setItem(SKEY, JSON.stringify(own)); } catch (e) {} };
    const fmt = (n) => Math.floor(n).toLocaleString('vi-VN');
    const owns = (id) => sv.owned.indexOf(id) >= 0;
    const mult = () => { let b = 1; ITEMS.forEach((it) => { if (it.bonus && owns(it.id)) b += it.bonus; }); const sh = SHIRTS.find((x) => x.id === sv.wear && sv.shirts.indexOf(x.id) >= 0); return b * (1 + sv.reb) * (sh ? sh.x : 1); };

    const ov = document.createElement('div'); ov.id = 'capy-ty';
    ov.style.cssText = 'position:fixed;inset:0;z-index:99999;background:#bfe6ff;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none;font-family:"Trebuchet MS",sans-serif';
    const css = document.createElement('style');
    css.textContent = '#capy-ty .ty-c{background:#fff;border:3px solid #3b2a52;border-radius:12px;padding:3px 10px;font-weight:700;color:#3b2a52;font-size:18px;box-shadow:0 3px 0 #3b2a52;white-space:nowrap}' +
      '#capy-ty button.ty-c{cursor:pointer;font-family:inherit}#capy-ty .ty-hud{position:absolute;left:10px;top:10px;right:10px;display:flex;gap:8px;flex-wrap:wrap;align-items:center;pointer-events:none}#capy-ty .ty-hud button{pointer-events:auto}' +
      '#capy-ty .ty-joy{position:absolute;left:22px;bottom:22px;width:120px;height:120px;border-radius:50%;background:rgba(255,255,255,.45);border:3px solid rgba(59,42,82,.5);touch-action:none}' +
      '#capy-ty .ty-joy i{position:absolute;left:38px;top:38px;width:44px;height:44px;border-radius:50%;background:#fff;border:3px solid #3b2a52;pointer-events:none}' +
      '#capy-ty .ty-jump{position:absolute;right:24px;bottom:30px;width:92px;height:92px;border-radius:50%;background:#ffad42;border:4px solid #3b2a52;color:#3b2a52;font-weight:800;font-size:19px;box-shadow:0 5px 0 #3b2a52;touch-action:none;font-family:inherit}' +
      '#capy-ty .ty-toast{position:absolute;left:50%;bottom:26px;transform:translateX(-50%);background:#7ed08a;color:#fff;border-color:#2f6b3a;font-size:18px;transition:opacity .3s;pointer-events:none}' +
      '#capy-ty .ty-load{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:24px;font-weight:700;color:#3b2a52}' +
      '#capy-ty .ty-help{position:absolute;left:50%;top:58px;transform:translateX(-50%);font-size:15px;white-space:normal;text-align:center;max-width:86%;background:rgba(255,255,255,.85);pointer-events:none}';
    ov.appendChild(css);
    const hud = document.createElement('div'); hud.className = 'ty-hud';
    hud.innerHTML = '<button class="ty-c ty-back" type="button" style="background:#e8deff">' + L('← Quay lại', '← Back') + '</button>' +
      '<span class="ty-c ty-cash" style="font-size:22px;background:#fff6c9"></span><span class="ty-c ty-rate" style="background:#d9ffe0;color:#1f7a3a"></span>' +
      '<span class="ty-c ty-reb" style="background:#ffd1e6"></span><span class="ty-c ty-shx" style="background:#e0f2ff"></span><span style="flex:1"></span>' +
      '<span class="ty-c ty-ppl" style="background:#e8deff;display:none"></span><span class="ty-c ty-vis" style="background:#fff0c4;display:none"></span>' +
      '<button class="ty-c ty-home" type="button" style="background:#ffd36e;display:none">↩ ' + L('Về tiệm mình', 'My shop') + '</button>' +
      '<button class="ty-c ty-net" type="button" style="background:#d9ffe0">🌐 Online</button>' +
      '<button class="ty-c ty-wd" type="button" style="background:#c9f0ff">👕 ' + L('Tủ đồ', 'Wardrobe') + '</button>' +
      '<button class="ty-c ty-rbb" type="button" style="background:#ff7aa8;color:#fff;display:none">🌸 Rebirth</button>';
    ov.appendChild(hud);
    const help = document.createElement('div'); help.className = 'ty-c ty-help';
    help.textContent = L('Đi lên nút tròn để mua · Đứng lên ô vàng để thu tiền · Kéo màn hình để xoay nhìn', 'Step on round pads to buy · Stand on the gold pad to collect · Drag the screen to look around');
    ov.appendChild(help);
    const joy = document.createElement('div'); joy.className = 'ty-joy'; joy.innerHTML = '<i></i>'; ov.appendChild(joy);
    const jb = document.createElement('button'); jb.type = 'button'; jb.className = 'ty-jump'; jb.textContent = L('NHẢY', 'JUMP'); ov.appendChild(jb);
    const toast = document.createElement('div'); toast.className = 'ty-c ty-toast'; toast.style.opacity = '0'; ov.appendChild(toast);
    const load = document.createElement('div'); load.className = 'ty-load'; load.textContent = L('Đang mở tiệm trà sữa…', 'Opening the tea shop…'); ov.appendChild(load);
    document.body.appendChild(ov);
    const $ = (s) => ov.querySelector(s);
    let toastT = 0;
    const say = (t, bad) => { toast.textContent = t; toast.style.background = bad ? '#ff8fae' : '#7ed08a'; toast.style.borderColor = bad ? '#b03a5e' : '#2f6b3a'; toast.style.opacity = '1'; toastT = 2.2; };

    let alive = true, raf = 0, ren = null;
    const keys = {};
    const kd = (e) => { keys[e.key.toLowerCase()] = true; if (e.key === ' ' || e.key.indexOf('Arrow') === 0) e.preventDefault(); };
    const ku = (e) => { keys[e.key.toLowerCase()] = false; };
    window.addEventListener('keydown', kd); window.addEventListener('keyup', ku);
    let netClose = () => {};
    const close = (silent) => {
      if (!alive) return; try { netClose(); } catch (e) {} alive = false; save(); cancelAnimationFrame(raf);
      window.removeEventListener('keydown', kd); window.removeEventListener('keyup', ku); window.removeEventListener('resize', onRes);
      try { if (ren) { ren.dispose(); ren.forceContextLoss && ren.forceContextLoss(); } } catch (e) {}
      ov.remove(); if (silent !== true) { try { app.sfx('uiBack'); } catch (e) {} }
    };
    $('.ty-back').onclick = () => close();
    let onRes = () => {};
    const start = () => { if (!alive) return; try { build(); } catch (e) { load.textContent = L('Không mở được game 3D 😢', 'Could not start the 3D game 😢'); console.error(e); } };
    if (window.THREE) start();
    else {
      const sc = document.createElement('script'); sc.src = threeUrl;
      sc.onload = start; sc.onerror = () => { load.textContent = L('Không tải được 3D, kiểm tra mạng nhé', 'Could not load 3D, check your connection'); };
      document.head.appendChild(sc);
    }

    function build() {
      const T = window.THREE;
      const W = () => ov.clientWidth || window.innerWidth, H = () => ov.clientHeight || window.innerHeight;
      ren = new T.WebGLRenderer({ antialias: true });
      ren.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2)); ren.setSize(W(), H(), false); ren.shadowMap.enabled = true;
      const NEWCM = parseInt(T.REVISION, 10) >= 152;
      ren.domElement.style.cssText = 'position:absolute;left:0;top:0;width:100%;height:100%;display:block';
      ov.insertBefore(ren.domElement, css.nextSibling); load.remove();
      const s = new T.Scene(); s.background = new T.Color('#bfe6ff'); s.fog = new T.Fog('#d8f0ff', 60, 140);
      const cam = new T.PerspectiveCamera(50, W() / H(), 0.1, 300);
      let sw = 0, sh = 0; onRes = () => { const w = W(), h = H(); if (!w || !h) return; sw = w; sh = h; ren.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); if (typeof fitCam === 'function') fitCam(); };
      window.addEventListener('resize', onRes);
      s.add(new T.HemisphereLight('#ffffff', '#d9c4cf', NEWCM ? 0.75 : 0.6));
      const sun = new T.DirectionalLight('#fff4e0', NEWCM ? 0.8 : 0.55); sun.position.set(-15, 30, 20); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
      Object.assign(sun.shadow.camera, { left: -22, right: 22, top: 22, bottom: -22 }); s.add(sun);
      const mats = {};
      const M = (c) => mats[c] || (mats[c] = new T.MeshLambertMaterial({ color: c }));
      const box = (w, h, d, c, x, y, z, p) => { const m = new T.Mesh(new T.BoxGeometry(w, h, d), M(c)); m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; (p || s).add(m); return m; };
      const cyl = (rt, rb, h, c, x, y, z, p) => { const m = new T.Mesh(new T.CylinderGeometry(rt, rb, h, 18), M(c)); m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; (p || s).add(m); return m; };
      const tex = (cv) => { const t = new T.CanvasTexture(cv); if (NEWCM && T.SRGBColorSpace) t.colorSpace = T.SRGBColorSpace; return t; };
      const label = (txt, x, y, z, bg, fg, sc, p) => {
        const c = document.createElement('canvas'); c.width = 1024; c.height = 256; const g = c.getContext('2d'); g.scale(2, 2);
        const sp = new T.Sprite(new T.SpriteMaterial({ map: tex(c), depthTest: false, transparent: true }));
        const LS = W() / H() < 1 ? 1.35 : 1; sp.renderOrder = 9; sp.position.set(x, y, z); sp.scale.set(5 * (sc || 1) * LS, 1.25 * (sc || 1) * LS, 1); (p || s).add(sp);
        sp.userData.set = (t2, b2, f2) => { g.clearRect(0, 0, 512, 128); g.fillStyle = b2 || bg; g.strokeStyle = '#3b2a52'; g.lineWidth = 10; g.beginPath();
          if (g.roundRect) g.roundRect(6, 6, 500, 116, 30); else g.rect(6, 6, 500, 116); g.fill(); g.stroke();
          g.fillStyle = f2 || fg; g.font = 'bold 50px Trebuchet MS, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t2, 256, 66); sp.material.map.needsUpdate = true; };
        sp.userData.set(txt); return sp;
      };
      // world
      const gr = new T.Mesh(new T.PlaneGeometry(400, 400), M('#9fe0a8')); gr.rotation.x = -Math.PI / 2; gr.receiveShadow = true; s.add(gr);
      box(30, 0.3, 26, '#ead6c2', 0, 0.15, 0);
      for (let i = 0; i < 15; i++) for (let j = 0; j < 13; j++) if ((i + j) % 2) box(2, 0.04, 2, TH.tile, -14 + i * 2, 0.34, -12 + j * 2);
      for (let i = -15; i <= 15; i += 1.5) { box(0.4, 1, 0.4, '#ffffff', i, 0.8, -13); if (i < 10 || i > 14.9) box(0.4, 1, 0.4, '#ffffff', i, 0.8, 13); }
      box(0.6, 3.2, 0.6, '#ff9bb8', 9.9, 1.6, 13); box(0.6, 3.2, 0.6, '#ff9bb8', 15, 1.6, 13); box(5.7, 0.6, 0.7, '#ff7aa8', 12.45, 3.3, 13);
      label(L('🧋 Lối vào', '🧋 Entrance'), 12.45, 4.4, 13, '#ffffff', '#d9467a', 0.6);
      for (let j = -13; j <= 13; j += 1.5) { box(0.4, 1, 0.4, '#ffffff', -15, 0.8, j); box(0.4, 1, 0.4, '#ffffff', 15, 0.8, j); }
      box(30, 0.2, 0.2, '#ff9bb8', 0, 1.2, -13); box(25, 0.2, 0.2, '#ff9bb8', -2.5, 1.2, 13); box(0.2, 0.2, 26, '#ff9bb8', -15, 1.2, 0); box(0.2, 0.2, 26, '#ff9bb8', 15, 1.2, 0);
      box(24, 6, 0.6, TH.wall, -1, 3, -11); box(24, 0.6, 0.8, TH.trim, -1, 6.2, -11);
      for (let i = 0; i < 12; i++) box(2, 0.8, 1.6, i % 2 ? TH.aw[1] : TH.aw[0], -12 + i * 2 + 1, 6.8, -10.4).rotation.x = 0.35;
      label(TH.sign, -1, 8.6, -10.6, '#fff6c9', '#d9467a', 1.6);
      const CY = 1.2, X0 = -12, X1 = 10, GX = 1.5;
      box(X1 - X0, 0.6, 2, '#5a5f73', (X0 + X1) / 2, CY - 0.3, -5.5);
      const slats = []; for (let i = 0; i < 22; i++) slats.push(box(0.9, 0.08, 2.05, i % 2 ? '#3d4150' : '#6c7186', X0 + 0.5 + i, CY + 0.02, -5.5));
      box(X1 - X0, 0.3, 0.2, '#ffd36e', (X0 + X1) / 2, CY + 0.2, -6.55); box(X1 - X0, 0.3, 0.2, '#ffd36e', (X0 + X1) / 2, CY + 0.2, -4.45);
      for (let i = X0 + 1; i <= X1; i += 3) { box(0.3, CY - 0.6, 0.3, '#5a5f73', i, (CY - 0.6) / 2, -6.3); box(0.3, CY - 0.6, 0.3, '#5a5f73', i, (CY - 0.6) / 2, -4.7); }
      // counter
      box(4, 2, 4.5, '#ff9bb8', 12, 1, -5.5); box(4.4, 0.3, 4.9, '#ffffff', 12, 2.1, -5.5); box(2, 0.4, 1.2, '#3b2a52', 12, 2.45, -4.6);
      label(L('QUẦY BÁN', 'COUNTER'), 12, 4.3, -5.5, '#fff6c9', '#d9467a', 0.8);
      // collect pad
      const CP = { x: 7, z: 0.5 };
      cyl(1.4, 1.4, 0.25, '#ffd23f', CP.x, 0.45, CP.z); cyl(1.1, 1.1, 0.1, '#fff3b0', CP.x, 0.6, CP.z);
      const vaultLbl = label('', CP.x, 2.7, CP.z, '#fff6c9', '#b07800', 1);
      // capy builder
      const shirtMats = {};
      const shirtMat = (k) => shirtMats[k] || (shirtMats[k] = (() => { const tx = tex(drawPat(k)); tx.magFilter = T.NearestFilter; return new T.MeshLambertMaterial({ map: tx }); })());
      const addShirt = (g, k) => { const m = new T.Mesh(new T.BoxGeometry(1.72, 1.0, 1.7), shirtMat(k)); m.position.set(0, 1.0, 0.12); m.castShadow = true; g.add(m); return m; };
      const capy = (body, hat, apron, shirt) => {
        const g = new T.Group(); const add = (w, h, d, c, X, Y, Z) => { const m = new T.Mesh(new T.BoxGeometry(w, h, d), M(c)); m.position.set(X, Y, Z); m.castShadow = true; g.add(m); };
        add(1.6, 1.1, 2, body, 0, 0.95, 0); add(1.3, 1.1, 1.2, body, 0, 1.6, 1.1); add(0.9, 0.6, 0.5, '#e8b48a', 0, 1.4, 1.75);
        add(0.18, 0.18, 0.05, '#2b2340', -0.35, 1.85, 1.71); add(0.18, 0.18, 0.05, '#2b2340', 0.35, 1.85, 1.71);
        add(0.25, 0.25, 0.25, '#7a4a2a', -0.45, 2.25, 0.9); add(0.25, 0.25, 0.25, '#7a4a2a', 0.45, 2.25, 0.9);
        add(0.2, 0.1, 0.05, '#ff8fae', -0.5, 1.6, 1.73); add(0.2, 0.1, 0.05, '#ff8fae', 0.5, 1.6, 1.73);
        [[-0.5, 0.2, 0.6], [0.5, 0.2, 0.6], [-0.5, 0.2, -0.6], [0.5, 0.2, -0.6]].forEach((l) => add(0.4, 0.5, 0.4, '#7a4a2a', l[0], l[1], l[2]));
        if (apron) { add(1.62, 0.8, 0.3, apron, 0, 0.95, 1.0); g.userData.apron = g.children[g.children.length - 1]; }
        if (shirt) g.userData.shirt = addShirt(g, shirt);
        if (hat) { add(1.35, 0.35, 1.25, hat, 0, 2.3, 1.05); add(1.35, 0.12, 0.5, hat, 0, 2.15, 1.8); }
        s.add(g); return g;
      };
      const pl = capy('#c98a5a', '#ff5a7a', '#ffffff'); pl.position.set(-4, 0.3, 4); pl.rotation.y = 0;
      const wearShirt = () => { if (pl.userData.shirt) { pl.remove(pl.userData.shirt); pl.userData.shirt = null; } const k = own.shirts.indexOf(own.wear) >= 0 ? own.wear : ''; if (pl.userData.apron) pl.userData.apron.visible = !k; if (k) pl.userData.shirt = addShirt(pl, k); };
      wearShirt();
      let vy = 0, onG = true;
      // customers: walk in through the entrance, queue, buy, walk out
      const QS = [[12.5, -1.4], [12.5, 1.4], [12.5, 4.2]];
      const BODY = ['#d9a066', '#c08050', '#a8744a', '#c98a5a', '#b88a5c', '#e0b080'], HATS = ['#5fb8e8', '#ffd36e', '#b48cff', '#7ed08a', '#ff9bb8', '#ffad42', null];
      const queue = [], walkers = []; let spawnT = 0;
      const newCust = (instant) => {
        const pick = (a) => a[Math.floor(Math.random() * a.length)]; const r = Math.random();
        const SK = ['plain', 'pink', 'dots', 'flower', 'stripe', 'rainbow', 'star'];
        const hat = r < 0.25 ? null : r < 0.45 ? pick(HATS.filter(Boolean)) : r < 0.7 ? null : pick(HATS);
        const shirt = r < 0.45 ? null : pick(SK);
        const g = capy(pick(BODY), hat, null, shirt);
        const c = { g, path: [], hop: 0, ph: Math.random() * 6 };
        const slot = QS[queue.length];
        if (instant) { g.position.set(slot[0], 0.3, slot[1]); g.rotation.y = Math.PI; }
        else { g.position.set(10.8, 0.3, 22); c.path = [[10.8, 11.5], [10.8, slot[1]], [slot[0], slot[1]]]; }
        queue.push(c); return c;
      };
      for (let i = 0; i < 3; i++) newCust(true);
      const reQueue = () => queue.forEach((c, i) => { const sl = QS[i]; const lp = c.path.length ? c.path[c.path.length - 1] : [c.g.position.x, c.g.position.z]; if (lp[0] !== sl[0] || lp[1] !== sl[1]) { if (c.path.length > 1) c.path[c.path.length - 1] = sl; else c.path = [sl]; } });
      const serve = () => {
        const c = queue[0]; if (!c || c.path.length) return;
        queue.shift();
        const cupG = new T.Group(); food(ITEMS.find((x) => x.kind === 'mac' && owns(x.id) && x.tea !== 'rainbow') || ITEMS[0], cupG); cupG.scale.set(0.65, 0.65, 0.65);
        cupG.position.set(0, 1.0, 2.15); c.g.add(cupG);
        const h = emoSprite('❤️', c.g); h.position.set(0, 3.3, 0.8); h.scale.set(1.1, 1.1, 1); c.heart = h; c.hop = 0.35; c.wait = 0.6;
        c.path = [[14.3, -1.4], [14.3, 11.5], [12.5, 14], [12.5, 24]]; c.leaving = true; walkers.push(c);
        reQueue();
      };
      const stepCust = (c, dt, now) => {
        if (c.wait > 0) { c.wait -= dt; } else if (c.path.length) {
          const tg = c.path[0], dx = tg[0] - c.g.position.x, dz = tg[1] - c.g.position.z, d = Math.hypot(dx, dz), sp = 3.6 * dt;
          if (d <= sp) { c.g.position.x = tg[0]; c.g.position.z = tg[1]; c.path.shift(); if (!c.path.length && !c.leaving) c.g.rotation.y = Math.PI; }
          else { c.g.position.x += dx / d * sp; c.g.position.z += dz / d * sp; c.g.rotation.y = Math.atan2(dx, dz); }
        }
        if (c.hop > 0) { c.hop -= dt; c.g.position.y = 0.3 + Math.sin((0.35 - Math.max(0, c.hop)) / 0.35 * Math.PI) * 0.8; }
        else c.g.position.y = 0.3 + (c.path.length && !(c.wait > 0) ? Math.abs(Math.sin(now / 110 + c.ph)) * 0.18 : Math.abs(Math.sin(now / 400 + c.ph)) * 0.05);
        if (c.heart) c.heart.position.y = 3.3 + Math.sin(now / 200) * 0.15;
      };
      // trees & clouds
      [[-20, -6], [20, -14], [-22, 10], [22, 8], [18, -22], [-18, 20]].forEach((p) => { cyl(0.4, 0.5, 2.5, '#8b5a3c', p[0], 1.25, p[1]); box(3, 3, 3, '#7ed08a', p[0], 3.8, p[1]); box(2, 2, 2, '#ffb3cf', p[0] + 0.5, 5.5, p[1]); });
      [[-10, 20, -30], [12, 22, -35], [30, 18, -20], [-30, 19, -15]].forEach((c) => { box(6, 1.6, 3, '#ffffff', c[0], c[1], c[2]); box(3, 1.4, 2.6, '#ffffff', c[0] + 2.5, c[1] + 1, c[2]); });

      // owned objects
      const built = {}; const macs = [];
      let cashier = null;
      const buildItem = (it, fresh) => {
        const g = new T.Group(); s.add(g); built[it.id] = g;
        if (it.kind === 'mac') {
          const x = it.x;
          box(2.4, 3, 2.2, it.col === 'rainbow' ? '#ff9bb8' : it.col, x, CY + 2.5, -8.2, g); box(2.4, 0.4, 2.6, '#ffffff', x, CY + 4.1, -8.1, g);
          cyl(0.7, 0.7, 1.2, '#ffffff', x, CY + 4.9, -8.2, g); cyl(0.55, 0.55, 0.9, it.tea === 'rainbow' ? '#ffd36e' : it.col, x, CY + 4.95, -8.2, g);
          box(0.6, 0.7, 1.4, '#3b2a52', x, CY + 1.3, -7, g); box(1.4, 0.5, 0.1, '#ffffff', x, CY + 2.9, -7.05, g);
          if (it.tea === 'rainbow') ['#ff6b8a', '#ffad42', '#ffe14a', '#7ed08a', '#5fb8e8', '#b48cff'].forEach((c, k) => box(2.42, 0.3, 0.1, c, x, CY + 1.4 + k * 0.32, -7.08, g));
          label(L(it.vi, it.en), x, CY + 6.3, -8.2, '#ffffff', '#3b2a52', 0.6, g);
          macs.push({ it, t: Math.random() * it.sec });
        } else if (it.kind === 'gate') {
          box(0.5, 3.4, 0.5, '#7ed08a', GX, CY + 1.6, -7, g); box(0.5, 3.4, 0.5, '#7ed08a', GX, CY + 1.6, -4, g); box(0.6, 0.5, 3.6, '#7ed08a', GX, CY + 3.3, -5.5, g);
          const gl = new T.Mesh(new T.BoxGeometry(0.15, 2.8, 2.6), new T.MeshBasicMaterial({ color: '#b7ffcb', transparent: true, opacity: 0.45 })); gl.position.set(GX, CY + 1.5, -5.5); g.add(gl);
          label(TH.gate[2], GX, CY + 4.4, -5.5, '#d9ffe0', '#1f7a3a', 0.7, g);
        } else if (it.kind === 'cashier') {
          cashier = capy('#b07a4a', '#7ed08a', '#ff9bb8'); cashier.position.set(12, 0.3, -9); cashier.rotation.y = 0; g.add(cashier);
        } else if (it.kind === 'tables') {
          [[4, 9.5], [8, 9.5]].forEach((p) => {
            cyl(1, 1, 0.15, '#ffffff', p[0], 1.4, p[1], g); cyl(0.15, 0.15, 1.2, '#ffffff', p[0], 0.8, p[1], g); cyl(0.1, 0.1, 2.2, '#ffffff', p[0], 2.4, p[1], g);
            const u = new T.Mesh(new T.ConeGeometry(1.3, 0.6, 8), M('#ff9bb8')); u.position.set(p[0], 3.6, p[1]); u.castShadow = true; g.add(u);
            box(0.7, 0.6, 0.7, '#ffd36e', p[0] + 1.4, 0.65, p[1], g); box(0.7, 0.6, 0.7, '#ffd36e', p[0] - 1.4, 0.65, p[1], g);
          });
        } else if (it.kind === 'fast') {
          box(X1 - X0, 0.12, 0.25, '#ff5a7a', (X0 + X1) / 2, CY + 0.42, -6.55, g); box(X1 - X0, 0.12, 0.25, '#ff5a7a', (X0 + X1) / 2, CY + 0.42, -4.45, g);
          label('⚡ x1.5', -12.5, CY + 2.4, -5.5, '#fff6c9', '#e8a000', 0.5, g);
        } else if (it.kind === 'deco') {
          const fc = ['#ff6b8a', '#ffd36e', '#b48cff', '#ffffff', '#5fb8e8'];
          for (let i = 0; i < 22; i++) { const x = -14 + i * 1.1; box(0.5, 0.5, 0.5, fc[i % 5], x, 0.7, 12.2, g); box(0.15, 0.4, 0.15, '#4fae66', x, 0.35, 12.2, g); }
          for (let j = 0; j < 9; j++) { const z = -2 + j * 1.6; box(0.5, 0.5, 0.5, fc[j % 5], -14.2, 0.7, z, g); box(0.5, 0.5, 0.5, fc[(j + 2) % 5], 14.2, 0.7, z, g); }
          [[-14, 12], [14, 12], [-14, -3], [14, -3]].forEach((p) => { cyl(0.12, 0.12, 3.5, '#ffffff', p[0], 1.9, p[1], g); const b = new T.Mesh(new T.SphereGeometry(0.45, 12, 12), new T.MeshBasicMaterial({ color: '#fff3b0' })); b.position.set(p[0], 3.8, p[1]); g.add(b); });
        } else if (it.kind === 'sign') {
          const st = new T.Group(); g.add(st); st.position.set(-1, 11, -10.8);
          for (let k = 0; k < 5; k++) { const a = k * Math.PI * 2 / 5 + Math.PI / 2; box(0.9, 0.9, 0.4, '#ffe14a', Math.cos(a) * 1.4, Math.sin(a) * 1.4, 0, st); }
          box(1.6, 1.6, 0.5, '#ffd23f', 0, 0, 0, st); g.userData.spin = st;
        }
        if (fresh) { g.scale.set(0.01, 0.01, 0.01); g.userData.grow = 0; }
      };
      ITEMS.forEach((it) => { if (owns(it.id)) buildItem(it, false); });

      // pads
      let pads = [];
      const clearPads = () => { pads.forEach((p) => { s.remove(p.g); }); pads = []; };
      const makePads = () => {
        clearPads(); if (VIS && VBOT < 0) return;
        const next = ITEMS.filter((it) => !owns(it.id)).slice(0, 3);
        next.forEach((it) => {
          const idx = ITEMS.indexOf(it), sp = SPOTS[idx % SPOTS.length];
          const g = new T.Group(); g.position.set(sp[0], 0, sp[1]); s.add(g);
          const ok = sv.cash >= it.price;
          const ring = cyl(1.2, 1.2, 0.25, ok ? '#7ed08a' : '#ffad42', 0, 0.45, 0, g); cyl(0.95, 0.95, 0.1, '#ffffff', 0, 0.6, 0, g);
          const glow = new T.Mesh(new T.CylinderGeometry(1.25, 1.25, 2.6, 18, 1, true), new T.MeshBasicMaterial({ color: ok ? '#7ed08a' : '#ffad42', transparent: true, opacity: 0.18, side: T.DoubleSide, depthWrite: false })); glow.position.y = 1.6; g.add(glow);
          label(L(it.vi, it.en), 0, 2.9, 0, '#ffffff', '#3b2a52', 0.75, g);
          const pl2 = label(it.price ? '🪙 ' + fmt(it.price) : L('MIỄN PHÍ', 'FREE'), 0, 2.05, 0, ok ? '#d9ffe0' : '#fff0dc', ok ? '#1f7a3a' : '#b06000', 0.55, g);
          pads.push({ it, g, ring, glow, pl2, ok, x: sp[0], z: sp[1], cool: 0 });
        });
      };
      const refreshPads = () => { pads.forEach((p) => { const ok = sv.cash >= p.it.price; if (ok !== p.ok) { p.ok = ok; p.ring.material = M(ok ? '#7ed08a' : '#ffad42'); p.glow.material.color.set(ok ? '#7ed08a' : '#ffad42'); p.pl2.userData.set(p.it.price ? '🪙 ' + fmt(p.it.price) : L('MIỄN PHÍ', 'FREE'), ok ? '#d9ffe0' : '#fff0dc', ok ? '#1f7a3a' : '#b06000'); } }); };
      makePads();

      const rate = () => { let r = 0; macs.forEach((m) => { r += m.it.val * (owns('gate') && m.it.x < GX ? 2 : 1) / m.it.sec; }); return r * mult(); };
      const hudUp = () => {
        $('.ty-cash').textContent = '🪙 ' + fmt(own.cash);
        $('.ty-rate').textContent = '+' + fmt(rate()) + L(' xu/giây', ' coins/s');
        const shx = $('.ty-shx'); const shw = SHIRTS.find((x) => x.id === sv.wear && sv.shirts.indexOf(x.id) >= 0); shx.textContent = shw ? '👕 x' + shw.x : ''; shx.style.display = shw ? '' : 'none';
        const rb = $('.ty-reb'); rb.textContent = '🌸 x' + (1 + sv.reb); rb.style.display = sv.reb ? '' : 'none';
        const all = ITEMS.every((it) => owns(it.id)); const rbb = $('.ty-rbb');
        rbb.style.display = all && !VIS ? '' : 'none'; rbb.textContent = '🌸 Rebirth → ' + NEXT.sign.split(' ')[0] + ' ' + L(NEXT.vi, NEXT.en) + ' (🪙 ' + fmt(rebCost()) + ')';
        vaultLbl.visible = !VIS || VBOT >= 0; const vtxt = L('Két: ', 'Safe: ') + fmt(sv.vault) + ' 🪙'; if (vaultLbl.userData.txt !== vtxt) { vaultLbl.userData.txt = vtxt; vaultLbl.userData.set(vtxt); }
      };
      // wardrobe
      const wdp = document.createElement('div');
      wdp.style.cssText = 'position:absolute;inset:0;display:none;align-items:center;justify-content:center;background:rgba(59,42,82,.35);z-index:5;touch-action:auto';
      ov.appendChild(wdp);
      const wdRender = () => {
        const rows = SHIRTS.map((sh) => {
          const has = sv.shirts.indexOf(sh.id) >= 0, on = sv.wear === sh.id && has;
          const btn = on ? '<button type="button" data-off="1" style="background:#ffd1e6">' + L('Cởi ra', 'Take off') + '</button>'
            : has ? '<button type="button" data-wear="' + sh.id + '" style="background:#a6e8b0">' + L('Mặc', 'Wear') + '</button>'
            : '<button type="button" data-buy="' + sh.id + '" style="background:' + (sv.cash >= sh.price ? '#ffd36e' : '#e6e0ee') + '">🪙 ' + fmt(sh.price) + '</button>';
          return '<div style="display:flex;align-items:center;gap:10px;padding:6px 8px;border:3px solid #3b2a52;border-radius:12px;background:' + (on ? '#e9fff0' : '#fff') + '">' +
            '<span style="width:44px;height:44px;flex:none;border:3px solid #3b2a52;border-radius:8px;background:url(' + drawPat(sh.id).toDataURL() + ') center/cover;image-rendering:pixelated"></span>' +
            '<span style="flex:1;display:flex;flex-direction:column"><b style="font-size:17px">' + L(sh.vi, sh.en) + (on ? ' ✓' : '') + '</b><span style="color:#1f7a3a;font-weight:700">' + L('Xu x', 'Coins x') + sh.x + '</span></span>' + btn + '</div>';
        }).join('');
        wdp.innerHTML = '<div style="width:min(420px,92%);max-height:86%;overflow:auto;background:#fff8ec;border:4px solid #3b2a52;border-radius:16px;padding:12px;display:flex;flex-direction:column;gap:8px;color:#3b2a52;box-shadow:0 6px 0 #3b2a52">' +
          '<div style="display:flex;align-items:center;gap:8px"><b style="font-size:22px;flex:1">👕 ' + L('Tủ đồ của Capy', 'Capy Wardrobe') + '</b><span style="font-weight:700">🪙 ' + fmt(sv.cash) + '</span></div>' +
          '<div style="font-size:14px">' + L('Mặc áo để nhân xu khi bán trà sữa. Chỉ mặc được 1 áo.', 'Wear a shirt to multiply coins from sales. One shirt at a time.') + '</div>' + rows +
          '<button type="button" data-close="1" style="background:#e8deff;align-self:center;padding:6px 22px">' + L('Đóng', 'Close') + '</button></div>';
        wdp.querySelectorAll('button').forEach((b) => { b.style.cssText += ';border:3px solid #3b2a52;border-radius:10px;font-weight:700;font-size:15px;font-family:inherit;color:#3b2a52;padding:6px 10px;cursor:pointer;min-height:40px'; });
      };
      wdp.addEventListener('click', (e) => {
        const b = e.target.closest('button'); if (!b) { if (e.target === wdp) wdp.style.display = 'none'; return; }
        if (b.dataset.close) { wdp.style.display = 'none'; return; }
        if (b.dataset.off) { sv.wear = ''; }
        else if (b.dataset.wear) { sv.wear = b.dataset.wear; try { app.sfx('ui'); } catch (er) {} }
        else if (b.dataset.buy) { const sh = SHIRTS.find((x) => x.id === b.dataset.buy); if (sv.cash < sh.price) { say(L('Thiếu ', 'Need ') + fmt(sh.price - sv.cash) + L(' xu nữa', ' more coins'), true); try { app.sfx('bump'); } catch (er) {} return; }
          sv.cash -= sh.price; sv.shirts.push(sh.id); sv.wear = sh.id; say(L('Đã mua ', 'Bought ') + L(sh.vi, sh.en) + '! ' + L('Xu x', 'Coins x') + sh.x); try { app.sfx('coin'); } catch (er) {} refreshPads(); }
        save(); wearShirt(); hudUp(); wdRender();
      });
      $('.ty-wd').onclick = () => { wdRender(); wdp.style.display = 'flex'; try { app.sfx('uiOpen'); } catch (er) {} };
      const rebCost = () => 20000 * (1 + sv.reb);
      $('.ty-rbb').onclick = () => {
        if (sv.cash < rebCost()) { say(L('Cần ', 'Need ') + fmt(rebCost()) + L(' xu để Rebirth', ' coins to Rebirth'), true); return; }
        sv.reb += 1; sv.cash = 0; sv.vault = 0; sv.owned = []; sv.welcome = 1; save();
        try { app.sfx('win'); } catch (e) {}
        close(true); setTimeout(() => app.openTycoon(), 60);
      };
      const buy = (p) => {
        if (owns(p.it.id)) return;
        if (sv.cash < p.it.price) { if (p.cool <= 0) { say(L('Thiếu ', 'Need ') + fmt(p.it.price - sv.cash) + L(' xu nữa', ' more coins'), true); try { app.sfx('bump'); } catch (e) {} } p.cool = 1.5; return; }
        sv.cash -= p.it.price; sv.owned.push(p.it.id); save(); buildItem(p.it, true); makePads(); hudUp();
        say(L('Đã mua: ', 'Bought: ') + L(p.it.vi, p.it.en) + '!'); try { app.sfx('coin'); } catch (e) {}
      };

      // cups
      const cups = []; const RB = ['#ff6b8a', '#ffad42', '#ffe14a', '#7ed08a', '#5fb8e8', '#b48cff'];
      const pearlG = new T.SphereGeometry(0.07, 6, 6);
      const sph = (r, c, x, y, z, g) => { const m = new T.Mesh(new T.SphereGeometry(r, 12, 10), M(c)); m.position.set(x, y, z); m.castShadow = true; g.add(m); return m; };
      const food = (it, g) => {
        const rb = it.tea === 'rainbow', col = rb ? RB[0] : it.tea;
        if (TH.k === 'tea') {
          cyl(0.32, 0.24, 0.8, '#e9f6ff', 0, 0.4, 0, g);
          if (rb) RB.forEach((c, k) => cyl(0.3 - k * 0.008, 0.29 - k * 0.008, 0.1, c, 0, 0.1 + k * 0.1, 0, g)); else cyl(0.3, 0.24, 0.62, col, 0, 0.33, 0, g);
          for (let k = 0; k < 5; k++) { const b = new T.Mesh(pearlG, M('#2b1d14')); b.position.set(Math.cos(k * 1.3) * 0.15, 0.1, Math.sin(k * 1.3) * 0.15); g.add(b); }
          cyl(0.34, 0.34, 0.06, '#ffffff', 0, 0.83, 0, g); const st = cyl(0.05, 0.05, 1, '#ff5a7a', 0.1, 1.2, 0, g); st.rotation.z = 0.2;
        } else if (TH.k === 'burger') {
          cyl(0.4, 0.36, 0.16, '#e8a858', 0, 0.08, 0, g);
          if (rb) RB.forEach((c, k) => cyl(0.42, 0.42, 0.07, c, 0, 0.2 + k * 0.07, 0, g));
          else { cyl(0.42, 0.42, 0.16, col, 0, 0.24, 0, g); cyl(0.45, 0.45, 0.05, '#7ed08a', 0, 0.35, 0, g); cyl(0.38, 0.38, 0.05, '#e8475a', 0, 0.4, 0, g); }
          const top = rb ? 0.62 : 0.43; cyl(0.28, 0.4, 0.28, '#f0b060', 0, top + 0.14, 0, g);
          for (let k = 0; k < 6; k++) box(0.06, 0.03, 0.1, '#fff8ec', Math.cos(k) * 0.2, top + 0.29, Math.sin(k) * 0.2, g);
        } else if (TH.k === 'ice') {
          const cone = new T.Mesh(new T.ConeGeometry(0.26, 0.7, 12), M('#e0a050')); cone.rotation.x = Math.PI; cone.position.y = 0.35; cone.castShadow = true; g.add(cone);
          if (rb) { sph(0.27, RB[0], 0, 0.78, 0, g); sph(0.24, RB[3], 0, 1.05, 0, g); sph(0.2, RB[4], 0, 1.28, 0, g); } else { sph(0.3, col, 0, 0.8, 0, g); sph(0.24, col, 0, 1.08, 0, g); }
        } else if (TH.k === 'donut') {
          const d = new T.Mesh(new T.TorusGeometry(0.28, 0.14, 8, 16), M('#e0a050')); d.rotation.x = Math.PI / 2; d.position.y = 0.16; d.castShadow = true; g.add(d);
          const ic = new T.Mesh(new T.TorusGeometry(0.28, 0.11, 8, 16), M(col)); ic.rotation.x = Math.PI / 2; ic.position.y = 0.23; g.add(ic);
          if (rb) for (let k = 0; k < 10; k++) box(0.09, 0.04, 0.04, RB[k % 6], Math.cos(k * 0.63) * 0.3, 0.33, Math.sin(k * 0.63) * 0.3, g);
        } else if (TH.k === 'pizza') {
          cyl(0.46, 0.46, 0.1, '#e8b060', 0, 0.05, 0, g); cyl(0.4, 0.4, 0.04, '#ffe08a', 0, 0.11, 0, g);
          for (let k = 0; k < 6; k++) cyl(0.08, 0.08, 0.03, rb ? RB[k] : col, Math.cos(k * 1.05) * 0.24, 0.14, Math.sin(k * 1.05) * 0.24, g);
        } else {
          box(0.62, 0.24, 0.36, '#ffffff', 0, 0.12, 0, g);
          if (rb) RB.forEach((c, k) => box(0.11, 0.08, 0.4, c, -0.28 + k * 0.11, 0.28, 0, g)); else box(0.66, 0.09, 0.4, col, 0, 0.28, 0, g);
          box(0.14, 0.34, 0.42, '#2b3b2a', 0, 0.17, 0, g);
        }
      };
      const topper = (g) => {
        if (TH.k === 'tea') { cyl(0.3, 0.3, 0.14, '#ffffff', 0, 0.76, 0, g); cyl(0.12, 0.2, 0.18, '#ffffff', 0, 0.9, 0, g); }
        else if (TH.k === 'burger') box(0.62, 0.04, 0.62, '#ffd23f', 0, 0.47, 0, g).rotation.y = 0.78;
        else if (TH.k === 'ice') sph(0.1, '#e8213a', 0, 1.38, 0, g);
        else if (TH.k === 'donut') for (let k = 0; k < 10; k++) box(0.09, 0.04, 0.04, RB[k % 6], Math.cos(k * 0.63 + 0.3) * 0.26, 0.35, Math.sin(k * 0.63 + 0.3) * 0.26, g);
        else if (TH.k === 'pizza') for (let k = 0; k < 5; k++) cyl(0.07, 0.07, 0.03, '#c0392b', Math.cos(k * 1.26 + 0.5) * 0.14, 0.17, Math.sin(k * 1.26 + 0.5) * 0.14, g);
        else for (let k = 0; k < 6; k++) sph(0.05, '#ff7a1a', -0.2 + k * 0.08, 0.36, 0, g);
      };
      const mkCup = (it) => {
        const g = new T.Group(); food(it, g);
        g.position.set(it.x, CY + 1.6, -5.5); s.add(g);
        cups.push({ g, val: it.val, x: it.x, y: CY + 1.6, top: false });
      };
      // floating texts
      const floats = [];
      const floatTxt = (t, x, y, z) => { const sp = label(t, x, y, z, '#fff6c9', '#e8a000', 0.5); floats.push({ sp, t: 0 }); };

      // input: joystick
      let jx = 0, jz = 0, jid = null; const knob = joy.querySelector('i');
      const jmove = (e) => { const r = joy.getBoundingClientRect(); let dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2); const d = Math.hypot(dx, dy), mx = 44; if (d > mx) { dx *= mx / d; dy *= mx / d; } jx = dx / mx; jz = dy / mx; knob.style.transform = 'translate(' + dx + 'px,' + dy + 'px)'; };
      joy.addEventListener('pointerdown', (e) => { jid = e.pointerId; try { joy.setPointerCapture(e.pointerId); } catch (er) {} jmove(e); e.preventDefault(); });
      joy.addEventListener('pointermove', (e) => { if (e.pointerId === jid) jmove(e); });
      const jend = (e) => { if (e.pointerId === jid) { jid = null; jx = jz = 0; knob.style.transform = ''; } };
      joy.addEventListener('pointerup', jend); joy.addEventListener('pointercancel', jend);
      let jumpReq = false; jb.addEventListener('pointerdown', (e) => { jumpReq = true; e.preventDefault(); });
      // drag screen to look around (orbit camera), pinch / wheel to zoom
      let yaw = -0.37, pitch = 0.66; const D0 = 24.4; let zoom = 1; const ptrs = {}; let pinch0 = 0, zoom0 = 1;
      const cv = ren.domElement; cv.style.touchAction = 'none';
      cv.addEventListener('pointerdown', (e) => { ptrs[e.pointerId] = { x: e.clientX, y: e.clientY }; try { cv.setPointerCapture(e.pointerId); } catch (er) {} const k = Object.keys(ptrs); if (k.length === 2) { const a = ptrs[k[0]], b = ptrs[k[1]]; pinch0 = Math.hypot(a.x - b.x, a.y - b.y) || 1; zoom0 = zoom; } e.preventDefault(); });
      cv.addEventListener('pointermove', (e) => {
        const p = ptrs[e.pointerId]; if (!p) return; const k = Object.keys(ptrs);
        if (k.length >= 2) { p.x = e.clientX; p.y = e.clientY; const a = ptrs[k[0]], b = ptrs[k[1]]; const d = Math.hypot(a.x - b.x, a.y - b.y) || 1; zoom = Math.max(0.45, Math.min(1.8, zoom0 * pinch0 / d)); return; }
        const dx = e.clientX - p.x, dy = e.clientY - p.y; p.x = e.clientX; p.y = e.clientY;
        yaw -= dx * 0.008; pitch = Math.max(0.2, Math.min(1.35, pitch + dy * 0.005));
      });
      const pend = (e) => { delete ptrs[e.pointerId]; };
      cv.addEventListener('pointerup', pend); cv.addEventListener('pointercancel', pend);
      cv.addEventListener('wheel', (e) => { zoom = Math.max(0.45, Math.min(1.8, zoom * (e.deltaY > 0 ? 1.1 : 0.9))); e.preventDefault(); }, { passive: false });
      const camOff = new T.Vector3(); const camLook = new T.Vector3();
      let fitK = 1; const fitCam = () => { const a = W() / H(); fitK = a < 1 ? Math.min(1.7, 1.05 / a) : 1; }; fitCam();
      const setOff = () => { const d = D0 * fitK * zoom; camOff.set(Math.sin(yaw) * Math.cos(pitch) * d, Math.sin(pitch) * d, Math.cos(yaw) * Math.cos(pitch) * d); };
      setOff(); cam.position.copy(pl.position).add(camOff);
      let last = performance.now(), saveT = 0, beltOff = 0, age = 0; onRes();
      // ---------- online: friends in the shop (room), visits + leaderboard + gifts (db)
      const NET = { db: null, r: null, unsubG: null, ghosts: {}, sentAt: 0, lastP: '', pubAt: -99, pubKey: '', pubBusy: false };
      let myId = ''; try { myId = window.localStorage.getItem('capyDuKy.tyId') || ''; } catch (e) {}
      if (!/^[a-z0-9]{10}$/.test(myId)) { myId = ''; for (let i = 0; i < 10; i++) myId += 'abcdefghijklmnopqrstuvwxyz0123456789'[Math.floor(Math.random() * 36)]; try { window.localStorage.setItem('capyDuKy.tyId', myId); } catch (e) {} }
      let myName = ''; try { myName = (window.localStorage.getItem('capyDuKy.name') || '').slice(0, 16); } catch (e) {}
      if (!myName) myName = String(app.playerName || '').slice(0, 16) || ('Capy ' + myId.slice(0, 3).toUpperCase());
      const useCap = (n) => { try { return window.claude && typeof window.claude.use === 'function' ? window.claude.use(n).catch(() => null) : Promise.resolve(null); } catch (e) { return Promise.resolve(null); } };
      let gotIds = []; try { gotIds = JSON.parse(window.localStorage.getItem('capyDuKy.tyGot') || '[]') || []; } catch (e) {}
      const SHIRT_IDS = SHIRTS.map((x) => x.id);
      const pubShop = (force) => {
        if (VIS || !NET.db || NET.pubBusy) return;
        const doc = { n: myName, reb: sv.reb, owned: sv.owned.slice(), total: Math.round(sv.total || 0), t: Date.now() };
        const key = JSON.stringify([doc.n, doc.reb, doc.owned, Math.floor(doc.total / 50)]);
        if (!force && key === NET.pubKey) return; NET.pubKey = key; NET.pubBusy = true;
        NET.db.doc('tyShops/' + myId).set(doc).catch(() => {}).then(() => { NET.pubBusy = false; });
      };
      useCap('db').then((db) => {
        if (!db || !alive) return; NET.db = db; pubShop(true);
        try {
          NET.unsubG = db.collection('tyGifts').where('to', '==', myId).onSnapshot((snap) => {
            snap.docs.forEach((d) => {
              if (gotIds.indexOf(d.id) < 0) {
                gotIds.push(d.id); gotIds = gotIds.slice(-100); try { window.localStorage.setItem('capyDuKy.tyGot', JSON.stringify(gotIds)); } catch (e) {}
                const x = d.data() || {}; const amt = [100, 1000, 2000].indexOf(x.amt) >= 0 ? x.amt : 0;
                if (amt && alive) { own.cash += amt; save(); hudUp(); refreshPads(); say('🎁 ' + String(x.fn || 'Capy').slice(0, 16) + L(' tặng bạn ', ' gave you ') + fmt(amt) + ' 🪙!'); try { app.sfx('win'); } catch (e) {} }
              }
              db.collection('tyGifts').doc(d.id).delete().catch(() => {});
            });
          }, () => {});
        } catch (e) {}
      });
      useCap('room').then(async (room) => {
        if (!room || !alive || VBOT >= 0) return;
        try {
          const r = await room.join('ty-' + (VIS ? VIS.id : myId)); if (!alive) { r.leave().catch(() => {}); return; }
          NET.r = r; NET.lastP = '';
          r.onPeers((ch) => syncGhosts(ch.peers), () => { NET.r = null; syncGhosts([]); });
        } catch (e) {}
      });
      // ---------- emoji + computer players (2 bots join while fewer than 5 real players are here)
      const emoSprite = (em, g) => {
        const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d');
        x.fillStyle = '#ffffff'; x.strokeStyle = '#3b2a52'; x.lineWidth = 7; x.beginPath(); x.arc(64, 60, 52, 0, Math.PI * 2); x.fill(); x.stroke();
        x.beginPath(); x.moveTo(52, 108); x.lineTo(64, 126); x.lineTo(76, 108); x.fill();
        x.font = '64px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(em, 64, 64);
        const sp = new T.Sprite(new T.SpriteMaterial({ map: tex(c), depthTest: false, transparent: true })); sp.renderOrder = 10; sp.scale.set(1.5, 1.5, 1); g.add(sp); return sp;
      };
      const EMOS = ['😀', '😂', '😍', '👍', '🎉', '❤️', '😮', '😢'];
      const myEmo = { em: '', et: 0 }; const bubbles = [];
      const emoBubble = (g, em) => {
        const old = g.userData.emoSp; if (old) { g.remove(old); const i = bubbles.indexOf(old); if (i >= 0) bubbles.splice(i, 1); }
        const sp = emoSprite(em, g); sp.position.set(0, 4.7, 0); sp.userData.until = performance.now() + 2600; sp.userData.g = g; g.userData.emoSp = sp; bubbles.push(sp);
      };
      const emoTick = (now) => { for (let i = bubbles.length - 1; i >= 0; i--) { const sp = bubbles[i]; sp.position.y = (sp.userData.y || 4.7) + Math.sin(now / 150) * 0.12; if (now > sp.userData.until) { sp.userData.g.remove(sp); if (sp.userData.g.userData.emoSp === sp) sp.userData.g.userData.emoSp = null; if (sp.userData.g.userData.chatSp === sp) sp.userData.g.userData.chatSp = null; sp.material.map.dispose(); sp.material.dispose(); bubbles.splice(i, 1); } } };
      const BOTN = ['Bông', 'Mochi', 'Đậu Đỏ', 'Sữa Chua', 'Bánh Bao', 'Kẹo Dẻo', 'Trà Đá', 'Xíu Mại', 'Su Kem', 'Bơ Sữa'];
      const bots = botRecs.map((r, i) => ({ rec: r, n: r.n, owner: i === VBOT, g: null, lb: null, tx: 0, tz: 0, path: [], wait: 0, emoAt: performance.now() + 8000 + Math.random() * 15000, leaveAt: performance.now() + 25000 + Math.random() * 40000, awayUntil: 0, back: false, lbTxt: '', simT: 0 }));
      const botLabel = (b) => '🤖 ' + b.n + ' · 🪙' + fmt(b.rec.cash);
      const botBuy = (b, p) => {
        if (sv.owned.indexOf(p.it.id) >= 0 || sv.cash < p.it.price) return;
        sv.cash -= p.it.price; sv.owned.push(p.it.id); buildItem(p.it, true); makePads(); hudUp(); saveBots();
        say('🤖 ' + b.n + L(' đã mua ', ' bought ') + L(p.it.vi, p.it.en) + '!'); try { app.sfx('coin'); } catch (e) {}
      };
      const botReact = () => { bots.forEach((b, i) => { if (!b.g || Math.random() < 0.25) return; setTimeout(() => { if (alive && b.g) emoBubble(b.g, EMOS[Math.floor(Math.random() * EMOS.length)]); }, 700 + i * 600 + Math.random() * 900); }); };
      const botsTick = (dt, now) => {
        const want = (NET.real || 1) < 5;
        bots.forEach((b, i) => {
          // shops of bots that are not playing in front of you keep growing in the background
          if (!b.owner) { b.simT += dt; if (b.simT > 4) { simBot(b.rec, (Date.now() - b.rec.t) / 1000); b.rec.t = Date.now(); b.simT = 0; saveBots(); } } else b.rec.t = Date.now();
          if (!b.owner && (!want || now < b.awayUntil)) { if (b.g && !b.path.length) { s.remove(b.g); b.g = null; } if (!want) return; if (!b.g) return; }
          if (!b.g) {
            b.g = capy(['#d9a066', '#a8744a'][i], ['#ffd36e', '#b48cff'][i], null, b.rec.sk || 'plain');
            b.lb = label(botLabel(b), 0, 3.6, 0, '#d9f2ff', '#24527a', 0.6, b.g); b.lbTxt = botLabel(b);
            if (b.owner) { b.g.position.set(CP.x - 2, 0.3, CP.z + 1.5); b.hiAt = now + 2000; b.chatAt = now + 7000; }
            else if (b.back) { b.g.position.set(12.5, 0.3, 24); b.path = [[12.5, 14], [10.8, 11.5], [6 - i * 4, 8]]; b.back = false; b.hiAt = now + 4500; }
            else b.g.position.set(-8 + i * 6, 0.3, 9);
            b.tx = b.g.position.x; b.tz = b.g.position.z; b.leaveAt = now + 30000 + Math.random() * 40000;
          }
          const g = b.g; b.wait -= dt;
          const tg = b.path.length ? b.path[0] : [b.tx, b.tz];
          const dx = tg[0] - g.position.x, dz = tg[1] - g.position.z, d = Math.hypot(dx, dz);
          if (d > 0.2) { const sp = Math.min(d, 4 * dt); g.position.x += dx / d * sp; g.position.z += dz / d * sp; g.rotation.y = Math.atan2(dx, dz); g.position.y = 0.3 + Math.abs(Math.sin(now / 110 + i)) * 0.15; }
          else if (b.path.length) { b.path.shift(); if (!b.path.length) { if (b.leaving) { b.leaving = false; s.remove(g); b.g = null; b.awayUntil = now + 20000 + Math.random() * 25000; b.back = true; return; } b.tx = g.position.x; b.tz = g.position.z; } }
          else if (b.owner) {
            g.position.y = 0.3;
            // playing its own shop: collect the safe, buy the next pad when it has enough coins
            if (Math.hypot(g.position.x - CP.x, g.position.z - CP.z) < 1.3 && sv.vault > 0) { const v = Math.round(sv.vault); sv.cash += v; sv.vault = 0; floatTxt('+' + fmt(v) + ' 🪙', CP.x, 3.2, CP.z); hudUp(); refreshPads(); saveBots(); }
            const pd = pads.find((p) => Math.hypot(g.position.x - p.x, g.position.z - p.z) < 1.2); if (pd) botBuy(b, pd);
            if (b.wait <= 0) {
              const can = pads.find((p) => sv.cash >= p.it.price);
              if (can) { b.tx = can.x; b.tz = can.z; }
              else if (sv.vault >= 20) { b.tx = CP.x; b.tz = CP.z; }
              else { b.tx = -12 + Math.random() * 18; b.tz = -2.5 + Math.random() * 8; }
              b.wait = 0.8 + Math.random() * 2;
            }
          }
          else { g.position.y = 0.3;
            if (now > b.leaveAt && b.wait <= 0) { b.leaving = true; b.path = [[10.8, Math.max(g.position.z, 2)], [10.8, 11.5], [12.5, 14], [12.5, 24]]; botSay(b, 4); }
            else if (b.wait <= 0) {
            const r = Math.random();
            if (r < 0.3) { b.tx = CP.x + (Math.random() - 0.5); b.tz = CP.z + (Math.random() - 0.5); }
            else if (r < 0.45) { b.tx = pl.position.x + (Math.random() - 0.5) * 4; b.tz = pl.position.z + 2 + Math.random() * 2; }
            else { b.tx = -13 + Math.random() * 21; b.tz = -3 + Math.random() * 14; }
            b.tx = Math.max(-14, Math.min(9, b.tx)); b.tz = Math.max(-3.4, Math.min(11.5, b.tz)); b.wait = 1 + Math.random() * 3;
          } }
          if (b.hiAt && now > b.hiAt) { b.hiAt = 0; botSay(b, 0); }
          if (!b.chatAt) b.chatAt = now + 10000 + Math.random() * 20000;
          if (now > b.chatAt) { b.chatAt = now + 25000 + Math.random() * 35000; const pool = b.owner ? [0, 6, 2] : [0, 1, 2, 5, 8, 9, 9, 3]; botSay(b, pool[Math.floor(Math.random() * pool.length)]); }
          if (now > b.emoAt) { b.emoAt = now + 12000 + Math.random() * 20000; emoBubble(g, EMOS[Math.floor(Math.random() * EMOS.length)]); }
          const tx = botLabel(b); if (tx !== b.lbTxt) { b.lbTxt = tx; b.lb.userData.set(tx); }
        });
      };
      // ---------- quick chat: 10 ready-made lines, for players and computer players
      const CHATS = [
        ['Chào!', 'Hi!'], ['Bạn giàu thế!', "You're so rich!"], ['Nhiều máy quá!', 'So many machines!'], ['Chào, mình cho bạn 100 xu nhé!', 'Hi, here are 100 coins for you!'],
        ['Tạm biệt, mình về đây!', "Bye, I'm heading home!"], ['Ồ, đồ bạn mặc thật sặc sỡ!', 'Wow, your outfit is so colourful!'], ['Mình tên là {n}, rất vui được gặp bạn!', "I'm {n}, nice to meet you!"],
        ['Ồ, mình cũng muốn được giống bạn đấy!', 'Oh, I want to be like you!'], ['Đẹp quá, làm sao bạn được như vậy?', 'So pretty, how did you do that?'], ['Nhìn các bạn capy đi lại kìa, quán bạn nhiều người ghê!', 'Look at all the capys walking around, your shop is so busy!']
      ];
      const chatText = (i, n) => L(CHATS[i][0], CHATS[i][1]).replace('{n}', n);
      const chatSprite = (txt, g) => {
        const c = document.createElement('canvas'), x = c.getContext('2d'), F = 'bold 44px "Trebuchet MS",sans-serif'; x.font = F;
        const words = txt.split(' '), lines = []; let cur = '';
        words.forEach((w) => { const tr = cur ? cur + ' ' + w : w; if (x.measureText(tr).width > 640 && cur) { lines.push(cur); cur = w; } else cur = tr; }); if (cur) lines.push(cur);
        const tw = Math.max.apply(null, lines.map((l) => x.measureText(l).width)); c.width = Math.ceil(tw + 64); c.height = lines.length * 54 + 56;
        x.fillStyle = '#ffffff'; x.strokeStyle = '#3b2a52'; x.lineWidth = 6; x.beginPath(); const H = c.height - 18;
        if (x.roundRect) x.roundRect(4, 4, c.width - 8, H - 4, 22); else x.rect(4, 4, c.width - 8, H - 4); x.fill(); x.stroke();
        x.beginPath(); x.moveTo(c.width / 2 - 14, H - 2); x.lineTo(c.width / 2, c.height - 2); x.lineTo(c.width / 2 + 14, H - 2); x.fill();
        x.font = F; x.fillStyle = '#3b2a52'; x.textAlign = 'center'; x.textBaseline = 'middle'; lines.forEach((l, k) => x.fillText(l, c.width / 2, 34 + k * 54));
        const sp = new T.Sprite(new T.SpriteMaterial({ map: tex(c), depthTest: false, transparent: true })); sp.renderOrder = 11; const k = 0.011; sp.scale.set(c.width * k, c.height * k, 1); g.add(sp); return sp;
      };
      const clog = document.createElement('div');
      clog.style.cssText = 'position:absolute;left:10px;top:104px;width:min(300px,60%);display:flex;flex-direction:column;gap:4px;pointer-events:none;z-index:2';
      ov.appendChild(clog);
      const logLine = (who, txt, mine) => {
        const d = document.createElement('div'); d.style.cssText = 'background:' + (mine ? 'rgba(217,255,224,.92)' : 'rgba(255,255,255,.9)') + ';border:2px solid #3b2a52;border-radius:10px;padding:3px 8px;font-size:14px;color:#3b2a52;transition:opacity .6s';
        const b = document.createElement('b'); b.textContent = who + ': '; d.appendChild(b); d.appendChild(document.createTextNode(txt)); clog.appendChild(d);
        while (clog.children.length > 5) clog.removeChild(clog.firstChild);
        setTimeout(() => { d.style.opacity = '0'; setTimeout(() => d.remove(), 700); }, 12000);
      };
      const showChat = (g, who, i, mine) => {
        const txt = chatText(i, who.replace(/^🤖 /, ''));
        const old = g.userData.chatSp; if (old) { g.remove(old); const j = bubbles.indexOf(old); if (j >= 0) bubbles.splice(j, 1); }
        const sp = chatSprite(txt, g); sp.userData.y = 6.1; sp.position.y = 6.1; sp.userData.until = performance.now() + 4500; sp.userData.g = g; g.userData.chatSp = sp; bubbles.push(sp);
        logLine(who, txt, mine);
      };
      const myChat = { ch: -1, ct: 0 };
      const REPLY = { 0: [0, 6], 1: [7, 8], 2: [1, 9], 3: [7, 0], 4: [4, 0], 5: [7, 8], 6: [6, 0], 7: [1, 5], 8: [7, 5], 9: [2, 1] };
      const botSay = (b, i) => { if (!alive || !b.g) return; showChat(b.g, '🤖 ' + b.n, i, false);
        if (i === 3 && !b.owner && performance.now() > (botGiftAt || 0)) { botGiftAt = performance.now() + 120000; if (b.rec.cash >= 100) b.rec.cash -= 100; own.cash += 100; save(); hudUp(); refreshPads(); say('🎁 🤖 ' + b.n + L(' tặng bạn 100 xu!', ' gave you 100 coins!')); try { app.sfx('coin'); } catch (e) {} } };
      let botGiftAt = 0;
      const botsReplyChat = (i) => { const opts = REPLY[i] || [0]; bots.forEach((b, k) => { if (!b.g || Math.random() < 0.3) return; setTimeout(() => botSay(b, opts[Math.floor(Math.random() * opts.length)]), 1200 + k * 1500 + Math.random() * 1200); }); };
      const nearestOther = () => { let best = null, bd = 1e9; const chk = (g, o) => { const d = Math.hypot(g.position.x - pl.position.x, g.position.z - pl.position.z); if (d < bd) { bd = d; best = o; } };
        Object.keys(NET.ghosts).forEach((k) => chk(NET.ghosts[k].g, { ghost: NET.ghosts[k] })); bots.forEach((b) => { if (b.g) chk(b.g, { bot: b }); }); return best; };
      const sendChat = (i) => {
        cpanel.style.display = 'none';
        if (i === 3) {
          const tg = nearestOther();
          if (!tg) { say(L('Không có ai ở đây để tặng xu', 'Nobody here to give coins to'), true); return; }
          if (own.cash < 100) { say(L('Bạn cần 100 xu để tặng', 'You need 100 coins to give'), true); try { app.sfx('bump'); } catch (e) {} return; }
          if (tg.bot) { own.cash -= 100; tg.bot.rec.cash += 100; save(); saveBots(); hudUp(); refreshPads(); say('🎁 ' + L('Đã tặng ', 'Gave ') + '🤖 ' + tg.bot.n + ' 100 🪙'); }
          else if (tg.ghost && /^[a-z0-9]{10}$/.test(tg.ghost.id || '') && NET.db) { own.cash -= 100; save(); hudUp(); refreshPads();
            NET.db.collection('tyGifts').add({ to: tg.ghost.id, from: myId, fn: myName, amt: 100, t: Date.now() }).then(() => say('🎁 ' + L('Đã tặng ', 'Gave ') + tg.ghost.nm + ' 100 🪙')).catch(() => { own.cash += 100; save(); hudUp(); refreshPads(); say(L('Chưa tặng được xu', 'Could not send coins'), true); }); }
          else say(L('Chưa gửi được xu cho bạn này', 'Could not send coins to this player'), true);
        }
        myChat.ch = i; myChat.ct = Date.now(); showChat(pl, myName, i, true); botsReplyChat(i); try { app.sfx('ui'); } catch (e) {}
      };
      const cpanel = document.createElement('div');
      cpanel.style.cssText = 'position:absolute;left:50%;bottom:204px;transform:translateX(-50%);width:min(400px,92%);max-height:46%;overflow:auto;display:none;flex-direction:column;gap:4px;background:#fff8ec;border:3px solid #3b2a52;border-radius:14px;padding:6px;z-index:4;box-shadow:0 4px 0 #3b2a52;touch-action:auto';
      CHATS.forEach((c, i) => { const b = document.createElement('button'); b.type = 'button'; b.tabIndex = -1; b.textContent = chatText(i, myName); b.style.cssText = 'text-align:left;font:inherit;font-size:15px;font-weight:700;color:#3b2a52;background:#fff;border:2px solid #3b2a52;border-radius:10px;padding:7px 10px;cursor:pointer'; b.addEventListener('click', (e) => { e.stopPropagation(); sendChat(i); }); cpanel.appendChild(b); });
      ov.appendChild(cpanel);
      const sendEmo = (em) => { myEmo.em = em; myEmo.et = Date.now(); emoBubble(pl, em); botReact(); try { app.sfx('ui'); } catch (e) {} };
      const ebar = document.createElement('div');
      ebar.style.cssText = 'position:absolute;left:50%;bottom:152px;transform:translateX(-50%);display:flex;gap:2px;background:rgba(255,248,236,.9);border:3px solid #3b2a52;border-radius:14px;padding:3px 6px;z-index:3;box-shadow:0 3px 0 #3b2a52';
      EMOS.forEach((em) => { const b = document.createElement('button'); b.type = 'button'; b.tabIndex = -1; b.textContent = em; b.style.cssText = 'font-size:22px;line-height:1;background:none;border:0;cursor:pointer;padding:3px 4px;font-family:inherit'; b.addEventListener('pointerdown', (e) => { e.preventDefault(); e.stopPropagation(); sendEmo(em); }); ebar.appendChild(b); });
      { const cb = document.createElement('button'); cb.type = 'button'; cb.tabIndex = -1; cb.textContent = '💬'; cb.setAttribute('aria-label', L('Chat', 'Chat')); cb.style.cssText = 'font-size:22px;line-height:1;background:#d9f2ff;border:2px solid #3b2a52;border-radius:10px;cursor:pointer;padding:2px 6px;margin-left:4px';
        cb.addEventListener('pointerdown', (e) => { e.preventDefault(); e.stopPropagation(); Array.from(cpanel.children).forEach((x, i) => { x.textContent = chatText(i, myName); }); cpanel.style.display = cpanel.style.display === 'none' ? 'flex' : 'none'; }); ebar.appendChild(cb); }
      ov.appendChild(ebar);
      const pplChip = $('.ty-ppl');
      const syncGhosts = (peers) => {
        const seen = {}; let n = 1;
        (peers || []).forEach((p) => {
          if (!p || p.kind !== 'viewer' || p.sameTab) return;
          const pr = p.presence || {}; if (typeof pr.x !== 'number' || typeof pr.z !== 'number') return;
          n++; seen[p.peer] = 1;
          let gh = NET.ghosts[p.peer];
          const nm = String(pr.n || 'Capy').slice(0, 16), w = SHIRT_IDS.indexOf(pr.w) >= 0 ? pr.w : '';
          if (!gh) { const g = capy('#b88a5c', '#5fb8e8'); g.position.set(pr.x, 0.3, pr.z); const lb = label(nm, 0, 3.6, 0, '#e8deff', '#3b2a52', 0.55, g); gh = NET.ghosts[p.peer] = { g, lb, nm, w: '', sh: null }; }
          if (gh.nm !== nm) { gh.nm = nm; gh.lb.userData.set(nm); }
          if (gh.w !== w) { if (gh.sh) gh.g.remove(gh.sh); gh.sh = w ? addShirt(gh.g, w) : null; gh.w = w; }
          gh.id = typeof pr.id === 'string' ? pr.id : '';
          { const ck = Number.isInteger(pr.ch) && pr.ch >= 0 && pr.ch < CHATS.length ? pr.ch + '|' + pr.ct : ''; if (ck && ck !== gh.chK) { const first = gh.chK === undefined; gh.chK = ck; if (!first) { showChat(gh.g, nm, pr.ch, false); botsReplyChat(pr.ch); } } else if (!ck) gh.chK = ''; }
          { const ek = typeof pr.em === 'string' && EMOS.indexOf(pr.em) >= 0 ? pr.em + '|' + pr.et : ''; if (ek && ek !== gh.emK) { const first = gh.emK === undefined; gh.emK = ek; if (!first) { emoBubble(gh.g, pr.em); botReact(); } } else if (!ek) gh.emK = ''; }
          gh.tx = Math.max(-16, Math.min(16, pr.x)); gh.tz = Math.max(-14, Math.min(26, pr.z)); gh.ty = Math.max(0.3, Math.min(6, +pr.y || 0.3)); gh.ry = +pr.ry || 0;
        });
        Object.keys(NET.ghosts).forEach((k) => { if (!seen[k]) { s.remove(NET.ghosts[k].g); delete NET.ghosts[k]; } });
        NET.real = n; pplChip.textContent = '👥 ' + n; pplChip.style.display = n > 1 ? '' : 'none';
      };
      let netT = 0;
      const netTick = (dt) => {
        Object.keys(NET.ghosts).forEach((k) => { const gh = NET.ghosts[k], g = gh.g, a = Math.min(1, dt * 8); g.position.x += (gh.tx - g.position.x) * a; g.position.z += (gh.tz - g.position.z) * a; g.position.y += (gh.ty - g.position.y) * a; g.rotation.y = gh.ry; });
        const now = performance.now();
        if (NET.r && now - NET.sentAt > 100) {
          const pres = { n: myName, x: Math.round(pl.position.x * 10) / 10, z: Math.round(pl.position.z * 10) / 10, y: Math.round(pl.position.y * 10) / 10, ry: Math.round(pl.rotation.y * 100) / 100, w: own.shirts.indexOf(own.wear) >= 0 ? own.wear : '', em: myEmo.em, et: myEmo.et, ch: myChat.ch, ct: myChat.ct, id: VIS ? '' : myId };
          const key = JSON.stringify(pres);
          if (key !== NET.lastP || now - NET.sentAt > 3000) { NET.lastP = key; NET.sentAt = now; NET.r.presence(pres).catch(() => {}); }
        }
        netT += dt; if (netT > 10) { netT = 0; pubShop(false); }
        botsTick(dt, now); emoTick(now);
      };
      netClose = () => { saveBots(); pubShop(true); try { NET.unsubG && NET.unsubG(); } catch (e) {} try { NET.r && NET.r.leave().catch(() => {}); } catch (e) {} NET.r = null; };
      // visit mode HUD
      if (VIS) {
        const vc = $('.ty-vis'); vc.textContent = '🏠 ' + L('Tiệm của ', '') + String(VIS.n || 'Capy').slice(0, 16) + L('', "'s shop"); vc.style.display = '';
        const hb = $('.ty-home'); hb.style.display = ''; hb.onclick = () => { close(true); setTimeout(() => app.openTycoon(), 60); };
        $('.ty-wd').style.display = 'none'; help.style.display = 'none';
      }
      // online panel
      const onp = document.createElement('div');
      onp.style.cssText = 'position:absolute;inset:0;display:none;align-items:center;justify-content:center;background:rgba(59,42,82,.35);z-index:6;touch-action:auto';
      ov.appendChild(onp);
      const el = (tag, css, txt) => { const e = document.createElement(tag); if (css) e.style.cssText = css; if (txt != null) e.textContent = txt; return e; };
      const BC = 'border:3px solid #3b2a52;border-radius:10px;font-weight:700;font-size:14px;font-family:inherit;color:#3b2a52;padding:5px 9px;cursor:pointer;min-height:36px;';
      const btn = (txt, bg, fn) => { const b = el('button', BC + 'background:' + bg, txt); b.type = 'button'; b.onclick = fn; return b; };
      let board = null, boardMsg = '', giftOpen = '';
      const onRender = () => {
        onp.textContent = '';
        const box = el('div', 'width:min(460px,94%);max-height:88%;overflow:auto;background:#fff8ec;border:4px solid #3b2a52;border-radius:16px;padding:12px;display:flex;flex-direction:column;gap:8px;color:#3b2a52;box-shadow:0 6px 0 #3b2a52');
        const hd = el('div', 'display:flex;align-items:center;gap:8px'); hd.appendChild(el('b', 'font-size:22px;flex:1', '🌐 Online')); hd.appendChild(el('span', 'font-weight:700', '🪙 ' + fmt(own.cash))); box.appendChild(hd);
        if (!NET.db) {
          box.appendChild(el('div', 'font-size:13px;color:#6b4f8a', L('Online chỉ có khi mở game bằng link Claude và đã đăng nhập. Bạn bè cần được bạn chia sẻ link (quyền Contributor/Người đóng góp trở lên để tặng xu và hiện trên bảng xếp hạng).', 'Online only works on the Claude link while signed in. Friends need the shared link (Contributor or higher to send gifts and appear on the leaderboard).')));
        }
        if (NET.db) {
          const nr = el('div', 'display:flex;gap:6px;align-items:center'); nr.appendChild(el('span', 'font-weight:700', L('Tên:', 'Name:')));
          const inp = el('input', 'flex:1;min-width:0;border:3px solid #3b2a52;border-radius:10px;padding:6px 8px;font:inherit;font-size:16px'); inp.maxLength = 16; inp.value = myName; nr.appendChild(inp);
          nr.appendChild(btn(L('Lưu', 'Save'), '#a6e8b0', () => { const v = String(inp.value || '').replace(/\s+/g, ' ').trim().slice(0, 16); if (!v) return; myName = v; try { window.localStorage.setItem('capyDuKy.name', v); } catch (e) {} pubShop(true); NET.lastP = ''; say(L('Đã lưu tên: ', 'Name saved: ') + v); setTimeout(loadBoard, 600); }));
          box.appendChild(nr);
        }
        {
          const tr = el('div', 'display:flex;align-items:center;gap:8px'); tr.appendChild(el('b', 'font-size:18px;flex:1', '🏆 ' + L('Bảng xếp hạng', 'Leaderboard'))); tr.appendChild(btn('🔄', '#e8deff', loadBoard)); box.appendChild(tr);
          box.appendChild(el('div', 'font-size:13px;color:#6b4f8a', L('Xếp theo số lần Rebirth, rồi tổng xu kiếm được.', 'Ranked by rebirths, then total coins earned.')));
          if (boardMsg) box.appendChild(el('div', 'font-size:15px', boardMsg));
          (board || []).forEach((row, i) => {
            const isMe = row.id === myId; const th = THEMES[row.reb % THEMES.length];
            const rw = el('div', 'display:flex;flex-direction:column;gap:6px;padding:6px 8px;border:3px solid #3b2a52;border-radius:12px;background:' + (isMe ? '#e9fff0' : '#fff'));
            const top = el('div', 'display:flex;align-items:center;gap:8px');
            top.appendChild(el('b', 'width:30px;font-size:17px', (i < 3 ? ['🥇', '🥈', '🥉'][i] : '#' + (i + 1))));
            const inf = el('div', 'flex:1;min-width:0;display:flex;flex-direction:column');
            inf.appendChild(el('b', 'font-size:16px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap', row.n + (isMe ? L(' (bạn)', ' (you)') : '')));
            inf.appendChild(el('span', 'font-size:13px', th.sign.split(' ')[0] + ' ' + L(th.vi, th.en) + ' · 🌸 ' + row.reb + ' · 🪙 ' + fmt(row.total)));
            top.appendChild(inf);
            if (!isMe && row.bot) top.appendChild(btn(L('Thăm', 'Visit'), '#8fd0ff', () => { close(true); setTimeout(() => app.openTycoon({ visit: { id: row.id, n: row.n } }), 60); }));
            if (!isMe && !row.bot) {
              top.appendChild(btn(L('Thăm', 'Visit'), '#8fd0ff', () => visit(row)));
              top.appendChild(btn('🎁', giftOpen === row.id ? '#ffd36e' : '#ffe6f0', () => { giftOpen = giftOpen === row.id ? '' : row.id; onRender(); }));
            }
            rw.appendChild(top);
            if (giftOpen === row.id && !isMe) {
              const gr = el('div', 'display:flex;gap:6px;flex-wrap:wrap;align-items:center'); gr.appendChild(el('span', 'font-size:14px', L('Tặng:', 'Gift:')));
              [100, 1000, 2000].forEach((amt) => gr.appendChild(btn('🪙 ' + fmt(amt), own.cash >= amt ? '#ffd36e' : '#e6e0ee', () => gift(row, amt))));
              rw.appendChild(gr);
            }
            box.appendChild(rw);
          });
        }
        const cb = btn(L('Đóng', 'Close'), '#e8deff', () => { onp.style.display = 'none'; }); cb.style.alignSelf = 'center'; box.appendChild(cb);
        onp.appendChild(box);
      };
      const botRows = () => botRecs.map((r, i) => ({ id: 'bot' + i, n: '🤖 ' + r.n, reb: r.reb, total: Math.round(r.total), bot: true }));
      const loadBoard = () => {
        if (!NET.db) { board = [{ id: myId, n: myName, reb: own.reb, total: Math.round(own.total || 0) }].concat(botRows()).sort((a, b) => b.reb - a.reb || b.total - a.total); boardMsg = ''; onRender(); return; }
        boardMsg = L('Đang tải…', 'Loading…'); onRender();
        NET.db.collection('tyShops').orderBy('t', 'desc').limit(300).get().then((snap) => {
          board = snap.docs.map((d) => { const x = d.data() || {}; return { id: d.id, n: String(x.n || 'Capy').slice(0, 16), reb: Math.max(0, Math.min(999, parseInt(x.reb, 10) || 0)), total: Math.max(0, +x.total || 0), owned: Array.isArray(x.owned) ? x.owned : [] }; })
            .filter((r) => /^[a-z0-9]{10}$/.test(r.id)).concat(botRows()).sort((a, b) => b.reb - a.reb || b.total - a.total).slice(0, 30);
          boardMsg = board.length ? '' : L('Chưa có ai. Mời bạn bè mở link Claude của game nhé!', 'Nobody yet. Invite friends to open the Claude link!'); onRender();
        }).catch(() => { boardMsg = L('Không tải được bảng xếp hạng.', 'Could not load the leaderboard.'); onRender(); });
      };
      const visit = (row) => {
        if (!NET.db) return; say(L('Đang tới tiệm của ', 'Visiting ') + row.n + '…');
        NET.db.doc('tyShops/' + row.id).get().then((snap) => {
          if (!snap.exists) { say(L('Không tìm thấy tiệm này', 'Shop not found'), true); return; }
          const data = snap.data(); close(true); setTimeout(() => app.openTycoon({ visit: { id: row.id, n: row.n, data } }), 60);
        }).catch(() => say(L('Không tới được tiệm này', 'Could not visit'), true));
      };
      const gift = (row, amt) => {
        if (!NET.db) return;
        if (own.cash < amt) { say(L('Thiếu ', 'Need ') + fmt(amt - own.cash) + L(' xu nữa', ' more coins'), true); try { app.sfx('bump'); } catch (e) {} return; }
        own.cash -= amt; save(); hudUp(); refreshPads(); onRender();
        NET.db.collection('tyGifts').add({ to: row.id, from: myId, fn: myName, amt, t: Date.now() })
          .then(() => { say('🎁 ' + L('Đã tặng ', 'Sent ') + row.n + ' ' + fmt(amt) + ' 🪙'); try { app.sfx('coin'); } catch (e) {} })
          .catch(() => { own.cash += amt; save(); hudUp(); refreshPads(); onRender(); say(L('Chưa tặng được: bạn cần quyền Người đóng góp trên link này', 'Could not send: you need Contributor access on this link'), true); });
      };
      $('.ty-net').onclick = () => { giftOpen = ''; onp.style.display = 'flex'; pubShop(true); loadBoard(); try { app.sfx('uiOpen'); } catch (e) {} };
      hudUp();
      if (sv.welcome) { sv.welcome = 0; save(); say('🌸 ' + L('Quán mới: ', 'New shop: ') + TH.sign + ' · ' + L('Tiền x', 'Money x') + (1 + sv.reb)); }
      const loop = (now) => {
        if (!alive) return; raf = requestAnimationFrame(loop);
        if (W() !== sw || H() !== sh) onRes(); age += (now - last) / 1000;
        const dt = Math.min(0.1, (now - last) / 1000); last = now;
        // move
        let mx = jx, mz = jz;
        if (keys['arrowleft'] || keys['a']) mx -= 1; if (keys['arrowright'] || keys['d']) mx += 1; if (keys['arrowup'] || keys['w']) mz -= 1; if (keys['arrowdown'] || keys['s']) mz += 1;
        { const fx = -Math.sin(yaw), fz = -Math.cos(yaw), rx = Math.cos(yaw), rz = -Math.sin(yaw); const wx = rx * mx - fx * mz, wz = rz * mx - fz * mz; mx = wx; mz = wz; }
        const ml = Math.hypot(mx, mz);
        if (ml > 0.05) { const k = Math.min(1, ml); mx = mx / ml * k; mz = mz / ml * k; pl.position.x += mx * 6 * dt; pl.position.z += mz * 6 * dt; pl.rotation.y = Math.atan2(mx, mz); pl.children[0].position.y = 0.95 + Math.abs(Math.sin(now / 90)) * 0.08; }
        pl.position.x = Math.max(-14, Math.min(14, pl.position.x)); pl.position.z = Math.max(-3.6, Math.min(12, pl.position.z));
        if (pl.position.x > 9.6 && pl.position.z < 6.5) { pl.position.x = Math.min(pl.position.x, 9.6); }
        if ((keys[' '] || jumpReq) && onG) { vy = 9; onG = false; } jumpReq = false;
        if (!onG) { vy -= 25 * dt; pl.position.y += vy * dt; if (pl.position.y <= 0.3) { pl.position.y = 0.3; vy = 0; onG = true; } }
        // camera
        setOff(); camLook.set(pl.position.x, pl.position.y + 1.2, pl.position.z); const want = camLook.clone().add(camOff);
        if (age < 1) cam.position.copy(want); else cam.position.lerp(want, Math.min(1, dt * 10)); cam.lookAt(camLook);
        // belt
        const spd = 2.4 * (owns('fast') ? 1.5 : 1); beltOff = (beltOff + spd * dt) % 2;
        slats.forEach((sl, i) => { sl.position.x = X0 + 0.5 + ((i + beltOff) % 22); });
        macs.forEach((m) => { m.t += dt; if (m.t >= m.it.sec) { m.t -= m.it.sec; mkCup(m.it); } });
        for (let i = cups.length - 1; i >= 0; i--) {
          const c = cups[i];
          if (c.y > CY + 0.05) { c.y = Math.max(CY + 0.05, c.y - 6 * dt); c.g.position.y = c.y; continue; }
          const px = c.x; c.x += spd * dt; c.g.position.x = c.x;
          if (owns('gate') && px < GX && c.x >= GX && !c.top) { c.top = true; c.val *= 2; topper(c.g); }
          if (c.x >= X1 + 0.3) {
            const v = Math.round(c.val * mult()); s.remove(c.g); cups.splice(i, 1);
            sv.vault += v; if (!VIS || VBOT >= 0) sv.total = Math.round((sv.total || 0) + v);
            floatTxt('+' + fmt(v) + ' 🪙', X1 + 1, CY + 2.5, -5.5);
            serve(); hudUp(); refreshPads();
          }
        }
        queue.forEach((c) => stepCust(c, dt, now));
        for (let i = walkers.length - 1; i >= 0; i--) { const c = walkers[i]; stepCust(c, dt, now); if (!c.path.length) { s.remove(c.g); walkers.splice(i, 1); } }
        if (queue.length < 3) { spawnT += dt; if (spawnT > 1.2) { spawnT = 0; newCust(false); } } else spawnT = 0;
        if (cashier) cashier.position.y = 0.3 + Math.abs(Math.sin(now / 300)) * 0.06;
        floats.forEach((f) => { f.t += dt; f.sp.position.y += dt * 1.5; f.sp.material.opacity = Math.max(0, 1 - f.t); });
        for (let i = floats.length - 1; i >= 0; i--) if (floats[i].t > 1) { s.remove(floats[i].sp); floats[i].sp.material.map.dispose(); floats[i].sp.material.dispose(); floats.splice(i, 1); }
        Object.keys(built).forEach((k) => { const g = built[k]; if (g.userData.grow !== undefined) { g.userData.grow += dt * 2.5; const sc = Math.min(1, g.userData.grow) * (1 + Math.sin(Math.min(1, g.userData.grow) * Math.PI) * 0.15); g.scale.set(sc, sc, sc); if (g.userData.grow >= 1) { g.scale.set(1, 1, 1); delete g.userData.grow; } } if (g.userData.spin) g.userData.spin.rotation.z += dt * 0.8; });
        // pads
        pads.slice().forEach((p) => { p.cool -= dt; p.glow.rotation.y += dt; if (!VIS && Math.hypot(pl.position.x - p.x, pl.position.z - p.z) < 1.2 && onG) buy(p); });
        // collect
        if (!VIS && sv.vault > 0 && (sv.vault = Math.round(sv.vault)) >= 0 && Math.hypot(pl.position.x - CP.x, pl.position.z - CP.z) < 1.4) { floatTxt('+' + fmt(sv.vault) + ' 🪙', CP.x, 3.2, CP.z); sv.cash += sv.vault; sv.vault = 0; hudUp(); refreshPads(); try { app.sfx('coin'); } catch (e) {} }
        if (toastT > 0) { toastT -= dt; if (toastT <= 0) toast.style.opacity = '0'; }
        if (help.style.display !== 'none' && sv.owned.length >= 3) help.style.display = 'none';
        saveT += dt; if (saveT > 3) { saveT = 0; save(); }
        netTick(dt);
        ren.render(s, cam);
      };
      raf = requestAnimationFrame(loop);
      app.__ty = { bots, sendEmo, sendChat, clog: () => clog, syncG: (p) => syncGhosts(p), net: () => NET, myId: () => myId, own, onp: () => onp, th: TH, sv, pl, wd: () => wdp, buy, pads: () => pads, close, cam: () => [yaw, pitch, zoom], cust: () => [queue.length, walkers.length, queue.map((c) => c.path.length)], serve };
    }
  };
}
