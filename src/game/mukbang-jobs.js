// Mukbang market and side jobs: eating, jelly, milk tea, rolled ice cream and ramen.

export function installMukbangJobs(shared) {
  const { mkSay, pick } = shared;
  // ---- market
  this.mkAddFns = {}; this.MK.foods.forEach((f) => { this.mkAddFns[f[0]] = () => {
    this.ensureAudio();
    if (this.mk.cart.length >= 5) { this.sfx('bump'); mkSay('Giỏ hàng đầy rồi (tối đa 5 món)', 'Your basket is full (5 items max)'); }
    else { this.sfx('coin'); this.mk.cart.push(f[0]); this.mk.msg = ''; }
    this.mkRender();
  }; });
  this.mkCartDel = [0, 1, 2, 3, 4].map((i) => () => { this.sfx('uiBack'); const mk = this.mk, tg = (mk.cartTag || [])[i]; mk.cartTag = mk.cartTag || []; if (tg) { for (let k = mk.cart.length - 1; k >= 0; k--) if (mk.cartTag[k] === tg) { mk.cart.splice(k, 1); mk.cartTag.splice(k, 1); } } else { mk.cart.splice(i, 1); mk.cartTag.splice(i, 1); } mk.msg = ''; this.mkRender(); });
  this.mkCheckout = () => {
    this.ensureAudio();
    const total = this.mkCartTotal(this.mk.cart, this.mk.cartTag);
    if (this.mk.cart.length < 3) { this.sfx('bump'); mkSay('Hãy chọn ít nhất 3 món', 'Pick at least 3 items'); return this.mkRender(); }
    if (total > this.mk.money) { this.sfx('bump'); mkSay('Không đủ xu: cần ' + total + ', bạn có ' + this.mk.money + '. Hãy bán thạch hoặc trà sữa để kiếm thêm!', 'Not enough coins: need ' + total + ', you have ' + this.mk.money + '. Sell jelly or milk tea to earn more!'); return this.mkRender(); }
    const before = this.mk.money;
    this.mk.money -= total; this.mk.pantry = this.mk.pantry.concat(this.mk.cart); this.mk.cart = []; this.mk.cartTag = []; this.mkSave();
    this.sfx('win'); this.mk.view = 'table';
    mkSay('Đã tính tiền: ' + before + ' − ' + total + ' = ' + this.mk.money + ' xu. Chạm vào món ăn để ăn nhé!', 'Paid: ' + before + ' − ' + total + ' = ' + this.mk.money + ' coins. Tap a dish to eat!', true);
    this.mkRender();
  };
  // ---- eating
  this.mkServeFns = {};
  this.mkServe = (idx) => {
    const e = this.mk.eat; if (e.who !== 0 || e.plates.length) return;
    const id = this.mk.pantry[idx], f = this.mkFood(id); if (!f) return;
    this.ensureAudio(); this.sfx('ui');
    this.mk.pantry.splice(idx, 1); this.mkSave();
    e.plates = [{ icon: this.mkFoodUrl(id), name: this.L(f[1], f[2]), bites: f[6] === 'drink' ? 2 : 4, done: 0, sound: f[4], pay: Math.round(f[3] * 0.9), id, drink: f[6] === 'drink', dkey: 'food-' + id, drows: f[5], dpal: {}, wrapped: this.mkIsPack(id), pile: !!this.MKP.pile[id], noodle: id === 'ramen' }];
    this.mk.msg = ''; this.mkRender();
  };
  this.mkBiteFns = [0, 1, 2, 3, 4].map((i) => () => { if (Date.now() - (this._mkNoClick || 0) < 500) return; this.mkBite(i); });
  // drag the food up to the mouth: the mouth opens when it is close, letting go there takes a bite (or a sip)
  this.mkDragFns = [0, 1, 2, 3, 4].map((i) => (ev) => this.mkDrag(i, ev));
  this.mkNoodleEatUrl = (pl) => {
    const f = pl.done / pl.bites;
    if (pl.rw) { const rw = Object.assign({}, pl.rw, { eaten: f }); return this.pxUrl('ramenE-' + rw.a + (rw.finalTops || []).join(',') + '-' + pl.done + '/' + pl.bites, this.mkRamenRows(rw, true), this.mkRamenPal(rw, true)); }
    const F = this.mkFood(pl.id); if (!F) return pl.icon; const clear = Math.round(3 * f);
    return this.pxUrl('noodle-' + pl.id + '-' + clear, F[5].map((r, y) => (y >= 3 && y < 3 + clear ? r.replace(/[CYWK]/g, 'r') : r)));
  };
  this.mkChopUrl = () => this.pxUrl('chopsticks', ["............bD", "...........bD.", "..........bDbD", ".........bDbD.", "........bDbD..", ".......bDbD...", "......bDbD....", ".....bDbD.....", "....bDbD......", "...byYDY..y...", "...YbY..y.Y...", "...YD.y.YY....", "....y.YY.y....", "....YY.y..Y...", "...Y.y..Y.Y...", "...y..Y.YyS...", "....Y.Sy.Y...."]);
  this.mkDrag = (i, ev) => {
    if (!ev || (ev.button != null && ev.button > 0)) return;
    const btn = ev.currentTarget, img = btn && btn.querySelector('img'), person = document.querySelector('.mk-person');
    { const p0 = this.mk.eat.plates[i]; if (p0 && p0.wrapped) return; }
    if (!img || !person || this.mk.chew || this.mk.sipping != null) return;
    this.ensureAudio();
    try { ev.preventDefault(); } catch (e) {}
    const r0 = img.getBoundingClientRect(), ghost = img.cloneNode();
    ghost.className = 'mk-ghost ' + img.className;
    ghost.style.width = Math.round(r0.width * 1.25) + 'px'; ghost.style.height = Math.round(r0.height * 1.25) + 'px';
    { const pN = this.mk.eat.plates[i]; if (pN && pN.noodle) { ghost.src = this.mkChopUrl(); ghost.className = 'mk-ghost chop'; ghost.style.width = 'auto'; ghost.style.height = Math.round(Math.max(60, r0.height * 1.9)) + 'px'; ghost.dataset.keep = '1'; } }
    ghost.style.left = ev.clientX + 'px'; ghost.style.top = ev.clientY + 'px';
    document.body.appendChild(ghost); if (!ghost.dataset.keep) img.style.visibility = 'hidden';
    const sx = ev.clientX, sy = ev.clientY; let moved = false;
    const near = (x, y) => { const r = person.getBoundingClientRect(); return Math.hypot(x - (r.left + r.width * 0.5), y - (r.top + r.height * 0.48)) < Math.max(56, r.height * 0.3); };
    const move = (e) => {
      ghost.style.left = e.clientX + 'px'; ghost.style.top = e.clientY + 'px';
      if (Math.hypot(e.clientX - sx, e.clientY - sy) > 6) moved = true;
      person.classList.toggle('mouth', near(e.clientX, e.clientY));
    };
    const up = (e) => {
      window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up); window.removeEventListener('pointercancel', up);
      ghost.remove(); img.style.visibility = ''; person.classList.remove('mouth');
      if (!moved) return; // a plain tap is handled by the click
      this._mkNoClick = Date.now();
      if (e.type === 'pointerup' && near(e.clientX, e.clientY)) this.mkBite(i);
    };
    window.addEventListener('pointermove', move); window.addEventListener('pointerup', up); window.addEventListener('pointercancel', up);
  };
  // drinks: the cup stays at the mouth for a moment (slurp), then goes back to the plate with less inside
  this.mkSip = (i) => {
    const e = this.mk.eat, pl = e.plates[i]; if (!pl || pl.done >= pl.bites || this.mk.chew || this.mk.sipping != null) return;
    this.ensureAudio(); this.mkSound(pl.sound); clearTimeout(this.mkSipT2); this.mkSipT2 = setTimeout(() => this.mkSound(pl.sound), 900);
    this.mk.sipping = i; this.mkRender();
    clearTimeout(this.mkSipT); this.mkSipT = setTimeout(() => { this.mk.sipping = null; this.mkBite(i, true); }, 1900);
  };
  this.mkBite = (i, quiet) => {
    const e = this.mk.eat, pl = e.plates[i]; if (!pl || pl.done >= pl.bites || (this.mk.chew && !quiet)) return;
    if (pl.wrapped) { this.ensureAudio(); const dq = this.MKP2.drinks[pl.id] ? this.mkDrinkPack(pl.id, true) : null; this.mkSound(dq ? 'fizz' : 'bag'); pl.wrapped = false; pl.opening = true;
      if (dq) { pl.drows = dq.rows; pl.dpal = dq.pal; pl.dkey = 'dopen-' + pl.id; pl.icon = this.pxUrl(pl.dkey, dq.rows, dq.pal); } else pl.icon = this.mkFoodOpenUrl(pl.id, pl.bites - pl.done, pl.bites); this.mkRender(); setTimeout(() => { pl.opening = false; this.mkRender(); }, 460); return; }
    if (pl.drink && !quiet) return this.mkSip(i);
    this.ensureAudio(); if (!quiet) this.mkSound(pl.sound);
    pl.done += 1; this.mkEmote(pl);
    if (pl.pile) pl.icon = this.mkFoodOpenUrl(pl.id, pl.bites - pl.done, pl.bites);
    if (pl.noodle) pl.icon = this.mkNoodleEatUrl(pl);
    if (pl.drink && pl.drows) pl.icon = this.mkDrinkUrl(pl.dkey, pl.drows, pl.dpal, pl.done, pl.bites);
    if (!quiet) { this.mk.chew = true; clearTimeout(this.mkChewT); this.mkChewT = setTimeout(() => { this.mk.chew = false; this.mkRender(); }, 450); }
    this.mkRender();
    if (pl.done < pl.bites) return;
    if (e.live && e.mart) return this.mkMartPlateDone(pl);
    if (e.live) {
      if (this.mk.live && Math.random() < 0.7) { const c = this.MKJ.eat[Math.floor(Math.random() * this.MKJ.eat.length)]; this.mkChatPush(this.L(c[0], c[1])); }
      if (!e.plates.every((x) => x.done >= x.bites)) return;
      const r = e.reward; this.mk.money += r; this.mkSave(); this.mkEvGain(2);
      setTimeout(() => {
        this.sfx('win'); this.mk.float = '+' + r + ' xu';
        mkSay('Buổi live kết thúc! Người xem thưởng ' + r + ' xu cho ' + (e.what || 'món thạch') + '.', 'Stream over! Viewers paid ' + r + ' coins for ' + (e.whatEn || 'the jelly') + '.', true); e.what = ''; e.whatEn = '';
        e.plates = []; e.live = false; this.mkLiveStop(); this.mk.jelly = null; this.mkRender();
        clearTimeout(this.mkFloatT); this.mkFloatT = setTimeout(() => { this.mk.float = ''; this.mkRender(); }, 1600);
      }, 650);
      return;
    }
    if (e.who === 0) {
      // the player ate it: get back the price minus 10%
      this.mk.money += pl.pay; this.mkSave();
      setTimeout(() => { this.sfx('coin'); e.plates = []; this.mk.float = '+' + pl.pay + ' xu'; mkSay((pl.drink ? 'Uống hết ' : 'Ăn hết ') + pl.name + '! Nhận ' + pl.pay + ' xu (giá trừ 10%)', 'Finished the ' + pl.name + '! +' + pl.pay + ' coins (price minus 10%)', true); this.mkRender(); clearTimeout(this.mkFloatT); this.mkFloatT = setTimeout(() => { this.mk.float = ''; this.mkRender(); }, 1500); }, 600);
    } else if (e.plates.every((x) => x.done >= x.bites)) {
      const r = e.reward;
      this.mk.money += r; this.mkSave(); this.mkEvGain(1);
      setTimeout(() => { this.sfx('win'); this.mk.float = '+' + r + ' xu'; mkSay(e.note + ' Khách trả ' + r + ' xu!', e.noteEn + ' The customer paid ' + r + ' coins!', true); e.plates = []; e.who = 0; this.mk.jelly = null; this.mk.tea = null; this.mkRender(); clearTimeout(this.mkFloatT); this.mkFloatT = setTimeout(() => { this.mk.float = ''; this.mkRender(); }, 1600); }, 650);
    }
  };
  // ---- selling: jelly
  this.MKJ = {"tops": [["mam", "Dâu rừng", "Raspberry", ["....GG....", "...RRRR...", "...RrRR...", "....RR...."]], ["socola", "Tim sô-cô-la", "Chocolate heart", ["..DD..DD..", "..DDDDDD..", "...DDDD...", "....DD...."]], ["chuoi", "Chuối", "Banana", [".......y..", "...YYYYy..", "..YYYYy...", "..yy......"]], ["bacha", "Lá bạc hà", "Mint leaf", ["...G..G...", "..GgG.GgG.", "...GGGG...", "....G....."]]], "names": ["Mèo Mun", "Bé Bơ", "Thỏ Ngọc", "Gấu Mập", "Cún Con", "Su Kem", "Bánh Bao", "Cá Viên", "Kẹo Dẻo", "Bông Gòn"], "chat": [["Chào bạn!", "Hi!"], ["Hôm nay làm món gì vậy?", "What's cooking today?"], ["Góc quay đẹp quá!", "Nice camera angle!"], ["Làm bạn nhé!", "Let's be friends!"], ["Trông ngon quá đi!", "Looks so yummy!"], ["Bạn là nguồn cảm hứng của mình!", "You're my inspiration!"], ["Chia sẻ công thức được không?", "Can you share the recipe?"], ["Mình xem bạn mỗi ngày đó!", "I watch you every day!"], ["Thạch nhìn mát ghê!", "That jelly looks so cool!"], ["Cố lên nha!", "You got this!"]], "eat": [["Ăn ngon quá!", "So tasty!"], ["Tiếng ăn nghe đã tai ghê!", "Those eating sounds!"], ["Mình đói bụng rồi!", "I'm hungry now!"], ["Bạn ăn giỏi quá!", "You eat so well!"], ["Làm sao ăn hết được vậy?", "How do you eat it all?"], ["Thèm quá đi mất!", "I want some too!"]]};
  this.mkJTop = (t) => this.MKJ.tops.find((x) => x[0] === t);
  this.mkJellyTopUrl = (f, m, t) => {
    const F = this.MK.flavors.find((x) => x[0] === f), M = this.MK.molds.find((x) => x[0] === m), T = this.mkJTop(t);
    if (!F || !M) return '';
    const q = this.mkFlavPx(F, (T ? T[3] : []).concat(M[3])); return this.pxUrl('jt-' + f + '|' + m + '|' + (t || ''), q[0], q[1]);
  };
  this.mkJTopIcon = (t) => { const T = this.mkJTop(t); return T ? this.pxUrl('jti-' + t, T[3]) : ''; };
  // ---- jelly levels: every level unlocks one new flavour and one new mould
  this.MKLV = { flav: [["chanh", "Chanh", "Lime", "#b8e04a", "#e6f7a8", ""], ["cam", "Cam", "Orange", "#ff9a3c", "#ffd0a0", ""], ["nho", "Nho", "Grape", "#9a4ab8", "#d6a6ec", ""], ["socola", "Sô-cô-la", "Chocolate", "#8a5530", "#c08a5a", ""], ["sakura", "Hoa anh đào", "Sakura", "#ffb3d0", "#ffe6f0", ""], ["bacha", "Bạc hà", "Mint", "#4fd6b8", "#bff5ea", ""], ["khoaimon", "Khoai môn", "Taro", "#b79ce0", "#e3d6f7", ""], ["thantre", "Than tre", "Bamboo charcoal", "#34343c", "#6a6a78", ""], ["galaxy", "Galaxy", "Galaxy", "#3a2a7a", "#7a5ad8", "galaxy"], ["cauvong", "Cầu vồng", "Rainbow", "#ff6b8a", "#fff6fb", "rainbow"]], mold: [["tho", "Thỏ", "Bunny", [".OO....OO.", ".OJO..OJO.", ".OJJOOJJO.", "OJJJJJJJJO", "OJNJJJJNJO", "OJjJJJJjJO", ".OJJJJJJO.", "..OOOOOO.."]], ["meo", "Mèo", "Cat", ["O........O", "OO......OO", "OJO....OJO", "OJJOOOOJJO", "OJNJJJJNJO", "OJJJjjJJJO", ".OJJJJJJO.", "..OOOOOO.."]], ["ca", "Cá", "Fish", ["...OOOO...", "..OJJJJO.O", ".OJNJJJJOO", "OJJJJJJJJO", ".OJjJJJJOO", "..OJJJJO.O", "...OOOO..."]], ["hoa", "Bông hoa", "Flower", ["...OOOO...", ".OOJJJJOO.", "OJJOJJOJJO", "OJJJjjJJJO", "OJJOJJOJJO", ".OOJJJJOO.", "...OOOO..."]], ["trang", "Trăng", "Moon", ["...OOOO...", "..OJJJO...", ".OJjJO....", ".OJJO.....", ".OJJO.....", ".OJJJO..O.", "..OJJJOOO.", "...OOOO..."]], ["nam", "Nấm", "Mushroom", ["...OOOO...", ".OOJjJJOO.", "OJJjJJJjJO", "OJJJJJJJJO", "OOOOOOOOOO", "...OJJO...", "...OJJO...", "...OOOO..."]], ["may", "Đám mây", "Cloud", ["...OOO....", "..OJjJOOO.", ".OOJJJJJJO", "OJJJJJJJJO", "OJjJJJJJJO", ".OOOOOOOO."]], ["kimcuong", "Kim cương", "Diamond", ["..OOOOOO..", ".OJjJJjJO.", "OOOOOOOOOO", ".OJJJJJJO.", "..OJJJJO..", "...OJJO...", "....OO...."]], ["vuongmien", "Vương miện", "Crown", ["O...OO...O", "OO.OJJO.OO", "OJOJJJJOJO", "OJJJjjJJJO", "OJJJJJJJJO", "OOOOOOOOOO"]], ["capy", "Capybara", "Capybara", [".OO....OO.", "OJJOOOOJJO", "OJJJJJJJJO", "OJNJJJJNJO", "OJJjjjjJJO", "OJjNjjNjJO", "OJJJJJJJJO", ".OOOOOOOO."]]] };
  this.MKLV.flav.forEach((F) => { if (!this.MK.flavors.some((x) => x[0] === F[0])) this.MK.flavors.push(F); });
  this.MKLV.mold.forEach((M) => { if (!this.MK.molds.some((x) => x[0] === M[0])) this.MK.molds.push(M); });
  this.mkUnlockLv = {}; this.MKLV.flav.forEach((F, i) => { this.mkUnlockLv['f:' + F[0]] = i + 2; }); this.MKLV.mold.forEach((M, i) => { this.mkUnlockLv['m:' + M[0]] = i + 2; });
  this.MKLV.top = [["cherry", "Anh đào", "Cherry", ["....GG....", "...G..G...", "..RR..RR..", "..Rr..Rr.."]], ["kemtuoi", "Kem tươi", "Whipped cream", ["...OWWO...", "..OWWWWO..", ".OWWCWWWO.", "OWWWWWWWWO"]], ["kiwi", "Kiwi", "Kiwi", ["...gggg...", "..gGNNGg..", "..gGNNGg..", "...gggg..."]], ["saoduong", "Sao đường", "Sugar star", ["....YY....", "..YYYYYY..", "...YYYY...", "..YY..YY.."]], ["keogau", "Kẹo dẻo gấu", "Gummy bear", ["..R....R..", "..RRRRRR..", "..RNRRNR..", "...RRRR..."]], ["banhquy", "Bánh quy nhỏ", "Mini cookie", ["...bbbb...", "..bDbbDb..", "..bbbDbb..", "...bbbb..."]], ["keobong", "Kẹo bông", "Cotton candy", ["..qq..LL..", ".qqqqLLLL.", ".qqqqLLLL.", "..qq..LL.."]], ["macaron", "Macaron", "Macaron", ["..pppppp..", ".CCCCCCCC.", ".pppppppp.", "..pppppp.."]], ["lavang", "Lá vàng", "Gold leaf", ["...YY.....", "..YyYY....", "...YYyY...", "....YY...."]], ["comcauvong", "Cốm cầu vồng", "Rainbow sprinkles", ["R..Y..G..S", "..p..R..Y.", ".G..S..p..", "Y..R..G..q"]]];
  this.MKLV.top.forEach((T, i) => { if (!this.MKJ.tops.some((x) => x[0] === T[0])) this.MKJ.tops.push(T); this.mkUnlockLv['t:' + T[0]] = i + 2; });
  this.mkLvMax = this.MKLV.flav.length + 1;
  this.mkLvNeed = (lv) => 3 + lv;
  this.mkHas = (kind, id) => (this.mkUnlockLv[kind + ':' + id] || 1) <= (this.mk.lv || 1);
  this.mkFlavPx = (F, rows) => {
    if (F[5] === 'rainbow') {
      const cols = ['#ff5c7a', '#ffa04a', '#ffe14a', '#7ed08a', '#5fb8ff', '#a07aff'], h = rows.length;
      return [rows.map((r, y) => r.replace(/J/g, String(1 + Math.floor(y * 6 / h)))), { 1: cols[0], 2: cols[1], 3: cols[2], 4: cols[3], 5: cols[4], 6: cols[5], j: F[4], J: F[3] }];
    }
    if (F[5] === 'galaxy') return [rows.map((r, y) => r.split('').map((c, x) => (c === 'J' && (x * 7 + y * 13) % 11 === 0 ? 'W' : c === 'J' && (x * 5 + y * 3) % 9 === 0 ? 'p' : c)).join('')), { J: F[3], j: F[4] }];
    return [rows, { J: F[3], j: F[4] }];
  };
  this.mkJellyUrl = (fl, mo) => { const F = this.MK.flavors.find((x) => x[0] === fl), M = this.MK.molds.find((x) => x[0] === mo); if (!F || !M) return ''; const q = this.mkFlavPx(F, M[3]); return this.pxUrl('jelly-' + fl + '|' + mo, q[0], q[1]); };
  this.mkBottleUrl = (fl) => { const F = this.MK.flavors.find((x) => x[0] === fl); if (!F) return ''; const q = this.mkFlavPx(F, this.MK.bottle); return this.pxUrl('bottle-' + fl, q[0], q[1]); };
  this.mkGainXp = (score) => {
    const mk = this.mk; if ((mk.lv || 1) >= this.mkLvMax) return null;
    mk.xp = (mk.xp || 0) + 1 + score; let up = null;
    while ((mk.lv || 1) < this.mkLvMax && mk.xp >= this.mkLvNeed(mk.lv || 1)) { mk.xp -= this.mkLvNeed(mk.lv || 1); mk.lv = (mk.lv || 1) + 1; up = mk.lv; }
    if ((mk.lv || 1) >= this.mkLvMax) mk.xp = 0;
    this.mkSave(); return up;
  };
  // ---- the live stream around jelly making: chat, viewers, gifts
  this.mkLiveStart = () => {
    this.mk.live = { viewers: 800 + Math.floor(Math.random() * 900), chat: [], fx: [], gift: null, giftsLeft: 2, phase: 'pre', n: 0 };
    this.mkChatPush(this.L('Chào mừng!', 'Welcome!'), true);
    clearInterval(this.mkLiveT);
    this.mkLiveT = setInterval(() => this.mkLiveTick(), 1700);
  };
  this.mkLiveStop = () => { clearInterval(this.mkLiveT); this.mkLiveT = null; this.mk.live = null; };
  this.mkChatPush = (text, me, name) => {
    const lv = this.mk.live; if (!lv) return;
    lv.n += 1;
    lv.chat.push({ id: lv.n, text, me: !!me, name: me ? this.L('Bạn', 'You') : name || this.MKJ.names[Math.floor(Math.random() * this.MKJ.names.length)] });
    if (lv.chat.length > 4) lv.chat.shift();
  };
  this.mkLiveTick = () => {
    const lv = this.mk.live; if (!lv) return;
    const pool = lv.kind === 'mart' ? this.MKS.chat : lv.phase === 'eat' ? this.MKJ.eat.concat(this.MKJ.chat) : this.MKJ.chat, c = pool[Math.floor(Math.random() * pool.length)];
    this.mkChatPush(this.L(c[0], c[1]));
    lv.viewers += 20 + Math.floor(Math.random() * (lv.phase === 'eat' ? 260 : 90));
    const em = ['❤', '★', '♪', '♥', '✿'];
    lv.fx.push({ id: lv.n, ch: em[lv.n % em.length], cls: 'mk-emo e' + (lv.n % 4) }); if (lv.fx.length > 6) lv.fx.shift();
    if (lv.phase === 'eat' && lv.giftsLeft > 0 && !lv.gift && Math.random() < 0.3) {
      lv.gift = { name: this.MKJ.names[Math.floor(Math.random() * this.MKJ.names.length)], amt: 10 + 5 * Math.floor(Math.random() * 5) };
    }
    this.mkRender();
  };
  this.mkGiftTake = () => {
    const lv = this.mk.live; if (!lv || !lv.gift) return;
    this.ensureAudio(); this.sfx('coin');
    const g = lv.gift; lv.gift = null; lv.giftsLeft -= 1;
    this.mk.money += g.amt; this.mkSave();
    this.mk.float = '+' + g.amt + ' xu'; clearTimeout(this.mkFloatT); this.mkFloatT = setTimeout(() => { this.mk.float = ''; this.mkRender(); }, 1500);
    this.mkChatPush(this.L('Cảm ơn ' + g.name + ' nhiều nha!', 'Thank you so much, ' + g.name + '!'), true);
    this.mkRender();
  };
  // ---- jelly kitchen: mould -> pour -> chill -> flip -> topping -> rating
  this.mkJSteps = ['mold', 'pour', 'cool', 'flip', 'top', 'rate'];
  this.mkStartJelly = () => {
    this.ensureAudio(); this.sfx('uiOpen');
    this.mkLiveStart();
    this.mk.jelly = { step: 'live', req: null, m: '', f: '', t: '', cool: 0, pouring: false, flipping: false, score: 0, reward: 0 };
    this.mk.view = 'jelly'; this.mk.msg = ''; this.mkRender();
  };
  this.mkJellyGo = () => {
    const j = this.mk.jelly; if (!j) return;
    this.ensureAudio(); this.sfx('uiOpen');
    j.req = { f: pick(this.MK.flavors.filter((F) => this.mkHas('f', F[0])))[0], m: pick(this.MK.molds.filter((M) => this.mkHas('m', M[0])))[0], t: pick(this.MKJ.tops.filter((T) => this.mkHas('t', T[0])))[0], name: this.MKJ.names[Math.floor(Math.random() * this.MKJ.names.length)] };
    j.step = 'req'; this.mkRender();
  };
  this.mkJellyAccept = () => { const j = this.mk.jelly; if (!j) return; this.sfx('ui'); j.step = 'mold'; this.mkChatPush(this.L('Mình làm ngay đây!', 'Making it now!'), true); this.mkRender(); };
  this.mkJMoldFns = {}; this.MK.molds.forEach((M) => { this.mkJMoldFns[M[0]] = () => { const j = this.mk.jelly; if (!j || j.step !== 'mold') return; if (!this.mkHas('m', M[0])) { this.sfx('bump'); mkSay('Khuôn ' + M[1] + ' mở khóa ở cấp ' + this.mkUnlockLv['m:' + M[0]], 'The ' + M[2] + ' mould unlocks at level ' + this.mkUnlockLv['m:' + M[0]]); return this.mkRender(); } this.sfx('ui'); j.mSel = j.mSel === M[0] ? '' : M[0]; this.mkRender(); }; });
  this.mkJMoldOk = () => { const j = this.mk.jelly; if (!j || j.step !== 'mold' || !j.mSel) return; this.ensureAudio(); this.sfx('uiToggle'); j.m = j.mSel; j.step = 'pour'; this.mkRender(); };
  this.mkJBottleFns = {}; this.MK.flavors.forEach((F) => { this.mkJBottleFns[F[0]] = () => {
    const j = this.mk.jelly; if (!j || j.step !== 'pour' || j.pouring || j.f) return;
    if (!this.mkHas('f', F[0])) { this.sfx('bump'); mkSay('Vị ' + F[1] + ' mở khóa ở cấp ' + this.mkUnlockLv['f:' + F[0]], 'The ' + F[2] + ' flavour unlocks at level ' + this.mkUnlockLv['f:' + F[0]]); return this.mkRender(); }
    this.ensureAudio(); this.sfx('ui'); j.fSel = j.fSel === F[0] ? '' : F[0]; this.mkRender();
  }; });
  this.mkJPourOk = () => { const j = this.mk.jelly; if (!j || j.step !== 'pour' || j.pouring) return;
    if (!j.f) { if (!j.fSel) return; this.ensureAudio(); j.f = j.fSel; j.pouring = true; this.mkSound('pour'); this.mkRender(); setTimeout(() => { j.pouring = false; this.mkRender(); }, 1400); return; } this.sfx('uiToggle'); j.step = 'cool'; j.cool = 0; this.mkRender(); };
  this.mkJFan = () => {
    const j = this.mk.jelly; if (!j || j.step !== 'cool' || j.cool >= 100) return;
    this.ensureAudio(); this.mkSound('shake');
    j.cool = Math.min(100, j.cool + 14); this.mkRender();
    if (j.cool >= 100) { this.mkSound('fridge'); setTimeout(() => { j.step = 'flip'; this.mkRender(); }, 700); }
  };
  this.mkJFlip = () => {
    const j = this.mk.jelly; if (!j || j.step !== 'flip' || j.flipping) return;
    this.ensureAudio(); this.sfx('uiOpen'); j.flipping = true; this.mkRender();
    setTimeout(() => { j.flipping = false; j.step = 'top'; this.mkSound('squish'); this.mkRender(); }, 900);
  };
  this.mkJTopFns = {}; this.MKJ.tops.forEach((T) => { this.mkJTopFns[T[0]] = () => { const j = this.mk.jelly; if (!j || j.step !== 'top') return; if (!this.mkHas('t', T[0])) { this.sfx('bump'); mkSay(T[1] + ' mở khóa ở cấp ' + this.mkUnlockLv['t:' + T[0]], T[2] + ' unlocks at level ' + this.mkUnlockLv['t:' + T[0]]); return this.mkRender(); } this.sfx('ui'); j.t = T[0]; this.mkRender(); }; });
  this.mkJTopOk = () => {
    const j = this.mk.jelly; if (!j || j.step !== 'top') return;
    if (!j.t) { this.sfx('bump'); mkSay('Hãy chọn một món trang trí', 'Pick a topping first'); return this.mkRender(); }
    const r = j.req, hit = (j.f === r.f ? 1 : 0) + (j.m === r.m ? 1 : 0) + (j.t === r.t ? 1 : 0);
    j.score = hit; j.reward = [10, 25, 40, 60][hit]; j.step = 'rate'; this.mk.msg = ''; j.xpGain = (this.mk.lv || 1) < this.mkLvMax ? 1 + hit : 0; j.lvUp = this.mkGainXp(hit);
    this.sfx(hit === 3 || j.lvUp ? 'win' : 'coin'); if (j.lvUp) this.mkChatPush(this.L('Chúc mừng lên cấp!', 'Congrats on levelling up!'));
    this.mkChatPush(hit === 3 ? this.L('Đúng y như mình muốn!', 'Exactly what I wanted!') : this.L('Cũng ngon nè!', 'Still looks yummy!'), false, r.name);
    this.mkRender();
  };
  this.mkJServe = () => {
    const j = this.mk.jelly; if (!j || j.step !== 'rate') return;
    this.ensureAudio(); this.sfx('uiOpen');
    this.mkStash();
    const icon = this.mkJellyTopUrl(j.f, j.m, j.t), e = this.mk.eat;
    e.who = 0; e.live = true; e.reward = j.reward;
    e.plates = [0, 1, 2].map(() => ({ icon, name: '', bites: 3, done: 0, sound: 'squish', rainbow: j.f === 'cauvong' }));
    if (this.mk.live) this.mk.live.phase = 'eat';
    this.mkChatPush(this.L('Mình ăn thử nha mọi người!', "Let's taste it, everyone!"), true);
    this.mk.view = 'table'; mkSay('Đang live! Kéo từng phần thạch lên miệng để ăn cho người xem xem nhé!', "You're live! Drag each piece of jelly to the mouth for your viewers!", true);
    this.mkRender();
  };
  this.mkJQuit = () => { this.mkLiveStop(); this.mk.jelly = null; this.mk.view = 'sell'; this.mkRender(); };
  // ================= Milk tea, step by step: cup -> tea -> scoop -> bottom topping -> ice -> top topping -> lid -> straw -> serve =================
  this.MKT = { bases: [["truyenthong", "Trà sữa truyền thống", "Classic milk tea", "#c98a5a", 1], ["matcha", "Trà sữa matcha", "Matcha milk tea", "#8fcf8a", 1], ["khoaimon", "Trà sữa khoai môn", "Taro milk tea", "#b9a0e8", 1], ["dau", "Trà sữa dâu", "Strawberry milk tea", "#ff9bb8", 1], ["socola", "Trà sữa sô-cô-la", "Chocolate milk tea", "#8a5530", 2], ["olong", "Trà sữa ô long", "Oolong milk tea", "#d9a066", 3], ["xoai", "Trà sữa xoài", "Mango milk tea", "#ffc24a", 4], ["vietquat", "Trà sữa việt quất", "Blueberry milk tea", "#8a7bff", 5], ["duongden", "Sữa tươi đường đen", "Brown sugar milk", "#a0623a", 6], ["bacha", "Trà sữa bạc hà", "Mint milk tea", "#7fe0c8", 7]], bots: [["tranchau", "Trân châu đen", "Black pearls", "#2b2340", "#5a4a70", "pearl", 1], ["thachdua", "Thạch dừa", "Coconut jelly", "#ffffff", "#e8eef5", "cube", 1], ["pudding", "Pudding trứng", "Egg pudding", "#ffd36e", "#ffe7a8", "layer", 1], ["tranchautrang", "Trân châu trắng", "White pearls", "#f4f0ea", "#d8d0c4", "pearl", 2], ["thachcafe", "Thạch cà phê", "Coffee jelly", "#5a3418", "#8a5530", "cube", 3], ["nhadam", "Nha đam", "Aloe vera", "#d8f5c8", "#a6e8b0", "cube", 4], ["daudo", "Đậu đỏ", "Red beans", "#a0303a", "#c85a64", "pearl", 5], ["thachcauvong", "Thạch cầu vồng", "Rainbow jelly", "#ff5c7a", "#ffe14a", "rainbow", 6], ["tranchauduong", "Trân châu đường đen", "Brown sugar pearls", "#6e3f20", "#a0623a", "pearl", 7]], tops: [["whipping", "Kem tươi (whipping cream)", "Whipped cream", "#ffffff", "#fff3e0", 1], ["mochi", "Mochi", "Mochi", "#fff0f6", "#ffb3d0", 2], ["chanmeo", "Thạch chân mèo", "Cat paw jelly", "#ffc4dd", "#ff6b9a", 3], ["kemcheese", "Kem phô mai", "Cheese foam", "#fff3c4", "#ffd36e", 4], ["oreo", "Bánh oreo vụn", "Cookie crumbs", "#ffffff", "#2b2340", 5], ["dautay", "Dâu tây lát", "Strawberry slices", "#ff6b8a", "#ffd6dc", 6], ["keobong", "Kẹo bông", "Cotton candy", "#ffb3d0", "#c9b6ff", 7]], steps: ['cup', 'tea', 'scoop', 'bot', 'ice', 'top', 'lid', 'straw'] };
  this.mkTeaMax = 7;
  this.mkTHas = (list, id) => { const x = this.MKT[list].find((q) => q[0] === id); return !!x && x[x.length - 1] <= (this.mk.tlv || 1); };
  this.mkTeaPal = (st) => {
    const B = this.MKT.bases.find((x) => x[0] === st.b), O = this.MKT.bots.find((x) => x[0] === st.bot), U = this.MKT.tops.find((x) => x[0] === st.top);
    return { e: '#f3fbff', T: B ? B[3] : '#f3fbff', B: O ? O[3] : '#000', b: O ? O[4] : '#000', I: '#e8f8ff', u: U ? U[3] : '#fff', v: U ? U[4] : '#fff', l: '#eaf6ff', 1: '#ff5c7a', 2: '#ffa04a', 3: '#ffe14a', 4: '#7ed08a', 5: '#5fb8ff', 6: '#a07aff' };
  };
  this.mkTeaRows = (st) => {
    const W = 16, H = 24, rim = 7, g = []; for (let y = 0; y < H; y++) g.push(new Array(W).fill('.'));
    for (let y = rim + 1; y < H; y++) { const k = Math.floor((y - rim - 1) / 6), l = 1 + k, r = 14 - k; g[y][l] = 'O'; g[y][r] = 'O'; for (let x = l + 1; x < r; x++) g[y][x] = y === H - 1 ? 'O' : 'e'; if (y === H - 1) { g[y][l] = 'O'; g[y][r] = 'O'; } }
    for (let x = 0; x < W; x++) g[rim][x] = 'O';
    const top = rim + 1, bot = H - 2, n = bot - top + 1, lvl = Math.round(n * Math.min(3, st.f || 0) / 3);
    for (let y = bot; y > bot - lvl; y--) for (let x = 0; x < W; x++) if (g[y][x] === 'e') g[y][x] = 'T';
    const O = this.MKT.bots.find((x) => x[0] === st.bot);
    if (O) for (let y = bot - 3; y <= bot; y++) for (let x = 0; x < W; x++) {
      if (g[y][x] !== 'e' && g[y][x] !== 'T') continue;
      const p = O[5];
      if (p === 'layer') g[y][x] = y === bot - 3 ? 'b' : 'B';
      else if (p === 'pearl') { if ((y % 2 === 0 && x % 3 !== 0) || (y % 2 === 1 && x % 3 === 1)) g[y][x] = (x + y) % 5 === 0 ? 'b' : 'B'; }
      else if (p === 'cube') { if ((Math.floor(x / 2) + Math.floor(y / 2)) % 2 === 0) g[y][x] = x % 2 ? 'b' : 'B'; }
      else if (p === 'rainbow') { if ((Math.floor(x / 2) + Math.floor(y / 2)) % 2 === 0) g[y][x] = String(1 + ((Math.floor(x / 2) + y) % 6)); }
    }
    [[3, 10], [9, 11], [6, 13]].slice(0, st.ice || 0).forEach((c) => { const x = c[0], y = c[1]; g[y][x] = 'I'; g[y][x + 1] = 'I'; g[y][x + 2] = 'S'; g[y + 1][x] = 'I'; g[y + 1][x + 1] = 'S'; g[y + 1][x + 2] = 'S'; });
    if (st.top) { [[2, 13], [3, 12], [4, 11], [6, 9]].forEach((s, i) => { const y = rim - 1 - i; for (let x = s[0]; x <= s[1]; x++) g[y][x] = (x * 3 + y * 5) % 4 === 0 ? 'v' : 'u'; }); }
    if (st.lid) {
      for (let y = rim - 5; y < rim; y++) for (let x = 1; x < 15; x++) if (g[y][x] === '.') g[y][x] = 'l';
      [[5, 10, rim - 5]].forEach((q) => { for (let x = q[0]; x <= q[1]; x++) g[q[2]][x] = 'O'; });
      g[rim - 4][3] = 'O'; g[rim - 4][4] = 'O'; g[rim - 4][11] = 'O'; g[rim - 4][12] = 'O';
      g[rim - 3][2] = 'O'; g[rim - 3][13] = 'O'; g[rim - 2][1] = 'O'; g[rim - 2][14] = 'O'; g[rim - 1][1] = 'O'; g[rim - 1][14] = 'O';
      for (let y = rim - 5; y < rim; y++) for (let x = 0; x < W; x++) { if (g[y][x] === 'l' && ((y === rim - 4 && (x < 4 || x > 11)) || (y === rim - 5 && (x < 5 || x > 10)) || (y === rim - 3 && (x < 2 || x > 13)) || (y >= rim - 2 && (x < 1 || x > 14)))) g[y][x] = '.'; }
    }
    if (st.straw) for (let y = 0; y <= rim + 6; y++) { g[y][10] = 'R'; g[y][11] = y % 3 === 0 ? 'r' : 'R'; }
    return g.map((r) => r.join(''));
  };
  this.mkTeaUrl = (st) => this.pxUrl('tea2-' + [st.b, st.f, st.bot, st.ice, st.top, st.lid ? 1 : 0, st.straw ? 1 : 0].join('|'), this.mkTeaRows(st), this.mkTeaPal(st));
  this.mkPotUrl = (id) => { const B = this.MKT.bases.find((x) => x[0] === id); return B ? this.pxUrl('pot-' + id, ['..OOOOOO..', '.OWWWWWWO.', 'OOOOOOOOOO', 'OTTTTTTTTO', 'OTWTTTTTTO', 'OTTTTTTTTO', 'OTTTTTTTTO', '.OOOOOOOO.'], { T: B[3] }) : ''; };
  this.mkBotUrl = (id) => this.pxUrl('boti-' + id, this.mkTeaRows({ b: '', f: 0, bot: id }).slice(17, 23).map((r) => r.slice(1, 15)), this.mkTeaPal({ bot: id }));
  this.mkTopUrl2 = (id) => this.pxUrl('topi-' + id, this.mkTeaRows({ top: id }).slice(2, 7).map((r) => r.slice(1, 15).replace(/O/g, '.')), this.mkTeaPal({ top: id }));
  this.mkStartTea = () => {
    this.ensureAudio(); this.sfx('uiOpen');
    const ok = (list) => this.MKT[list].filter((x) => this.mkTHas(list, x[0]));
    this.mk.tea = { v2: true, order: { b: pick(ok('bases'))[0], bot: pick(ok('bots'))[0], top: Math.random() < 0.4 ? '' : pick(ok('tops'))[0] }, step: 'cup', b: '', f: 0, bot: '', ice: 0, top: null, lid: false, straw: false, busy: false, cust: 1 + Math.floor(Math.random() * 4) };
    this.mk.view = 'tea'; this.mk.msg = ''; this.mkRender();
  };
  this.mkTNext = (step, ms) => { const t = this.mk.tea; t.busy = true; this.mkRender(); clearTimeout(this.mkTeaT); this.mkTeaT = setTimeout(() => { if (this.mk.tea === t) { t.busy = false; t.step = step; this.mkRender(); } }, ms || 450); };
  this.mkTCup = () => { const t = this.mk.tea; if (!t || t.step !== 'cup' || t.busy) return; this.ensureAudio(); this.sfx('uiToggle'); t.got = true; this.mkTNext('tea', 500); };
  this.mkTBaseFns = {}; this.MKT.bases.forEach((B) => { this.mkTBaseFns[B[0]] = () => {
    const t = this.mk.tea; if (!t || t.step !== 'tea' || t.busy) return; this.ensureAudio();
    if (!this.mkTHas('bases', B[0])) { this.sfx('bump'); mkSay(B[1] + ' mở khóa ở cấp trà sữa ' + B[4], B[2] + ' unlocks at milk tea level ' + B[4]); return this.mkRender(); }
    this.sfx('ui'); t.b = t.b === B[0] ? '' : B[0]; this.mkRender();
  }; });
  this.mkTScoop = () => { const t = this.mk.tea; if (!t || t.step !== 'scoop' || t.busy || t.f >= 3) return; this.ensureAudio(); this.mkSound('pour'); t.f += 1; t.ladle = (t.ladle || 0) + 1; if (t.f >= 3) this.mkTNext('bot', 700); else this.mkRender(); };
  this.mkTBotFns = {}; this.MKT.bots.forEach((O) => { this.mkTBotFns[O[0]] = () => {
    const t = this.mk.tea; if (!t || t.step !== 'bot' || t.busy) return; this.ensureAudio();
    if (!this.mkTHas('bots', O[0])) { this.sfx('bump'); mkSay(O[1] + ' mở khóa ở cấp trà sữa ' + O[6], O[2] + ' unlocks at milk tea level ' + O[6]); return this.mkRender(); }
    this.sfx('ui'); t.bot = t.bot === O[0] ? '' : O[0]; this.mkRender();
  }; });
  this.mkTStepOk = () => { const t = this.mk.tea; if (!t || t.busy) return; this.ensureAudio();
    if (t.step === 'tea' && t.b) { this.sfx('uiToggle'); this.mkTNext('scoop', 350); } else if (t.step === 'bot' && t.bot) { this.mkSound('squish'); this.mkTNext('ice', 500); } else if (t.step === 'top') this.mkTTopOk(); };
  this.mkTIce = () => { const t = this.mk.tea; if (!t || t.step !== 'ice' || t.busy || t.ice >= 3) return; this.ensureAudio(); this.mkSound('crunch'); t.ice += 1; if (t.ice >= 3) this.mkTNext('top', 600); else this.mkRender(); };
  this.mkTTopFns = {}; this.MKT.tops.forEach((U) => { this.mkTTopFns[U[0]] = () => {
    const t = this.mk.tea; if (!t || t.step !== 'top' || t.busy) return; this.ensureAudio();
    if (!this.mkTHas('tops', U[0])) { this.sfx('bump'); mkSay(U[1] + ' mở khóa ở cấp trà sữa ' + U[5], U[2] + ' unlocks at milk tea level ' + U[5]); return this.mkRender(); }
    this.mkSound('squish'); t.top = t.top === U[0] ? null : U[0]; this.mkRender();
  }; });
  this.mkTNoTop = () => { const t = this.mk.tea; if (!t || t.step !== 'top' || t.busy) return; this.ensureAudio(); this.sfx('ui'); t.top = t.top === '' ? null : ''; this.mkRender(); };
  this.mkTTopOk = () => { const t = this.mk.tea; if (!t || t.step !== 'top' || t.busy) return; this.ensureAudio(); if (t.top == null) { this.sfx('bump'); mkSay('Chọn một topping trên hoặc bấm "Không thêm" trước', 'Pick a top topping or "No top topping" first'); return this.mkRender(); } this.sfx('uiToggle'); this.mk.msg = ''; this.mkTNext('lid', 400); };
  this.mkTLid = () => { const t = this.mk.tea; if (!t || t.step !== 'lid' || t.busy) return; this.ensureAudio(); this.sfx('uiToggle'); t.lid = true; this.mkTNext('straw', 500); };
  this.mkTStraw = () => {
    const t = this.mk.tea; if (!t || t.step !== 'straw' || t.busy) return; this.ensureAudio(); this.sfx('uiToggle'); t.straw = true;
    const o = t.order, hit = (t.b === o.b ? 1 : 0) + (t.bot === o.bot ? 1 : 0) + ((t.top || '') === (o.top || '') ? 1 : 0);
    t.score = hit; t.reward = [6, 15, 25, 40][hit];
    const mk = this.mk; t.xpGain = 0; t.lvUp = 0;
    if ((mk.tlv || 1) < this.mkTeaMax) {
      t.xpGain = 1 + hit; mk.txp = (mk.txp || 0) + t.xpGain;
      while ((mk.tlv || 1) < this.mkTeaMax && mk.txp >= this.mkLvNeed(mk.tlv || 1)) { mk.txp -= this.mkLvNeed(mk.tlv || 1); mk.tlv = (mk.tlv || 1) + 1; t.lvUp = mk.tlv; }
      if (mk.tlv >= this.mkTeaMax) mk.txp = 0;
      this.mkSave();
    }
    this.sfx(hit === 3 || t.lvUp ? 'win' : 'coin'); this.mkTNext('done', 500);
  };
  this.mkTQuit = () => { clearTimeout(this.mkTeaT); this.mk.tea = null; this.mk.view = 'sell'; this.mkRender(); };
  this.mkServeTea = () => {
    const t = this.mk.tea; if (!t || t.step !== 'done') return;
    this.ensureAudio(); this.sfx('uiOpen');
    this.mkStash();
    const st = { b: t.b, f: 3, bot: t.bot, ice: t.ice, top: t.top, lid: true, straw: true }, rows = this.mkTeaRows(st), pal = this.mkTeaPal(st), key = 'tea2-' + [st.b, 3, st.bot, st.ice, st.top, 1, 1].join('|');
    const e = this.mk.eat; e.who = t.cust; e.reward = t.reward;
    e.plates = [{ icon: this.pxUrl(key, rows, pal), name: '', bites: 2, done: 0, sound: 'sip', drink: true, dkey: key, drows: rows, dpal: pal }];
    e.note = t.score === 3 ? this.L('Đúng y ly khách gọi!', 'Exactly what they ordered!') : this.L('Chưa đúng hết ly khách gọi…', 'Not quite what they ordered…');
    e.noteEn = t.score === 3 ? 'Exactly what they ordered!' : 'Not quite what they ordered…';
    this.mk.view = 'table'; mkSay('Đã mang trà sữa ra! Kéo ly lên miệng khách để khách uống nhé!', 'Milk tea served! Drag the cup to the customer\'s mouth!', true);
    this.mkRender();
  };
  // ================= Two more side jobs: rolled ice cream (live) and ramen (customer) =================
  this.MKW = { roll: {"a": [["vani", "Vani", "Vanilla", "#fff3d6", 1], ["dau", "Dâu", "Strawberry", "#ffb3c4", 1], ["socola", "Sô-cô-la", "Chocolate", "#a0623a", 1], ["matcha", "Matcha", "Matcha", "#a6dca0", 2], ["xoai", "Xoài", "Mango", "#ffd36e", 3], ["vietquat", "Việt quất", "Blueberry", "#b9a0e8", 4], ["bacha", "Bạc hà", "Mint", "#a6f0e0", 5], ["cauvong", "Cầu vồng", "Rainbow", "rainbow", 6]], "b": [["dau", "Dâu tây", "Strawberries", "#e8475a", 1], ["chuoi", "Chuối", "Banana", "#ffe14a", 1], ["oreo", "Bánh oreo", "Cookies", "#2b2340", 1], ["xoai", "Xoài", "Mango", "#ff9a3c", 2], ["kiwi", "Kiwi", "Kiwi", "#4fae66", 3], ["vietquat", "Việt quất", "Blueberries", "#5a4ab8", 4], ["hanhnhan", "Hạnh nhân", "Almonds", "#c08a5a", 5], ["keocauvong", "Kẹo cầu vồng", "Rainbow candy", "rainbow", 6]], "c": [["socola", "Sốt sô-cô-la", "Chocolate sauce", "#5a3418", 1], ["dau", "Sốt dâu", "Strawberry sauce", "#e8475a", 1], ["caramel", "Caramel", "Caramel", "#e0a82b", 1], ["matcha", "Sốt matcha", "Matcha sauce", "#4fae66", 2], ["suadac", "Sữa đặc", "Condensed milk", "#fffaf0", 3], ["vietquat", "Sốt việt quất", "Blueberry sauce", "#6b4fa0", 4], ["bacha", "Sốt bạc hà", "Mint sauce", "#4fd6b8", 5], ["cauvong", "Sốt cầu vồng", "Rainbow sauce", "rainbow", 6]]}, ramen: {"a": [["miso", "Miso", "Miso", "#e0a860", 1, 0], ["tonkotsu", "Xương heo", "Pork bone", "#f4ead8", 1, 0], ["shoyu", "Nước tương", "Shoyu", "#a0622a", 1, 0], ["cay", "Cay", "Spicy", "#e8473a", 2, 2], ["kimchi", "Kim chi", "Kimchi", "#ff7a4a", 3, 1], ["cari", "Cà ri", "Curry", "#ffb52a", 4, 0], ["suadau", "Sữa đậu nành", "Soy milk", "#fff6e6", 5, 0], ["cauvong", "Cầu vồng", "Rainbow", "rainbow", 6, 0]], "t": [["trung", "Trứng lòng đào", "Soft egg", ["WWWW", "WKKW", ".WW."], 1], ["naruto", "Chả cá", "Fish cake", [".WW.", "WqqW", ".WW."], 1], ["xaxiu", "Thịt xá xíu", "Chashu pork", ["bbbb", "bDDb", "bbbb"], 1], ["hanh", "Hành lá", "Spring onion", ["G.G.", ".g.G", "G.g."], 1], ["rong", "Rong biển", "Seaweed", ["NN", "NN", "NN"], 2], ["bap", "Bắp", "Sweet corn", ["YyYy", "yYyY"], 3], ["tom", "Tôm", "Shrimp", ["KKr.", "K..r", ".KKr"], 4], ["nam", "Nấm", "Mushroom", [".bb.", "bbbb", ".b.."], 5], ["phomai", "Phô mai", "Cheese", ["YYY", "YWY", "YYY"], 6]]}, max: 6, rollSteps: ['milk', 'mix', 'spread', 'roll', 'top'], ramenSteps: ['broth', 'boil', 'pour', 'top'] };
  this.mkWHas = (kind, item) => item[4] <= ((this.mk.wlv || {})[kind] || 1);
  this.mkWFind = (kind, list, id) => this.MKW[kind][list].find((x) => x[0] === id);
  this.mkWCol = (c, x, y) => (c === 'rainbow' ? String(1 + (((x || 0) + (y || 0)) % 6)) : null);
  this.mkRollRows = (w, final) => {
    const A = this.mkWFind('roll', 'a', w.a || w.aSel), B = this.mkWFind('roll', 'b', w.b), C = this.mkWFind('roll', 'c', final ? w.c : (w.c || w.cSel));
    const pa = (x, y) => (A ? this.mkWCol(A[3], x, 0) || 'A' : 'S'), pb = (x, y) => (B ? this.mkWCol(B[3], x, y) || 'B' : 'B'), pc = (x, y) => (C ? this.mkWCol(C[3], x, y) || 'C' : 'C');
    if (final || w.step === 'top' || w.step === 'rate') {
      const g = []; for (let y = 0; y < 6; y++) g.push(new Array(16).fill('.'));
      [1, 4, 7, 10].forEach((x0) => { ['OOO', 'OAO', 'OBO', 'OAO', 'OBO', 'OOO'].forEach((r, y) => r.split('').forEach((c, dx) => { g[y][x0 + dx + 1] = c === 'A' ? pa(x0 + dx, y) : c === 'B' ? (B ? pb(x0 + dx, y) : pa(x0 + dx, y)) : c; })); });
      if (C) for (let y = 0; y < 3; y++) for (let x = 1; x < 15; x++) if (g[y][x] !== '.' && (x + y) % 3 === 0) g[y][x] = pc(x, y);
      return g.map((r) => r.join('')).concat(['OOOOOOOOOOOOOOOO', '.OqqqqqqqqqqqqO.', '.OqWqqqqqqqqqqO.', '..OqqqqqqqqqqO..', '..OqqqqqqqqqqO..', '...OqqqqqqqqO...', '...OOOOOOOOOO...']);
    }
    const W = 24, H = 12, g = [];
    for (let y = 0; y < H; y++) { const r = []; for (let x = 0; x < W; x++) r.push(y === 0 || y === H - 1 || x === 0 || x === W - 1 ? 'O' : ((x - y) % 9 === 0 ? 'W' : 'S')); g.push(r); }
    if (A && (w.a || w.aSel) && (w.step !== 'milk' || w.a)) {
      const rx = Math.max(2, 4 + (w.spread || 0) * 1.6 - (w.rolls || 0) * 2.2), ry = Math.max(1.5, 2.2 + (w.spread || 0) * 0.6 - (w.rolls || 0) * 0.5), cx = 12, cy = 6.5;
      const pts = [[9, 5], [14, 7], [11, 8], [16, 5], [8, 7], [13, 4], [10, 6], [15, 8], [7, 6], [17, 7], [12, 6], [9, 8]];
      for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) { const d = ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2; if (d <= 1) g[y][x] = w.frozen && (x + y) % 4 === 0 ? 'W' : pa(x, y); }
      if (B && w.b) pts.slice(0, Math.min(12, (w.mix || 0) * 2)).forEach((p) => { const d = ((p[0] - cx) / rx) ** 2 + ((p[1] - cy) / ry) ** 2; if (d <= 1) g[p[1]][p[0]] = pb(p[0], p[1]); });
      for (let i = 0; i < (w.rolls || 0); i++) ['OAO', 'ABA', 'OAO'].forEach((r, dy) => r.split('').forEach((c, dx) => { const x = 2 + i * 5 + dx, y = 1 + dy; g[y][x] = c === 'A' ? pa(x, y) : c === 'B' ? (B ? pb(x, y) : pa(x, y)) : c; }));
    }
    return g.map((r) => r.join(''));
  };
  this.mkRollPal = (w, final) => { const A = this.mkWFind('roll', 'a', w.a || w.aSel), B = this.mkWFind('roll', 'b', w.b), C = this.mkWFind('roll', 'c', final ? w.c : (w.c || w.cSel)); return { A: A && A[3] !== 'rainbow' ? A[3] : '#fff', B: B && B[3] !== 'rainbow' ? B[3] : '#fff', C: C && C[3] !== 'rainbow' ? C[3] : '#fff', S: '#d6e4f0' }; };
  this.mkRollUrl = (w, final) => this.pxUrl('roll-' + [w.a || w.aSel, w.b, final ? w.c : (w.c || w.cSel), w.step, w.mix, w.spread, w.frozen ? 1 : 0, w.rolls, final ? 'f' : ''].join('|'), this.mkRollRows(w, final), this.mkRollPal(w, final));
  this.mkRamenRows = (r, final) => {
    if (!final && r.step === 'boil') {
      const steam = r.boiling ? ['...W....W...W...', '.....W....W.....'] : ['................', '................'];
      const g = steam.concat(['..OOOOOOOOOOOO..', '.OvvvvvvvvvvvvO.', 'OuOOOOOOOOOOOOuO', '.OuuuuuuuuuuuuO.', '.OuWuuuuuuuuuuO.', '.OuuuuuuuuuuuuO.', '..OuuuuuuuuuuO..', '...OOOOOOOOOO...']).map((x) => x.split(''));
      if (r.boiling) for (let x = 2; x < 14; x++) g[3][x] = x % 3 === 1 ? 'n' : (x + Math.floor((r.boil || 0) / 5)) % 5 === 0 ? 'W' : 'v';
      return g.map((x) => x.join(''));
    }
    const g = ['..OOOOOOOOOOOOOO..', '.OAAAAAAAAAAAAAAO.', 'OAAAAAAAAAAAAAAAAO', 'OAAAAAAAAAAAAAAAAO', '.OOOOOOOOOOOOOOOO.', '..ORRRRRRRRRRRRO..', '..ORWRRWRRWRRWRO..', '...ORRRRRRRRRRO...', '....OOOOOOOOOO....', '......OOOOOO......'].map((x) => x.split(''));
    const Bth = this.mkWFind('ramen', 'a', r.a || r.aSel), hasBroth = final || (Bth && (r.step === 'broth' || r.poured || r.step === 'top' || r.step === 'rate'));
    for (let y = 0; y < 4; y++) for (let x = 0; x < 18; x++) if (g[y][x] === 'A') g[y][x] = hasBroth ? (this.mkWCol(Bth[3], x, 0) || 'A') : 'e';
    const ef = r.eaten || 0, noodles = final || r.done; if (noodles) for (let y = 1; y < 4; y++) if (y > Math.round(3 * ef)) for (let x = 0; x < 18; x++) if (g[y][x] !== 'O' && g[y][x] !== '.' && ((x + y * 2) % 4 < 2)) g[y][x] = 'n';
    const tops0 = final ? (r.finalTops || r.tops || []) : (r.tops || []), tops = tops0.slice(0, Math.ceil(tops0.length * (1 - ef)));
    [[2, 0], [7, 1], [12, 0]].forEach((p, i) => { const T = tops[i] && this.mkWFind('ramen', 't', tops[i]); if (!T) return; T[3].forEach((row, dy) => row.split('').forEach((c, dx) => { if (c !== '.' && g[p[1] + dy] && g[p[1] + dy][p[0] + dx] !== undefined) g[p[1] + dy][p[0] + dx] = c; })); });
    return g.map((x) => x.join(''));
  };
  this.mkRamenPal = (r, final) => { const B = this.mkWFind('ramen', 'a', r.a || r.aSel), nd = final ? 'vua' : r.done; return { A: B && B[3] !== 'rainbow' ? B[3] : '#fff', e: '#d8cfc6', n: nd === 'song' ? '#fff6c0' : nd === 'nat' ? '#c49a48' : '#ffd84a', u: '#9aa4b8', v: '#cfe8ff' }; };
  this.mkRamenUrl = (r, final) => this.pxUrl('ramen-' + [r.a || r.aSel, r.step, r.done, r.poured ? 1 : 0, r.boiling ? Math.floor((r.boil || 0) / 5) : '', (final ? (r.finalTops || r.tops || []) : (r.tops || [])).join(','), final ? 'f' : ''].join('|'), this.mkRamenRows(r, final), this.mkRamenPal(r, final));
  this.mkWIcon = (kind, list, X) => {
    if (kind === 'roll') {
      const p = list === 'a' ? ['.OOO.', 'OAWAO', 'OAAAO', '.OOO.'] : list === 'b' ? ['..O..', '.OAO.', 'OAAAO', '.OAO.', '..O..'] : ['..O..', '.OAO.', 'OAAAO', 'OAAAO', '.OOO.'];
      const rows = p.map((r, y) => r.split('').map((c, x) => (c === 'A' && X[3] === 'rainbow' ? String(1 + ((x + y) % 6)) : c)).join(''));
      return this.pxUrl('wic-' + list + X[0], rows, { A: X[3] === 'rainbow' ? '#fff' : X[3] });
    }
    if (list === 'a') { const rows = ['.OOOOOOOO.', 'OAAAAAAAAO', '.ORRRRRRO.', '..OOOOOO..'].map((r) => r.split('').map((c, x) => (c === 'A' && X[3] === 'rainbow' ? String(1 + (x % 6)) : c)).join('')); return this.pxUrl('wic-ra' + X[0], rows, { A: X[3] === 'rainbow' ? '#fff' : X[3] }); }
    return this.pxUrl('wic-rt' + X[0], X[3]);
  };
  this.mkStartRoll = () => {
    this.ensureAudio(); this.sfx('uiOpen');
    const lv = (this.mk.wlv || {}).roll || 1, ok = (l) => this.MKW.roll[l].filter((x) => x[4] <= lv);
    this.mk.work = { kind: 'roll', step: 'milk', order: { a: pick(ok('a'))[0], b: pick(ok('b'))[0], c: pick(ok('c'))[0] }, name: this.MKJ.names[Math.floor(Math.random() * this.MKJ.names.length)], a: '', b: '', c: '', aSel: '', bSel: '', cSel: '', mix: 0, spread: 0, rolls: 0, frozen: false, busy: false };
    this.mk.view = 'work'; this.mk.msg = ''; this.mkRender();
  };
  this.mkStartRamen = () => {
    this.ensureAudio(); this.sfx('uiOpen');
    const lv = (this.mk.wlv || {}).ramen || 1, ts = this.MKW.ramen.t.filter((x) => x[4] <= lv).map((x) => x[0]), t1 = pick(ts); let t2 = pick(ts); while (t2 === t1 && ts.length > 1) t2 = pick(ts);
    this.mk.work = { kind: 'ramen', step: 'broth', order: { a: pick(this.MKW.ramen.a.filter((x) => x[4] <= lv))[0], t: [t1, t2] }, a: '', aSel: '', boil: 0, boiling: false, done: '', poured: false, tops: [], busy: false, cust: 1 + Math.floor(Math.random() * 4) };
    this.mk.view = 'work'; this.mk.msg = ''; this.mkRender();
  };
  this.mkWNext = (step, ms, fn) => { const w = this.mk.work; w.busy = true; this.mkRender(); clearTimeout(this.mkWorkT); this.mkWorkT = setTimeout(() => { if (this.mk.work === w) { w.busy = false; if (fn) fn(w); w.step = step; this.mkRender(); } }, ms || 450); };
  this.mkWPickFns = {};
  ['roll', 'ramen'].forEach((kind) => Object.keys(this.MKW[kind]).forEach((list) => this.MKW[kind][list].forEach((X) => { this.mkWPickFns[kind + list + X[0]] = () => {
    const w = this.mk.work; if (!w || w.kind !== kind || w.busy) return; this.ensureAudio();
    if (!this.mkWHas(kind, X)) { this.sfx('bump'); mkSay(X[1] + ' mở khóa ở cấp ' + X[4], X[2] + ' unlocks at level ' + X[4]); return this.mkRender(); }
    this.sfx('ui');
    if (kind === 'roll') { const k = list + 'Sel'; w[k] = w[k] === X[0] ? '' : X[0]; }
    else if (list === 'a') w.aSel = w.aSel === X[0] ? '' : X[0];
    else { const i = w.tops.indexOf(X[0]); if (i >= 0) w.tops.splice(i, 1); else if (w.tops.length < 3) w.tops.push(X[0]); else { this.sfx('bump'); mkSay('Tối đa 3 topping thôi nha', '3 toppings max'); } }
    this.mkRender();
  }; })));
  this.mkWOk = () => {
    const w = this.mk.work; if (!w || w.busy) return; if (w.kind === 'roll2') return this.mkW2Ok(); this.ensureAudio();
    if (w.kind === 'roll') {
      if (w.step === 'milk' && w.aSel) { w.a = w.aSel; this.mkSound('pour'); this.mkWNext('mix', 900); }
      else if (w.step === 'mix' && !w.b && w.bSel) { w.b = w.bSel; this.sfx('uiToggle'); this.mkRender(); }
      else if (w.step === 'top' && w.cSel) { w.c = w.cSel; this.mkSound('squish'); this.mkWFinish(); }
    } else {
      if (w.step === 'broth' && w.aSel) { w.a = w.aSel; this.sfx('uiToggle'); this.mkWNext('boil', 400); }
      else if (w.step === 'top' && w.tops.length) { this.mkSound('squish'); this.mkWFinish(); }
    }
  };
  this.mkRMix = () => { const w = this.mk.work; if (!w || w.step !== 'mix' || !w.b || w.busy || w.mix >= 6) return; this.ensureAudio(); this.mkSound('crunch'); w.mix += 1; if (w.mix >= 6) this.mkWNext('spread', 450); else this.mkRender(); };
  this.mkRSpread = () => { const w = this.mk.work; if (!w || w.step !== 'spread' || w.busy || w.spread >= 4) return; this.ensureAudio(); this.mkSound('shake'); w.spread += 1;
    if (w.spread >= 4) { w.busy = true; this.mkRender(); setTimeout(() => { if (this.mk.work !== w) return; w.frozen = true; this.mkSound('fridge'); this.mkRender(); this.mkWNext('roll', 1100); }, 350); } else this.mkRender(); };
  this.mkRRoll = () => { const w = this.mk.work; if (!w || w.step !== 'roll' || w.busy || w.rolls >= 4) return; this.ensureAudio(); this.mkSound('squish'); w.rolls += 1; if (w.rolls >= 4) this.mkWNext('top', 500); else this.mkRender(); };
  this.mkNBoil = () => {
    const w = this.mk.work; if (!w || w.step !== 'boil' || w.busy || w.done) return; this.ensureAudio();
    const stop = (auto) => { clearInterval(this.mkBoilT); w.boiling = false; w.done = w.boil < 55 ? 'song' : w.boil <= 78 ? 'vua' : 'nat'; this.sfx(w.done === 'vua' ? 'coin' : 'bump'); this.mkWNext('pour', 900); };
    if (!w.boiling) { w.boiling = true; w.boil = 0; this.mkSound('pour'); clearInterval(this.mkBoilT); this.mkBoilT = setInterval(() => { if (this.mk.work !== w) return clearInterval(this.mkBoilT); w.boil = Math.min(100, w.boil + 2.5); if (w.boil >= 100) stop(true); else this.mkRender(); }, 100); this.mkRender(); }
    else stop(false);
  };
  this.mkNPour = () => { const w = this.mk.work; if (!w || w.step !== 'pour' || w.busy || w.poured) return; this.ensureAudio(); this.mkSound('pour'); w.poured = true; this.mkWNext('top', 700); };
  this.mkWFinish = () => {
    const w = this.mk.work, kind = w.kind, o = w.order; let hit;
    if (kind === 'roll') hit = (w.a === o.a ? 1 : 0) + (w.b === o.b ? 1 : 0) + (w.c === o.c ? 1 : 0);
    else { const m = w.tops.filter((t) => o.t.indexOf(t) >= 0).length, extra = w.tops.length - m; hit = Math.max(0, Math.min(3, (w.a === o.a ? 1 : 0) + m - extra)); }
    w.score = hit; w.reward = (kind === 'roll' ? [10, 25, 40, 60] : [6, 15, 25, 40])[hit] + (kind === 'ramen' && w.done === 'vua' ? 10 : 0);
    const mk = this.mk; mk.wlv = mk.wlv || {}; mk.wxp = mk.wxp || {}; w.xpGain = 0; w.lvUp = 0;
    if ((mk.wlv[kind] || 1) < this.MKW.max) {
      w.xpGain = 1 + hit; mk.wxp[kind] = (mk.wxp[kind] || 0) + w.xpGain;
      while ((mk.wlv[kind] || 1) < this.MKW.max && mk.wxp[kind] >= this.mkLvNeed(mk.wlv[kind] || 1)) { mk.wxp[kind] -= this.mkLvNeed(mk.wlv[kind] || 1); mk.wlv[kind] = (mk.wlv[kind] || 1) + 1; w.lvUp = mk.wlv[kind]; }
      if (mk.wlv[kind] >= this.MKW.max) mk.wxp[kind] = 0;
      this.mkSave();
    }
    if (kind === 'ramen') w.finalTops = w.tops.slice();
    this.sfx(hit === 3 || w.lvUp ? 'win' : 'coin'); this.mkWNext('rate', 400);
  };
  this.mkWQuit = () => { clearTimeout(this.mkWorkT); clearInterval(this.mkBoilT); this.mk.work = null; this.mk.view = 'sell'; this.mkRender(); };
  // ---- rolled ice cream v2: a capybara customer orders, scoop -> fruit -> chop -> milk -> spread -> roll -> toppings -> served icy cold
  this.MKW.roll2 = {"b": [["chuoi", "Chuối", "Banana", "#ffe14a", 1], ["vietquat", "Việt quất", "Blueberry", "#5a4ab8", 1], ["dau", "Dâu tây", "Strawberry", "#e8475a", 1], ["xoai", "Xoài", "Mango", "#ffad2a", 2], ["kiwi", "Kiwi", "Kiwi", "#6fc04a", 3], ["thanhlong", "Thanh long", "Dragon fruit", "#e0457a", 4], ["dua", "Dừa", "Coconut", "#f4efe6", 5], ["cauvong", "Kẹo dẻo cầu vồng", "Rainbow gummies", "rainbow", 6]], "t": [["keo", "Kẹo cầu vồng", "Rainbow candy", ["1.3.5", ".2.4.", "6.1.2"], 1], ["socola", "Thanh sô-cô-la", "Chocolate bar", ["DDD", "DbD", "DDD", "DbD"], 1], ["banhque", "Bánh quế", "Wafer stick", ["...Y", "..Yy", ".Yy.", "Yy.."], 1], ["com", "Cốm màu", "Sprinkles", ["1..4.", "..2..", "5...3"], 2], ["dautay", "Dâu tây", "Strawberry", [".G.", "RRR", "RrR", ".R."], 3], ["kem", "Kem tươi", "Whipped cream", [".OO.", "OWWO", "OWWO"], 4], ["hanhnhan", "Hạnh nhân", "Almonds", ["bb.", ".bb", "bb."], 5], ["sao", "Sao lấp lánh", "Sparkle stars", [".Y.", "YWY", ".Y."], 6]]}; this.MKW.roll2Steps = ['scoop', 'fruit', 'chop', 'milk', 'spread', 'roll', 'top'];
  this.MKCAPY = [["........RRRRRRRRRRRR........", "........RRRRRWWRRRRR........", "......DDRRRRRRRRRRRRDD......", "......DrrrrrrrrrrrrrrD......", "......OBBBBBBBBBBBBBBO......", ".....OBBBBBBBBBBBBBBBBO.....", "....OBBBBNWBBBBBBNWBBBBO....", "....OBBBBNNBBBBBBNNBBBBO....", "....OBBBBBBBBbbBBBBBBBBO....", "....OBBqqBbbDbbDbbBqqBBO....", "....OBBBBbbbbbbbbbbBBBBO....", ".....OBBBbbbDDDDbbbBBBO.....", "......OBBBbbbbbbbbBBBO......", ".......OOBBBBbbBBBBOO.......", "....OBBBBBBBBBBBBBBBBBBO....", "....OBBBBBbbbbbbbbBBBBBO....", "....OBBBBBbbbbbbbbBBBBBO....", "....OBBBBBbbbbbbbbBBBBBO....", "....OBBBBBbbbbbbbbBBBBBO....", "....OBBBBBbbbbbbbbBBBBBO...."], ["........RRRRRRRRRRRR........", "........RRRRRWWRRRRR........", "......DDRRRRRRRRRRRRDD......", "......DrrrrrrrrrrrrrrD......", "......OBBBBBBBBBBBBBBO......", ".....OBBBBBBBBBBBBBBBBO.....", "....OBBBBNWBBBBBBNWBBBBO....", "....OBBBBNNBBBBBBNNBBBBO....", "....OBBBBBBBBbbBBBBBBBBO....", "....OBBqqBbbDbbDbbBqqBBO....", "....OBBBBbbbbbbbbbbBBBBO....", ".....OBBBbbbOOOObbbBBBO.....", "......OBBBbORRRRObBBBO......", ".......OOBBBBbbBBBBOO.......", "....OBBBBBBBBBBBBBBBBBBO....", "....OBBBBBbbbbbbbbBBBBBO....", "....OBBBBBbbbbbbbbBBBBBO....", "....OBBBBBbbbbbbbbBBBBBO....", "....OBBBBBbbbbbbbbBBBBBO....", "....OBBBBBbbbbbbbbBBBBBO...."]];
  this.mkR2Mix = (w) => { const F = this.mkWFind('roll2', 'b', w.b); return F ? F[3] : '#ffffff'; };
  this.mkR2Blend = (hex, k) => { if (hex === 'rainbow') return '#ffffff'; const n = parseInt(hex.slice(1), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255, f = (c) => Math.round(255 + (c - 255) * k); return '#' + [f(r), f(g), f(b)].map((c) => c.toString(16).padStart(2, '0')).join(''); };
  this.mkR2Cup = (w, n, final) => {
    const g = []; for (let y = 0; y < 16; y++) g.push(new Array(14).fill('.'));
    const rb = (x, y) => (this.mkR2Mix(w) === 'rainbow' ? String(1 + ((x + y) % 6)) : 'M');
    for (let i = 0; i < n; i++) { const x0 = 1 + i * 2.4 | 0; for (let y = 3; y < 9; y++) { g[y][x0] = 'O'; g[y][x0 + 1] = y % 2 ? rb(x0 + 1, y) : 'W'; g[y][x0 + 2] = 'O'; } g[2][x0 + 1] = 'O'; }
    const tops = final ? (w.finalTops || w.tops || []) : (w.tops || []);
    [[1, 0], [6, 0], [9, 1]].forEach((p, i) => { const T = tops[i] && this.mkWFind('roll2', 't', tops[i]); if (!T) return; T[3].forEach((row, dy) => row.split('').forEach((c, dx) => { if (c !== '.' && g[p[1] + dy] && g[p[1] + dy][p[0] + dx] !== undefined) g[p[1] + dy][p[0] + dx] = c; })); });
    ['OOOOOOOOOOOOOO', 'OSWSWSWSWSWSWO', 'OSWSWSWSWSWSWO', '.OSWSWSWSWSWO.', '.OSWSWSWSWSWO.', '..OSWSWSWSWO..', '..OOOOOOOOOO..'].forEach((r, k) => { g[9 + k] = r.split(''); });
    return g.map((r) => r.join(''));
  };
  this.mkR2Rows = (w) => {
    const W = 42, H = 16, g = []; for (let y = 0; y < H; y++) g.push(new Array(W).fill('.'));
    this.mkR2Cup(w, w.rolls || 0, false).forEach((r, y) => r.split('').forEach((c, x) => { g[y][x] = c; }));
    const X0 = 15, X1 = 41, Y0 = 1, Y1 = 14;
    for (let y = Y0; y <= Y1; y++) for (let x = X0; x <= X1; x++) g[y][x] = y === Y0 || y === Y1 || x === X0 || x === X1 ? 'O' : (x + y) % 7 === 0 ? 'W' : 'S';
    const cx = 28, cy = 7.5, rb = (x, y) => (this.mkR2Mix(w) === 'rainbow' ? String(1 + ((x + y) % 6)) : 'M');
    const fill = (rx, ry, c) => { for (let y = Y0 + 1; y < Y1; y++) for (let x = X0 + 1; x < X1; x++) if (((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 <= 1) g[y][x] = typeof c === 'function' ? c(x, y) : c; };
    const st = w.step, pieces = [[26, 6], [30, 8], [28, 9], [25, 8], [31, 6], [27, 5], [29, 7], [24, 7]];
    if (w.scooped) {
      if (st === 'scoop' || st === 'fruit' || (st === 'chop' && !w.chop)) { fill(3.2, 2.4, 'W'); g[6][26] = 'l'; g[6][27] = 'l'; }
      if (w.b && (st === 'fruit' || st === 'chop')) { const k = Math.max(0, 8 - (w.chop || 0) * 1.4); if (w.chop) fill(3 + w.chop * 0.5, 2.3 + w.chop * 0.15, (x, y) => ((x * 3 + y) % 5 === 0 ? 'W' : rb(x, y))); pieces.slice(0, Math.ceil(k)).forEach((p) => { g[p[1]][p[0]] = rb(p[0], p[1]) === 'M' ? 'F' : rb(p[0], p[1]); g[p[1]][p[0] + 1] = rb(p[0] + 1, p[1]) === 'M' ? 'F' : rb(p[0] + 1, p[1]); }); }
      if (st === 'milk') { if (w.poured) fill(8, 4.6, 'L'); fill(6, 3.4, rb); }
      if (st === 'spread') { const s = w.spread || 0; if (s < 3) { fill(8 + s * 2.6, 4.6 + s * 1.1, 'L'); fill(6 + s * 2.4, 3.4 + s * 1.1, rb); } else for (let y = Y0 + 1; y < Y1; y++) for (let x = X0 + 1; x < X1; x++) g[y][x] = w.frozen && (x + y) % 6 === 0 ? 'W' : rb(x, y); if (w.frozen) for (let k = 1; k < 5; k++) for (let y = Y0 + 1; y < Y1; y += 2) g[y][X0 + k * 5 + 1] = 'N'; }
      if (st === 'roll') { const left = X1 - (w.rolls || 0) * 5; for (let y = Y0 + 1; y < Y1; y++) for (let x = X0 + 1; x < Math.min(X1, left); x++) g[y][x] = (x + y) % 6 === 0 ? 'W' : rb(x, y); for (let k = 1; k < 5; k++) if (X0 + k * 5 + 1 < left) for (let y = Y0 + 1; y < Y1; y += 2) g[y][X0 + k * 5 + 1] = 'N'; }
    }
    return g.map((r) => r.join(''));
  };
  this.mkR2Pal = (w) => { const c = this.mkR2Mix(w); return { M: this.mkR2Blend(c, 0.55), F: c === 'rainbow' ? '#fff' : c, L: '#fffaf0', S: '#c9d6e2' }; };
  this.mkR2Url = (w) => this.pxUrl('r2-' + [w.b, w.step, w.scooped ? 1 : 0, w.chop, w.poured ? 1 : 0, w.spread, w.frozen ? 1 : 0, w.rolls, (w.tops || []).join(',')].join('|'), this.mkR2Rows(w), this.mkR2Pal(w));
  this.mkR2CupUrl = (w) => this.pxUrl('r2cup-' + w.b + '|' + (w.finalTops || w.tops || []).join(','), this.mkR2Cup(w, 5, true), this.mkR2Pal(w));
  this.mkStartRoll2 = () => {
    this.ensureAudio(); this.sfx('uiOpen');
    const lv = (this.mk.wlv || {}).roll || 1, D = this.MKW.roll2, ts = D.t.filter((x) => x[4] <= lv).map((x) => x[0]), t1 = pick(ts); let t2 = pick(ts); while (t2 === t1 && ts.length > 1) t2 = pick(ts);
    this.mk.work = { kind: 'roll2', step: 'scoop', order: { b: pick(D.b.filter((x) => x[4] <= lv))[0], t: [t1, t2] }, b: '', bSel: '', tops: [], scooped: false, chop: 0, poured: false, spread: 0, frozen: false, rolls: 0, busy: false };
    this.mk.view = 'work'; this.mk.msg = ''; this.mkRender();
  };
  this.mkStartRoll = this.mkStartRoll2;
  this.mkW2PickFns = {}; ['b', 't'].forEach((list) => this.MKW.roll2[list].forEach((X) => { this.mkW2PickFns[list + X[0]] = () => {
    const w = this.mk.work; if (!w || w.kind !== 'roll2' || w.busy) return; this.ensureAudio();
    if (X[4] > ((this.mk.wlv || {}).roll || 1)) { this.sfx('bump'); mkSay(X[1] + ' mở khóa ở cấp ' + X[4], X[2] + ' unlocks at level ' + X[4]); return this.mkRender(); }
    this.sfx('ui');
    if (list === 'b') w.bSel = w.bSel === X[0] ? '' : X[0];
    else { const i = w.tops.indexOf(X[0]); if (i >= 0) w.tops.splice(i, 1); else if (w.tops.length < 3) w.tops.push(X[0]); else { this.sfx('bump'); mkSay('Tối đa 3 topping thôi nha', '3 toppings max'); } }
    this.mkRender();
  }; }));
  this.mkW2Act = () => {
    const w = this.mk.work; if (!w || w.busy) return; this.ensureAudio(); const st = w.step;
    if (st === 'scoop' && !w.scooped) { w.scooped = true; this.mkSound('squish'); this.mkWNext('fruit', 600); }
    else if (st === 'chop' && w.chop < 6) { w.chop += 1; this.mkSound('crunch'); if (w.chop >= 6) this.mkWNext('milk', 450); else this.mkRender(); }
    else if (st === 'milk' && !w.poured) { w.poured = true; this.mkSound('pour'); this.mkWNext('spread', 900); }
    else if (st === 'spread' && w.spread < 3) { w.spread += 1; this.mkSound('shake'); if (w.spread >= 3) { w.busy = true; this.mkRender(); setTimeout(() => { if (this.mk.work !== w) return; w.frozen = true; this.mkSound('fridge'); this.mkRender(); this.mkWNext('roll', 1000); }, 350); } else this.mkRender(); }
    else if (st === 'roll' && w.rolls < 5) { w.rolls += 1; this.mkSound('squish'); if (w.rolls >= 5) this.mkWNext('top', 500); else this.mkRender(); }
  };
  this.mkW2Ok = () => {
    const w = this.mk.work; if (!w || w.busy) return; this.ensureAudio();
    if (w.step === 'fruit' && w.bSel) { w.b = w.bSel; this.mkSound('squish'); this.mkWNext('chop', 500); }
    else if (w.step === 'top' && w.tops.length) {
      const o = w.order, m = w.tops.filter((t) => o.t.indexOf(t) >= 0).length, extra = w.tops.length - m, hit = Math.max(0, Math.min(3, (w.b === o.b ? 1 : 0) + m - extra));
      w.score = hit; w.reward = [8, 20, 35, 50][hit]; w.finalTops = w.tops.slice();
      const mk = this.mk; mk.wlv = mk.wlv || {}; mk.wxp = mk.wxp || {}; w.xpGain = 0; w.lvUp = 0;
      if ((mk.wlv.roll || 1) < this.MKW.max) { w.xpGain = 1 + hit; mk.wxp.roll = (mk.wxp.roll || 0) + w.xpGain; while ((mk.wlv.roll || 1) < this.MKW.max && mk.wxp.roll >= this.mkLvNeed(mk.wlv.roll || 1)) { mk.wxp.roll -= this.mkLvNeed(mk.wlv.roll || 1); mk.wlv.roll = (mk.wlv.roll || 1) + 1; w.lvUp = mk.wlv.roll; } if (mk.wlv.roll >= this.MKW.max) mk.wxp.roll = 0; this.mkSave(); }
      this.sfx(hit === 3 || w.lvUp ? 'win' : 'coin'); this.mkWNext('rate', 400);
    }
  };
  this.mkWServe = () => {
    const w = this.mk.work; if (!w || w.step !== 'rate') return; this.ensureAudio(); this.sfx('uiOpen'); this.mkStash(); const e = this.mk.eat;
    if (w.kind === 'roll2') {
      e.who = 99; e.live = false; e.reward = w.reward;
      e.plates = [{ icon: this.mkR2CupUrl(w), name: '', bites: 4, done: 0, sound: 'slurp', icy: true, rainbow: w.b === 'cauvong' }];
      e.note = w.score === 3 ? this.L('Đúng y ly kem bạn capybara gọi!', 'Exactly what the capybara ordered!') : this.L('Chưa đúng hết ly kem bạn capybara gọi…', 'Not quite what the capybara ordered…'); e.noteEn = w.score === 3 ? 'Exactly what the capybara ordered!' : 'Not quite what the capybara ordered…';
      mkSay('Đã mang kem ra! Kéo ly kem lên miệng bạn capybara nhé, mát lạnh luôn!', 'Ice cream served! Drag it to the capybara\'s mouth, so cold!', true);
    } else if (w.kind === 'roll') {
      const icon = this.mkRollUrl(w, true);
      this.mkLiveStart(); if (this.mk.live) this.mk.live.phase = 'eat';
      e.who = 0; e.live = true; e.mart = false; e.reward = w.reward; e.what = 'món kem cuộn'; e.whatEn = 'the rolled ice cream';
      e.plates = [0, 1, 2].map(() => ({ icon, name: '', bites: 3, done: 0, sound: 'slurp', rainbow: w.a === 'cauvong' || w.c === 'cauvong' || w.b === 'keocauvong' }));
      this.mkChatPush(this.L('Mình ăn thử kem cuộn nha mọi người!', "Let's taste the rolled ice cream, everyone!"), true);
      mkSay('Đang live! Kéo từng cốc kem lên miệng để ăn cho người xem xem nhé!', "You're live! Drag each cup to the mouth for your viewers!", true);
    } else {
      const B = this.mkWFind('ramen', 'a', w.a), rows = this.mkRamenRows(w, true), pal = this.mkRamenPal(w, true);
      e.who = w.cust; e.reward = w.reward; e.live = false;
      e.plates = [{ icon: this.pxUrl('ramenf-' + w.a + w.finalTops.join(','), rows, pal), name: '', bites: 4, done: 0, sound: 'slurp', spicy: B ? B[5] : 0, rainbow: w.a === 'cauvong', noodle: true, rw: { a: w.a, finalTops: w.finalTops.slice() } }];
      e.note = w.score === 3 ? this.L('Đúng tô khách gọi!', 'Exactly what they ordered!') : this.L('Chưa đúng hết tô khách gọi…', 'Not quite what they ordered…'); e.noteEn = w.score === 3 ? 'Exactly what they ordered!' : 'Not quite what they ordered…';
      mkSay('Đã mang ramen ra! Kéo tô lên miệng khách để khách ăn nhé!', 'Ramen served! Drag the bowl to the customer\'s mouth!', true);
    }
    this.mk.work = null; this.mk.view = 'table'; this.mkRender();
  };
  this.openMerge = () => { this.ensureAudio(); this.mSet({}); this.setState({ screen: 'merge' }); };
  this.closeMerge = () => { if (this.mT2) clearTimeout(this.mT2); this.mStopBattle(); this.mSet({ battle: null, result: null, sel: -1 }); this.setState({ screen: 'games' }); };
  this.mTapFns = [0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => () => this.mTap(i));
  this.mBuyWith = (kind) => {
    const g = this.mGame;
    if (g.battle) return;
    const have = kind === 'xu' ? (this.state.xu || 0) : g.coins;
    if (have < 10) { this.sfx('bump'); this.mSet({ msg: kind === 'xu' ? this.L('Thiếu ' + (10 - have) + ' kim cương', 'Need ' + (10 - have) + ' more diamonds') : this.L('Thiếu ' + (10 - have) + ' xu', 'Need ' + (10 - have) + ' more coins') }); return; }
    const i = g.board.indexOf(0);
    if (i < 0) { this.sfx('bump'); this.mSet({ msg: this.L('Bàn đã đầy — hãy ghép bớt', 'The board is full — merge some first') }); return; }
    const board = g.board.slice(); board[i] = 1;
    this.sfx('coin');
    if (kind === 'xu') { this.addXu(-10); this.mSet({ board, msg: '' }); }
    else this.mSet({ coins: g.coins - 10, board, msg: '' });
  };
  this.mBuy = () => this.mBuyWith('gem');
  this.mBuyXu = () => this.mBuyWith('xu');
  this.mFight = () => {
    const g = this.mGame;
    if (g.battle || g.result) return;
    const team = this.mTeam(g.board);
    if (!team.count) { this.sfx('bump'); this.mSet({ msg: this.L('Cần ít nhất 1 chiến binh trên bàn', 'You need at least 1 warrior on the board') }); return; }
    const mon = this.mMon(g.level);
    this.sfx('uiStart');
    this.mSet({ sel: -1, msg: '', battle: { mon: mon.hp + 25, monMax: mon.hp + 25, team: mon.hp, teamMax: mon.hp, log: this.L('Trận đấu bắt đầu!', 'The battle begins!'), phase: 'start', n: 0, pop: '', name: this.monName(g.level), color: this.mMonColors[g.level - 1], lvl: g.level } });
    this.mT0 = setTimeout(() => {
      this.mTick();
      const nb = this.mGame.battle;
      if (nb && !nb.over && nb.mon > 0) this.mTimer = setInterval(() => this.mTick(), 1000);
    }, 250);
  };
  this.mTap15 = () => {
    const b = this.mGame.battle;
    if (!b || b.over || b.armed) return;
    this.mSet({ battle: Object.assign({}, b, { armed: true }) });
  };
  this.mContinue = () => { if (this.mT2) clearTimeout(this.mT2); this.mStopBattle(); this.mSet({ result: null, battle: null, tutDone: true }); };
  this.backHome = () => this.setState({ screen: 'home' });
  this.pickDesktop = () => this.setMode('desktop');
  this.changeMode = (mode) => {
    try { window.localStorage.setItem('capyDuKy.mode', mode); } catch (e) {}
    this.setState({ mode });
  };
  this.useDesktop = () => this.changeMode('desktop');
  this.useMobile = () => this.changeMode('mobile');
  this.toggleSfx = () => this.setState({ sfxOn: this.state.sfxOn === false });
}
