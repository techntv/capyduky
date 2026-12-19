// The land shop (boosts, hearts, the festival flyer) and the wardrobe: owned outfits, wearing and recolouring.

export function installShop() {
  // ---- shop ----
  this.shopItems = [
    { id: 'heart', icon: 'heart', name: 'Thêm 1 tim', desc: 'Cộng 1 tim (mua thêm tối đa 2 tim)', en: 'Extra heart', descEn: '+1 heart (up to 2 extra)', price: 30 },
    { id: 'wings', icon: 'pWings', name: 'Đôi cánh', desc: 'Tự bay 20 giây', en: 'Wings', descEn: 'Fly on your own for 20 s', price: 25 },
    { id: 'bow', icon: 'pBow', name: 'Cung tên', desc: 'Tự bắn quái trong 8 giây', en: 'Bow', descEn: 'Auto-shoot monsters for 8 s', price: 20 },
    { id: 'star', icon: 'pStar', name: 'Sao vàng', desc: 'Nhảy cao + bất bại 8 giây', en: 'Gold star', descEn: 'High jump + invincible for 8 s', price: 35 },
    { id: 'double', icon: 'pDouble', name: 'Yuzu x2', desc: 'Nhân đôi yuzu trong 30 giây', en: 'Double yuzu', descEn: 'Double yuzu for 30 s', price: 15 }
  ];
  this.flyers = {
    '': { tex: 'wing', icon: 'pWings', mode: 'back', name: 'Đôi cánh', en: 'Wings' },
    xmas: { tex: 'flyXmas', icon: 'flyXmasI', mode: 'ride', ox: 9, oy: 5, name: 'Xe tuần lộc', en: 'Reindeer sleigh' },
    halloween: { tex: 'flyBroom', icon: 'flyBroomI', mode: 'ride', ox: -3, oy: 5.5, name: 'Chổi bay', en: 'Flying broom' },
    patin: { tex: 'flyPatin', icon: 'flyPatinI', mode: 'ride', ox: 0, oy: 2, bob: 0, name: 'Patin có cánh', en: 'Winged skates' },
    tet: { tex: 'flyKoi', icon: 'flyKoiI', mode: 'ride', ox: 0, oy: 9, name: 'Cá chép bay', en: 'Flying koi' },
    trungthu: { tex: 'flyMoon', icon: 'flyMoonI', mode: 'ride', ox: 0, oy: 4, name: 'Thuyền trăng', en: 'Moon boat' },
    choco: { tex: 'flyCookie', icon: 'flyCookieI', mode: 'ride', ox: 0, oy: 8, name: 'Bánh quy bay', en: 'Flying cookie' },
    sleep: { tex: 'flyPillow', icon: 'flyPillowI', mode: 'ride', ox: 0, oy: 9, name: 'Gối bay', en: 'Flying pillow' },
    bday: { tex: 'flyBalloon', icon: 'flyBalloonI', mode: 'above', ox: -3, oy: -15, name: 'Chùm bóng bay', en: 'Balloon bunch' }
  };
  this.flyer = () => this.flyers[this.eventKey() || ''] || this.flyers[''];
  // the "wings" item takes the look and name of the current festival's flyer everywhere it is shown
  const flyLook = (it) => { ['icon', 'name', 'en'].forEach((k) => Object.defineProperty(it, k, { get: () => this.flyer()[k], enumerable: true, configurable: true })); };
  this.shopItems.filter((it) => it.id === 'wings').forEach(flyLook);
  this.buyFns = {};
  this.shopItems.forEach((it) => { this.buyFns[it.id] = () => this.buy(it); });
}

export class ShopMethods {
  flashShop(id, text) {
    if (this._msgTimer) clearTimeout(this._msgTimer);
    this.setState({ shopMsg: null });
    setTimeout(() => {
      this.setState({ shopMsg: { id, text } });
      this._msgTimer = setTimeout(() => this.setState({ shopMsg: null }), 1800);
    }, 0);
  }

  heartRoom() {
    const sc = this.shopFrom === 'play' ? this.levelScene() : null;
    const cur = sc && sc.stats ? sc.stats.lives : this.run.lives;
    return this.maxLives() - cur - ((this.state.boosts || {}).heart || 0);
  }

  buy(it) {
    const st = this.state;
    const have = st.wallet || 0;
    if (have < it.price) {
      this.ensureAudio(); this.sfx('bump');
      this.flashShop(it.id, this.L('Thiếu ' + (it.price - have) + ' yuzu', 'Need ' + (it.price - have) + ' more yuzu'));
      return;
    }
    const boosts = Object.assign({}, st.boosts || {});
    if (it.id === 'heart') {
      if (this.heartRoom() <= 0) return;
      boosts.heart = (boosts.heart || 0) + 1;
    } else {
      if (boosts[it.id]) return;
      boosts[it.id] = true;
    }
    const wallet = st.wallet - it.price;
    this.saveWallet(wallet);
    this.setState({ wallet, boosts });
    this.ensureAudio();
    this.sfx('coin');
  }

  // ---- wardrobe: { owned: {id: true}, wear: {head, body, face} } ----
  loadWardrobe() {
    let o = null;
    try { o = JSON.parse(window.localStorage.getItem('capyDuKy.wardrobe') || 'null'); } catch (e) {}
    const w = { owned: {}, wear: { head: '', body: '', face: '' } };
    if (o && o.owned) { Object.assign(w.owned, o.owned); Object.assign(w.wear, o.wear || {}); w.colors = Object.assign({}, o.colors || {}); return w; }
    if (o) { // older save: { cakeHat, shirt, wearHat, wearShirt }
      if (o.cakeHat) { w.owned.cakeHat = true; if (o.wearHat !== false) w.wear.head = 'cakeHat'; }
      if (o.shirt) { w.owned.shirt = true; if (o.wearShirt !== false) w.wear.body = 'shirt'; }
    }
    return w;
  }

  setWardrobe(w) {
    this.saveJSON('capyDuKy.wardrobe', w);
    this.setState({ wardrobe: w });
    setTimeout(() => { const sc = this.levelScene(); if (sc && sc.refreshCostume) sc.refreshCostume(); }, 0);
  }

  ownWear(id) {
    const it = this.wearItems.find((x) => x.id === id); if (!it) return;
    const cur = this.state.wardrobe || this.loadWardrobe();
    const w = { owned: Object.assign({}, cur.owned, { [id]: true }), wear: Object.assign({}, cur.wear, { [it.slot]: id }) };
    this.state.wardrobe = w; // keep in step for several gifts in one go
    this.setWardrobe(w);
  }

  // outfits you may wear right now: owned ones, plus the free sneakers during roller skating
  canWear(id) { return !!(((this.state.wardrobe || {}).owned || {})[id]) || (this.eventKey() === 'patin' && (id === 'sneakerW' || id === 'sneakerB')) || (this.eventKey() === 'sleep' && id === 'nightcap'); }

  toggleWear(id) {
    const it = this.wearItems.find((x) => x.id === id); const cur = this.state.wardrobe || {};
    if (!it || !this.canWear(id)) return;
    const wear = Object.assign({}, cur.wear);
    wear[it.slot] = wear[it.slot] === id ? '' : id;
    this.ensureAudio(); this.sfx('ui');
    this.setWardrobe({ owned: Object.assign({}, cur.owned), wear });
  }

  recolor(pay) {
    const st = this.state, w = st.wardrobe || {}, id = st.rcItem, color = st.rcColor;
    const it = this.wearItems.find((x) => x.id === id);
    this.ensureAudio();
    const fail = (vi, en) => { this.sfx('bump'); this.setState({ rcMsg: this.L(vi, en), rcOk: false }); };
    if (!it || !(w.owned || {})[id]) return fail('Hãy chọn đôi giày muốn đổi màu', 'Pick the shoes to recolour');
    if (!color) return fail('Hãy chọn một màu', 'Pick a colour');
    if (this.itemColor(it) === color) return fail('Giày đang là màu này rồi', 'They are already this colour');
    if (pay === 'tok') {
      if (this.eventKey() !== 'patin') return fail('Sticker chỉ dùng được trong sự kiện trượt patin', 'Stickers only work during the roller-skating event');
      if ((st.candles || 0) < 10) return fail('Thiếu ' + (10 - (st.candles || 0)) + ' sticker', 'Need ' + (10 - (st.candles || 0)) + ' more stickers');
      this.addCandles(-10);
    } else {
      if ((st.xu || 0) < 20) return fail('Thiếu ' + (20 - (st.xu || 0)) + ' kim cương', 'Need ' + (20 - (st.xu || 0)) + ' more diamonds');
      this.addXu(-20);
    }
    const colors = Object.assign({}, w.colors, { [id]: color });
    this.setWardrobe(Object.assign({}, w, { colors }));
    this.sfx('coin');
    this.setState({ rcMsg: this.L('Đã đổi màu!', 'Recoloured!'), rcOk: true });
  }

  wornSprites() {
    const w = (this.state.wardrobe || {}).wear || {}, spr = this.state.spr || {};
    const get = (slot) => this.wearItems.find((x) => x.id === w[slot] && this.canWear(x.id)) || null;
    const head = get('head'), body = get('body'), face = get('face'), bag = get('bag');
    const feet = get('feet') || (this.eventKey() === 'patin' ? this.wearItems.find((x) => x.id === 'sneakerW') : null);
    const aura = get('aura');
    return {
      head, body, face, bag, feet, aura, feetSrc: feet ? this.itemIcon(feet) : '',
      headSrc: head ? spr[head.spr] || '' : '', faceSrc: face ? spr[face.icon] || '' : '', bodySrc: body ? spr[body.ws] || '' : '', bagSrc: bag ? spr[bag.icon] || '' : ''
    };
  }
}
