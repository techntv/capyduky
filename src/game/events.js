// Holiday events by real date, the event calendar, secret codes, souvenirs and the birthday shop.

export function installEvents() {
  // ---- holiday events: switched on by the real date ----
  this.EV = {
    tet: { vi: 'Tết Nguyên Đán', en: 'Lunar New Year', itemVi: 'lì xì', itemEn: 'red envelopes', icons: ['evLixi', 'evLantern', 'evMai', 'evLixi'], color: '#ff9b9b', ink: '#3b2a52' },
    trungthu: { vi: 'Trung Thu', en: 'Mid-Autumn Festival', itemVi: 'bánh trung thu', itemEn: 'mooncakes', icons: ['evStarLantern', 'evMooncake', 'evStarLantern', 'evMooncake'], color: '#ffd36e', ink: '#3b2a52' },
    halloween: { vi: 'Halloween', en: 'Halloween', itemVi: 'kẹo', itemEn: 'candy', icons: ['evPumpkin', 'evCandy', 'evPumpkin', 'evCandy'], color: '#c9a8ff', ink: '#3b2a52' },
    patin: { vi: 'Trượt patin', en: 'Roller skating', itemVi: 'sticker trượt patin', itemEn: 'skate stickers', icons: ['evSticker', 'evSkateIcon', 'evCone', 'evSticker'], color: '#9fe8ff', ink: '#3b2a52' },
    sleep: { vi: 'Đêm nghỉ ngơi', en: 'Rest night', itemVi: 'nón đi ngủ', itemEn: 'nightcaps', icons: ['evMoonZ', 'evNightcap', 'evPillow', 'evMoonZ'], color: '#c9b6ff', ink: '#3b2a52' },
    choco: { vi: 'Ngày hội sô-cô-la', en: 'Chocolate festival', itemVi: 'thanh sô-cô-la', itemEn: 'chocolate bars', icons: ['evChocoBar', 'evSweetHat', 'evTruffle', 'evChocoBar'], color: '#e9b394', ink: '#3b2a52' },
    xmas: { vi: 'Giáng Sinh', en: 'Christmas', itemVi: 'hộp quà', itemEn: 'gifts', icons: ['evTree', 'evGift', 'evSnow', 'evGift'], color: '#bfe6ff', ink: '#3b2a52' },
    // Capy's own festival (only inside the game): birthday 23/5, event 20/5 – 29/5
    bday: { vi: 'Sinh nhật Capy', en: "Capy's birthday", itemVi: 'nến sinh nhật', itemEn: 'birthday candles', icons: ['evBalloon', 'evCake', 'evCandle', 'evBalloonB'], color: '#ffc4dd', ink: '#3b2a52' }
  };
  this.capyAge = () => Math.max(1, new Date().getFullYear() - 2026);
  // 23/5: Capy's real birthday — double candles, a birthday crown, fireworks
  try { this.evOverride = window.localStorage.getItem('capyDuKy.evMode') || ''; } catch (e) { this.evOverride = ''; }
  // link ending in #ngaythuong switches the game back to normal days (saved like ALLMODE)
  try { if ((window.location.hash || '').replace('#', '') === 'ngaythuong') { this.evOverride = 'none'; window.localStorage.setItem('capyDuKy.evMode', 'none'); } } catch (e) {}
  this.evModes = [['', 'Theo ngày thật', 'Real date'], ['none', 'Ngày thường', 'Normal days'], ['tet', 'Tết Nguyên Đán', 'Lunar New Year'], ['trungthu', 'Trung Thu', 'Mid-Autumn'], ['halloween', 'Halloween', 'Halloween'], ['xmas', 'Giáng Sinh', 'Christmas'], ['bday', 'Sinh nhật Capy', "Capy's birthday"], ['patin', 'Trượt patin', 'Roller skating'], ['sleep', 'Đêm nghỉ ngơi (thứ Sáu)', 'Rest night (Fridays)'], ['choco', 'Ngày hội sô-cô-la', 'Chocolate festival'], ['bday23', 'Sinh nhật Capy · ngày 23/5', "Capy's birthday · May 23"]];
  this.evPickFns = this.evModes.map((m) => () => this.pickEvMode(m[0]));
  this.closeEvPick = () => this.setState({ evPickOpen: false });
  this.isCapyDay = () => {
    const pv = this.props.eventPreview;
    if (pv === 'bday23') return true;
    if (pv && pv !== 'auto') return false;
    try { const h = (window.location.hash || '').replace('#', ''); if (h === 'sinhnhat23') return true; if (h) return false; } catch (e) {}
    if (this.evOverride) return this.evOverride === 'bday23';
    const d = new Date();
    return d.getMonth() === 4 && d.getDate() === 23;
  };
  this.candleMul = () => (this.eventKey() === 'bday' && this.isCapyDay() ? 2 : 1);
  // event tokens: what you collect in each festival and spend in the souvenir shop
  this.TOK = { choco: ['sô-cô-la', 'chocolates', 'evChocoBar'], sleep: ['nón ngủ', 'nightcaps', 'evNightcap'], patin: ['sticker', 'stickers', 'evSticker'], bday: ['nến', 'candles', 'evCandle'], tet: ['lì xì', 'envelopes', 'evLixi'], trungthu: ['bánh', 'mooncakes', 'evMooncake'], halloween: ['kẹo', 'candies', 'evCandy'], xmas: ['quà', 'gifts', 'evGift'] };
  this.tokName = () => { const t = this.TOK[this.eventKey()]; return t ? this.L(t[0], t[1]) : ''; };
  this.closeCrown = () => this.setState({ crownGift: false });
  this.svPrice = { head: 30, body: 50, face: 30, bag: 40, feet: 40 };
  this.openSouv = () => this.setState({ souvOpen: true, shopMsg: null });
  this.closeSouv = () => this.setState({ souvOpen: false });
  this.svFns = {};
  this.eventKey = () => {
    const pv = this.props.eventPreview;
    if (pv && pv !== 'auto') return pv === 'none' ? '' : pv === 'bday23' ? 'bday' : pv;
    try {
      const h = (window.location.hash || '').replace('#', '');
      const alias = { tet: 'tet', trungthu: 'trungthu', halloween: 'halloween', giangsinh: 'xmas', xmas: 'xmas', sinhnhat: 'bday', bday: 'bday', sinhnhat23: 'bday', patin: 'patin', truotpatin: 'patin', sleep: 'sleep', demnghi: 'sleep', nghingoi: 'sleep', demnghingoi: 'sleep', choco: 'choco', socola: 'choco', chocolate: 'choco' };
      if (alias[h]) return alias[h];
    } catch (e) {}
    const ov = this.evOverride;
    if (ov) return ov === 'none' ? '' : ov === 'bday23' ? 'bday' : ov;
    const d = new Date(), y = d.getFullYear();
    const day = (iso) => { const p = iso.split('-'); return new Date(y, +p[0] - 1, +p[1]); };
    const near = (iso, before, after) => {
      const t = day(iso), ms = 86400000, diff = Math.floor((new Date(y, d.getMonth(), d.getDate()) - t) / ms);
      return diff >= -before && diff <= after;
    };
    const TET = { 2026: '02-17', 2027: '02-06', 2028: '01-26', 2029: '02-13', 2030: '02-03', 2031: '01-23', 2032: '02-11', 2033: '01-31', 2034: '02-19', 2035: '02-08' };
    const MOON = { 2026: '09-25', 2027: '09-15', 2028: '10-03', 2029: '09-22', 2030: '09-12', 2031: '10-01', 2032: '09-19', 2033: '09-08', 2034: '09-27', 2035: '09-16' };
    if (near('05-23', 3, 6)) return 'bday';
    if (TET[y] && near(TET[y], 7, 7)) return 'tet';
    if (MOON[y] && near(MOON[y], 10, 3)) return 'trungthu';
    if (near('10-31', 7, 0)) return 'halloween';
    if (near('12-25', 10, 6)) return 'xmas';
    if (d.getDay() === 5) return 'sleep'; // rest night: every Friday (after the big festivals, before roller skating)
    if (d.getMonth() === 2) return 'choco'; // chocolate festival: all of March
    if (d.getMonth() === 4 || d.getMonth() === 10) return 'patin'; // roller skating: May and November only (Capy's birthday days in May come first)
    return '';
  };
  Object.assign(this.state, { candles: this.loadCandles(), wardrobe: this.loadWardrobe(), bag: this.loadJSON('capyDuKy.bag', { smoothie: 0, pwings: 0, cake: 0 }), xu: this.loadXu(), shopTab: 'yuzu' });
  this.bdayItems = [
    { id: 'cakeHat', icon: 'evCakeHat', kind: 'wear', name: 'Nón bánh kem sinh nhật', en: 'Birthday cake hat', desc: 'Capy đội trên đầu · giữ mãi', descEn: 'Worn on the head · yours forever', price: 50 },
    { id: 'shirt', icon: 'evShirtIcon', kind: 'wear', name: 'Áo hồng cầu vồng lấp lánh', en: 'Sparkly pink rainbow shirt', desc: 'Áo lấp lánh cho Capy · giữ mãi', descEn: 'Sparkly shirt · yours forever', price: 100 },
    { id: 'smoothie', icon: 'evSmoothie', kind: 'bag', name: 'Sinh tố nhiệt đới', en: 'Tropical smoothie', desc: 'Uống vào chạy nhanh 20 giây', descEn: 'Drink it to run fast for 20 s', price: 25 },
    { id: 'pwings', icon: 'evPolkaIcon', kind: 'bag', name: 'Cánh chấm bi', en: 'Polka-dot wings', desc: 'Bay hoặc không trọng lực 20s', descEn: 'Fly or low gravity for 20 s', price: 25 }
  ];
  // costumes (trang phục): only from codes or events; worn by Capy and by the Merge warriors
  this.wearItems = [{"id": "polkaShirt", "slot": "body", "src": "code", "name": "Áo sinh nhật chấm bi", "en": "Polka-dot birthday shirt", "spr": "shirtP", "icon": "evShirtP", "ws": "wsPolka"}, {"id": "cakeShirt", "slot": "body", "src": "code", "name": "Áo sinh nhật bánh kem", "en": "Cake birthday shirt", "spr": "shirtC", "icon": "evShirtC", "ws": "wsCake"}, {"id": "santaHat", "slot": "head", "src": "code", "name": "Mũ Noel", "en": "Santa hat", "spr": "evHatXmas", "off": [5, -7], "icon": "evHatXmas"}, {"id": "santaBeard", "slot": "face", "src": "code", "name": "Râu ông Noel", "en": "Santa's beard", "ov": "beard", "icon": "evBeardIcon"}, {"id": "skateJacket", "slot": "body", "src": "code", "name": "Áo khoác trượt patin", "en": "Skater jacket", "spr": "teeSkate", "icon": "teeSkateI", "ws": "teeSkateW"}, {"id": "adventureVest", "slot": "body", "src": "code", "name": "Áo phiêu lưu", "en": "Adventure vest", "spr": "teeExplorer", "icon": "teeExplorerI", "ws": "teeExplorerW"}, {"id": "goldSparkle", "slot": "aura", "src": "code", "name": "Chấm bi vàng lấp lánh", "en": "Golden sparkles", "icon": "evAuraIcon"}, {"id": "cakeHat", "slot": "head", "src": "bday", "name": "Nón bánh kem sinh nhật", "en": "Birthday cake hat", "spr": "evCakeHat", "off": [5, -7.5], "icon": "evCakeHat"}, {"id": "shirt", "slot": "body", "src": "bday", "name": "Áo hồng cầu vồng lấp lánh", "en": "Sparkly pink rainbow shirt", "spr": "shirt", "icon": "evShirtIcon", "ws": "wsShirt"}, {"id": "partyHat", "slot": "head", "src": "bday", "name": "Nón tiệc", "en": "Party hat", "spr": "evPartyHat", "off": [6, -7], "icon": "evPartyHat"}, {"id": "starGlasses", "slot": "face", "src": "bday", "name": "Kính ngôi sao", "en": "Star glasses", "ov": "fStarGlasses", "icon": "fStarGlassesI"}, {"id": "cakePack", "slot": "bag", "src": "bday", "name": "Balo bánh kem", "en": "Cake backpack", "ov": "bCakePack", "icon": "bCakePackI"}, {"id": "crownBday", "slot": "head", "src": "bday", "name": "Vương miện sinh nhật", "en": "Birthday crown", "spr": "evCrown", "off": [5.5, -6.5], "icon": "evCrown"}, {"id": "tetHat", "slot": "head", "src": "tet", "name": "Mũ Tết", "en": "New Year hat", "spr": "evHatTet", "off": [5, -5.5], "icon": "evHatTet"}, {"id": "maiPin", "slot": "head", "src": "tet", "name": "Hoa mai cài đầu", "en": "Apricot blossom pin", "spr": "evMaiPin", "off": [5.5, -6], "icon": "evMaiPin"}, {"id": "aoDai", "slot": "body", "src": "tet", "name": "Áo dài đỏ", "en": "Red áo dài", "spr": "teeAoDai", "icon": "teeAoDaiI", "ws": "teeAoDaiW"}, {"id": "redGlasses", "slot": "face", "src": "tet", "name": "Kính đỏ may mắn", "en": "Lucky red glasses", "ov": "fRedGlasses", "icon": "fRedGlassesI"}, {"id": "lixiBag", "slot": "bag", "src": "tet", "name": "Túi lì xì", "en": "Red envelope pouch", "ov": "bLixi", "icon": "bLixiI"}, {"id": "banhChung", "slot": "bag", "src": "tet", "name": "Bánh chưng đeo lưng", "en": "Bánh chưng backpack", "ov": "bBanhChung", "icon": "bBanhChungI"}, {"id": "rabbitEars", "slot": "head", "src": "trungthu", "name": "Tai thỏ ngọc", "en": "Jade rabbit ears", "spr": "evRabbitEars", "off": [5.5, -7.5], "icon": "evRabbitEars"}, {"id": "moonShirt", "slot": "body", "src": "trungthu", "name": "Áo trăng rằm", "en": "Full moon shirt", "spr": "teeMoon", "icon": "teeMoonI", "ws": "teeMoonW"}, {"id": "rabbitMask", "slot": "face", "src": "trungthu", "name": "Mặt nạ thỏ", "en": "Rabbit mask", "ov": "fRabbitMask", "icon": "fRabbitMaskI"}, {"id": "starLantern", "slot": "bag", "src": "trungthu", "name": "Lồng đèn ông sao", "en": "Star lantern", "ov": "bStarLantern", "icon": "bStarLanternI"}, {"id": "witchHat", "slot": "head", "src": "halloween", "name": "Mũ phù thủy", "en": "Witch hat", "spr": "evHatWitch", "off": [5.5, -8], "icon": "evHatWitch"}, {"id": "pumpkinHat", "slot": "head", "src": "halloween", "name": "Mũ bí ngô", "en": "Pumpkin hat", "spr": "evPumpkinHat", "off": [5, -6.5], "icon": "evPumpkinHat"}, {"id": "pumpkinShirt", "slot": "body", "src": "halloween", "name": "Áo bí ngô", "en": "Pumpkin shirt", "spr": "teePumpkin", "icon": "teePumpkinI", "ws": "teePumpkinW"}, {"id": "batMask", "slot": "face", "src": "halloween", "name": "Mặt nạ dơi", "en": "Bat mask", "ov": "fBatMask", "icon": "fBatMaskI"}, {"id": "pumpkinBasket", "slot": "bag", "src": "halloween", "name": "Giỏ kẹo bí ngô", "en": "Pumpkin candy basket", "ov": "bPumpkin", "icon": "bPumpkinI"}, {"id": "antlers", "slot": "head", "src": "xmas", "name": "Sừng tuần lộc", "en": "Reindeer antlers", "spr": "evAntlers", "off": [5, -6.5], "icon": "evAntlers"}, {"id": "sweater", "slot": "body", "src": "xmas", "name": "Áo len Noel", "en": "Christmas sweater", "spr": "teeSweater", "icon": "teeSweaterI", "ws": "teeSweaterW"}, {"id": "scarf", "slot": "face", "src": "xmas", "name": "Khăn quàng đỏ", "en": "Red scarf", "ov": "fScarf", "icon": "fScarfI"}, {"id": "giftSack", "slot": "bag", "src": "xmas", "name": "Túi quà ông Noel", "en": "Santa's gift sack", "ov": "bGiftSack", "icon": "bGiftSackI"}, {"id": "helmet", "slot": "head", "src": "patin", "name": "Mũ bảo hiểm patin", "en": "Skate helmet", "spr": "evHelmet", "off": [5, -6], "icon": "evHelmet"}, {"id": "skates", "slot": "feet", "src": "patin", "name": "Giày trượt patin", "en": "Roller skates", "shoe": "skate", "color": "#ff7aa2", "price": 100, "fast": true}, {"id": "sneakerW", "slot": "feet", "src": "patin", "name": "Giày thể thao trắng", "en": "White sneakers", "shoe": "sneaker", "color": "#ffffff", "price": 40}, {"id": "sneakerB", "slot": "feet", "src": "patin", "name": "Giày thể thao đen", "en": "Black sneakers", "shoe": "sneaker", "color": "#2b2340", "price": 40}, {"id": "nightcap", "slot": "head", "src": "sleep", "name": "Nón đi ngủ", "en": "Nightcap", "spr": "evNightcap", "off": [5, -7], "icon": "evNightcap"}, {"id": "pajamas", "slot": "body", "src": "sleep", "name": "Áo đi ngủ", "en": "Pajamas", "spr": "teePajama", "icon": "teePajamaI", "ws": "teePajamaW"}, {"id": "sweetHat", "slot": "head", "src": "choco", "name": "Nón ngọt ngào", "en": "Sweet hat", "spr": "evSweetHat", "off": [5, -7], "icon": "evSweetHat"}, {"id": "chocoShirtB", "slot": "body", "src": "choco", "name": "Áo sô-cô-la tan chảy nâu", "en": "Melty milk-chocolate shirt", "spr": "teeChocoB", "icon": "teeChocoBI", "ws": "teeChocoBW"}, {"id": "chocoShirtW", "slot": "body", "src": "choco", "name": "Áo sô-cô-la tan chảy trắng", "en": "Melty white-chocolate shirt", "spr": "teeChocoW", "icon": "teeChocoWI", "ws": "teeChocoWW"}, {"id": "chocoShoes", "slot": "feet", "src": "choco", "name": "Giày sô-cô-la siêu tan chảy", "en": "Super-melty choco shoes", "shoe": "choco", "color": "#8a5530", "price": 60, "trail": true}];
  // shoes are drawn on the capybara's legs, so each animation frame gets its own picture
  this.shoeLegs = { capy0: [[3, 7, 13, 17], false], capyB: [[3, 7, 13, 17], false], capy1: [[2, 8, 12, 18], false], capy2: [[4, 6, 14, 16], false], capy3: [[3, 15], true] };
  this.drawShoes = (r, legs, tuck, kind, color) => {
    const yb = tuck ? 14 : 15, sole = color === '#ffffff' ? '#c8c3d6' : '#ffffff';
    legs.forEach((x) => {
      if (kind === 'choco') { r(x, yb - 2, 3, 1, '#5a3418'); r(x + 1, yb - 2, 1, 1, '#ff9bb8'); r(x, yb - 1, 3, 1, '#8a5530'); r(x + 2, yb - 1, 1, 1, '#fff3e0'); r(x, yb, 3, 1, '#fff3e0'); return; }
      if (kind === 'skate') { r(x, yb - 2, 3, 2, color); r(x + 1, yb - 2, 1, 1, '#ffffff'); r(x, yb, 1, 1, '#3b2a52'); r(x + 2, yb, 1, 1, '#3b2a52'); }
      else { r(x, yb - 1, 3, 1, color); r(x, yb, 3, 1, sole); r(x + 1, yb - 1, 1, 1, color === '#2b2340' ? '#ffffff' : '#3b2a52'); }
    });
  };
  this.drawShoeIcon = (r, kind, color) => {
    const O = '#3b2a52', S = color === '#ffffff' ? '#c8c3d6' : '#ffffff';
    if (kind === 'choco') {
      r(2, 0, 4, 1, O); r(1, 1, 1, 4, O); r(6, 1, 1, 1, O); r(7, 2, 2, 1, O); r(10, 3, 1, 1, O);
      r(2, 1, 4, 1, '#5a3418'); r(2, 2, 5, 1, '#ff9bb8'); r(2, 3, 8, 1, '#8a5530'); r(3, 2, 1, 2, '#5a3418'); r(6, 3, 1, 1, '#fff3e0'); r(4, 1, 1, 1, '#ffffff');
      r(0, 4, 1, 1, O); r(1, 4, 10, 1, '#fff3e0'); r(11, 4, 1, 1, O); r(1, 5, 10, 1, O); r(3, 5, 1, 2, '#8a5530'); r(8, 5, 1, 1, '#ff9bb8');
      return;
    }
    r(2, 0, 4, 1, O); r(1, 1, 1, 4, O); r(6, 1, 1, 1, O); r(7, 2, 2, 1, O); r(10, 3, 1, 1, O);
    r(2, 1, 4, 1, color); r(2, 2, 5, 1, color); r(2, 3, 8, 1, color); r(4, 1, 1, 2, '#ffffff');
    if (kind === 'skate') { r(0, 4, 12, 1, O); r(1, 5, 3, 2, O); r(8, 5, 3, 2, O); r(2, 5, 1, 1, '#c8c3d6'); r(9, 5, 1, 1, '#c8c3d6'); }
    else { r(0, 4, 1, 1, O); r(1, 4, 10, 1, S); r(11, 4, 1, 1, O); r(1, 5, 10, 1, O); }
  };
  this.shoeCache = {};
  this.shoeUrl = (kind, color, frame) => {
    const key = kind + color + (frame || 'icon');
    if (this.shoeCache[key]) return this.shoeCache[key];
    try {
      const c = document.createElement('canvas'), icon = !frame; c.width = icon ? 12 : 24; c.height = icon ? 7 : 16;
      const x = c.getContext('2d'), r = (a, b, w, h, col) => { x.fillStyle = col; x.fillRect(a, b, w, h); };
      if (icon) this.drawShoeIcon(r, kind, color); else { const L = this.shoeLegs[frame]; this.drawShoes(r, L[0], L[1], kind, color); }
      this.shoeCache[key] = c.toDataURL();
    } catch (e) { this.shoeCache[key] = ''; }
    return this.shoeCache[key];
  };
  this.itemColor = (it) => (((this.state.wardrobe || {}).colors || {})[it.id]) || it.color;
  this.itemIcon = (it) => (it.slot === 'feet' ? this.shoeUrl(it.shoe, this.itemColor(it)) : ((this.state.spr || {})[it.icon] || ''));
  this.slotName = { aura: ['Hiệu ứng', 'Effect'], feet: ['Giày', 'Shoes'], head: ['Đội đầu', 'Head'], body: ['Áo', 'Shirt'], face: ['Mặt & cổ', 'Face & neck'], bag: ['Túi & phụ kiện', 'Bag & accessory'] };
  this.srcName = { choco: ['Ngày hội sô-cô-la', 'Chocolate festival'], sleep: ['Đêm nghỉ ngơi', 'Rest night'], patin: ['Trượt patin', 'Roller skating'], code: ['Quà mã code', 'Code gifts'], bday: ['Sinh nhật Capy', "Capy's birthday"], tet: ['Tết Nguyên Đán', 'Lunar New Year'], trungthu: ['Trung Thu', 'Mid-Autumn'], halloween: ['Halloween', 'Halloween'], xmas: ['Giáng Sinh', 'Christmas'] };
  this.bagItems = this.bdayItems.filter((it) => it.kind === 'bag').concat([
    { id: 'wings', icon: 'pWings', kind: 'bag', name: 'Đôi cánh', en: 'Wings', desc: 'Bay 20 giây', descEn: 'Fly for 20 s' },
    { id: 'sleepPotion', icon: 'evPotion', kind: 'bag', name: 'Thuốc ngủ', en: 'Sleeping potion', desc: 'Quái vật ngủ say 20 giây', descEn: 'Monsters fall asleep for 20 s' },
    { id: 'cake', icon: 'evCake', kind: 'bag', name: 'Bánh sinh nhật', en: 'Birthday cake', desc: 'Ăn vào: quái không tấn công 20 giây', descEn: 'Eat it: monsters leave you alone for 20 s' }
  ]);
  this.bagItems.filter((it) => it.id === 'wings').forEach((it) => { ['icon', 'name', 'en'].forEach((k) => Object.defineProperty(it, k, { get: () => (this.flyer ? this.flyer()[k] : { icon: 'pWings', name: 'Đôi cánh', en: 'Wings' }[k]), enumerable: true, configurable: true })); });
  this.bdayBuyFns = {}; this.wearFns = {}; this.useFns = {};
  this.bdayItems.forEach((it) => { this.bdayBuyFns[it.id] = () => this.buyBday(it); });
  this.wearItems.forEach((it) => { this.wearFns[it.id] = () => this.toggleWear(it.id); });
  this.bagItems.forEach((it) => { this.useFns[it.id] = () => this.useBag(it.id); });
  this.tabYuzu = () => this.setState({ shopTab: 'yuzu', shopMsg: null });
  this.tabXu = () => this.setState({ shopTab: 'xu', shopMsg: null });
  this.tabBday = () => this.setState({ shopTab: 'bday', shopMsg: null });
  this.xchg1 = () => this.exchangeXu(1);
  this.xchg10 = () => this.exchangeXu(10);
  this.xchgAll = () => this.exchangeXu(-1);
  this.openWear = () => this.setState({ wearOpen: true });
  this.closeWear = () => this.setState({ wearOpen: false });
  this.rcColors = ['#ff7aa2', '#e8475a', '#ffad42', '#ffd36e', '#5fe0c8', '#4fae66', '#8fd0ff', '#4a6ad6', '#b48cff', '#ffffff', '#2b2340', '#9a6440'];
  this.rcItemFns = {}; this.rcColorFns = this.rcColors.map((c) => () => this.setState({ rcColor: c, rcMsg: '' }));
  this.rcPayTok = () => this.recolor('tok');
  this.rcPayGem = () => this.recolor('gem');
  this.lockFns = {};
  this.wearItems.forEach((it) => { this.lockFns[it.id] = () => { this.ensureAudio(); this.sfx('bump'); const n = ((this.state.wearShake || {}).n || 0) + 1; this.setState({ wearShake: { id: it.id, n } }); }; });
  // ---- event calendar ("Sự kiện" button on the home screen)
  this.evOrder = ['choco', 'tet', 'patin', 'bday', 'trungthu', 'halloween', 'xmas', 'sleep'];
  this.evAbout = {
    tet: ['Trời đêm xanh thẫm với pháo hoa, đèn lồng đỏ treo khắp nơi, cây mai vàng trang trí. Mỗi bao lì xì nhặt được tính 2 lì xì.', 'A deep blue night with fireworks, red lanterns and yellow apricot blossoms. Each red envelope counts as 2.'],
    choco: ['Bầu trời màu caramel với sô-cô-la nâu tan chảy nhỏ giọt từ trên cao, viên sô-cô-la trang trí mặt đất. Giày siêu tan chảy để lại vệt lấp lánh nâu, trắng, hồng.', 'A caramel sky with melting chocolate dripping from the top and truffles on the ground. Super-melty shoes leave a brown, white and pink sparkle trail.'],
    patin: ['Trời xanh tươi như sân trượt, cọc giao thông trang trí và sticker lấp lánh dễ thấy. Trong sự kiện Capy được mang giày thể thao trắng hoặc đen miễn phí; giày patin giúp chạy nhanh hơn.', 'A bright skate-park sky with traffic cones and sparkly stickers. Capy may wear white or black sneakers for free; roller skates make Capy faster.'],
    bday: ['Hoàng hôn hồng tím với bóng bay và kim tuyến. Đúng ngày 23/5: nến được nhân đôi, có pháo hoa và tặng Vương miện sinh nhật.', 'A pink sunset with balloons and confetti. On May 23 itself: double candles, fireworks and a free Birthday crown.'],
    trungthu: ['Đêm trăng rằm với cây đa chú Cuội, đèn lồng vàng cam bay lên và đèn ông sao treo khắp nơi.', 'A full-moon night with the banyan tree, orange lanterns floating up and star lanterns everywhere.'],
    halloween: ['Trời xanh đen lấp lánh ma trơi, các chú ma dễ thương và phù thủy cưỡi chổi bay ngang trời, bí ngô khắp mặt đất.', 'A dark teal sky with wisps, cute ghosts and a witch on a broom, pumpkins all over the ground.'],
    xmas: ['Tuyết rơi, xe tuần lộc bay qua trời, cây thông Noel thay cho cây nấm và hộp quà trang trí.', 'Falling snow, a reindeer sleigh across the sky, pine trees instead of mushrooms and gift boxes.'],
    sleep: ['Trong màn chơi có ban ngày 30 giây rồi ban đêm 20 giây, lặp liên tục. Ban đêm quái vật đi ngủ, không tấn công (gai vẫn làm mất máu). Capy được đội nón đi ngủ miễn phí cả ngày thứ Sáu.', 'In levels, 30 s of day then 20 s of night, on repeat. At night monsters sleep and leave you alone (spikes still hurt). Capy wears a free nightcap all Friday.']
  };
  this.evRange = (ev, from) => {
    // the next (or current) time this festival runs: [start, end] as dates at midnight
    const d0 = new Date(from.getFullYear(), from.getMonth(), from.getDate());
    const TET = { 2026: '02-17', 2027: '02-06', 2028: '01-26', 2029: '02-13', 2030: '02-03', 2031: '01-23', 2032: '02-11', 2033: '01-31', 2034: '02-19', 2035: '02-08' };
    const MOON = { 2026: '09-25', 2027: '09-15', 2028: '10-03', 2029: '09-22', 2030: '09-12', 2031: '10-01', 2032: '09-19', 2033: '09-08', 2034: '09-27', 2035: '09-16' };
    const md = (y, iso, add) => { const q = iso.split('-'); return new Date(y, +q[0] - 1, +q[1] + (add || 0)); };
    const span = (y) => {
      if (ev === 'tet') return TET[y] ? [md(y, TET[y], -7), md(y, TET[y], 7)] : null;
      if (ev === 'trungthu') return MOON[y] ? [md(y, MOON[y], -10), md(y, MOON[y], 3)] : null;
      if (ev === 'halloween') return [new Date(y, 9, 24), new Date(y, 9, 31)];
      if (ev === 'xmas') return [new Date(y, 11, 15), new Date(y, 11, 31)];
      if (ev === 'bday') return [new Date(y, 4, 20), new Date(y, 4, 29)];
      if (ev === 'choco') return [new Date(y, 2, 1), new Date(y, 2, 31)];
      return null;
    };
    if (ev === 'sleep') { const s = new Date(d0); s.setDate(s.getDate() + ((5 - s.getDay() + 7) % 7)); return [s, s]; }
    if (ev === 'patin') {
      for (let k = 0; k < 13; k++) { const m = new Date(d0.getFullYear(), d0.getMonth() + k, 1); if (m.getMonth() === 4 || m.getMonth() === 10) { const e = new Date(m.getFullYear(), m.getMonth() + 1, 0); return [k === 0 ? d0 : m, e]; } }
    }
    for (let y = d0.getFullYear(); y <= d0.getFullYear() + 1; y++) { const r = span(y); if (r && r[1] >= d0) return r; }
    return null;
  };
  this.evDateText = (ev) => ({
    tet: this.L('Khoảng 2 tuần quanh mùng 1 Tết (7 ngày trước đến 7 ngày sau)', 'About 2 weeks around Lunar New Year (7 days before to 7 days after)'),
    trungthu: this.L('Khoảng 2 tuần quanh rằm tháng 8 âm lịch (10 ngày trước đến 3 ngày sau)', 'About 2 weeks around the mid-autumn full moon (10 days before to 3 days after)'),
    halloween: this.L('24/10 đến 31/10 hằng năm', 'Oct 24 to Oct 31 every year'),
    xmas: this.L('15/12 đến 31/12 hằng năm', 'Dec 15 to Dec 31 every year'),
    bday: this.L('20/5 đến 29/5 hằng năm · sinh nhật Capy 23/5', 'May 20 to May 29 every year · Capy\'s birthday is May 23'),
    choco: this.L('Cả tháng 3', 'All of March'),
    patin: this.L('Cả tháng 5 và tháng 11 (trừ những ngày có lễ hội khác)', 'All of May and November (except days with another festival)'),
    sleep: this.L('Mỗi thứ Sáu hằng tuần', 'Every Friday')
  }[ev] || '');
  this.evFmt = (d) => d.getDate() + '/' + (d.getMonth() + 1) + '/' + d.getFullYear();
  this.evInfoFns = {}; this.evOrder.forEach((ev) => { this.evInfoFns[ev] = () => { this.sfx('ui'); this.setState({ evInfoSel: ev }); }; });
  this.openEvInfo = () => { this.ensureAudio(); this.sfx('ui'); this.setState({ evInfoOpen: true, evInfoSel: '' }); };
  this.closeEvInfo = () => this.setState({ evInfoOpen: false, evInfoSel: '' });
  this.evInfoBack = () => this.setState({ evInfoSel: '' });
  this.openXu = () => this.setState({ xuOpen: true, gemView: false, gemPick: 0, gemMsg: '' });
  // "get more diamonds": 1 free (any time), 10 / 50 / 100 with a secret code (each once per account)
  this.gemCodes = { 10: 'toilaban', 50: 'admintenhien', 100: 'toilamai' };
  this.gemShow = () => { this.ensureAudio(); this.sfx('ui'); this.setState({ gemView: true, gemPick: 0, gemMsg: '' }); };
  this.gemHide = () => this.setState({ gemView: false, gemPick: 0, gemMsg: '' });
  this.gemText = '';
  this.setGemInput = (el) => { if (el) this.gemInput = el; };
  this.onGemInput = (e) => { this.gemText = (e && e.target && e.target.value) || ''; if (this.state.gemMsg) this.setState({ gemMsg: '' }); };
  this.onGemKey = (e) => { if (e && e.key === 'Enter') { e.preventDefault(); this.gemConfirm(); } };
  this.gemUsed = (amt) => { try { return (JSON.parse(window.localStorage.getItem('capyDuKy.codes') || '[]') || []).indexOf('GEM' + amt) >= 0; } catch (e) { return false; } };
  this.gemFns = {
    1: () => { this.ensureAudio(); this.addXu(1); this.sfx('coin'); this.setState({ gemPick: 0, gemMsg: this.L('+1 kim cương!', '+1 diamond!'), gemOk: true }); },
    10: () => this.gemOpenRow(10), 50: () => this.gemOpenRow(50), 100: () => this.gemOpenRow(100)
  };
  this.gemOpenRow = (amt) => {
    this.ensureAudio(); this.sfx('ui'); this.gemText = '';
    this.setState({ gemPick: amt, gemMsg: '' });
    setTimeout(() => { try { if (this.gemInput) { this.gemInput.value = ''; this.gemInput.focus(); } } catch (e) {} }, 50);
  };
  this.gemConfirm = () => {
    const amt = this.state.gemPick; if (!amt) return;
    const norm = (t) => String(t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase().replace(/\s+/g, '');
    const typed = norm(this.gemText || (this.gemInput && this.gemInput.value));
    if (!typed) { this.sfx('bump'); this.setState({ gemMsg: this.L('Hãy nhập mã', 'Type the code'), gemOk: false }); return; }
    if (this.gemUsed(amt)) { this.sfx('bump'); this.setState({ gemMsg: this.L('Bạn đã nhận ô này rồi', 'You already claimed this one'), gemOk: false }); return; }
    if (typed !== this.gemCodes[amt]) { this.sfx('bump'); this.setState({ gemMsg: this.L('Mã không đúng rồi', "That code doesn't work"), gemOk: false }); return; }
    let used = []; try { used = JSON.parse(window.localStorage.getItem('capyDuKy.codes') || '[]') || []; } catch (e) {}
    used.push('GEM' + amt); try { window.localStorage.setItem('capyDuKy.codes', JSON.stringify(used)); } catch (e) {}
    this.addXu(amt); this.sfx('win'); this.gemText = '';
    this.setState({ gemPick: 0, gemMsg: this.L('+' + amt + ' kim cương!', '+' + amt + ' diamonds!'), gemOk: true });
  };
  this.gemConfirmFn = () => this.gemConfirm();
  this.closeXu = () => this.setState({ xuOpen: false });
  // ---- secret codes (mã code) ----
  // Add codes here. Key = the code (letters/numbers, not case-sensitive). Each code works once per device.
  // Gifts: xu, yuzu (wallet), candles (only during Capy's birthday), bag: { smoothie, pwings, cake }, wear: [costume ids], wearRandom: [one of these].
  // Optional: from / to ('YYYY-MM-DD') to limit the dates a code works.
  // A code with no gift yet is accepted but not used up.
  this.codes = {
    ILOVECAPYDUKI: { xu: 50 },
    CAKEPY123: { bag: { cake: 1 } },
    BIRTHDAYCLOTHES: { wearRandom: ['polkaShirt', 'cakeShirt'] },
    JINGLEPYBARA: { wear: ['santaHat', 'santaBeard'] },
    FLYINGPATIN: { wear: ['skateJacket'] }
  };
  // shown by the ADMIN code
  this.codeInfo = [
    ['ILOVECAPYDUKI', '+50 kim cương', '+50 diamonds'],
    ['CAKEPY123', '1 bánh sinh nhật: ăn vào quái không tấn công 20 giây', '1 birthday cake: monsters leave you alone for 20 s'],
    ['BIRTHDAYCLOTHES', 'Ngẫu nhiên áo sinh nhật chấm bi hoặc áo bánh kem', 'A random polka-dot or cake birthday shirt'],
    ['JINGLEPYBARA', 'Mũ Noel + râu ông Noel', 'Santa hat + Santa beard'],
    ['FLYINGPATIN', 'Áo khoác trượt patin siêu ngầu', 'A super cool skater jacket'],
    ['50XUSUKIEN', '+50 xu của sự kiện đang diễn ra (mỗi sự kiện 1 lần)', '+50 tokens of the current festival (once per festival)'],
    ['TOILABAN', 'Ô 10 kim cương (bấm vào ô kim cương → Nhận thêm kim cương)', '10-diamond box (diamond chip → Get more diamonds)'],
    ['ADMINTENHIEN', 'Ô 50 kim cương (bấm vào ô kim cương → Nhận thêm kim cương)', '50-diamond box (diamond chip → Get more diamonds)'],
    ['TOILAMAI', 'Ô 100 kim cương (bấm vào ô kim cương → Nhận thêm kim cương)', '100-diamond box (diamond chip → Get more diamonds)'],
    ['Bí mật 1', 'Chạm 5 lần vào Capy đang đi ở màn hình chính: Áo phiêu lưu', 'Tap the walking Capy on the main screen 5 times: Adventure vest'],
    ['Bí mật 2', 'Chạm 5 lần vào đồ trang trí trên trời ở màn hình chính: Chấm bi vàng lấp lánh', 'Tap the sky decorations on the main screen 5 times: Golden sparkles'],
    ['ALLMODE', 'Mở bảng chọn lễ hội để chơi · dùng được nhiều lần', 'Pick which festival to play · reusable'],
    ['ADMIN', 'Xem tất cả mã + 100 kim cương (lần đầu)', 'See every code + 100 diamonds (first time)']
  ];
  this.closeAdmin = () => this.setState({ adminOpen: false });
}

export class EventMethods {
  redeem(raw) {
    const key = String(raw || '').toUpperCase().replace(/\s+/g, '');
    this.ensureAudio();
    const fail = (vi, en) => { this.sfx('bump'); this.setState({ codeMsg: this.L(vi, en), codeOk: false }); };
    if (!key) return fail('Hãy nhập mã code', 'Please type a code');
    let code = null;
    for (const k in this.codes) if (k.toUpperCase().replace(/\s+/g, '') === key) code = this.codes[k];
    if (key === 'ADMIN') {
      // ask for the admin password first
      this.sfx('ui'); this.codeText = ''; if (this.codeInput) this.codeInput.value = '';
      this.pwText = '';
      this.setState({ codeOpen: false, codeMsg: '', adminAuth: true, pwMsg: '' });
      setTimeout(() => { try { if (this.pwInput) this.pwInput.focus(); } catch (e) {} }, 50);
      return;
    }
    if (key === '__ADMIN_OK__') {
      let usedA = [];
      try { usedA = JSON.parse(window.localStorage.getItem('capyDuKy.codes') || '[]') || []; } catch (e) {}
      const first = usedA.indexOf('ADMIN') < 0;
      if (first) { this.addXu(100); usedA.push('ADMIN'); try { window.localStorage.setItem('capyDuKy.codes', JSON.stringify(usedA)); } catch (e) {} }
      this.sfx('win'); this.codeText = ''; if (this.codeInput) this.codeInput.value = '';
      this.setState({ codeOpen: false, codeMsg: '', adminOpen: true, adminGift: first });
      return;
    }
    if (key === '50XUSUKIEN') {
      // +50 of the current festival's token, once per festival
      const ev = this.eventKey();
      if (!ev) return fail('Bây giờ chưa có sự kiện nào. Hãy nhập lại mã này khi có lễ hội nhé!', 'No festival is on right now. Try this code again during a festival!');
      const tag = '50XUSUKIEN:' + this.candleSeason() + (ev === 'sleep' ? ':' + new Date().toDateString() : ''); // rest night: once every Friday
      let usedE = [];
      try { usedE = JSON.parse(window.localStorage.getItem('capyDuKy.codes') || '[]') || []; } catch (e) {}
      if (usedE.indexOf(tag) >= 0) return fail('Bạn đã nhận quà mã này trong sự kiện này rồi', 'You already used this code for this festival');
      this.addCandles(50, false, 'raw');
      usedE.push(tag); try { window.localStorage.setItem('capyDuKy.codes', JSON.stringify(usedE)); } catch (e) {}
      this.sfx('win'); this.codeText = ''; if (this.codeInput) this.codeInput.value = '';
      this.setState({ codeOk: true, codeMsg: this.L('Nhận được: +50 ' + this.tokName(), 'You got: +50 ' + this.tokName()) });
      return;
    }
    if (key === 'ALLMODE') { this.sfx('win'); this.codeText = ''; if (this.codeInput) this.codeInput.value = ''; this.setState({ codeOpen: false, codeMsg: '', evPickOpen: true }); return; }
    if (!code) return fail('Mã không đúng rồi', "That code doesn't work");
    const today = new Date(); const ymd = today.getFullYear() + '-' + String(today.getMonth() + 1).padStart(2, '0') + '-' + String(today.getDate()).padStart(2, '0');
    if ((code.from && ymd < code.from) || (code.to && ymd > code.to)) return fail('Mã này hiện không dùng được', "This code isn't active right now");
    let used = [];
    try { used = JSON.parse(window.localStorage.getItem('capyDuKy.codes') || '[]') || []; } catch (e) {}
    if (used.indexOf(key) >= 0) return fail('Bạn đã dùng mã này rồi', 'You already used this code');
    if (!code.xu && !code.yuzu && !code.candles && !code.bag && !code.wear && !code.wearRandom) {
      this.sfx('coin');
      this.setState({ codeOk: true, codeMsg: this.L('Mã đúng rồi! Quà của mã này sắp có, quay lại nhận sau nhé.', 'Correct code! Its gift is coming soon, come back later.') });
      return;
    }
    const got = [];
    if (code.xu) { this.addXu(code.xu); got.push('+' + code.xu + this.L(' kim cương', ' diamonds')); }
    if (code.yuzu) { this.setState({ wallet: (this.state.wallet || 0) + code.yuzu }); got.push('+' + code.yuzu + ' yuzu'); }
    if (code.candles && this.eventKey() === 'bday') { this.addCandles(code.candles); got.push('+' + code.candles + this.L(' nến', ' candles')); }
    if (code.bag) {
      const bag = Object.assign({}, this.state.bag);
      Object.keys(code.bag).forEach((id) => {
        const it = this.bagItems.find((x) => x.id === id);
        if (!it || !code.bag[id]) return;
        bag[id] = (bag[id] || 0) + code.bag[id];
        got.push('+' + code.bag[id] + ' ' + this.nm(it));
      });
      this.saveJSON('capyDuKy.bag', bag); this.setState({ bag });
    }
    const wearIds = (code.wear || []).slice();
    if (code.wearRandom && code.wearRandom.length) {
      const own = (this.state.wardrobe || {}).owned || {};
      const fresh = code.wearRandom.filter((id) => !own[id]);
      const pool = fresh.length ? fresh : code.wearRandom;
      wearIds.push(pool[Math.floor(Math.random() * pool.length)]);
    }
    wearIds.forEach((id) => { const it = this.wearItems.find((x) => x.id === id); if (it) { this.ownWear(id); got.push(this.nm(it)); } });
    used.push(key);
    try { window.localStorage.setItem('capyDuKy.codes', JSON.stringify(used)); } catch (e) {}
    this.sfx('win');
    this.codeText = '';
    if (this.codeInput) this.codeInput.value = '';
    this.setState({ codeOk: true, codeMsg: got.length ? this.L('Nhận được: ', 'You got: ') + got.join(', ') : this.L('Đã nhận mã!', 'Code redeemed!') });
  }

  souvItems(evArg) {
    const ev = evArg || this.eventKey(); if (!ev) return [];
    const outfits = this.wearItems.filter((it) => it.src === ev && it.id !== 'crownBday');
    const own = (this.state.wardrobe || {}).owned || {};
    const list = outfits.map((it) => ({ id: it.id, kind: 'wear', icon: it.icon, iconUrl: it.slot === 'feet' ? this.itemIcon(it) : '', name: this.nm(it), desc: this.L(this.slotName[it.slot][0], this.slotName[it.slot][1]) + (it.fast ? this.L(' · đi nhanh hơn', ' · move faster') : '') + (it.trail ? this.L(' nâu trắng hồng · để lại vệt lấp lánh', ' · brown, white & pink · sparkle trail') : ''), price: it.price || this.svPrice[it.slot], owned: !!own[it.id] }));
    const left = outfits.filter((it) => !own[it.id]);
    const setPrice = Math.round(left.reduce((a, it) => a + (it.price || this.svPrice[it.slot]), 0) * 0.8);
    list.unshift({ id: 'set', kind: 'set', icon: outfits[0] ? outfits[0].icon : '', iconUrl: outfits[0] && outfits[0].slot === 'feet' ? this.itemIcon(outfits[0]) : '', name: this.L('Trọn bộ ' + this.L(this.srcName[ev][0], this.srcName[ev][1]), 'Full ' + this.srcName[ev][1] + ' set'), desc: this.L('Tất cả ' + outfits.length + ' món, rẻ hơn 20%', 'All ' + outfits.length + ' items, 20% off'), price: setPrice, owned: left.length === 0 });
    if (ev === 'sleep') list.push({ id: 'sleepPotion', kind: 'bag', icon: 'evPotion', name: this.L('Thuốc ngủ', 'Sleeping potion'), desc: this.L('Quái vật ngủ say 20 giây · túi: ', 'Monsters sleep for 20 s · bag: ') + ((this.state.bag || {}).sleepPotion || 0), price: 20, owned: false });
    const fl = this.flyers[ev] || this.flyers[''];
    list.push({ id: 'wings', kind: 'bag', icon: fl.icon, name: this.L(fl.name, fl.en), desc: this.L('Bay 20 giây · túi: ', 'Fly for 20 s · bag: ') + ((this.state.bag || {}).wings || 0), price: 15, owned: false });
    return list;
  }

  buySouv(id) {
    const it = this.souvItems().find((x) => x.id === id); if (!it || it.owned) return;
    const have = this.state.candles || 0;
    this.ensureAudio();
    if (have < it.price) { this.sfx('bump'); this.flashShop('sv-' + id, this.L('Thiếu ' + (it.price - have) + ' ' + this.tokName(), 'Need ' + (it.price - have) + ' more ' + this.tokName())); return; }
    if (it.kind === 'wear') this.ownWear(id);
    else if (it.kind === 'set') this.wearItems.filter((w) => w.src === this.eventKey() && w.id !== 'crownBday' && !((this.state.wardrobe || {}).owned || {})[w.id]).forEach((w) => this.ownWear(w.id));
    else { const bag = Object.assign({}, this.state.bag); bag[id] = (bag[id] || 0) + 1; this.saveJSON('capyDuKy.bag', bag); this.setState({ bag }); }
    this.addCandles(-it.price);
    this.sfx('coin');
    this.flashShop('sv-' + id, it.kind === 'bag' ? this.L('Đã cất vào túi', 'Saved in your bag') : this.L('Đã mặc cho Capy!', 'Capy is wearing it!'));
  }

  buyBday(it) {
    const st = this.state, have = st.candles || 0;
    if (this.eventKey() !== 'bday') return;
    this.ensureAudio();
    if (it.kind === 'wear' && ((st.wardrobe || {}).owned || {})[it.id]) return;
    if (have < it.price) {
      this.sfx('bump');
      this.flashShop(it.id, this.L('Thiếu ' + (it.price - have) + ' nến', 'Need ' + (it.price - have) + ' more candles'));
      return;
    }
    if (it.kind === 'wear') this.ownWear(it.id);
    else {
      const bag = Object.assign({}, st.bag);
      bag[it.id] = (bag[it.id] || 0) + 1;
      this.saveJSON('capyDuKy.bag', bag);
      this.setState({ bag });
    }
    this.addCandles(-it.price);
    this.sfx('coin');
    this.flashShop(it.id, it.kind === 'wear' ? this.L('Đã mặc cho Capy!', 'Capy is wearing it!') : this.L('Đã cất vào túi', 'Saved in your bag'));
  }

  useBag(id) {
    const bag = Object.assign({}, this.state.bag);
    if (!(bag[id] > 0) || this.state.screen !== 'play') return;
    const sc = this.levelScene();
    if (!sc || !sc.useBagItem || !sc.playing || sc.ended) return;
    bag[id] -= 1;
    this.saveJSON('capyDuKy.bag', bag);
    this.setState({ bag });
    sc.useBagItem(id);
    setTimeout(() => this.focusStage(), 0);
  }

  bdayVals() {
    const st = this.state, on = this.eventKey() === 'bday', wr = st.wardrobe || { owned: {}, wear: {} }, bag = st.bag || {}, spr = st.spr || {}, sm = st.shopMsg;
    const tab = st.shopTab === 'bday' && !on ? 'yuzu' : (st.shopTab || 'yuzu');
    const list = on ? this.bdayItems.map((it) => {
      const owned = it.kind === 'wear' && !!(wr.owned || {})[it.id];
      const canBuy = !owned && (st.candles || 0) >= it.price;
      const cnt = bag[it.id] || 0;
      return {
        icon: spr[it.icon] || '', name: this.nm(it) + (it.kind === 'bag' ? this.L(' · túi: ', ' · bag: ') + cnt : ''), desc: this.L(it.desc, it.descEn),
        aria: this.L('Mua ', 'Buy ') + this.nm(it) + ': ' + it.price + this.L(' nến', ' candles'), buyLabel: this.L('Mua · ', 'Buy · ') + it.price + this.L(' nến', ' candles'),
        buy: this.bdayBuyFns[it.id], canBuy, short: !owned && !canBuy, owned,
        wear: () => {}, wearLabel: this.L('Đã có ✓', 'Owned ✓'), wearing: owned, notWearing: false,
        showMsg: !!(sm && sm.id === it.id), msg: sm && sm.id === it.id ? sm.text : ''
      };
    }) : [];
    const bagBtns = this.bagItems.filter((it) => (bag[it.id] || 0) > 0).map((it) => ({
      icon: spr[it.icon] || '', count: 'x' + bag[it.id], use: this.useFns[it.id], aria: this.L('Dùng ', 'Use ') + this.nm(it)
    }));
    const tabs = [{ id: 'yuzu', fn: this.tabYuzu, label: this.L('Yuzu', 'Yuzu') }, { id: 'xu', fn: this.tabXu, label: this.L('Đổi kim cương', 'Diamonds') }];
    if (on) tabs.push({ id: 'bday', fn: this.tabBday, label: this.L('Sinh nhật', 'Birthday') });
    // wardrobe list (home screen)
    const wearList = this.wearItems.filter((it) => (wr.owned || {})[it.id]).map((it) => {
      const wearing = (wr.wear || {})[it.slot] === it.id;
      return { icon: spr[it.icon] || '', name: this.nm(it), slot: this.L(this.slotName[it.slot][0], this.slotName[it.slot][1]), toggle: this.wearFns[it.id], wearing, notWearing: !wearing,
        label: wearing ? this.L('✓ Đang mặc', '✓ Wearing') : this.L('Mặc vào', 'Put on'), aria: (wearing ? this.L('Cởi ', 'Take off ') : this.L('Mặc ', 'Wear ')) + this.nm(it) };
    });
    const shake = st.wearShake || {};
    const wearTiles = [];
    ['code', 'bday', 'tet', 'trungthu', 'halloween', 'xmas', 'patin', 'sleep', 'choco'].forEach((src) => {
      const items = this.wearItems.filter((it) => it.src === src);
      const got = items.filter((it) => (wr.owned || {})[it.id]).length;
      items.forEach((it) => {
        const realOwned = !!(wr.owned || {})[it.id], owned = this.canWear(it.id), free = owned && !realOwned;
        const wearing = owned && ((wr.wear || {})[it.slot] === it.id || (free && it.id === 'sneakerW' && !(wr.wear || {}).feet));
        const cls = !owned ? 'wd-lock' + (shake.id === it.id ? (shake.n % 2 ? ' wd-shakeA' : ' wd-shakeB') : '') : wearing ? 'wd-on' : 'wd-off';
        wearTiles.push({ head: false, tile: true, owned, locked: !owned, icon: this.itemIcon(it), name: this.nm(it), cls,
          state: (wearing ? this.L('✓ Đang mặc', '✓ Wearing') : this.L('Chạm để mặc', 'Tap to wear')) + (free ? this.L(' · miễn phí dịp này', ' · free this event') : ''),
          tap: owned ? this.wearFns[it.id] : this.lockFns[it.id],
          aria: !owned ? this.L('Trang phục bị khoá', 'Locked outfit') : (wearing ? this.L('Cởi ', 'Take off ') : this.L('Mặc ', 'Wear ')) + this.nm(it) });
      });
    });
    const ws = this.wornSprites();
    const ownedShoes = this.wearItems.filter((it) => it.slot === 'feet' && it.shoe !== 'choco' && (wr.owned || {})[it.id]);
    ownedShoes.forEach((it) => { if (!this.rcItemFns[it.id]) this.rcItemFns[it.id] = () => this.setState({ rcItem: it.id, rcMsg: '' }); });
    const rcIt = ownedShoes.find((it) => it.id === st.rcItem);
    return {
      rcShow: ownedShoes.length > 0, rcTitle: this.L('Chỉnh màu giày', 'Recolour shoes'),
      rcInfo: this.L('Mỗi lần đổi màu: 10 sticker (trong sự kiện trượt patin) hoặc 20 kim cương.', 'Each recolour: 10 stickers (during roller skating) or 20 diamonds.'),
      rcItems: ownedShoes.map((it) => ({ icon: this.itemIcon(it), name: this.nm(it), pick: this.rcItemFns[it.id], on: st.rcItem === it.id, off: st.rcItem !== it.id })),
      rcSwatches: this.rcColors.map((c, i) => ({ cls: 'sw sw-' + i + (st.rcColor === c ? ' sw-on' : ''), pick: this.rcColorFns[i], aria: this.L('Màu ', 'Colour ') + (i + 1) })),
      rcPreview: rcIt ? this.shoeUrl(rcIt.shoe, st.rcColor || this.itemColor(rcIt)) : '', rcHasPreview: !!rcIt,
      rcPayTok: this.rcPayTok, rcPayGem: this.rcPayGem, rcTokLabel: this.L('Đổi · 10 sticker', 'Recolour · 10 stickers'), rcGemLabel: this.L('Đổi · 20 kim cương', 'Recolour · 20 diamonds'),
      rcMsg: st.rcMsg || '', rcErr: !!st.rcMsg && !st.rcOk, rcGood: !!st.rcMsg && !!st.rcOk,
      bdayOn: on, tokOn: !!this.eventKey(), candlesText: String(st.candles || 0), candlesLabel: (st.candles || 0) + ' ' + this.tokName(), candleIcon: spr[(this.TOK[this.eventKey()] || [])[2]] || '',
      shopTabs: tabs.map((t) => ({ on: t.id === tab, off: t.id !== tab, fn: t.fn, label: t.label })),
      isYuzuTab: tab === 'yuzu', isXuTab: tab === 'xu', isBdayTab: tab === 'bday',
      bdayNote: this.L('Đồ trong túi: bấm nút ở góc khi đang chơi để dùng.', 'Bag items: tap their button in the corner while playing.'),
      bdayShop: list, bagBtns, hasBag: bagBtns.length > 0 && st.screen === 'play',
      // xu
      xuText: String(st.xu || 0), xuLabel: this.L((st.xu || 0) + ' kim cương', (st.xu || 0) + ' diamonds'), xu1: this.xchg1, xu10: this.xchg10, xuAll: this.xchgAll,
      xuNote: this.L('Kim cương dùng chung cho mọi trò chơi. Ở đây 1 kim cương đổi được 1 quả yuzu.', 'Diamonds work in every game. Here 1 diamond = 1 yuzu.'),
      xuMsg: sm && sm.id === 'xu' ? sm.text : '', xuMsgShow: !!(sm && sm.id === 'xu'),
      xuB1: this.L('Đổi 1', 'Trade 1'), xuB10: this.L('Đổi 10', 'Trade 10'), xuBAll: this.L('Đổi hết', 'Trade all'),
      evInfoOpen: !!st.evInfoOpen && st.screen === 'home', openEvInfo: this.openEvInfo, closeEvInfo: this.closeEvInfo, evInfoBack: this.evInfoBack,
      evBtn: this.L('Sự kiện', 'Events'), evInfoTitle: this.L('Lịch sự kiện', 'Event calendar'), evInfoBackLabel: this.L('← Tất cả sự kiện', '← All events'),
      evInfoNote: this.L('Chạm vào một sự kiện để xem có gì và đổi đồ bằng bao nhiêu.', 'Tap an event to see what happens and what you can collect.'),
      ...(() => {
        const spr = st.spr || {}, now = new Date(), cur = this.eventKey(), DAY = 86400000;
        const rows = this.evOrder.map((ev) => {
          const E = this.EV[ev], r = this.evRange(ev, now), live = cur === ev;
          const days = r ? Math.round((r[0] - new Date(now.getFullYear(), now.getMonth(), now.getDate())) / DAY) : 999;
          const next = live ? this.L('Đang diễn ra!', 'On now!') : !r ? '' : days <= 0 ? this.L('Hôm nay', 'Today') : days === 1 ? this.L('Ngày mai', 'Tomorrow') : this.L('Còn ' + days + ' ngày · từ ' + this.evFmt(r[0]), 'In ' + days + ' days · from ' + this.evFmt(r[0]));
          return { ev, live, soon: !live, sort: live ? -1 : days, icon: spr[(this.TOK[ev] || [])[2]] || spr[E.icons[0]] || '', name: this.L(E.vi, E.en), when: this.evDateText(ev), next, pick: this.evInfoFns[ev], cls: 'evr evr-' + ev };
        }).sort((a, b) => a.sort - b.sort);
        const sel = st.evInfoSel, E = sel ? this.EV[sel] : null;
        if (!E) return { evInfoRows: rows, evInfoList: true, evInfoDetail: false };
        const row = rows.find((x) => x.ev === sel), r = this.evRange(sel, now), tok = this.TOK[sel] || [];
        const tokName = this.L(tok[0], tok[1]), tokIcon = spr[tok[2]] || '';
        const items = this.souvItems(sel).map((it) => ({ icon: it.iconUrl || spr[it.icon] || '', name: it.name, desc: it.desc.replace(/ · túi: \d+$| · bag: \d+$/, ''), price: String(it.price) }));
        if (sel === 'bday') items.push({ icon: spr.evSmoothie || '', name: this.L('Sinh tố, cánh chấm bi…', 'Smoothie, polka wings…'), desc: this.L('Mua thêm ở tab Sinh nhật trong cửa hàng của màn chơi', 'More in the Birthday tab of the in-level shop'), price: '25+' });
        return {
          evInfoList: false, evInfoDetail: true, evInfoRows: rows,
          evdIcon: row.icon, evdName: row.name, evdWhen: row.when, evdNext: row.next, evdLive: row.live,
          evdRange: r && sel !== 'sleep' && sel !== 'patin' ? this.L('Lần tới: ', 'Next: ') + this.evFmt(r[0]) + ' – ' + this.evFmt(r[1]) : r && sel === 'sleep' ? this.L('Thứ Sáu tới: ', 'Next Friday: ') + this.evFmt(r[0]) : r ? this.L('Lần tới: ', 'Next: ') + this.evFmt(r[0]) + ' – ' + this.evFmt(r[1]) : '',
          evdAboutTitle: this.L('Lúc đó sẽ như thế nào?', 'What happens?'), evdAbout: this.L(this.evAbout[sel][0], this.evAbout[sel][1]),
          evdTokTitle: this.L('Xu sự kiện', 'Event token'), evdTokIcon: tokIcon, evdTok: this.L('Nhặt ', 'Collect ') + tokName + this.L(' trong màn chơi (mỗi cái +5 yuzu), rồi đổi đồ ở nút Lưu niệm.', ' in levels (+5 yuzu each), then trade them in the Souvenir shop.'),
          evdShopTitle: this.L('Đồ lưu niệm sưu tầm được', 'Souvenirs to collect'), evdItems: items, evdTokName: tokName
        };
      })(),
      gemView: !!st.gemView, gemInfo: !st.gemView, gemShow: this.gemShow, gemHide: this.gemHide, gemMoreLabel: this.L('Nhận thêm kim cương', 'Get more diamonds'),
      gemTitle: this.L('Nhận thêm kim cương', 'Get more diamonds'), gemBack: this.L('← Quay lại', '← Back'), gemOkLabel: this.L('Xác nhận', 'Confirm'), gemPh: this.L('Nhập mã', 'Type the code'),
      gemMsg: st.gemMsg || '', gemErr: !!st.gemMsg && !st.gemOk, gemGood: !!st.gemMsg && !!st.gemOk,
      setGemInput: this.setGemInput, onGemInput: this.onGemInput, onGemKey: this.onGemKey, gemConfirm: this.gemConfirmFn,
      gemRows: [1, 10, 50, 100].map((amt) => { const done = amt > 1 && this.gemUsed(amt); return { label: amt + this.L(' kim cương', amt === 1 ? ' diamond' : ' diamonds'), sub: amt === 1 ? this.L('Bấm nhận là có ngay', 'Tap to get it') : this.L('Cần nhập mã', 'Needs a code'), claim: this.gemFns[amt], can: !done, done, open: st.gemPick === amt && !done, getLabel: this.L('Nhận', 'Get'), doneLabel: this.L('Đã nhận ✓', 'Claimed ✓') }; }),
      openXu: this.openXu, closeXu: this.closeXu, xuOpen: !!st.xuOpen && st.screen === 'home',
      xuTitle: this.L('Xu', 'Coins'),
      xuInfo1: this.L('Kim cương dùng chung cho mọi trò chơi và được giữ lại khi thoát game.', 'Diamonds are shared by every game and kept when you leave.'),
      xuInfo2: this.L('Capybara Du Ký: 1 kim cương = 1 quả yuzu (đổi trong cửa hàng, tab "Đổi kim cương").', 'Capybara Quest: 1 diamond = 1 yuzu (trade in the shop, "Diamonds" tab).'),
      xuInfo3: this.L('Ghép Chiến Binh: 10 kim cương = 1 chiến binh xanh. Đổi màu đồ đã mua: 20 kim cương.', 'Merge Warriors: 10 diamonds = 1 green warrior. Recolour an item: 20 diamonds.'),
      xuInfo4: this.L('Nhận thêm kim cương bằng mã code.', 'Get more diamonds from secret codes.'),
      // wardrobe
      openWear: this.openWear, closeWear: this.closeWear, wearOpen: !!st.wearOpen && st.screen === 'home',
      wearBtn: this.L('Trang phục', 'Outfits'), wearTitle: this.L('Trang phục', 'Outfits'),
      wearInfo: this.L('Ô khoá: nhận bằng mã code hoặc trong sự kiện. Chạm ô đã mở để mặc hoặc cởi.', 'Locked tiles come from codes or events. Tap an unlocked tile to wear or take it off.'),
      homeSetOpen: !!st.homeSetOpen && st.screen === 'home', openHomeSet: this.openHomeSet, closeHomeSet: this.closeHomeSet, musicOnFn: this.musicOnFn, musicOffFn: this.musicOffFn, sfxOnFn: this.sfxOnFn, sfxOffFn: this.sfxOffFn,
      setLblOn: this.L('Bật', 'On'), setLblOff: this.L('Tắt', 'Off'), setPickSong: this.L('Chọn bài nhạc', 'Pick a song'),
      homeChrome: st.screen === 'home' && !st.homeSetOpen && !st.evInfoOpen && !st.codeOpen && !st.wearOpen && !st.xuOpen && !st.crownGift && !st.souvOpen && !st.evPickOpen && !st.adminOpen && !st.adminAuth,
      evPickOpen: !!st.evPickOpen && st.screen === 'home', closeEvPick: this.closeEvPick,
      playSolo: this.playSolo, playOnlineFn: this.playOnlineFn, isOnline: !!st.playOnline || !!st.onlineAsk, isSolo: !st.playOnline && !st.onlineAsk,
      onlineTitle: this.L('Cách chơi', 'Play style'), soloLabel: this.L('Chơi một mình', 'Play solo'), onlineLabel: this.L('Chơi online', 'Play online'),
      onlineMsg: st.onlineMsg || '', hasOnlineMsg: !!st.onlineMsg,
      onlineAsk: !!st.onlineAsk, setNameInput: this.setNameInput, onNameInput: this.onNameInput, onNameKey: this.onNameKey, joinOnline: this.joinOnline,
      nameQ: this.L('Tên của bạn khi chơi online', 'Your name for online play'), namePh: this.L('Ví dụ: Bé Na', 'e.g. Nana'), joinLabel: this.L('Vào chơi', 'Join'),
      onlineChip: st.playOnline && st.screen === 'play', onlineChipText: this.L('Online · ' + (st.onlineCount || 1) + ' người', 'Online · ' + (st.onlineCount || 1) + ' here'),
      tapCapy: this.tapCapy, tapSky: this.tapSky, eggToast: !!st.eggToast, eggIcon: (st.spr || {})[st.eggItem === 'goldSparkle' ? 'evAuraIcon' : 'teeExplorerI'] || '',
      eggTitle: this.L('Bí mật được khám phá!', 'Secret found!'), eggText: st.eggItem === 'goldSparkle' ? this.L('Bạn nhận được Chấm bi vàng lấp lánh bay quanh Capy!', 'You got golden sparkles that swirl around Capy!') : this.L('Bạn nhận được Áo phiêu lưu. Capy đã mặc vào để lên đường phiêu lưu!', 'You got the Adventure vest. Capy is wearing it for the journey!'),
      adminAuth: !!st.adminAuth && st.screen === 'home', setPwInput: this.setPwInput, onPwInput: this.onPwInput, onPwKey: this.onPwKey, closePw: this.closePw, checkPw: this.checkPw,
      pwTitle: this.L('Khu vực bí mật', 'Secret area'), pwQ: this.L('Mật mã để vào đây là gì?', 'What is the password to enter?'), pwPh: this.L('Gõ mật mã…', 'Type the password…'), pwGo: this.L('Vào', 'Enter'), pwMsg: st.pwMsg || '', pwErr: !!st.pwMsg,
      adminOpen: !!st.adminOpen && st.screen === 'home', closeAdmin: this.closeAdmin, adminTitle: this.L('Tất cả mã code', 'All secret codes'),
      adminGiftShow: !!st.adminGift, adminGiftText: this.L('Bạn nhận được +100 kim cương!', 'You got +100 diamonds!'),
      adminList: (() => { let u = []; try { u = JSON.parse(window.localStorage.getItem('capyDuKy.codes') || '[]') || []; } catch (e) {} return this.codeInfo.map((c) => ({ code: c[0], what: this.L(c[1], c[2]), used: u.indexOf(c[0]) >= 0 && c[0] !== 'ALLMODE', usedLabel: this.L('Đã dùng', 'Used') })); })(),
      evPickTitle: this.L('Chọn lễ hội để chơi', 'Pick a festival'), evPickInfo: this.L('Chọn xong là cả game đổi theo lễ đó. Muốn đổi lại thì nhập mã ALLMODE lần nữa.', 'The whole game switches to that festival. Enter ALLMODE again to change it.'),
      evPickList: this.evModes.map((m, i) => ({ label: this.L(m[1], m[2]), pick: this.evPickFns[i], on: (this.evOverride || '') === m[0], off: (this.evOverride || '') !== m[0] })),
      wearTiles, wearList, hasWear: wearList.length > 0, noWear: wearList.length === 0,
      noWearText: this.L('Bạn chưa có trang phục nào.', "You don't have any outfits yet."),
      pvCapy: spr.capy0 || '', pvBody: ws.body ? spr[ws.body.spr + '0'] || '' : '', pvFace: ws.face ? spr[ws.face.ov] || '' : '', pvBag: ws.bag ? spr[ws.bag.ov] || '' : '', pvHead: ws.head ? spr[ws.head.spr] || '' : '',
      pvHasBody: !!ws.body, pvHasFace: !!ws.face, pvHasBag: !!ws.bag, pvHasHead: !!ws.head, pvHeadCls: ws.head ? 'pv-' + ws.head.id : '',
      wHasAura: !!ws.aura, pvHasAura: !!ws.aura, wFeet: ws.feetSrc, wHasFeet: !!ws.feetSrc, pvHasFeet: !!ws.feet, pvFeet: ws.feet ? this.shoeUrl(ws.feet.shoe, this.itemColor(ws.feet), 'capy0') : '',
      wHead: ws.headSrc, wFace: ws.faceSrc, wBody: ws.bodySrc, wBag: ws.bagSrc, wHasHead: !!ws.headSrc, wHasFace: !!ws.faceSrc, wHasBody: !!ws.bodySrc, wHasBag: !!ws.bagSrc
    };
  }

  evVals() {
    const k = this.eventKey(), E = k ? this.EV[k] : null, spr = this.state.spr || {};
    if (!E) return { hasEvent: false, evKey: 'none', evColor: '#fff8ec', evTitle: '', evHint: '', evMergeHint: '', evIcon0: '', evIcon1: '', evIcon2: '', evIcon3: '' };
    const name = this.L(E.vi, E.en), item = this.L(E.itemVi, E.itemEn);
    if (k === 'bday') {
      const a = this.capyAge(), ord = a % 10 === 1 && a % 100 !== 11 ? 'st' : a % 10 === 2 && a % 100 !== 12 ? 'nd' : a % 10 === 3 && a % 100 !== 13 ? 'rd' : 'th';
      return {
        hasEvent: true, evKey: k, evColor: E.color,
        evTitle: this.isCapyDay() ? this.L('Hôm nay là sinh nhật Capy ' + a + ' tuổi!', "Today is Capy's " + a + ord + ' birthday!') : this.L('Sinh nhật Capy ' + a + ' tuổi!', "Capy's " + a + ord + ' birthday!'),
        evHint: this.isCapyDay() ? this.L('Chỉ hôm nay: nến nhân đôi cả ngày!', 'Today only: double candles all day!') : this.L('Nhặt nến trong màn chơi · tới suối +10 nến · đổi quà ở cửa hàng', 'Collect candles · +10 at the hot spring · trade them in the shop'),
        evMergeHint: this.isCapyDay() ? this.L('Thắng +10 · Thua +4 nến', 'Win +10 · Lose +4') : this.L('Thắng +5 · Thua +2 nến', 'Win +5 · Lose +2'),
        evIcon0: spr[E.icons[0]] || '', evIcon1: spr[E.icons[1]] || '', evIcon2: spr[E.icons[2]] || '', evIcon3: spr[E.icons[3]] || ''
      };
    }
    return {
      hasEvent: true, evKey: k, evColor: E.color,
      evTitle: this.L('Sự kiện ' + name + '!', name + ' event!'),
      evHint: this.L('Nhặt ' + item + ' trong màn chơi · đổi quà ở cửa hàng lưu niệm', 'Collect ' + item + ' in the levels · trade them in the souvenir shop'),
      evMergeHint: this.L('Thắng +5 · Thua +2 ' + this.tokName(), 'Win +5 · Lose +2 ' + this.tokName()),
      evIcon0: spr[E.icons[0]] || '', evIcon1: spr[E.icons[1]] || '', evIcon2: spr[E.icons[2]] || '', evIcon3: spr[E.icons[3]] || ''
    };
  }

  pickEvMode(m) {
    this.evOverride = m;
    try { if (m) window.localStorage.setItem('capyDuKy.evMode', m); else window.localStorage.removeItem('capyDuKy.evMode'); } catch (e) {}
    this.ensureAudio(); this.sfx('uiStart');
    this.setState({ evPickOpen: false, evMode: m, candles: this.loadCandles(), shopTab: 'yuzu' });
    if (this.state.musicOn) { const t = this.firstTrack(); this.playTrack(t); }
    setTimeout(() => this.checkCapyDay(), 300);
  }

  checkCapyDay() {
    // the birthday crown: the real 23/5, the #sinhnhat23 link, or the admin mode 'Sinh nhật Capy · ngày 23/5'
    if (this.state.screen !== 'home' || !this.isCapyDay() || this.eventKey() !== 'bday') return;
    const w = this.state.wardrobe || {};
    if ((w.owned || {}).crownBday) return;
    this.ownWear('crownBday');
    this.sfx('win');
    this.setState({ crownGift: true });
  }
}
