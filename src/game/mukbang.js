// Mukbang (game 2): reactions, packaging, the supermarket, live comments, Mukbang events and decorations.

export function installMukbang(shared) {
  const { mkSay } = shared;
  // ================= Mukbang (game 2): eat with sounds, shop at the market, earn by selling jelly or milk tea =================
  this.MK = {"pal": {"O": "#3b2a52", "W": "#ffffff", "Y": "#ffd36e", "y": "#e0a82b", "R": "#e8475a", "r": "#ff8a8a", "G": "#4fae66", "g": "#a6e8b0", "B": "#9a6440", "b": "#d9a066", "K": "#ff8a3d", "k": "#e0852b", "P": "#6b4fa0", "p": "#b48cff", "q": "#ff9bb8", "N": "#2b2340", "S": "#8fd0ff", "C": "#fff3e0", "D": "#5a3418", "H": "#4a2e22", "s": "#ffd9c0", "m": "#c0485e", "T": "#ff9bb8", "L": "#ffe4ef"}, "foods": [["ramen", "Mì cay", "Spicy ramen", 60, "slurp", [".........B..", "........B...", ".OOOOOOBOOO.", "OCYCYCBYCYCO", "OYCYWWYCYCYO", "OCYWYYWCYKCO", "OOOOOOOOOOOO", ".ORRRRRRRRO.", "..ORRRRRRO..", "...OOOOOO..."]], ["chicken", "Gà rán", "Fried chicken", 80, "crunch", ["....OOOO....", "...ObbbbO...", "..ObKbbKbO..", "..ObbbKbbO..", "..ObKbbbbO..", "...ObbKbO...", "....ObbO....", ".....OWO....", "....OWWWO...", "....OO.OO..."]], ["pizza", "Pizza", "Pizza", 70, "munch", ["OOOOOOOOOOO.", "ObbbbbbbbbO.", ".OYYRYYYYO..", ".OYYYYRYYO..", "..OYRYYYO...", "..OYYYGYO...", "...OYRYO....", "...OYYYO....", "....OYO.....", ".....O......"]], ["burger", "Hamburger", "Burger", 90, "munch", ["...OOOOOO...", "..ObbWbbbO..", ".ObbbbbWbbO.", ".OOOOOOOOOO.", ".OGgGgGgGgO.", ".OYYYYYYYYO.", ".ODDDDDDDDO.", ".ORrRrRrRrO.", ".ObbbbbbbbO.", "..OOOOOOOO.."]], ["sushi", "Sushi", "Sushi", 100, "chew", ["............", ".OOOO..OOOO.", "OKkKkOOKkKkO", "OWWWWOOWWWWO", "OWWWWOOWWWWO", ".OOOO..OOOO.", "OOOOOOOOOOOO", "OGGGGGGGGGGO", ".OOOOOOOOOO."]], ["tteok", "Bánh gạo cay", "Spicy rice cakes", 50, "chew", ["............", "..OO.OO.OO..", ".ORrORrORrO.", "OOOOOOOOOOOO", "OWRrRRrRRrWO", "OWWWWWWWWWWO", ".OWWWWWWWWO.", "..OOOOOOOO.."]], ["dumpling", "Há cảo", "Dumplings", 45, "chew", ["............", "..OOO..OOO..", ".OWWWOOWWWO.", ".OWCWWOWCWO.", "OOOOOOOOOOOO", "ObBbBbBbBbBO", ".OOOOOOOOOO."]], ["corn", "Bắp nướng", "Grilled corn", 25, "crunch", ["....OOOO....", "...OYyYyO...", "..OGYyYyGO..", "..OGyYyYGO..", "..OGYyYyGO..", "..OGyYyYGO..", "...OGYyGO...", "....OGGO....", ".....OO....."]], ["melon", "Dưa hấu", "Watermelon", 20, "crunch", ["OOOOOOOOOOOO", "ORRNRRRRNRRO", ".ORRRRNRRRO.", "..ORNRRRRO..", "...ORRRRO...", "....OWWO....", "....OGGO....", ".....OO....."]], ["cake", "Bánh kem dâu", "Strawberry cake", 40, "munch", ["....OOR.....", "...OWWWO....", "..OWqqqWOO..", ".OWWWWWWWWO.", ".OqqqqqqqqO.", ".OCCCCCCCCO.", ".OqqqqqqqqO.", ".OCCCCCCCCO.", ".OOOOOOOOOO."]], ["icecream", "Kem ốc quế", "Ice cream cone", 30, "slurp", ["...OOOO.....", "..OqqqqO....", ".OqWqqqqO...", ".OqqqqRqO...", ".OOOOOOOO...", "..OyByByO...", "..OByByBO...", "...OyByO....", "...OByBO....", "....OyO.....", ".....O......"]], ["boba", "Trà sữa trân châu", "Bubble tea", 35, "sip", ["....OO......", "....OS......", "OOOOOSOOOO..", "OWWWWWWWWO..", ".ObbbbbbO...", ".ObbbbbbO...", ".ObNbbNbO...", "..ONbNbO....", "..OOOOOO...."], "drink"], ["oj", "Nước cam", "Orange juice", 25, "sip", ["......S.....", ".......S....", ".OOOOOOOSOO.", ".OWWWWWWSWO.", ".OKKKKKKKKOK", ".OKYKKKKKKKK", ".OKKKKKYKKOK", "..OKKKKKKO..", "..OKKKKKKO..", "...OOOOOO..."], "drink"], ["peachtea", "Trà đào", "Peach tea", 30, "sip", ["......S.....", ".......S....", ".OOOOOOOSOO.", ".OWWWWWWSWO.", ".OkkkkkkkkO.", ".OkqqkkkkkO.", ".OkqqkkYkkO.", "..OkkkkkkO..", "..OkkkkkkO..", "...OOOOOO..."], "drink"], ["mango", "Sinh tố xoài", "Mango smoothie", 35, "sip", ["......S.....", ".....OSO....", ".OOOOOOSOOO.", ".OWWWWWWWWO.", ".OYYYYYYYYO.", ".OYyYYYYYYO.", ".OYYYYyYYYO.", "..OYYYYYYO..", "..OYYYYYYO..", "...OOOOOO..."], "drink"], ["coconut", "Nước dừa", "Coconut water", 40, "sip", ["......S.....", ".......S....", "...OOOOSOO..", "..OWWWWWSWO.", ".OBGGGGGGBO.", ".OGGgGGGGGO.", ".OGGGGGgGGO.", ".OGGGGGGGGO.", "..OGGGGGGO..", "...OOOOOO..."], "drink"], ["milk", "Sữa dâu", "Strawberry milk", 20, "gulp", ["....OOOO....", "...OWWWWO...", "..OWWWWWWO..", "..OOOOOOOO..", "..OqqqqqqO..", "..OqWWqqqO..", "..OqWWqqqO..", "..OqqqqqqO..", "..OqqqqqqO..", "..OOOOOOOO.."], "drink"], ["soda", "Soda dâu có ga", "Strawberry soda", 30, "fizz", [".W..W...W...", "...OOOOOO...", "..OCCCCCCO..", "..OqqqqqqO..", "..OqWqqqqO..", "..OqqRRqqO..", "..OqRRRRqO..", "..OqqRRqqO..", "..OCCCCCCO..", "...OOOOOO..."], "drink"], ["cola", "Nước ngọt có ga", "Fizzy pop", 20, "fizz", ["..W....W....", "...OOOOOO...", "..OCCCCCCO..", "..ORRRRRRO..", "..ORWWRRRO..", "..ORRWWRRO..", "..ORRRWWRO..", "..ORRRRRRO..", "..OCCCCCCO..", "...OOOOOO..."], "drink"]], "flavors": [["dau", "Dâu", "Strawberry", "#ff6b8a", "#ffb3c4"], ["xoai", "Xoài", "Mango", "#ffc24a", "#ffe7a8"], ["matcha", "Trà xanh", "Matcha", "#7ed08a", "#c8f0cf"], ["vietquat", "Việt quất", "Blueberry", "#8a7bff", "#c9c1ff"], ["dua", "Dừa", "Coconut", "#eeeae2", "#ffffff"]], "molds": [["tim", "Trái tim", "Heart", [".OO...OO..", "OJjO.OJJO.", "OjJJOJJJJO", "OJJJJJJJJO", ".OJJJJJJO.", "..OJJJJO..", "...OJJO...", "....OO...."]], ["sao", "Ngôi sao", "Star", ["....OO....", "...OJJO...", "OOOJjJJOOO", "OJJJJJJJJO", ".OJJJJJJO.", "..OJJJJO..", ".OJJOOJJO.", ".OOO..OOO."]], ["gau", "Gấu", "Bear", [".OO....OO.", "OJJOOOOJJO", "OJJJJJJJJO", "OJNJJJJNJO", "OJJjNNjJJO", "OJJJJJJJJO", ".OJJJJJJO.", "..OOOOOO.."]], ["tron", "Tròn", "Dome", ["...OOOO...", "..OjJJJO..", ".OjJJJJJO.", "OJJJJJJJJO", "OJJJJJJJJO", "OOOOOOOOOO"]]], "bottle": ["..OO..", "..OO..", ".OWWO.", "OJJJJO", "OJjJJO", "OJJJJO", "OJJJJO", "OOOOOO"], "teas": [["truyenthong", "Trà sữa truyền thống", "Classic milk tea", "#c98a5a"], ["matcha", "Trà sữa matcha", "Matcha milk tea", "#8fcf8a"], ["khoaimon", "Trà sữa khoai môn", "Taro milk tea", "#b9a0e8"], ["dau", "Trà sữa dâu", "Strawberry milk tea", "#ff9bb8"]], "tops": [["tranchau", "Trân châu đen", "Black pearls", "#2b2340"], ["thachdua", "Thạch dừa", "Coconut jelly", "#ffffff"], ["pudding", "Pudding trứng", "Egg pudding", "#ffd36e"]], "cup": ["....OO....", "....OS....", "OOOOOSOOOO", "OWWWWWWWWO", ".OTTTTTTO.", ".OTTTTTTO.", ".OTpTTpTO.", "..OpTpTO..", "..OOOOOO.."], "person": ["......HHHHHHHH......", "....HHHHHHHHHHHH....", "...HHHHHHHHHHHHHH...", "..HHHsssssssssHHHH..", "..HHssssssssssssHH..", "..HssssssssssssssH..", "..HssNNssssssNNssH..", "..HssNWssssssNWssH..", "..HsqqssssssssqqsH..", "..HsssssssmmsssssH..", "...ssssssssssssss...", "....ssssssssssss....", "......ssssssss......", ".......ssssss.......", "....TTTTTTTTTTTT....", "..TTTTTTTTTTTTTTTT..", ".TTTTTTTTLLTTTTTTTT.", ".TTTTTTTTTTTTTTTTTT.", "TTTTTTTTTTTTTTTTTTTT", "TTTTTTTTTTTTTTTTTTTT"], "personOpen": ["......HHHHHHHH......", "....HHHHHHHHHHHH....", "...HHHHHHHHHHHHHH...", "..HHHsssssssssHHHH..", "..HHssssssssssssHH..", "..HssssssssssssssH..", "..HssNNssssssNNssH..", "..HssNWssssssNWssH..", "..HsqqssssssssqqsH..", "..HssssssOOOOssssH..", "...sssssORROsssss...", "....ssssssssssss....", "......ssssssss......", ".......ssssss.......", "....TTTTTTTTTTTT....", "..TTTTTTTTTTTTTTTT..", ".TTTTTTTTLLTTTTTTTT.", ".TTTTTTTTTTTTTTTTTT.", "TTTTTTTTTTTTTTTTTTTT", "TTTTTTTTTTTTTTTTTTTT"]};
  // ---- eating reactions: hearts, stars, happy eyes; rainbow food -> a rainbow out of the mouth; spicy food -> fire (small or big)
  ['#ff5c7a', '#ffa04a', '#ffe14a', '#7ed08a', '#5fb8ff', '#a07aff'].forEach((c, i) => { this.MK.pal[String(i + 1)] = c; });
  this.MK.foods = this.MK.foods.concat([["rbcake", "Bánh kem cầu vồng", "Rainbow cake", 60, "munch", ["..OOOOOOOO..", ".OWWWWWWWWO.", "O1111111111O", "O2222222222O", "O3333333333O", "O4444444444O", "O5555555555O", "O6666666666O", "OOOOOOOOOOOO"]], ["rbice", "Kem cầu vồng", "Rainbow soft serve", 45, "slurp", [".....OO.....", "....O11O....", "...O1122O...", "...O2233O...", "..O334455O..", "..O445566O..", ".OOOOOOOOOO.", "..ObbbbbbO..", "...ObbbbO...", "....ObbO....", ".....OO....."]], ["rbcandy", "Kẹo mút cầu vồng", "Rainbow lollipop", 30, "crunch", ["...OOOOOO...", "..O111111O..", ".O12222221O.", ".O12333321O.", ".O12344321O.", ".O12333321O.", ".O12222221O.", "..O111111O..", "...OOOOOO...", ".....OO.....", ".....bb.....", ".....OO....."]], ["snackcay", "Snack siêu cay", "Fiery crisps", 35, "crunch", [".OOOOOOOOOO.", ".ORRRRRRRRO.", ".OKKKKKKKKO.", ".OKRRRRRRKO.", ".OKRYYYYRKO.", ".OKRRRRRRKO.", ".OKKKKKKKKO.", ".OKKRRRRKKO.", ".OKKKKKKKKO.", ".ORRRRRRRRO.", ".OOOOOOOOOO."]]].filter((f) => !this.MK.foods.some((g) => g[0] === f[0])));
  this.MK.foods = this.MK.foods.concat([["rbboba", "Trà sữa cầu vồng", "Rainbow bubble tea", 45, "sip", ["......RR....", "......RR....", "OOOOOORROOOO", "OWWWWWWWWWWO", ".O11111111O.", ".O22222222O.", ".O33333333O.", ".O44444444O.", "..O555555O..", "..ONN66NNO..", "..OOOOOOOO.."], "drink"], ["rbsoda", "Soda cầu vồng", "Rainbow soda", 35, "fizz", ["..OOOOOOOO..", "..OSSSSSSO..", "..O1W1111O..", "..O222W22O..", "..O33333WO..", "..O4W4444O..", "..O5555W5O..", "..O66W666O..", "..OOOOOOOO.."], "drink"], ["rbsmoothie", "Sinh tố cầu vồng", "Rainbow smoothie", 40, "gulp", ["....OOOO....", "...OWWWWO...", "..OOOOOOOO..", ".O11111111O.", ".O22222222O.", "..O333333O..", "..O444444O..", "...O5555O...", "...O6666O...", "....OOOO....", ".....OO.....", "...OOOOOO..."], "drink"], ["rbjuice", "Nước ép cầu vồng", "Rainbow juice", 35, "sip", ["...OOOOOO...", "..OSSSSSSO..", "..OOOOOOOO..", ".O66666666O.", ".O55555555O.", ".O44444444O.", ".O33333333O.", ".O22222222O.", ".O11111111O.", "..OOOOOOOO.."], "drink"], ["rbshake", "Sữa lắc cầu vồng", "Rainbow milkshake", 50, "slurp", [".....RR.....", "....OWWO....", "...OW1W3O...", "..OWW5WW2O..", "..OOOOOOOO..", "..O444444O..", "..O333333O..", "...O2222O...", "...O1111O...", "....OOOO...."], "drink"]].filter((f) => !this.MK.foods.some((g) => g[0] === f[0])));
  this.MKFX = { spicy: { tteok: 2, ramen: 2, snackcay: 2, chicken: 1 }, rainbow: ['rbcake', 'rbice', 'rbcandy', 'rbboba', 'rbsoda', 'rbsmoothie', 'rbjuice', 'rbshake'] };
  this.mkEmote = (pl) => {
    if (!pl) return;
    const sp = pl.spicy || (pl.id && this.MKFX.spicy[pl.id]) || 0;
    const k = pl.rainbow || (pl.id && this.MKFX.rainbow.indexOf(pl.id) >= 0) ? 'rainbow' : pl.icy ? 'cold' : sp > 1 ? 'fire2' : sp ? 'fire1' : ['heart', 'star', 'happy'][Math.floor(Math.random() * 3)];
    this.mk.emote = null; clearTimeout(this.mkEmoteT); clearTimeout(this.mkEmoteT2);
    this.mkEmoteT2 = setTimeout(() => {
      this.mk.emote = k; this.mkRender();
      if (k === 'rainbow') this.mkSound('magic'); else if (k === 'fire1' || k === 'fire2') this.mkSound(k);
      this.mkEmoteT = setTimeout(() => { this.mk.emote = null; this.mkRender(); }, k === 'fire2' || k === 'rainbow' || k === 'cold' ? 1700 : 1300);
    }, 40);
  };
  // ---- packaged food: sold wrapped, tap once on the table to open; snack bags open into a pile of chips that shrinks bite by bite
  this.MK.pal.l = '#e6f6ff';
  this.MKP = { pile: { chips: ['#ffd36e', '#c98a1a'], snackcay: ['#ff7a2a', '#c0303f'] }, wrap: ['onigiri', 'popsicle', 'rbcandy', 'cookie', 'icecream', 'rbice', 'rbcake', 'donut', 'banhmi'] };
  this.mkIsPack = (id) => !!(id && (this.MKP.pile[id] || this.MKP.wrap.indexOf(id) >= 0));
  this.mkWrapRows = (rows) => {
    const W = rows[0].length + 2, g = [new Array(W).fill('.')].concat(rows.map((r) => ('.' + r + '.').split(''))).concat([new Array(W).fill('.')]);
    let x0 = W, x1 = 0, y0 = g.length, y1 = 0;
    g.forEach((r, y) => r.forEach((c, x) => { if (c !== '.') { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); } }));
    x0 -= 1; x1 += 1; y0 -= 1; y1 += 1;
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
      const edge = y === y0 || y === y1 || x === x0 || x === x1;
      if (edge) g[y][x] = 'S';
      else if (g[y][x] === '.') g[y][x] = 'l';
      else if ((x + y) % 6 === 0 && g[y][x] !== 'O') g[y][x] = 'W';
    }
    const mx = Math.floor((x0 + x1) / 2); g[y0][mx] = 'R'; g[y0][mx + 1] = 'R'; g[y1][mx] = 'R'; g[y1][mx + 1] = 'R';
    return g.map((r) => r.join(''));
  };
  this.mkPileRows = (left, bites) => {
    const g = ['............', '............', '............', '............', '............', '.OKKKKKKKKO.', 'OKYYYYYYYYKO', 'OKRRWWWWRRKO', 'OKYYYYYYYYKO', '.OOOOOOOOOO.'].map((r) => r.split(''));
    const spots = [[1, 3], [7, 3], [4, 3], [2, 1], [6, 1], [4, 0]], n = Math.round(spots.length * Math.max(0, left) / bites);
    spots.slice(0, n).forEach((p) => { const x = p[0], y = p[1]; [[1, 0, 'c'], [2, 0, 'c'], [0, 1, 'c'], [1, 1, 'a'], [2, 1, 'a'], [3, 1, 'c'], [1, 2, 'c'], [2, 2, 'c']].forEach((q) => { const yy = y + q[1], xx = x + q[0]; if (g[yy] && g[yy][xx] !== undefined) g[yy][xx] = q[2]; }); });
    return g.map((r) => r.join(''));
  };
  this._mkFoodUrlRaw = (id) => { const f = this.mkFood(id); return f ? this.pxUrl('food-' + id, f[5]) : ''; };
  this.mkFoodOpenUrl = (id, left, bites) => {
    const P = this.MKP.pile[id];
    if (P) { const n = Math.round(6 * Math.max(0, left) / bites); return this.pxUrl('pile-' + id + '-' + n, this.mkPileRows(left, bites), { a: P[0], c: P[1] }); }
    return this._mkFoodUrlRaw(id);
  };
  // ---- packaging v2: printed wrappers, clear boxes with ribbons, onigiri film, domes, paper bags; drinks come sealed and get a straw on the first tap
  this.MKP2 = { drinks: {"soda": ["can", "#ff9bb8", "#ffe4ef", ""], "cola": ["can", "#e8475a", "#ffffff", ""], "rbsoda": ["can", "#8fd0ff", "rainbow", ""], "peachtea": ["can", "#ffb48a", "#ffe8d6", ""], "milk": ["bottle", "#ffc4dd", "#ff9bb8", "#a6e8b0"], "coconut": ["bottle", "#fffaf0", "#d8f0c8", "#7ed08a"], "oj": ["bottle", "#ffd36e", "#ffa53c", "#ff8a3d"], "mango": ["bottle", "#ffe08a", "#ffc24a", "#4fae66"], "rbjuice": ["bottle", "#e3f4ff", "rainbow", "#ff5c7a"], "boba": ["cup", "#c98a5a", "#2b2340", ""], "rbboba": ["cup", "rainbow", "#2b2340", ""], "rbsmoothie": ["cup", "rainbow", "#ffffff", ""], "rbshake": ["cup", "rainbow", "#ffb3d0", ""]}, foods: {"onigiri": ["tri"], "popsicle": ["pillow", "#ff9bb8", "#ffe4ef", "#ffd36e"], "cookie": ["pillow", "#d9a066", "#fff3e0", "#5a3418"], "donut": ["bow", "#ff9bb8"], "rbcandy": ["bow", "#b48cff"], "rbcake": ["box", "#ffd36e"], "icecream": ["dome"], "rbice": ["dome"], "banhmi": ["paper"]} };
  this.MKP.wrap = Object.keys(this.MKP2.foods).concat(Object.keys(this.MKP2.drinks));
  this.mkRainbowRows = (rows, letter, from, to) => rows.map((r, y) => (y < from || y > to ? r : r.split(letter).join(String(1 + Math.min(5, Math.floor((y - from) * 6 / (to - from + 1)))))));
  this.mkDrinkPack = (id, straw) => {
    const D = this.MKP2.drinks[id]; if (!D) return null;
    const T = {
      can: ['...OOOOOO...', '..OSSSSSSO..', '..OSSOOSSO..', '.OOOOOOOOOO.', '.OAAAAAAAAO.', '.OAWAAAAAAO.', '.OBBBBBBBBO.', '.OBBWWWWBBO.', '.OBBWAAWBBO.', '.OBBWWWWBBO.', '.OBBBBBBBBO.', '.OAAAAAAAAO.', '.OOOOOOOOOO.'],
      bottle: ['....OOOO....', '...OCCCCO...', '...OCWCCO...', '..OOOOOOOO..', '..OAAAAAAO..', '.OAAWAAAAAO.', '.OAAAAAAAAO.', '.OBBWWWWBBO.', '.OBBWAAWBBO.', '.OBBBBBBBBO.', '.OBBBBBBBBO.', '..OBBBBBBO..', '...OOOOOO...'],
      cup: ['OOOOOOOOOOOO', 'OSSSWSSSSSSO', 'OOOOOOOOOOOO', '.OAAAAAAAAO.', '.OAWAAAAAAO.', '.OAAAAAAAAO.', '.OAAAAAAAAO.', '.OAAAAAAAAO.', '..OBBBBBBO..', '..OBNBBNBO..', '..OOOOOOOO..'],
    }[D[0]];
    let rows = T.slice();
    if (D[1] === 'rainbow') rows = this.mkRainbowRows(rows, 'A', 3, rows.length - 2);
    if (D[2] === 'rainbow') rows = this.mkRainbowRows(rows, 'B', 6, rows.length - 2);
    const top = straw ? ['.......RR...', '.......rR...', '......RR....'] : [];
    if (straw) { const y = 0; rows = rows.map((r, k) => (k === 0 ? r.slice(0, 6) + 'RR' + r.slice(8) : r)); }
    rows = top.concat(rows);
    const pal = { A: D[1] === 'rainbow' ? '#ffffff' : D[1], B: D[2] === 'rainbow' ? '#ffffff' : D[2], C: D[3] || '#ffffff' };
    return { rows, pal };
  };
  this.mkFoodPack = (id) => {
    const P = this.MKP2.foods[id], f = this.mkFood(id); if (!P || !f) return null;
    const pad = (rows) => { const W = rows[0].length + 2; return [''.padEnd(W, '.')].concat(rows.map((r) => '.' + r + '.')).concat([''.padEnd(W, '.')]).map((r) => r.split('')); };
    const film = (g, round) => { let x0 = 99, x1 = 0, y0 = 99, y1 = 0; g.forEach((r, y) => r.forEach((c, x) => { if (c !== '.') { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); } }));
      x0--; x1++; y0--; y1++;
      for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const corner = round && (y === y0 || y === y1) && (x === x0 || x === x1); if (corner) continue; const edge = y === y0 || y === y1 || x === x0 || x === x1 || (round && (y === y0 + 1 || y === y1 - 1) && (x === x0 || x === x1)); if (edge) g[y][x] = 'S'; else if (g[y][x] === '.') g[y][x] = 'l'; else if ((x + y) % 5 === 0 && g[y][x] !== 'O') g[y][x] = 'W'; }
      return [x0, x1, y0, y1]; };
    if (P[0] === 'tri') {
      const g = pad(f[5]); film(g, true);
      g.forEach((r, y) => r.forEach((c, x) => { const d = x + y; if ((d === 9 || d === 10 || d === 11) && c !== '.' && c !== 'S' && y > 3) g[y][x] = d === 10 && x % 2 ? 'Y' : 'K'; }));
      return { rows: g.map((r) => r.join('')), pal: {} };
    }
    if (P[0] === 'pillow') {
      const rows = ['O.O.O.O.O.O.O.', 'OOOOOOOOOOOOOO', 'OAAAAAAAAAAAAO', 'OAWWWWWAAIIIAO', 'OAAAAAAAIIIIIO', 'OAWWWAAAAIIIAO', 'OAAAAAAAAAAAAO', 'OBBBBBBBBBBBBO', 'OOOOOOOOOOOOOO', 'O.O.O.O.O.O.O.'];
      return { rows, pal: { A: P[1], B: P[2], I: P[3] } };
    }
    if (P[0] === 'bow' || P[0] === 'box' || P[0] === 'dome') {
      const g = [''.padEnd(f[5][0].length + 2, '.').split(''), ''.padEnd(f[5][0].length + 2, '.').split('')].concat(pad(f[5]));
      const b = film(g, P[0] !== 'box'), mx = Math.floor((b[0] + b[1]) / 2);
      if (P[0] === 'box') { for (let y = b[2]; y <= b[3]; y++) g[y][mx] = 'u'; for (let x = b[0]; x <= b[1]; x++) g[Math.floor((b[2] + b[3]) / 2)][x] = 'u'; }
      if (P[0] !== 'dome') { const y = b[2]; [[-2, -1], [-1, -1], [1, -1], [2, -1], [-1, 0], [0, 0], [1, 0], [-2, -2], [2, -2]].forEach((q) => { const yy = y + q[1], xx = mx + q[0]; if (g[yy] && g[yy][xx] !== undefined) g[yy][xx] = 'u'; }); }
      return { rows: g.map((r) => r.join('')), pal: { u: P[1] || '#ffd36e' } };
    }
    if (P[0] === 'paper') {
      return { rows: ['..OOOOOOOO..', '..ORWRWRWO..', '..OWRWRWRO..', '.OObbbbbbOO.', '.ObbbbbbbbO.', '.ObbWWWWbbO.', '.ObbWyyWbbO.', '.ObbWWWWbbO.', '.ObbbbbbbbO.', '.ObbbbbbbbO.', '.OOOOOOOOOO.'], pal: {} };
    }
    return null;
  };
  // ================= Supermarket: door -> aisles with shelves -> basket -> scan at the register -> eat live =================
  this.MK.foods = this.MK.foods.concat([["donut", "Bánh donut", "Donut", 35, "munch", ["...OOOOOO...", ".OOqqTqqqOO.", "OqqWqqqTqqqO", "OqTqqOOqqWqO", "ObqqO..OqqbO", "ObbqqOOqqbbO", ".ObbbbbbbbO.", "..OOOOOOOO.."]], ["banhmi", "Bánh mì", "Banh mi", 45, "crunch", ["......OOOOO.", "...OOObbbbbO", ".OObbYbbYbbO", "OGRGRGRGRGO.", "ObbbbbbbbOO.", ".OOOOOOOO..."]], ["hotdog", "Xúc xích kẹp", "Hot dog", 55, "munch", ["..OOOOOOOO..", ".ObbbbbbbbO.", "ObbbbbbbbbbO", "ORYRRYRRYRRO", "ObbbbbbbbbbO", ".ObbbbbbbbO.", "..OOOOOOOO.."]], ["onigiri", "Cơm nắm", "Onigiri", 40, "chew", [".....OO.....", "....OWWO....", "...OWWWWO...", "..OWWWWWWO..", ".OWWWWWWWWO.", ".OWWNNNNWWO.", "OWWWNNNNWWWO", "OWWWNNNNWWWO", ".OOOOOOOOOO."]], ["popsicle", "Kem que", "Ice pop", 25, "slurp", ["....OOOO....", "...OqqqqO...", "..OqWqqqqO..", "..OqqqqqqO..", "..OSSSSSSO..", "..OSWSSSSO..", "..OYYYYYYO..", "..OYYYYYYO..", "...OOOOOO...", "....ObbO....", "....ObbO....", "....OOOO...."]], ["cookie", "Bánh quy", "Cookie", 30, "crunch", ["...OOOOOO...", ".OObbbbbbOO.", "ObbDbbbbDbbO", "ObbbbbDbbbbO", "ObDbbbbbbDbO", "ObbbbDbbbbbO", ".ObbbbbbDbO.", "..OOOOOOOO.."]], ["chips", "Snack khoai", "Crisps", 35, "crunch", [".OOOOOOOOOO.", ".OKKKKKKKKO.", ".OYYYYYYYYO.", ".OYRRRRRRYO.", ".OYRWWWWRYO.", ".OYRRRRRRYO.", ".OYYYYYYYYO.", ".OYYbbbbYYO.", ".OYYYYYYYYO.", ".OKKKKKKKKO.", ".OOOOOOOOOO."]], ["pudding", "Bánh flan", "Pudding", 40, "squish", ["....OOOO....", "...ODDDDO...", "..ODDDDDDO..", "..OYYYYYYO..", ".OYWYYYYYYO.", ".OYYYYYYYYO.", "OYYYYYYYYYYO", "OWWWWWWWWWWO", ".OOOOOOOOOO."]]].filter((f) => !this.MK.foods.some((g) => g[0] === f[0])));
  this.MKS = {"aisles": [["moi", "Hàng mới về", "New arrivals", 0, [["sushi", "rbcake"], ["onigiri", "dumpling"], ["chicken"]]], ["combo", "Combo giảm giá", "Combo deals", 0, []], ["cauvong", "Góc cầu vồng", "Rainbow corner", 0, [["rbboba", "rbsoda"], ["rbshake", "rbsmoothie", "rbjuice"], ["rbcake", "rbice", "rbcandy"]]], ["nhanh", "Đồ ăn nhanh", "Fast food", 0, [["burger"], ["hotdog"], ["pizza", "chicken"]]], ["cay", "Mì & món cay", "Noodles & spicy", 0, [["ramen"], ["tteok"], ["snackcay", "chicken"]]], ["banh", "Tiệm bánh", "Bakery", 0, [["cake"], ["donut"], ["banhmi", "cookie"]]], ["kem", "Tủ kem", "Ice cream fridge", 1, [["icecream", "rbice"], ["popsicle"], ["pudding"]]], ["vat", "Ăn vặt", "Snacks", 0, [["chips", "snackcay"], ["cookie", "corn"], ["melon", "rbcandy"]]], ["uong", "Đồ uống", "Drinks", 1, [["boba", "peachtea", "rbboba"], ["oj", "mango", "coconut", "rbjuice"], ["milk", "soda", "cola", "rbsoda"]]]], "chat": [["Âm thanh nghe đã tai thật!", "That sound is so satisfying!"], ["Nhìn ngon quá trời!", "That looks so good!"], ["Mình đang chảy nước miếng nè!", "I'm drooling!"], ["Bạn thích món nào nhất?", "Which one is your favourite?"], ["Ăn từ từ thôi nha!", "Take it slow!"], ["Xem bạn ăn mà mình đói luôn!", "Watching you makes me hungry!"], ["Mai mình cũng đi siêu thị!", "I'm going shopping tomorrow too!"], ["Siêu thị này ở đâu vậy?", "Where is this market?"], ["Bạn ăn ngon miệng ghê!", "You eat so happily!"], ["Làm thêm video ăn uống nữa nha!", "Make more eating videos!"], ["Món này mình thử rồi, ngon lắm!", "I've tried that one, so good!"], ["Cảm giác như đang ăn cùng bạn!", "Feels like eating with you!"]], "cashier": ["...OO......OO...", "..ObbO....ObbO..", "..OOOOOOOOOOOO..", ".OSSSSSSSSSSSSO.", ".OSWSSSSSSSSSSO.", "OOOOOOOOOOOOOOOO", ".ObbbbbbbbbbbbO.", ".ObNNbbbbbbNNbO.", ".ObbbbbbbbbbbbO.", ".OqbbbBBBBbbbqO.", ".ObbbbbDDbbbbbO.", "..ObbbbbbbbbbO..", "...OOOOOOOOOO...", "..OSSSSSSSSSSO..", ".OSSSSSWWSSSSSO.", ".OSSSSSWWSSSSSO."]};
  // ---- combos: 3 items at a discount; the items stay grouped in the basket
  this.MKC = [["dbcapy", "Combo Capy", "Capy combo", ["sushi", "rbcake", "rbshake"], 30, 1], ["dbmukbang", "Combo Mukbang", "Mukbang combo", ["ramen", "chicken", "rbboba"], 30, 1], ["sacmau", "Combo cầu vồng sắc màu", "Rainbow colours combo", ["rbcake", "rbjuice", "rbcandy"], 20], ["snacktrua", "Combo snack buổi trưa", "Lunch snack combo", ["chips", "onigiri", "milk"], 20], ["sieucay", "Combo siêu cay", "Super spicy combo", ["tteok", "snackcay", "cola"], 20], ["tiembanh", "Combo tiệm bánh", "Bakery combo", ["donut", "cookie", "boba"], 15], ["ansang", "Combo ăn sáng", "Breakfast combo", ["banhmi", "pudding", "oj"], 15], ["matlanh", "Combo mát lạnh", "Cool treats combo", ["icecream", "popsicle", "mango"], 15], ["fastfood", "Combo đồ ăn nhanh", "Fast food combo", ["burger", "chicken", "soda"], 20]];
  this.mkCombo = (cid) => this.MKC.find((c) => c[0] === cid);
  this.mkComboOf = (tag) => (tag ? this.mkCombo(String(tag).split('#')[0]) : null);
  this.mkComboOff = (C) => Math.round(C[3].reduce((a, id) => a + this.mkFood(id)[3], 0) * C[4] / 100);
  this.mkCartTotal = (ids, tags) => {
    let t = ids.reduce((a, id) => a + this.mkFood(id)[3], 0); const seen = {};
    (tags || []).forEach((tg) => { if (tg) seen[tg] = (seen[tg] || 0) + 1; });
    Object.keys(seen).forEach((tg) => { const C = this.mkComboOf(tg); if (C && seen[tg] >= C[3].length) t -= this.mkComboOff(C); });
    return t;
  };
  this.mkComboFns = {}; this.MKC.forEach((C) => { this.mkComboFns[C[0]] = (ev) => {
    if (Date.now() - (this._mkSwipe || 0) < 350) return;
    this.ensureAudio(); const mk = this.mk; mk.cartTag = mk.cartTag || [];
    while (mk.cartTag.length < mk.cart.length) mk.cartTag.push(null);
    if (mk.cart.length + C[3].length > 5) { this.sfx('bump'); mkSay('Giỏ không đủ chỗ cho combo (cần ' + C[3].length + ' chỗ, giỏ tối đa 5 món)', 'Not enough room for the combo (needs ' + C[3].length + ' spots, 5 max)'); return this.mkRender(); }
    this._mkComboN = (this._mkComboN || 0) + 1; const tag = C[0] + '#' + this._mkComboN;
    this.sfx('coin'); this.mkFly(ev); C[3].forEach((id) => { mk.cart.push(id); mk.cartTag.push(tag); }); mk.msg = ''; this.mkRender();
  }; });
  this.mkShopNew = () => ({ step: 'door', open: false, aisle: 0, dir: 0, bill: [], items: [], thanks: false });
  this.mkShopOpen = () => {
    const s = this.mk.shop; if (!s || s.open) return;
    this.ensureAudio(); this.sfx('uiOpen'); s.open = true; this.mkRender();
    clearTimeout(this.mkShopT); this.mkShopT = setTimeout(() => { if (this.mk.shop === s) { s.step = 'aisle'; this.mkRender(); } }, 800);
  };
  this.mkAisleGo = (d) => () => { const s = this.mk.shop, n = this.MKS.aisles.length; if (!s) return; this.ensureAudio(); this.sfx('ui'); s.aisle = (s.aisle + d + n) % n; s.dir = d; this.mkRender(); };
  this.mkAislePrev = this.mkAisleGo(-1); this.mkAisleNext = this.mkAisleGo(1);
  this.mkAisleSwipe = (ev) => {
    if (!ev || (ev.button != null && ev.button > 0)) return;
    const sx = ev.clientX, sy = ev.clientY;
    const up = (e) => {
      window.removeEventListener('pointerup', up); window.removeEventListener('pointercancel', up);
      const dx = e.clientX - sx, dy = e.clientY - sy;
      if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.3) { this._mkSwipe = Date.now(); this.mkAisleGo(dx < 0 ? 1 : -1)(); }
    };
    window.addEventListener('pointerup', up); window.addEventListener('pointercancel', up);
  };
  // an item flies from the shelf into the basket
  this.mkFly = (ev) => {
    try {
      const img = ev && ev.currentTarget && ev.currentTarget.querySelector && ev.currentTarget.querySelector('img'), bk = document.querySelector('.mk-basket');
      if (!img || !bk || !img.animate) return;
      const a = img.getBoundingClientRect(), b = bk.getBoundingClientRect(), g = img.cloneNode();
      g.className = 'mk-flyer'; g.style.left = a.left + 'px'; g.style.top = a.top + 'px'; g.style.width = a.width + 'px'; g.style.height = a.height + 'px';
      document.body.appendChild(g);
      const dx = b.left + b.width / 2 - (a.left + a.width / 2), dy = b.top + b.height * 0.3 - (a.top + a.height / 2);
      const an = g.animate([{ transform: 'translate(0,0) scale(1)' }, { transform: 'translate(' + dx * 0.5 + 'px,' + (dy * 0.5 - 60) + 'px) scale(1.2)' }, { transform: 'translate(' + dx + 'px,' + dy + 'px) scale(.6)' }], { duration: 520, easing: 'ease-in' });
      an.onfinish = () => g.remove(); setTimeout(() => g.remove(), 900);
    } catch (e) {}
  };
  this.mkShopAdd = {}; this.MK.foods.forEach((f) => { this.mkShopAdd[f[0]] = (ev) => {
    if (Date.now() - (this._mkSwipe || 0) < 350) return;
    if (this._mkHeld && Date.now() - (this._mkHeldAt || 0) < 4000) { this._mkHeld = false; return; }
    this.ensureAudio();
    if (this.mk.cart.length >= 5) { this.sfx('bump'); mkSay('Giỏ đầy rồi (tối đa 5 món). Bấm ✓ để tính tiền nhé!', 'The basket is full (5 items max). Tap ✓ to check out!'); return this.mkRender(); }
    this.sfx('coin'); this.mkFly(ev); this.mk.cartTag = this.mk.cartTag || []; while (this.mk.cartTag.length < this.mk.cart.length) this.mk.cartTag.push(null); this.mk.cart.push(f[0]); this.mk.cartTag.push(null); this.mk.msg = ''; this.mkRender();
  }; });
  // ---- long-press an item on the shelf to see its name
  this.mkHoldFns = {}; this.MK.foods.forEach((f) => { this.mkHoldFns[f[0]] = (ev) => {
    if (!ev || (ev.button != null && ev.button > 0)) return;
    this._mkHeld = false; const sx = ev.clientX, sy = ev.clientY; clearTimeout(this.mkHoldT);
    const stop = () => { clearTimeout(this.mkHoldT); window.removeEventListener('pointerup', up); window.removeEventListener('pointercancel', up); window.removeEventListener('pointermove', mv); };
    const up = () => { stop(); if (this._mkHeld) { clearTimeout(this.mkPeekT); this.mkPeekT = setTimeout(() => { if (this.mk.shop) { this.mk.shop.peek = null; this.mkRender(); } }, 1400); } };
    const mv = (e) => { if (Math.hypot(e.clientX - sx, e.clientY - sy) > 12) stop(); };
    window.addEventListener('pointerup', up); window.addEventListener('pointercancel', up); window.addEventListener('pointermove', mv);
    this.mkHoldT = setTimeout(() => { if (!this.mk.shop) return; this._mkHeld = true; this._mkHeldAt = Date.now(); clearTimeout(this.mkPeekT); this.mk.shop.peek = f[0]; this.ensureAudio(); this.sfx('ui'); this.mkRender(); }, 480);
  }; });
  this.mkShopOk = () => {
    const s = this.mk.shop; if (!s) return;
    this.ensureAudio();
    const total = this.mkCartTotal(this.mk.cart, this.mk.cartTag);
    if (this.mk.cart.length < 3) { this.sfx('bump'); mkSay('Chọn ít nhất 3 món rồi bấm ✓ nhé', 'Pick at least 3 items, then tap ✓'); return this.mkRender(); }
    if (total > this.mk.money) { this.sfx('bump'); mkSay('Không đủ xu: cần ' + total + ', bạn có ' + this.mk.money + '. Bỏ bớt món hoặc bán thạch, trà sữa để kiếm thêm!', 'Not enough coins: need ' + total + ', you have ' + this.mk.money + '. Remove something or sell jelly or milk tea!'); return this.mkRender(); }
    this.sfx('uiOpen'); s.step = 'scan'; s.items = this.mk.cart.slice(); s.tags = (this.mk.cartTag || []).slice(0, s.items.length); s.bill = []; s.thanks = false; this.mk.msg = ''; this.mkRender();
  };
  this.mkShopClose = () => {
    const s = this.mk.shop; this.ensureAudio(); this.sfx('uiBack');
    if (s && s.step === 'scan' && !s.thanks) { s.step = 'aisle'; s.bill = []; s.dir = 0; return this.mkRender(); }
    if (s && s.thanks) return;
    clearTimeout(this.mkShopT); this.mk.shop = null; this.mk.cart = []; this.mk.cartTag = []; this.mk.view = 'table'; this.mk.msg = ''; this.mkRender();
  };
  this.mkDragTo = (ev, sel, onDrop) => {
    if (!ev || (ev.button != null && ev.button > 0)) return;
    const btn = ev.currentTarget, img = btn && btn.querySelector('img'), tgt = document.querySelector(sel); if (!img || !tgt) return;
    this.ensureAudio(); try { ev.preventDefault(); } catch (e) {}
    const r0 = img.getBoundingClientRect(), g = img.cloneNode();
    g.className = 'mk-ghost'; g.style.width = Math.round(r0.width * 1.2) + 'px'; g.style.height = Math.round(r0.height * 1.2) + 'px'; g.style.left = ev.clientX + 'px'; g.style.top = ev.clientY + 'px';
    document.body.appendChild(g); img.style.visibility = 'hidden';
    const sx = ev.clientX, sy = ev.clientY; let moved = false;
    const near = (x, y) => { const r = tgt.getBoundingClientRect(); return x > r.left - 50 && x < r.right + 50 && y > r.top - 80 && y < r.bottom + 40; };
    const move = (e) => { g.style.left = e.clientX + 'px'; g.style.top = e.clientY + 'px'; if (Math.hypot(e.clientX - sx, e.clientY - sy) > 6) moved = true; tgt.classList.toggle('hot', near(e.clientX, e.clientY)); };
    const up = (e) => {
      window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up); window.removeEventListener('pointercancel', up);
      g.remove(); img.style.visibility = ''; tgt.classList.remove('hot');
      if (!moved) return;
      this._mkNoClick = Date.now();
      if (e.type === 'pointerup' && near(e.clientX, e.clientY)) onDrop();
    };
    window.addEventListener('pointermove', move); window.addEventListener('pointerup', up); window.addEventListener('pointercancel', up);
  };
  this.mkScan = (i) => {
    const s = this.mk.shop; if (!s || s.step !== 'scan' || s.thanks || s.bill.indexOf(i) >= 0 || i >= s.items.length) return;
    this.ensureAudio(); this.mkSound('beep'); s.bill.push(i); this.mkRender();
    if (s.bill.length === s.items.length) { clearTimeout(this.mkShopT); this.mkShopT = setTimeout(() => this.mkShopPay(), 900); }
  };
  this.mkScanFns = [0, 1, 2, 3, 4].map((i) => () => { if (Date.now() - (this._mkNoClick || 0) < 400) return; this.mkScan(i); });
  this.mkScanDrag = [0, 1, 2, 3, 4].map((i) => (ev) => this.mkDragTo(ev, '.mk-scanner', () => this.mkScan(i)));
  this.mkShopPay = () => {
    const s = this.mk.shop; if (!s || s.step !== 'scan' || s.thanks) return;
    const total = this.mkCartTotal(s.items, s.tags);
    if (total > this.mk.money) { this.sfx('bump'); s.step = 'aisle'; s.bill = []; mkSay('Không đủ xu để trả ' + total + ' xu', 'Not enough coins to pay ' + total); return this.mkRender(); }
    const before = this.mk.money; this.mk.money -= total; this.mk.cart = []; this.mk.cartTag = []; this.mkSave();
    this.sfx('win'); s.thanks = true; s.paid = total;
    mkSay('Đã trả: ' + before + ' − ' + total + ' = ' + this.mk.money + ' xu. Lên sóng ăn thôi!', 'Paid: ' + before + ' − ' + total + ' = ' + this.mk.money + ' coins. Time to eat live!', true);
    this.mkRender();
    clearTimeout(this.mkShopT); this.mkShopT = setTimeout(() => { if (this.mk.shop === s) this.mkMartLive(s.items, s.tags); }, 1900);
  };
  // eat everything you bought on a live stream inside the market
  this.mkMartLive = (ids, tags) => {
    this.mkStash();
    const e = this.mk.eat;
    this.mkLiveStart(); const lv = this.mk.live; lv.kind = 'mart'; lv.phase = 'eat';
    this.mkChatPush(this.L('Hôm nay mình ăn ngay tại siêu thị nè!', "Today I'm eating right here at the market!"), true);
    e.who = 0; e.live = true; e.mart = true; e.earned = 0;
    e.plates = ids.map((id, k) => { const f = this.mkFood(id), C = this.mkComboOf((tags || [])[k]); return { icon: this.mkFoodUrl(id), name: this.L(f[1], f[2]), bites: f[6] === 'drink' ? 2 : 3, done: 0, sound: f[4], pay: Math.round(f[3] * 0.9 * (C ? 1 - C[4] / 100 : 1)), id, drink: f[6] === 'drink', dkey: 'food-' + id, drows: f[5], dpal: {}, wrapped: this.mkIsPack(id), pile: !!this.MKP.pile[id], noodle: id === 'ramen' }; });
    this.mk.shop = null; this.mk.view = 'table';
    mkSay('Đang live ở siêu thị! Kéo từng món lên miệng để ăn cho người xem xem nhé!', "You're live at the market! Drag each item to the mouth for your viewers!", true);
    this.mkRender();
  };
  // ---- quick comments the player can post during the market live
  this.MKQ = [['Cảm ơn!', 'Thank you!'], ['Đồ ăn này rất ngon và tuyệt vời!', 'This food is so tasty and amazing!'], ['Combo hôm nay rất tuyệt!', "Today's combo is great!"]];
  this.MKQR = [['Không có gì nha!', 'You are welcome!'], ['Nhìn là biết ngon rồi!', 'I can tell it is yummy!'], ['Mình cũng muốn ăn combo này!', 'I want this combo too!'], ['Bạn dễ thương quá!', 'You are so cute!'], ['Thả tim cho bạn nè!', 'Hearts for you!']];
  this.mkQuickFns = this.MKQ.map((q) => () => {
    const lv = this.mk.live; if (!lv) return;
    if (Date.now() - (this._mkQuickAt || 0) < 900) return; this._mkQuickAt = Date.now();
    this.ensureAudio(); this.sfx('ui');
    this.mkChatPush(this.L(q[0], q[1]), true);
    lv.viewers += 40 + Math.floor(Math.random() * 120);
    const em = ['❤', '♥', '★']; lv.fx.push({ id: lv.n + 0.5, ch: em[Math.floor(Math.random() * 3)], cls: 'mk-emo e' + (lv.n % 4) }); if (lv.fx.length > 6) lv.fx.shift();
    this.mkRender();
    clearTimeout(this.mkQuickT); this.mkQuickT = setTimeout(() => { if (this.mk.live === lv) { const r = this.MKQR[Math.floor(Math.random() * this.MKQR.length)]; this.mkChatPush(this.L(r[0], r[1])); this.mkRender(); } }, 1100);
  });
  this.mkMartPlateDone = (pl) => {
    const e = this.mk.eat; this.mk.money += pl.pay; e.earned = (e.earned || 0) + pl.pay; this.mkSave();
    this.sfx('coin'); this.mk.float = '+' + pl.pay + ' xu'; clearTimeout(this.mkFloatT); this.mkFloatT = setTimeout(() => { this.mk.float = ''; this.mkRender(); }, 1500);
    if (this.mk.live) { const c = this.MKS.chat[Math.floor(Math.random() * this.MKS.chat.length)]; this.mkChatPush(this.L(c[0], c[1])); }
    if (!e.plates.every((x) => x.done >= x.bites)) return;
    setTimeout(() => {
      const lv = this.mk.live, n = e.plates.length;
      this.mkEvGain(3);
      this.mk.liveEnd = { earned: e.earned, bonus: 10 * n + 5 * Math.floor(Math.random() * 4), viewers: lv ? lv.viewers : 0 };
      e.plates = []; e.live = false; e.mart = false; this.mkLiveStop(); this.sfx('win'); this.mk.msg = ''; this.mkRender();
    }, 800);
  };
  this.mkEndTake = () => {
    const r = this.mk.liveEnd; if (!r) return;
    this.ensureAudio(); this.sfx('coin'); this.mk.money += r.bonus; this.mkSave(); this.mk.liveEnd = null;
    this.mk.float = '+' + r.bonus + ' xu'; clearTimeout(this.mkFloatT); this.mkFloatT = setTimeout(() => { this.mk.float = ''; this.mkRender(); }, 1500);
    mkSay('Buổi live kết thúc! Tiền ăn ' + r.earned + ' xu + thưởng ' + r.bonus + ' xu.', 'Stream over! ' + r.earned + ' coins from eating + ' + r.bonus + ' bonus.', true);
    this.mkRender();
  };
  this.mkPeople = [{ H: '#4a2e22', T: '#ff9bb8', L: '#ffe4ef' }, { H: '#e0852b', T: '#8fd0ff', L: '#e3f4ff' }, { H: '#2b2340', T: '#a6e8b0', L: '#eafbee' }, { H: '#c0485e', T: '#ffd36e', L: '#fff3c4' }, { H: '#6b4fa0', T: '#ffad42', L: '#ffe2c0' }];
  this.pxCache = {};
  this.pxUrl = (key, rows, extra) => {
    if (this.pxCache[key]) return this.pxCache[key];
    try {
      const w = rows[0].length, h = rows.length, c = document.createElement('canvas'); c.width = w; c.height = h;
      const x = c.getContext('2d'), pal = Object.assign({}, this.MK.pal, extra || {});
      rows.forEach((row, y) => { for (let i = 0; i < row.length; i++) { const col = pal[row[i]]; if (col) { x.fillStyle = col; x.fillRect(i, y, 1, 1); } } });
      this.pxCache[key] = c.toDataURL();
    } catch (e) { this.pxCache[key] = ''; }
    return this.pxCache[key];
  };
  this.mkFood = (id) => this.MK.foods.find((f) => f[0] === id);
  this.mkFoodUrl = (id) => { const f = this.mkFood(id); if (!f) return ''; if (this.MKP2 && (this.MKP2.foods[id] || this.MKP2.drinks[id])) { const q = this.MKP2.drinks[id] ? this.mkDrinkPack(id, false) : this.mkFoodPack(id); if (q) return this.pxUrl('pack2-' + id, q.rows, q.pal); } return this.pxUrl('food-' + id, f[5]); };
  this.mkJellyUrl = (fl, mo) => { const F = this.MK.flavors.find((x) => x[0] === fl), M = this.MK.molds.find((x) => x[0] === mo); return F && M ? this.pxUrl('jelly-' + fl + mo, M[3], { J: F[3], j: F[4] }) : ''; };
  this.mkBottleUrl = (fl) => { const F = this.MK.flavors.find((x) => x[0] === fl); return F ? this.pxUrl('bottle-' + fl, this.MK.bottle, { J: F[3], j: F[4] }) : ''; };
  this.mkMoldUrl = (mo) => { const M = this.MK.molds.find((x) => x[0] === mo); return M ? this.pxUrl('mold-' + mo, M[3], { J: '#e8eef5', j: '#ffffff', N: '#c8c3d6' }) : ''; };
  this.mkDrinkUrl = (key, rows, pal, done, bites) => {
    if (!done) return this.pxUrl(key, rows, pal);
    let rim = rows.findIndex((r) => (r.match(/O/g) || []).length >= 4); if (rim < 0) rim = 0;
    const body = rows.length - 1 - (rim + 1), empty = Math.round(body * Math.min(1, done / bites));
    const out = rows.map((r, y) => (y > rim && y <= rim + empty ? r.replace(/[^O.S]/g, 'e') : r));
    return this.pxUrl(key + '-lv' + done + '/' + bites, out, Object.assign({ e: '#e6f4ff' }, pal || {}));
  };
  this.mkCupUrl = (b, t) => { const B = this.MK.teas.find((x) => x[0] === b), T = this.MK.tops.find((x) => x[0] === t); return this.pxUrl('cup-' + (b || '') + (t || ''), this.MK.cup, { T: B ? B[3] : '#f4f4f4', p: T ? T[3] : (B ? B[3] : '#f4f4f4') }); };
  this.MKD = {"hairs": [["#4a2e22", "Nâu", "Brown"], ["#2b2340", "Đen", "Black"], ["#e0852b", "Cam", "Ginger"], ["#ffd36e", "Vàng", "Blonde"], ["#ff9bb8", "Hồng", "Pink"], ["#8a7bff", "Tím", "Purple"], ["#8fd0ff", "Xanh", "Blue"]], "shirts": [["#ff9bb8", "#ffe4ef", "Hồng", "Pink"], ["#8fd0ff", "#e3f4ff", "Xanh dương", "Blue"], ["#a6e8b0", "#eafbee", "Xanh lá", "Green"], ["#ffd36e", "#fff3c4", "Vàng", "Yellow"], ["#b48cff", "#ece0ff", "Tím", "Purple"], ["#e8475a", "#ffd6dc", "Đỏ", "Red"], ["#ffffff", "#ff9bb8", "Trắng", "White"], ["#3b2a52", "#ffd36e", "Đen", "Black"]], "accs": [["none", "Không đội", "Nothing", 0, []], ["glasses", "Kính tròn", "Round glasses", 30, ["....................", "....................", "....................", "....................", "....................", "....OOOO....OOOO....", "....O..OOOOOO..O....", "....O..O....O..O....", "....OOOO....OOOO....", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "...................."]], ["bow", "Nơ hồng", "Pink bow", 30, ["............qq..qq..", "............qmWWmq..", "............qq..qq..", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "...................."]], ["sunglasses", "Kính râm", "Sunglasses", 40, ["....................", "....................", "....................", "....................", "....................", "...OOOOOOOOOOOOOO...", "...ONNNNOOOONNNNO...", "....ONNO....ONNO....", ".....OO......OO.....", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "...................."]], ["catears", "Tai mèo", "Cat ears", 50, ["..OOO..........OOO..", "..OqO..........OqO..", "...O............O...", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "...................."]], ["flowers", "Băng đô hoa", "Flower headband", 50, ["....................", ".......Y...q........", "....qYqGGqYqGqYq....", ".....G.....Y........", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "...................."]], ["chef", "Mũ đầu bếp", "Chef hat", 60, ["....OOOOOOOOOOOO....", "...OWWWWWWWWWWWWO...", "...OWWWWCWWWWCWWO...", "....OWWWWWWWWWWO....", "....OCCCCCCCCCCO....", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "...................."]], ["crown", "Vương miện", "Crown", 80, [".....Y...Y...Y......", ".....YY.YYY.YY......", ".....YYYYqYYYY......", ".....YyYyYyYyY......", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "...................."]]]};
  this.MKF = [["sunset", "Hoàng hôn", "Sunset", 40, ["#ff6b8a", "#ff8a6b", "#ffad42", "#ffc24a", "#ffd36e", "#ffe08a"], "", ""], ["ocean", "Đại dương", "Ocean", 40, ["#2b4a9a", "#3a6ad6", "#4a98d6", "#5fb8e8", "#7fd8f0", "#a6f0f0"], "", ""], ["cotton", "Kẹo bông", "Cotton candy", 50, ["#ff9bb8", "#ffb3d0", "#e0b8ff", "#c9b6ff", "#b0d0ff", "#9fd8ff"], "", ""], ["mint", "Chanh bạc hà", "Lime mint", 50, ["#4fd0a0", "#6fdc9a", "#a6e8b0", "#cdee8a", "#e8f07a", "#fff08a"], "", ""], ["peach", "Đào sữa", "Peach milk", 60, ["#ffffff", "#fff0e6", "#ffd9c0", "#ffc4a8", "#ffad8f", "#ff9b80"], "", "dots"], ["rainbow", "Cầu vồng chuyển màu", "Shifting rainbow", 100, ["#ff5c6c", "#ffad42", "#ffd36e", "#7ed08a", "#5fb8e8", "#b48cff"], "fx-rainbow", ""], ["galaxy", "Dải ngân hà", "Galaxy", 120, ["#1e1640", "#2b1e5a", "#3a2a7a", "#4a2f8f", "#3a2a7a", "#2b1e5a"], "fx-galaxy", "stars"], ["gold", "Kim tuyến vàng", "Gold glitter", 90, ["#e0a82b", "#ffd36e", "#e0a82b", "#ffe08a", "#e0a82b", "#ffd36e"], "fx-gold", "glitter"], ["aurora", "Cực quang chuyển màu", "Shifting aurora", 110, ["#4fd0a0", "#4fb8c8", "#5f98e8", "#8a7bff", "#c08aff", "#ff8ad0"], "fx-aurora", ""]];
  // person rows with the shirt painted by row (special shirts), optionally with sparkle pixels
  this.MKH = [["classic", "Tóc ngắn ngang vai", "Classic bob", 0, ["..........HHHHHHHH..........", "........HHHHHHHHHHHH........", ".......HHHHHHHHHHHHHH.......", "......HHH.........HHHH......", "......HH............HH......", "......H..............H......", "......H..............H......", "......H..............H......", "......H..............H......", "......H..............H......", "............................", "............................", "............................", "............................", "............................", "............................", "............................", "............................", "............................", "............................"]], ["twintails", "Hai chùm", "Twin tails", 0, ["..........HHHHHHHH..........", "........HHHHHHHHHHHH........", ".......HHHHHHHHHHHHHH.......", ".....XHHH.........HHHHX.....", "...HHXHH............HHXHH...", "...HH.H..............H.HH...", "..HHHHH..............HHHHH..", "..HhHHH..............HHHhH..", "..HHHHH..............HHHHH..", "..HhHHH..............HHHhH..", "..HHHH................HHHH..", "...HH..................HH...", "...H....................H...", "............................", "............................", "............................", "............................", "............................", "............................", "............................"]], ["long", "Tóc dài con gái", "Long hair", 40, ["..........HHHHHHHH..........", "........HHHHHHHHHHHH........", ".......HHHHHHHHHHHHHH.......", "....HHHHHHHHHH....HHHHHH....", "....HHHHHH..........HHHH....", "....hHH..............HHh....", "....hHH..............HHh....", "....hHH..............HHh....", "....hHH..............HHh....", "....hHH..............HHh....", "....hHH..............HHh....", "....hHH..............HHh....", "....hHH..............HHh....", "....hHH..............HHh....", "....hHH..............HHh....", "....hHH..............HHh....", ".....HH..............HH.....", "............................", "............................", "............................"]], ["short", "Tóc ngắn con trai", "Short hair", 30, ["...........HHHHHH...........", ".........HHHHHHHHHH.........", ".......HHHHHHHHHHHHHH.......", "......HHHHHHHHHHHHHHHH......", "......HH............HH......", "......H..............H......", "............................", "............................", "............................", "............................", "............................", "............................", "............................", "............................", "............................", "............................", "............................", "............................", "............................", "............................"]], ["spiky", "Tóc dựng", "Spiky hair", 50, [".........H..H..H..H.........", "........HhHHhHHhHHhH........", ".......HHHHHHHHHHHHHH.......", "......HHH.........HHHH......", "......HH............HH......", "......H..............H......", "......H..............H......", "......H..............H......", "............................", "............................", "............................", "............................", "............................", "............................", "............................", "............................", "............................", "............................", "............................", "............................"]], ["braids", "Hai bím", "Two braids", 50, ["..........HHHHHHHH..........", "........HHHHHHHHHHHH........", ".......HHHHHHHHHHHHHH.......", "......HHH.........HHHH......", "......HH............HH......", "......H..............H......", "....HHH..............HHH....", "....hhH..............Hhh....", "....HHH..............HHH....", "....hhH..............Hhh....", "....HH................HH....", "....hh................hh....", "....HH................HH....", "....hh................hh....", "....HH................HH....", "....hh................hh....", "....XX................XX....", "....HH................HH....", "............................", "............................"]], ["curly", "Tóc xoăn", "Curly hair", 60, [".........hH..HH..Hh.........", ".......hHHhHHhHHhHHhH.......", ".....hHHhHHhHHhHHhHHhHH.....", "....HHhHH.........hHHhHH....", "....hHH..............HhH....", "....HhH..............HHh....", "....HHh..............hHH....", "....hHH..............HhH....", "....HhH..............HHh....", "....HHh..............hHH....", "....hHH..............HhH....", ".....hH..............HH.....", ".....H................H.....", "............................", "............................", "............................", "............................", "............................", "............................", "............................"]]];
  this.mkBase = (open) => (open ? this.MK.personOpen : this.MK.person).map((row, y) => '....' + row.split('').map((c, x) => (c !== 'H' ? c : y >= 3 && x >= 3 && x <= 16 ? 's' : '.')).join('') + '....');
  this.MKE = [["normal", "Mắt tròn", "Round eyes", 0, [[9, 6, "N"], [10, 6, "N"], [9, 7, "N"], [10, 7, "W"], [17, 6, "N"], [18, 6, "N"], [17, 7, "N"], [18, 7, "W"]]], ["smile", "Mắt cười", "Smiling eyes", 0, [[8, 7, "N"], [9, 6, "N"], [10, 6, "N"], [11, 7, "N"], [19, 7, "N"], [18, 6, "N"], [17, 6, "N"], [16, 7, "N"]]], ["sleepy", "Mắt buồn ngủ", "Sleepy eyes", 30, [[8, 7, "N"], [9, 7, "N"], [10, 7, "N"], [11, 7, "N"], [9, 8, "N"], [10, 8, "N"], [19, 7, "N"], [18, 7, "N"], [17, 7, "N"], [16, 7, "N"], [18, 8, "N"], [17, 8, "N"]]], ["wink", "Mắt nháy", "Wink", 40, [[9, 6, "N"], [10, 6, "N"], [9, 7, "N"], [10, 7, "W"], [16, 6, "N"], [17, 7, "N"], [18, 7, "N"], [19, 6, "N"]]], ["lashes", "Mắt mi cong", "Long lashes", 40, [[9, 6, "N"], [10, 6, "N"], [9, 7, "N"], [10, 7, "W"], [8, 6, "N"], [8, 5, "N"], [9, 5, "N"], [10, 5, "N"], [7, 4, "N"], [18, 6, "N"], [17, 6, "N"], [18, 7, "N"], [17, 7, "W"], [19, 6, "N"], [19, 5, "N"], [18, 5, "N"], [17, 5, "N"], [20, 4, "N"]]], ["cat", "Mắt mèo", "Cat eyes", 50, [[9, 5, "N"], [10, 5, "N"], [11, 5, "N"], [12, 4, "N"], [9, 6, "G"], [10, 6, "N"], [11, 6, "G"], [9, 7, "G"], [10, 7, "N"], [11, 7, "G"], [16, 5, "N"], [17, 5, "N"], [18, 5, "N"], [15, 4, "N"], [16, 6, "G"], [17, 6, "N"], [18, 6, "G"], [16, 7, "G"], [17, 7, "N"], [18, 7, "G"]]], ["sparkle", "Mắt long lanh", "Sparkly eyes", 50, [[9, 5, "N"], [10, 5, "N"], [8, 6, "N"], [9, 6, "W"], [10, 6, "N"], [11, 6, "N"], [8, 7, "N"], [9, 7, "N"], [10, 7, "S"], [11, 7, "N"], [9, 8, "N"], [10, 8, "N"], [18, 5, "N"], [17, 5, "N"], [19, 6, "N"], [18, 6, "W"], [17, 6, "N"], [16, 6, "N"], [19, 7, "N"], [18, 7, "N"], [17, 7, "S"], [16, 7, "N"], [18, 8, "N"], [17, 8, "N"]]], ["star", "Mắt ngôi sao", "Star eyes", 60, [[10, 5, "k"], [8, 6, "k"], [9, 6, "Y"], [10, 6, "W"], [11, 6, "Y"], [12, 6, "k"], [9, 7, "k"], [11, 7, "k"], [17, 5, "k"], [19, 6, "k"], [18, 6, "Y"], [17, 6, "W"], [16, 6, "Y"], [15, 6, "k"], [18, 7, "k"], [16, 7, "k"]]], ["heart", "Mắt trái tim", "Heart eyes", 60, [[9, 6, "R"], [11, 6, "R"], [9, 7, "R"], [10, 7, "R"], [11, 7, "R"], [10, 8, "R"], [18, 6, "R"], [16, 6, "R"], [18, 7, "R"], [17, 7, "R"], [16, 7, "R"], [17, 8, "R"]]]];
  this.mkPersonRows = (open, hs, es) => {
    const st = this.MKH.find((x) => x[0] === hs) || this.MKH[0], base = this.mkBase(open);
    const g = base.map((row, y) => row.split('').map((c, x) => (st[4][y][x] !== '.' ? st[4][y][x] : c)));
    const E = es && es !== 'normal' ? this.MKE.find((x) => x[0] === es) : null;
    if (E) {
      [[9, 6], [10, 6], [9, 7], [10, 7], [17, 6], [18, 6], [17, 7], [18, 7]].forEach((q) => { g[q[1]][q[0]] = 's'; });
      E[4].forEach((q) => { if (g[q[1]] && g[q[1]][q[0]] !== undefined) g[q[1]][q[0]] = q[2]; });
    }
    return g.map((r) => r.join(''));
  };
  this.mkEyeFns = {}; this.MKE.forEach((E) => { this.mkEyeFns[E[0]] = () => {
    this.ensureAudio();
    const own = this.mk.owned, key = 'eye:' + E[0];
    if (E[3] && own.indexOf(key) < 0) {
      if (this.mk.money < E[3]) { this.sfx('bump'); this.mk.msg = this.L('Không đủ xu để mua ' + E[1] + ' (cần ' + E[3] + ' xu)', 'Not enough coins for ' + E[2] + ' (needs ' + E[3] + ')'); this.mk.msgOk = false; return this.mkRender(); }
      this.mk.money -= E[3]; own.push(key); this.sfx('coin');
      this.mk.msg = this.L('Đã mua ' + E[1] + ': ' + (this.mk.money + E[3]) + ' − ' + E[3] + ' = ' + this.mk.money + ' xu', 'Bought ' + E[2] + ': ' + (this.mk.money + E[3]) + ' − ' + E[3] + ' = ' + this.mk.money + ' coins'); this.mk.msgOk = true;
    } else { this.sfx('ui'); this.mk.msg = ''; }
    this.mk.style.es = E[0]; this.mkSave(); this.mkRender();
  }; });
  this.mkShade = (hex) => { const n = parseInt(hex.slice(1), 16), f = (v) => Math.max(0, Math.round(v * 0.72)); return '#' + [n >> 16, (n >> 8) & 255, n & 255].map((v) => f(v).toString(16).padStart(2, '0')).join(''); };
  this.mkHairPal = (H) => ({ H, h: this.mkShade(H), X: '#ff5c8a' });
  // ---- Mukbang events: same dates as the main game, event tokens earned in Mukbang buy event outfits
  this.MKEV = { accs: [["evtethat", "Mũ Tết đỏ vàng", "Lunar New Year hat", 6, ["......RRRRRRRR......", ".....RRRRYYRRRR.....", "....RRRRYYYYRRRR....", "...YYYYYYYYYYYYYY...", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "...................."], "tet"], ["evbunny", "Tai thỏ ngọc", "Jade rabbit ears", 6, ["...OO..........OO...", "..OWWO........OWWO..", "..OWqO........OqWO..", "...OWO........OWO...", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "...................."], "trungthu"], ["evwitch", "Mũ phù thủy", "Witch hat", 6, ["........OPPO........", ".......OPPPPO.......", "......OPPYYPPO......", "...OPPPPPPPPPPPPO...", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "...................."], "halloween"], ["evsanta", "Mũ ông già Noel", "Santa hat", 6, ["......RRRRRRR..WW...", "....RRRRRRRRRRRWW...", "...RRRRRRRRRRRRR....", "...WWWWWWWWWWWWWW...", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "...................."], "xmas"], ["evparty", "Mũ tiệc sinh nhật", "Party hat", 6, [".........qq.........", "........YqqY........", ".......qYqqYq.......", "......YqYqqYqY......", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "...................."], "bday"], ["evhelmet", "Mũ bảo hiểm patin", "Skating helmet", 6, ["......OSSSSSSO......", "....OSSWSSSSSSSO....", "...OSSSSSSSSSSSSO...", "...OOOOOOOOOOOOOO...", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "...................."], "patin"], ["evnightcap", "Nón ngủ sao", "Starry nightcap", 6, ["...........pp..WW...", "......ppppppppWWW...", "....pppYpppppp......", "...WWWWWWWWWWWWWW...", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "...................."], "sleep"], ["evchocobow", "Nơ sô-cô-la", "Chocolate bow", 6, ["......DD....DD......", ".....DbDD..DDbD.....", "......DDDDDDDD......", ".....DD.DDDD.DD.....", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "...................."], "choco"]], shirts: [["evtetshirt", "Áo Tết đỏ", "New Year shirt", 8, ["#c8202a", "#e8475a", "#ffd36e", "#e8475a", "#c8202a", "#ffd36e"], "fx-gold", "glitter", "tet"], ["evmoonshirt", "Áo trăng rằm", "Full moon shirt", 8, ["#ffe08a", "#ffd36e", "#ffad42", "#ff8a3d", "#ffad42", "#ffd36e"], "", "dots", "trungthu"], ["evpumpkin", "Áo bí ngô", "Pumpkin shirt", 8, ["#ff8a3d", "#2b2340", "#ff8a3d", "#2b2340", "#ff8a3d", "#2b2340"], "", "", "halloween"], ["evxmasshirt", "Áo Giáng Sinh", "Christmas shirt", 8, ["#e8475a", "#ffffff", "#4fae66", "#ffffff", "#e8475a", "#4fae66"], "", "stars", "xmas"], ["evpartyshirt", "Áo tiệc sinh nhật", "Party shirt", 8, ["#ffc4dd", "#ffe4ef", "#c9b6ff", "#bfe6ff", "#fff3c4", "#ffc4dd"], "", "dots", "bday"], ["evskateshirt", "Áo trượt patin", "Skating shirt", 8, ["#5fb8e8", "#8fd0ff", "#ffffff", "#4fd0a0", "#8fd0ff", "#5fb8e8"], "", "", "patin"], ["evpajama", "Áo ngủ sao đêm", "Starry pajamas", 8, ["#241a52", "#3a2a7a", "#4a3a8f", "#3a2a7a", "#241a52", "#4a3a8f"], "fx-galaxy", "stars", "sleep"], ["evchocoshirt", "Áo sô-cô-la chảy", "Melting chocolate shirt", 8, ["#ffd9c0", "#c08a5a", "#8a5530", "#5a3418", "#8a5530", "#5a3418"], "", "", "choco"]], bg: { tet: '#ffe6e0', trungthu: '#fff3cf', halloween: '#efe4ff', xmas: '#e6f5ff', bday: '#ffe8f2', patin: '#e2f6ff', sleep: '#e4def8', choco: '#f6e3d6' } };
  this.MKEV.accs.forEach((A) => { if (!this.MKD.accs.some((x) => x[0] === A[0])) this.MKD.accs.push(A); });
  this.MKEV.shirts.forEach((F) => { if (!this.MKF.some((x) => x[0] === F[0])) this.MKF.push(F); });
  this.mkFancyRows = (F, open, onlyShirt, hs) => {
    const base = this.mkPersonRows(open, hs || 'classic', (this.mk.style || {}).es);
    return base.map((row, y) => {
      let out = '';
      for (let x = 0; x < row.length; x++) {
        const c = row[x];
        if (y >= 14 && c === 'T') {
          const k = String(y - 13);
          if (F[6] === 'stars' && ((x * 7 + y * 3) % 11 === 0)) out += 'W';
          else if (F[6] === 'glitter' && ((x + y) % 4 === 0)) out += 'W';
          else if (F[6] === 'dots' && ((x + y * 2) % 5 === 0)) out += 'q';
          else out += k;
        } else out += onlyShirt ? (y >= 14 && c === 'L' ? 'L' : '.') : c;
      }
      return out;
    });
  };
  this.mkHairFnsS = {}; this.MKH.forEach((S) => { this.mkHairFnsS[S[0]] = () => {
    this.ensureAudio();
    const own = this.mk.owned, key = 'hair:' + S[0];
    if (S[3] && own.indexOf(key) < 0) {
      if (this.mk.money < S[3]) { this.sfx('bump'); this.mk.msg = this.L('Không đủ xu để mua kiểu ' + S[1] + ' (cần ' + S[3] + ' xu)', 'Not enough coins for ' + S[2] + ' (needs ' + S[3] + ')'); this.mk.msgOk = false; return this.mkRender(); }
      this.mk.money -= S[3]; own.push(key); this.sfx('coin');
      this.mk.msg = this.L('Đã mua kiểu ' + S[1] + ': ' + (this.mk.money + S[3]) + ' − ' + S[3] + ' = ' + this.mk.money + ' xu', 'Bought ' + S[2] + ': ' + (this.mk.money + S[3]) + ' − ' + S[3] + ' = ' + this.mk.money + ' coins'); this.mk.msgOk = true;
    } else { this.sfx('ui'); this.mk.msg = ''; }
    this.mk.style.hs = S[0]; this.mkSave(); this.mkRender();
  }; });
  this.mkFancyPal = (F) => { const o = { L: '#ffffff' }; F[4].forEach((c, i) => { o[String(i + 1)] = c; }); return o; };
  this.mkFancy = () => { const id = (this.mk.style || {}).f; return id ? this.MKF.find((x) => x[0] === id) || null : null; };
  this.mkShirtFxUrl = (F) => { const hs = (this.mk.style || {}).hs || 'classic'; return F && F[5] ? this.pxUrl('shirtfx-' + F[0] + hs, this.mkFancyRows(F, false, true, hs), this.mkFancyPal(F)) : ''; };
  this.mkFancyIcon = (F) => this.pxUrl('shirti-' + F[0], this.mkFancyRows(F, false, true, 'short').slice(14).map((r) => r.slice(4, 24)), this.mkFancyPal(F));
  this.mkFancyFns = {}; this.MKF.forEach((F) => { this.mkFancyFns[F[0]] = () => {
    this.ensureAudio();
    const own = this.mk.owned, key = 'shirt:' + F[0];
    if (own.indexOf(key) < 0) {
      if (this.mk.money < F[3]) { this.sfx('bump'); this.mk.msg = this.L('Không đủ xu để mua áo ' + F[1] + ' (cần ' + F[3] + ' xu)', 'Not enough coins for the ' + F[2] + ' shirt (needs ' + F[3] + ')'); this.mk.msgOk = false; return this.mkRender(); }
      this.mk.money -= F[3]; own.push(key); this.sfx('coin');
      this.mk.msg = this.L('Đã mua áo ' + F[1] + ': ' + (this.mk.money + F[3]) + ' − ' + F[3] + ' = ' + this.mk.money + ' xu', 'Bought the ' + F[2] + ' shirt: ' + (this.mk.money + F[3]) + ' − ' + F[3] + ' = ' + this.mk.money + ' coins'); this.mk.msgOk = true;
    } else { this.sfx('ui'); this.mk.msg = ''; }
    this.mk.style.f = F[0]; this.mkSave(); this.mkRender();
  }; });
  this.mkStyle = () => { const st = this.mk.style || {}; const h = this.MKD.hairs[st.h | 0] || this.MKD.hairs[0], t = this.MKD.shirts[st.t | 0] || this.MKD.shirts[0]; return { H: h[0], T: t[0], L: t[1] }; };
  // ---- reaction faces drawn into the pixel sprite: heart eyes, star eyes, happy closed eyes, rainbow mouth, fire ><
  this.mkFaceRows = (rows, face) => {
    if (!face) return rows;
    const g = rows.map((r) => r.split('')), put = (x, y, c) => { if (g[y] && g[y][x] !== undefined) g[y][x] = c; };
    for (let y = 5; y <= 8; y++) for (let x = 7; x <= 20; x++) if (g[y][x] === 'N' || g[y][x] === 'W') g[y][x] = 's';
    const pat = (x0, y0, p, map) => p.forEach((row, dy) => row.split('').forEach((c, dx) => { if (c !== '.') put(x0 + dx, y0 + dy, map[c] || c); }));
    const eyesArc = () => { put(9, 6, 'N'); put(10, 6, 'N'); put(8, 7, 'N'); put(11, 7, 'N'); put(17, 6, 'N'); put(18, 6, 'N'); put(16, 7, 'N'); put(19, 7, 'N'); };
    const mouth = (p, x0) => { for (let y = 9; y <= 12; y++) for (let x = 10; x <= 18; x++) if (g[y] && 'ORmNq'.indexOf(g[y][x]) >= 0 && !(y === 8)) g[y][x] = 's'; pat(x0 == null ? 11 : x0, 9, p, {}); };
    if (face === 'heart') { const h = ['.mm.mm.', 'mqWmqqm', 'mqqqqqm', '.mqqqm.', '..mqm..', '...m...']; pat(5, 4, h, {}); pat(16, 4, h, {}); mouth(['..OOO..', '..ORO..', '...O.S.']); }
    else if (face === 'star') { const h = ['..Y..', 'YYWYY', '.YYY.', 'Y...Y']; pat(7, 5, h, {}); pat(16, 5, h, {}); mouth(['..OOO..', '..ORO..', '...O...']); }
    else if (face === 'happy') { eyesArc(); mouth(['..OOOO.', '..ORRO.', '...OO..']); }
    else if (face === 'rainbow') { eyesArc(); mouth(['..OOOOO', '..ORRRO', '..OOOOO']); }
    else if (face === 'cold') { eyesArc(); for (let y = 7; y <= 9; y++) for (let x = 5; x <= 22; x++) if (g[y] && g[y][x] === 'q') g[y][x] = 'S'; mouth(['..OOOO.', '..OWWO.', '...OO..']); }
    else if (face === 'fire') { put(8, 5, 'N'); put(9, 6, 'N'); put(10, 6, 'N'); put(8, 7, 'N'); put(19, 5, 'N'); put(18, 6, 'N'); put(17, 6, 'N'); put(19, 7, 'N'); put(12, 7, 'q'); put(13, 7, 'q'); put(15, 7, 'q'); put(16, 7, 'q'); mouth(['.OOOOOOO', '.ORRRRRO', '.ORqqqRO', '..OOOOO.'], 10); }
    return g.map((r) => r.join(''));
  };
  this.mkPersonUrl = (i, open, face) => {
    if (i === 99) return this.pxUrl('capycust' + (open ? 'o' : '') + (face || ''), this.mkFaceRows(this.MKCAPY[open ? 1 : 0], face), { r: '#ff8a8a' });
    if (i === 0) {
      const S = this.mkStyle(), F = this.mkFancy(), hs = (this.mk.style || {}).hs || 'classic', es = (this.mk.style || {}).es || 'normal', hp = this.mkHairPal(S.H);
      if (F) return this.pxUrl('mef-' + S.H + hs + es + F[0] + (open ? 'o' : '') + (face || ''), this.mkFaceRows(this.mkFancyRows(F, open, false, hs), face), Object.assign({}, hp, this.mkFancyPal(F)));
      return this.pxUrl('me-' + S.H + hs + es + S.T + (open ? 'o' : '') + (face || ''), this.mkFaceRows(this.mkPersonRows(open, hs, es), face), Object.assign({ T: S.T, L: S.L }, hp));
    }
    const P = this.mkPeople[i % this.mkPeople.length], hs = this.MKH[(i * 3) % this.MKH.length][0];
    return this.pxUrl('person-' + i + (open ? 'o' : '') + (face || ''), this.mkFaceRows(this.mkPersonRows(open, hs), face), Object.assign({ T: P.T, L: P.L }, this.mkHairPal(P.H)));
  };
  this.mkAccUrl = (id) => { const A = this.MKD.accs.find((a) => a[0] === id); return A && A[4].length ? this.pxUrl('acc-' + id, A[4].map((r) => '....' + r + '....')) : ''; };
  // dressing room
  this.mkHairFns = this.MKD.hairs.map((x, i) => () => { this.sfx('ui'); this.mk.style.h = i; this.mkSave(); this.mkRender(); });
  this.mkShirtFns = this.MKD.shirts.map((x, i) => () => { this.sfx('ui'); this.mk.style.t = i; this.mk.style.f = ''; this.mkSave(); this.mkRender(); });
  this.mkAccFns = {}; this.MKD.accs.forEach((A) => { this.mkAccFns[A[0]] = () => {
    this.ensureAudio();
    const own = this.mk.owned;
    if (A[3] && own.indexOf(A[0]) < 0) {
      if (this.mk.money < A[3]) { this.sfx('bump'); this.mk.msg = this.L('Không đủ xu để mua ' + A[1] + ' (cần ' + A[3] + ' xu)', 'Not enough coins for the ' + A[2] + ' (needs ' + A[3] + ')'); this.mk.msgOk = false; return this.mkRender(); }
      this.mk.money -= A[3]; own.push(A[0]); this.sfx('coin');
      this.mk.msg = this.L('Đã mua ' + A[1] + ': ' + (this.mk.money + A[3]) + ' − ' + A[3] + ' = ' + this.mk.money + ' xu', 'Bought the ' + A[2] + ': ' + (this.mk.money + A[3]) + ' − ' + A[3] + ' = ' + this.mk.money + ' coins'); this.mk.msgOk = true;
    } else { this.sfx('ui'); this.mk.msg = ''; }
    this.mk.style.acc = A[0]; this.mkSave(); this.mkRender();
  }; });
  // ---- Mukbang decorations for each festival
  this.MKDECO = { spr: {"lantern": ["...OO...", "..OYYO..", ".ORRRRO.", "ORRYRRRO", "ORRRRRRO", "ORRYRRRO", ".ORRRRO.", "..OYYO..", "...YY...", "..Y..Y.."], "blossom": ["..q.q..", ".qqWqq.", "qqWYWqq", ".qqWqq.", "..q.q.."], "starlantern": ["....O....", "...OYO...", "OOOOYOOOO", "OYYYYYYYO", ".OYYYYYO.", "..OYYYO..", ".OYYOYYO.", "OYO...OYO", "OO.....OO"], "moon": ["..OOOO..", ".OYYYYO.", "OYYYyYYO", "OYyYYYYO", "OYYYYyYO", ".OYYYYO.", "..OOOO.."], "pumpkin": ["....GG....", "..OOGOOO..", ".OKKkKKkKO", "OKKkKKkKKO", "OKYkKKkYKO", "OKKkKYkKKO", ".OKKkKKkO.", "..OOOOOO.."], "bat": ["N........N", "NN..NN..NN", "NNNNNNNNNN", ".NNNWNWNN.", "..NNNNNN..", "...N..N..."], "ornament": ["...OO...", "..OYYO..", ".ORRRRO.", "ORWRRRRO", "ORRRRRRO", ".ORRRRO.", "..OOOO.."], "ornament2": ["...OO...", "..OYYO..", ".OGGGGO.", "OGWGGGGO", "OGGGGGGO", ".OGGGGO.", "..OOOO.."], "tree": ["....Y....", "...OGO...", "..OGGGO..", "..OGRGO..", ".OGGGGGO.", ".OGYGGRO.", "OGGGGGGGO", "OOOOBOOOO", "....B...."], "snow": ["..W..", "W.W.W", ".WWW.", "W.W.W", "..W.."], "balloon": [".OOO.", "OqqqO", "OqWqO", "OqqqO", ".OqO.", "..O..", "..O..", "...O."], "balloon2": [".OOO.", "OSSSO", "OSWSO", "OSSSO", ".OSO.", "..O..", "..O..", ".O..."], "balloon3": [".OOO.", "OYYYO", "OYWYO", "OYYYO", ".OYO.", "..O..", "..O..", "...O."], "gift": ["..q.q..", "...q...", "OOOOOOO", "OSSqSSO", "OSSqSSO", "OSSqSSO", "OOOOOOO"], "sticker": ["...Y...", "..YYY..", "YYYYYYY", ".YYYYY.", ".YY.YY."], "skate": ["OOO.....", "OSO.....", "OSSOOOO.", "OSSSSSSO", "OOOOOOOO", ".O....O.", "ORO..ORO", ".O....O."], "star": [".Y.", "YYY", ".Y."], "crescent": ["..OOO.", ".OYYO.", "OYYO..", "OYYO..", "OYYYO.", ".OYYYO", "..OOO."], "chocoheart": [".DD.DD.", "DbDDDDD", "DDDDDDD", ".DDDDD.", "..DDD..", "...D..."], "chocobar": ["OOOOOOO", "ODbDDbO", "ODDDDDO", "ODbDDbO", "ODDDDDO", "OqqqqqO", "OqWqqqO", "OOOOOOO"]}, ev: {"tet": [["lantern", "dk1", "sw"], ["blossom", "dk2", ""], ["blossom", "dk3", ""], ["lantern", "dk4", "sw"], ["blossom", "dk5", ""], ["lantern", "dk6", "sw"]], "trungthu": [["starlantern", "dk1", "sw"], ["moon", "dk2", ""], ["starlantern", "dk4", "sw"], ["star", "dk3", "tw"], ["starlantern", "dk5", "sw"], ["star", "dk6", "tw"]], "halloween": [["bat", "dk1", "fly"], ["pumpkin", "dk5", ""], ["bat", "dk3", "fly"], ["bat", "dk2", "fly"], ["pumpkin", "dk6", ""], ["moon", "dk4", ""]], "xmas": [["ornament", "dk1", "sw"], ["ornament2", "dk2", "sw"], ["ornament", "dk3", "sw"], ["ornament2", "dk4", "sw"], ["tree", "dk5", ""], ["tree", "dk6", ""], ["snow", "dk7", "fall"], ["snow", "dk8", "fall"], ["snow", "dk9", "fall"]], "bday": [["balloon", "dk1", "bob"], ["balloon2", "dk2", "bob"], ["balloon3", "dk3", "bob"], ["balloon", "dk4", "bob"], ["gift", "dk5", ""], ["gift", "dk6", ""]], "patin": [["sticker", "dk1", "tw"], ["skate", "dk5", ""], ["sticker", "dk2", "tw"], ["sticker", "dk3", "tw"], ["skate", "dk6", ""], ["sticker", "dk4", "tw"]], "sleep": [["crescent", "dk1", ""], ["star", "dk2", "tw"], ["star", "dk3", "tw"], ["star", "dk4", "tw"], ["star", "dk5", "tw"], ["star", "dk6", "tw"]], "choco": [["chocoheart", "dk1", "bob"], ["chocobar", "dk5", ""], ["chocoheart", "dk2", "bob"], ["chocoheart", "dk3", "bob"], ["chocobar", "dk6", ""], ["chocoheart", "dk4", "bob"]]} };
  this.mkEvKey = () => { try { const k = this.eventKey(); return k && this.TOK[k] ? k : ''; } catch (e) { return ''; } };
  this.mkEvName = (k) => { const m = (this.evModes || []).find((x) => x[0] === k); return m ? this.L(m[1].replace(/ \(.*\)/, ''), m[2].replace(/ \(.*\)/, '')) : k; };
  this.mkEvGain = (n) => {
    const k = this.mkEvKey(); if (!k) return; const mk = this.mk; mk.ev = mk.ev || {}; mk.ev[k] = (mk.ev[k] || 0) + n; this.mkSave();
    const T = this.TOK[k]; mk.float2 = '+' + n + ' ' + this.L(T[0], T[1]); clearTimeout(this.mkFloat2T); this.mkFloat2T = setTimeout(() => { this.mk.float2 = ''; this.mkRender(); }, 1900);
  };
  this.mkEvBuyFns = {}; this.MKEV.accs.concat(this.MKEV.shirts).forEach((X) => { this.mkEvBuyFns[X[0]] = () => {
    this.ensureAudio(); const mk = this.mk, isShirt = X.length > 6, ev = isShirt ? X[7] : X[5], key = isShirt ? 'shirt:' + X[0] : X[0];
    if (mk.owned.indexOf(key) < 0) {
      const k = this.mkEvKey(), T = this.TOK[ev];
      if (k !== ev) { this.sfx('bump'); mk.msg = this.L(X[1] + ' chỉ đổi được trong sự kiện ' + this.mkEvName(ev), X[2] + ' can only be redeemed during ' + this.mkEvName(ev)); mk.msgOk = false; return this.mkRender(); }
      const have = (mk.ev || {})[ev] || 0;
      if (have < X[3]) { this.sfx('bump'); mk.msg = this.L('Chưa đủ ' + T[0] + ': cần ' + X[3] + ', bạn có ' + have + '. Live ở siêu thị, làm thạch, bán trà sữa để nhận thêm!', 'Not enough ' + T[1] + ': need ' + X[3] + ', you have ' + have + '. Stream at the market, make jelly or sell milk tea to earn more!'); mk.msgOk = false; return this.mkRender(); }
      mk.ev[ev] = have - X[3]; mk.owned.push(key); this.sfx('win');
      mk.msg = this.L('Đã đổi ' + X[1] + ' bằng ' + X[3] + ' ' + T[0] + '!', 'Redeemed ' + X[2] + ' for ' + X[3] + ' ' + T[1] + '!'); mk.msgOk = true;
    } else { this.sfx('ui'); mk.msg = ''; }
    if (isShirt) mk.style.f = X[0]; else mk.style.acc = X[0];
    this.mkSave(); this.mkRender();
  }; });
  this.mkToDress = () => { this.ensureAudio(); this.sfx('uiOpen'); this.mk.view = 'dress'; this.mk.msg = ''; this.mkRender(); };
  this.mkLoad = () => {
    let o = null; try { o = JSON.parse(window.localStorage.getItem('capyDuKy.mukbang') || 'null'); } catch (e) {}
    const ok = o && typeof o.money === 'number';
    this.mk = { money: ok ? Math.max(0, Math.round(o.money)) : 300, pantry: ok && Array.isArray(o.pantry) ? o.pantry.filter((id) => this.mkFood(id)).slice(0, 30) : [], view: 'table', cart: [], msg: '', msgOk: false, eat: { who: 0, plates: [], reward: 0 }, chew: false, float: '', jelly: null, tea: null,
      style: ok && o.style && typeof o.style === 'object' ? { h: o.style.h | 0, t: o.style.t | 0, acc: typeof o.style.acc === 'string' ? o.style.acc : 'none', f: typeof o.style.f === 'string' ? o.style.f : '', hs: typeof o.style.hs === 'string' ? o.style.hs : 'classic', es: typeof o.style.es === 'string' ? o.style.es : 'normal' } : { h: 0, t: 0, acc: 'none', f: '', hs: 'classic', es: 'normal' }, owned: ok && Array.isArray(o.owned) ? o.owned.filter((x) => typeof x === 'string') : [] };
    this.mk.lv = ok && o.lv >= 1 ? Math.min(11, Math.floor(o.lv)) : 1; this.mk.xp = ok && o.xp >= 0 ? Math.floor(o.xp) : 0; this.mk.tlv = ok && o.tlv >= 1 ? Math.min(7, Math.floor(o.tlv)) : 1; this.mk.txp = ok && o.txp >= 0 ? Math.floor(o.txp) : 0; this.mk.ev = ok && o.ev && typeof o.ev === 'object' ? o.ev : {}; this.mk.wlv = ok && o.wlv && typeof o.wlv === 'object' ? o.wlv : {}; this.mk.wxp = ok && o.wxp && typeof o.wxp === 'object' ? o.wxp : {};
    if (this.mk.style.acc !== 'none' && this.mk.owned.indexOf(this.mk.style.acc) < 0) this.mk.style.acc = 'none';
    if (this.mk.style.f && this.mk.owned.indexOf('shirt:' + this.mk.style.f) < 0) this.mk.style.f = '';
    { const S = this.MKH.find((x) => x[0] === this.mk.style.hs); if (!S || (S[3] && this.mk.owned.indexOf('hair:' + S[0]) < 0)) this.mk.style.hs = 'classic'; }
    { const E = this.MKE.find((x) => x[0] === this.mk.style.es); if (!E || (E[3] && this.mk.owned.indexOf('eye:' + E[0]) < 0)) this.mk.style.es = 'normal'; }
  };
  this.mkSave = () => { const e = this.mk.eat, onTable = e && e.who === 0 ? e.plates.filter((x) => x.id && x.done < x.bites).map((x) => x.id) : []; try { window.localStorage.setItem('capyDuKy.mukbang', JSON.stringify({ money: this.mk.money, pantry: onTable.concat(this.mk.pantry), style: this.mk.style, owned: this.mk.owned, lv: this.mk.lv || 1, xp: this.mk.xp || 0, tlv: this.mk.tlv || 1, txp: this.mk.txp || 0, ev: this.mk.ev || {}, wlv: this.mk.wlv || {}, wxp: this.mk.wxp || {} })); } catch (e2) {} };
  this.mkStash = () => { const e = this.mk.eat; if (e.who === 0 && e.plates.length) { e.plates.forEach((x) => { if (x.id && x.done < x.bites) this.mk.pantry.unshift(x.id); }); e.plates = []; } };
  this.mkRender = () => this.setState({ mkTick: (this.state.mkTick || 0) + 1 });
  this.mkLoad();
  this.mkSound = (kind) => {
    if (!(this.props.sound ?? true) || this.state.sfxOn === false || !this.actx) return;
    try {
      const a = this.actx, t0 = a.currentTime;
      if (!this.mkNoise) { const n = a.createBuffer(1, a.sampleRate, a.sampleRate), d = n.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; this.mkNoise = n; }
      const burst = (t, dur, type, f0, f1, vol, q) => {
        const src = a.createBufferSource(), fl = a.createBiquadFilter(), g = a.createGain();
        src.buffer = this.mkNoise; fl.type = type; fl.Q.value = q || 1; fl.frequency.setValueAtTime(f0, t); if (f1 !== f0) fl.frequency.exponentialRampToValueAtTime(f1, t + dur);
        g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + Math.min(0.02, dur / 3)); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
        src.connect(fl); fl.connect(g); g.connect(a.destination); src.start(t, Math.random() * 0.5); src.stop(t + dur + 0.02);
      };
      const tone = (t, dur, f0, f1, vol, type) => { const o = a.createOscillator(), g = a.createGain(); o.type = type || 'sine'; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + dur); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur); o.connect(g); g.connect(a.destination); o.start(t); o.stop(t + dur + 0.02); };
      if (kind === 'beep') { tone(t0, 0.11, 1760, 1760, 0.16, 'square'); tone(t0 + 0.13, 0.09, 2350, 2350, 0.12, 'square'); return; }
      if (kind === 'magic') { [0, 0.08, 0.16, 0.24, 0.32, 0.4].forEach((d, i) => tone(t0 + d, 0.18, 700 + i * 160, 900 + i * 200, 0.07, 'triangle')); return; }
      if (kind === 'fire1' || kind === 'fire2') { const big = kind === 'fire2'; burst(t0, big ? 1.1 : 0.55, 'bandpass', big ? 900 : 1200, 220, big ? 0.45 : 0.28, 0.6); burst(t0 + 0.05, big ? 0.9 : 0.4, 'lowpass', 500, 160, big ? 0.3 : 0.15); return; }
      if (kind === 'crunch') { [0, 0.07, 0.15, 0.26].forEach((d, i) => burst(t0 + d, 0.06, 'bandpass', 2600 + i * 300, 1800, 0.35, 0.8)); burst(t0 + 0.4, 0.12, 'lowpass', 700, 400, 0.12); }
      else if (kind === 'munch') { [0, 0.22, 0.44].forEach((d) => { burst(t0 + d, 0.14, 'lowpass', 900, 500, 0.25); burst(t0 + d + 0.03, 0.05, 'bandpass', 1800, 1500, 0.08, 2); }); }
      else if (kind === 'chew') { [0, 0.25, 0.5].forEach((d) => burst(t0 + d, 0.16, 'lowpass', 650, 380, 0.22)); tone(t0 + 0.7, 0.12, 320, 140, 0.06); }
      else if (kind === 'slurp') { burst(t0, 0.45, 'bandpass', 700, 2600, 0.3, 3); burst(t0 + 0.12, 0.3, 'bandpass', 1200, 3200, 0.15, 4); tone(t0 + 0.5, 0.12, 300, 120, 0.06); }
      else if (kind === 'squish') { burst(t0, 0.18, 'lowpass', 500, 260, 0.3); tone(t0, 0.2, 220, 90, 0.08); burst(t0 + 0.28, 0.16, 'lowpass', 450, 250, 0.22); }
      else if (kind === 'gulp') { [0, 0.28, 0.56].forEach((d) => { tone(t0 + d, 0.16, 320, 130, 0.12); burst(t0 + d, 0.12, 'lowpass', 600, 300, 0.12); }); tone(t0 + 0.9, 0.1, 500, 700, 0.04); }
      else if (kind === 'fizz') { for (let k = 0; k < 14; k++) burst(t0 + k * 0.035 + Math.random() * 0.02, 0.025, 'highpass', 5000, 5000, 0.08); burst(t0 + 0.5, 0.3, 'bandpass', 900, 2000, 0.2, 5); }
      else if (kind === 'sip') { burst(t0, 0.3, 'bandpass', 900, 2000, 0.22, 5); burst(t0 + 0.32, 0.1, 'bandpass', 600, 400, 0.12, 3); }
      else if (kind === 'pour') { burst(t0, 1.1, 'lowpass', 1400, 900, 0.18); burst(t0 + 0.1, 0.9, 'bandpass', 2400, 1600, 0.05, 2); }
      else if (kind === 'shake') { [0, 0.09, 0.18].forEach((d) => burst(t0 + d, 0.06, 'highpass', 3000, 3000, 0.18)); }
      else if (kind === 'fridge') { tone(t0, 0.25, 1320, 1320, 0.05, 'triangle'); tone(t0 + 0.25, 0.4, 1760, 1760, 0.05, 'triangle'); }
    } catch (e) {}
  };
}
