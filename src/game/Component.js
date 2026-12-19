// The game, moved verbatim from the <script type="text/x-dc"> block of legacy/index.html (lines 1230-7489),
// then split by topic: each src/game/<topic>.js holds a constructor section (install*, called here in the
// original order) and/or methods (copied onto the prototype through MIXINS at the end of this file).
import { DCLogic } from '../dc.js';
import { installAccounts, AccountMethods } from './accounts.js';
import { installSound, SoundMethods } from './sound.js';
import { StorageMethods } from './storage.js';
import { installI18n, I18nMethods } from './i18n.js';
import { installEvents, EventMethods } from './events.js';
import { installOnline, OnlineMethods } from './online.js';
import { installMerge, MergeMethods } from './merge.js';
import { installMukbang } from './mukbang.js';
import { installMukbangJobs } from './mukbang-jobs.js';
import { installStudio } from './three/studio.js';
import { installTycoon } from './three/tycoon.js';
import { installShop, ShopMethods } from './shop.js';
import { makeWorld } from './phaser/world.js';
import { makeLevel } from './phaser/level.js';
class Component extends DCLogic {
  constructor(...args) {
    super(...args);
    this.lsSetup(); this.cloudDb();
    const savedMode = this.loadMode();
    this.state = Object.assign({}, this.state || {}, { lang: 'vi', mode: savedMode || 'desktop', screen: 'auth', level: 0, score: 0, yuzu: 0, yuzuTotal: 0, lives: 3, power: '', unlocked: this.loadUnlocked(), wallet: this.loadWallet(), boosts: {} });
    this.ctl = { left: false, right: false, jump: false, jumpPressed: false };
    this.run = { level: 0, score: 0, lives: 3 };
    this.game = null;
    this.host = null;
    this.stageEl = null;

    this.meta = [
      { name: 'Rừng Nấm Mộng Mơ', en: 'Dreamy Mushroom Forest', desc: 'Khu rừng nấm phát sáng, nơi chuyến du ký bắt đầu.', descEn: 'A glowing mushroom forest where the journey begins.', monsters: [{ name: 'Sên tím', en: 'Purple slug', sprite: 'slug0', dmg: '½ tim' }] },
      { name: 'Đảo Mây Kẹo Bông', en: 'Cotton Candy Cloud Isles', desc: 'Những hòn đảo mây trôi lơ lửng — coi chừng hụt chân.', descEn: 'Floating cloud islands — mind your step.', monsters: [{ name: 'Chim mây (bay lượn)', en: 'Cloud bird (glides around)', sprite: 'bird0', dmg: '½ tim' }] },
      { name: 'Hồ Pha Lê', en: 'Crystal Lake', desc: 'Bờ hồ lấp lánh pha lê, nước lạnh buốt ngay dưới chân.', descEn: 'A sparkling crystal shore with icy water right below.', monsters: [{ name: 'Cua pha lê (chạy rất nhanh)', en: 'Crystal crab (very fast)', sprite: 'crab0', dmg: '½ tim' }] },
      { name: 'Hang Đom Đóm', en: 'Firefly Cave', desc: 'Hang động chạng vạng, chỉ có đom đóm soi đường.', descEn: 'A twilight cave lit only by fireflies.', monsters: [{ name: 'Dơi đêm (sà xuống)', en: 'Night bat (swoops down)', sprite: 'bat0', dmg: '½ tim' }, { name: 'Nhím gai — không giẫm được', en: 'Spiky hedgehog — can\'t be stomped', sprite: 'hedgehog0', dmg: '1 tim', danger: true }] },
      { name: 'Lâu Đài Cầu Vồng', en: 'Rainbow Castle', desc: 'Chặng cuối: suối cầu vồng nằm sau lâu đài kẹo.', descEn: 'Final stage: the rainbow spring lies behind the candy castle.', monsters: [{ name: 'Ma lửa (bám theo bạn)', en: 'Fire wisp (follows you)', sprite: 'wisp0', dmg: '½ tim' }, { name: 'Khổng lồ đá kẹo — giẫm 2 lần', en: 'Candy rock giant — stomp twice', sprite: 'golem0', dmg: '1 tim', danger: true }] }
    ];

    this.setHost = (el) => { if (el && el !== this.host) { this.host = el; this.boot(); } };
    this.setStage = (el) => { if (el) this.stageEl = el; };
    this.focusStage = () => { if (this.stageEl && document.activeElement !== this.stageEl) { try { this.stageEl.focus({ preventScroll: true }); } catch (e) {} } if (this.stageEl) { this.stageEl.scrollTop = 0; this.stageEl.scrollLeft = 0; } };

    const press = (k, v) => (e) => { if (v && e && e.preventDefault) e.preventDefault(); this.ctl[k] = v; };
    this.leftDown = press('left', true);
    this.leftUp = press('left', false);
    this.rightDown = press('right', true);
    this.rightUp = press('right', false);
    this.jumpDown = (e) => {
      if (e && e.preventDefault) e.preventDefault();
      this.ensureAudio();
      if (this.state.screen !== 'play') { this.primary(); return; }
      if (!this.ctl.jump) this.ctl.jumpPressed = true;
      this.ctl.jump = true;
    };
    this.jumpUp = () => { this.ctl.jump = false; };

    this.onKeyDown = (e) => {
      const k = e.key; let handled = false;
      const onButton = e.target && e.target.tagName === 'BUTTON';
      const isJump = k === ' ' || k === 'ArrowUp' || k === 'w' || k === 'W' || k === 'z' || k === 'Z';
      if (this.state.screen !== 'play') {
        if ((k === 'Enter' || isJump) && !onButton && !e.repeat) { this.primary(); handled = true; }
        if (handled && e.preventDefault) e.preventDefault();
        return;
      }
      if (k === 'ArrowLeft' || k === 'a' || k === 'A') { this.ctl.left = true; handled = true; }
      else if (k === 'ArrowRight' || k === 'd' || k === 'D') { this.ctl.right = true; handled = true; }
      else if (isJump) { if (!e.repeat && !this.ctl.jump) this.ctl.jumpPressed = true; this.ctl.jump = true; handled = true; }
      else if (k === 'ArrowDown' || k === 's' || k === 'S') { this.ctl.down = true; handled = true; }
      else if ((k === 'r' || k === 'R') && !e.repeat) { this.enterLevel(); handled = true; }
      if (handled && e.preventDefault) e.preventDefault();
    };
    this.onKeyUp = (e) => {
      const k = e.key;
      if (k === 'ArrowLeft' || k === 'a' || k === 'A') this.ctl.left = false;
      else if (k === 'ArrowRight' || k === 'd' || k === 'D') this.ctl.right = false;
      else if (k === ' ' || k === 'ArrowUp' || k === 'w' || k === 'W' || k === 'z' || k === 'Z') this.ctl.jump = false;
      else if (k === 'ArrowDown' || k === 's' || k === 'S') this.ctl.down = false;
    };
    this.onBlur = () => { this.ctl.left = false; this.ctl.right = false; this.ctl.jump = false; this.ctl.down = false; };
    // constructor locals the topic installers share (moved up from the Mukbang sections; only closures call them)
    const mkSay = (vi, en, ok) => { this.mk.msg = this.L(vi, en); this.mk.msgOk = !!ok; };
    const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
    const shared = { mkSay, pick };

    // ---- game flow ----
    this.newGame = (li) => {
      if ((li || 0) >= (this.state.unlocked || 1)) return;
      this.ensureAudio();
      this.run = { level: li || 0, score: 0, lives: this.startLives() };
      this.showIntro();
    };
    this.startNew = () => this.newGame(0);
    installI18n.call(this, shared);
    this.pickFns = this.meta.map((m, i) => () => this.newGame(i));
    installEvents.call(this, shared);
    installOnline.call(this, shared);
    // ---- device mode: desktop keyboard or Roblox-style touch ----
    this.setMode = (mode) => {
      try { window.localStorage.setItem('capyDuKy.mode', mode); } catch (e) {}
      this.ensureAudio();
      this.setState({ mode, screen: 'title' });
      [60, 300].forEach((ms) => setTimeout(() => { try { if (this.game) this.game.scale.refresh(); } catch (e) {} }, ms));
      setTimeout(() => this.focusStage(), 0);
    };
    // button sounds: one listener on the root picks a sound by what the button does
    this.uiSound = (e) => {
      const t = e && e.target && e.target.closest ? e.target.closest('button') : null;
      if (!t || t.disabled) return;
      const label = (t.getAttribute('aria-label') || t.textContent || '').replace(/\s+/g, ' ').trim();
      if (/^(Nhảy|Sang trái|Sang phải|Jump|Left|Right)$/.test(label) || /^(Mua|Buy) /.test(label)) return; // gameplay & shop buttons have their own sounds
      this.ensureAudio();
      let kind = 'ui';
      if (/Bắt đầu|Vào vùng|Đi tiếp|Thử lại|Chơi lại|Start|Enter land|Continue|Retry|Play again/.test(label)) kind = 'uiStart';
      else if (/cửa hàng|cài đặt|chọn nhạc|shop|settings|pick a song/i.test(label) && !/Về cài đặt|Back to settings/.test(label)) kind = 'uiOpen';
      else if (/Quay lại|Về cài đặt|Màn hình chính|Back|Main menu/.test(label)) kind = 'uiBack';
      else if (/^(Chơi vùng|Play land)/.test(label) || t.hasAttribute('aria-pressed') || /nhạc$|^Music/.test(label)) kind = 'uiToggle';
      this.sfx(kind);
    };
    this.openCapy = () => this.setState({ screen: 'mode' });
    this.openGames = () => this.setState({ screen: 'games' });
    installMerge.call(this, shared);
    installMukbang.call(this, shared);
    installTycoon.call(this, shared);
    installStudio.call(this, shared);
    installMukbangJobs.call(this, shared);
    installAccounts.call(this, shared);
    installSound.call(this, shared);
    this.pickMobile = () => this.setMode('mobile');
    this.openMode = () => this.setState({ screen: 'mode' });
    this.setStick = (el) => { if (el) this.stickEl = el; };
    this.setKnob = (el) => { if (el) this.knobEl = el; };
    this.stickDown = (e) => {
      if (e && e.preventDefault) e.preventDefault();
      this.stickId = e.pointerId;
      try { e.currentTarget.setPointerCapture(e.pointerId); } catch (err) {}
      this.stickUpdate(e.clientX, e.clientY);
    };
    this.stickMove = (e) => { if (this.stickId === e.pointerId) this.stickUpdate(e.clientX, e.clientY); };
    this.stickUp = (e) => {
      if (this.stickId !== e.pointerId) return;
      this.stickId = null;
      this.ctl.left = false; this.ctl.right = false; this.ctl.down = false;
      if (this.knobEl) this.knobEl.style.transform = '';
    };

    installShop.call(this, shared);
    this.levelScene = () => this.game && this.game.scene && this.game.scene.getScene('Level');
    this.openShop = () => this.openPanel('shop');
    this.openSettings = () => { this.setState({ pickTrack: false }); this.openPanel('settings'); };
    this.goHome = () => {
      if (this.shopFrom === 'play') {
        const sc = this.levelScene();
        try { if (sc) sc.scene.resume(); } catch (e) {}
        this.pausedAt = 0;
      }
      this.shopFrom = null;
      this.attemptYuzu = 0; this.attemptCandles = 0;
      this.toTitle();
      this.leaveLand();
      this.setState({ screen: 'home' }); // back to the very first screen: choose a game
    };
    this.openTracks = () => this.setState({ pickTrack: true });
    this.closeTracks = () => this.setState({ pickTrack: false });
    this.openPanel = (panel) => {
      const prev = this.state.screen;
      if (prev === 'shop' || prev === 'settings') { this.setState({ screen: panel }); return; }
      this.shopFrom = prev;
      this.ctl.left = false; this.ctl.right = false; this.ctl.jump = false; this.ctl.down = false;
      if (prev === 'play') {
        const sc = this.levelScene();
        if (sc && sc.scene.isActive()) { sc.scene.pause(); this.pausedAt = performance.now(); }
      }
      this.setState({ screen: panel });
    };
    this.closeShop = () => {
      const prev = this.shopFrom || 'intro';
      if (prev === 'play') {
        const sc = this.levelScene();
        const bo = this.state.boosts || {};
        if (sc) {
          if (sc.shiftTimers && this.pausedAt) sc.shiftTimers(performance.now() - this.pausedAt);
          this.pausedAt = 0;
          sc.scene.resume();
          if (sc.applyBoosts) sc.applyBoosts(bo);
        }
        this.setState({ screen: 'play', boosts: {} });
      } else {
        this.setState({ screen: prev });
      }
      setTimeout(() => this.focusStage(), 0);
    };
    this.showIntro = () => {
      this.restartScene({ playing: false, level: this.run.level, score: this.run.score, lives: this.run.lives });
      this.setState({ screen: 'intro', level: this.run.level });
      setTimeout(() => this.focusStage(), 0);
    };
    this.enterLevel = () => {
      this.ensureAudio();
      this.ctl.jumpPressed = false;
      // Reset (button or R) mid-level, or "Thử lại" after running out of hearts: take back the yuzu picked up in this attempt
      if ((this.state.screen === 'play' || this.state.screen === 'over') && this.attemptYuzu > 0) {
        const wallet = Math.max(0, (this.state.wallet || 0) - this.attemptYuzu);
        this.saveWallet(wallet);
        this.setState({ wallet });
      }
      if ((this.state.screen === 'play' || this.state.screen === 'over') && this.attemptCandles > 0) this.addCandles(-this.attemptCandles, false, 'raw');
      this.attemptYuzu = 0; this.attemptCandles = 0;
      this.restartScene({ playing: true, level: this.run.level, score: this.run.score, lives: this.run.lives, boosts: this.state.boosts || {} });
      this.setState({ screen: 'play', level: this.run.level, boosts: {} });
      setTimeout(() => this.focusStage(), 0);
    };
    this.nextLevel = () => {
      this.run.level = Math.min(this.meta.length - 1, this.run.level + 1);
      this.showIntro();
    };
    this.retry = () => { this.run.lives = this.startLives(); this.enterLevel(); };
    this.toTitle = () => {
      this.run = { level: 0, score: 0, lives: this.startLives() };
      this.restartScene({ playing: false, level: 0, score: 0, lives: this.run.lives });
      this.setState({ screen: 'title', level: 0 });
      setTimeout(() => this.focusStage(), 0);
    };
    this.primary = () => {
      const s = this.state.screen;
      if (s === 'title') this.startNew();
      else if (s === 'intro') this.enterLevel();
      else if (s === 'win') this.nextLevel();
      else if (s === 'end') this.toTitle();
      else if (s === 'over') this.retry();
      else if (s === 'shop' || s === 'settings') this.closeShop();
    };
  }

  // browser storage can be blocked or wiped (some app previews, private windows): fall back to memory so the game still runs
  // accounts are also kept online (db) when the game runs on the Claude link, so they survive cleared storage and other devices
  // undefined = no online save here, null = no such account online
  // copy this browser's current save into the signed-in account
  // replace this browser's save with an account's save, then refresh everything on screen
  componentWillUnmount() {
    this.saveAccount();
    clearInterval(this._accT);
    try { window.removeEventListener('pagehide', this._accHide); document.removeEventListener('visibilitychange', this._accHide); } catch (e) {}
    this.mStopBattle();
    this.stopMusic(true);
    if (this._bootTimer) clearTimeout(this._bootTimer);
    if (this.game) { try { this.game.destroy(true); } catch (e) {} this.game = null; }
  }

  restartScene(data) {
    this.pendingData = data;
    const sc = this.game && this.game.scene && this.game.scene.getScene('Level');
    if (sc && sc.sys && sc.sys.settings && sc.sys.settings.status >= 5) sc.scene.restart(data);
  }

  startLives() {
    const n = parseInt(this.props.lives ?? 3, 10);
    return Math.max(1, Math.min(6, isNaN(n) ? 3 : n));
  }

  sync(s) {
    const st = this.state;
    if (st.score !== s.score || st.yuzu !== s.yuzu || st.lives !== s.lives || st.yuzuTotal !== s.total) {
      this.setState({ score: s.score, yuzu: s.yuzu, lives: s.lives, yuzuTotal: s.total });
    }
  }

  flash(msg) { this.setState({ dnMsg: msg }); clearTimeout(this._dnT); this._dnT = setTimeout(() => this.setState({ dnMsg: '' }), 4000); }

  setPower(power) { if (this.state.power !== power) this.setState({ power }); }

  maxLives() { return this.startLives() + 2; }

  // ---- xu: one coin wallet for every game (kept between visits) ----
  // ---- Capy's birthday: candles (reset every year) ----
  candleSeason() { return this.eventKey() + '-' + new Date().getFullYear(); }

  // ---- wardrobe: { owned: {id: true}, wear: {head, body, face} } ----
  // ---- online: one named room per land
  // what this player looks like, sent ~10 times a second while playing online
  // outfits you may wear right now: owned ones, plus the free sneakers during roller skating
  // ---- chiptune music (generated with Web Audio) ----
  loadMode() {
    try { const m = window.localStorage.getItem('capyDuKy.mode'); return m === 'mobile' || m === 'desktop' ? m : null; } catch (e) { return null; }
  }

  stickUpdate(x, y) {
    const el = this.stickEl;
    if (!el) return;
    const r = el.getBoundingClientRect();
    let dx = x - (r.left + r.width / 2), dy = y - (r.top + r.height / 2);
    const max = r.width / 2 - 18, d = Math.hypot(dx, dy);
    if (d > max) { dx *= max / d; dy *= max / d; }
    const k = el.offsetWidth ? r.width / el.offsetWidth : 1;
    if (this.knobEl) this.knobEl.style.transform = 'translate(' + (dx / k) + 'px, ' + (dy / k) + 'px)';
    this.ctl.left = dx < -max * 0.28;
    this.ctl.right = dx > max * 0.28;
    this.ctl.down = dy > max * 0.6;
  }

  onLevelWin(stats) {
    this.attemptYuzu = 0; this.attemptCandles = 0;
    this.addCandles(10);
    this.run.score = stats.score;
    this.run.lives = stats.lives;
    this.unlockUpTo(this.run.level + 2);
    this.setState({ screen: this.run.level >= this.meta.length - 1 ? 'end' : 'win' });
  }

  onGameOver() { this.setState({ screen: 'over' }); }

  boot() {
    const P = window.Phaser;
    if (!P) {
      this._tries = (this._tries || 0) + 1;
      if (this._tries < 100) this._bootTimer = setTimeout(() => this.boot(), 100);
      return;
    }
    if (!this.host) return;
    if (this.game) {
      if (this.game.__host === this.host) return;
      try { this.game.destroy(true); } catch (e) {}
      this.game = null;
    }
    const self = this;

    const Level = makeLevel({ P, self, ...makeWorld() });

    this.game = new P.Game({
      type: P.AUTO,
      parent: this.host,
      width: 320,
      height: 180,
      zoom: 3,
      pixelArt: true,
      roundPixels: true,
      backgroundColor: '#ddf1ff',
      banner: false,
      audio: { noAudio: true },
      input: { keyboard: false, gamepad: false },
      physics: { default: 'arcade', arcade: { gravity: { y: 760 }, debug: false } },
      scene: [Level]
    });
    this.game.__host = this.host;
  }

  renderVals() {
    const st = this.state;
    const out = this.renderVals0();
    const en = st.lang === 'en', T = {};
    Object.keys(this.TT).forEach((k) => { T[k] = this.TT[k][en ? 1 : 0].replace(/\{\{ (\w+) \}\}|\{(\w+)\}/g, (mm, a1, a2) => String(out[a1 || a2] ?? '')); });
    out.T = T; out.useVi = this.useVi; out.useEn = this.useEn;
    return out;
  }

  renderVals0() {
    const st = this.state;
    const max = Math.max(this.startLives(), Math.ceil(st.lives || 0));
    const hearts = [];
    for (let i = 0; i < max; i++) { const v = st.lives - i; hearts.push({ full: v >= 1, half: v > 0 && v < 1, empty: v <= 0 }); }
    const li = st.level || 0;
    const m = this.meta[li];
    const nx = this.meta[Math.min(this.meta.length - 1, li + 1)];
    return {
      setHost: this.setHost, setStage: this.setStage, focusStage: this.focusStage,
      onKeyDown: this.onKeyDown, onKeyUp: this.onKeyUp, onBlur: this.onBlur,
      startNew: this.startNew, enterLevel: this.enterLevel, nextLevel: this.nextLevel, retry: this.retry, toTitle: this.toTitle,
      openShop: this.openShop, closeShop: this.closeShop,
      picks: this.meta.map((m, i) => {
        const open = i < (st.unlocked || 1);
        return { num: String(i + 1), open, locked: !open, pick: this.pickFns[i], aria: open ? this.L('Chơi vùng ', 'Play land ') + (i + 1) + ': ' + this.nm(m) : this.L('Vùng ' + (i + 1) + ' đang khoá — hãy qua vùng ' + i + ' trước', 'Land ' + (i + 1) + ' is locked — clear land ' + i + ' first') };
      }),
      leftDown: this.leftDown, leftUp: this.leftUp, rightDown: this.rightDown, rightUp: this.rightUp,
      jumpDown: this.jumpDown, jumpUp: this.jumpUp,
      hearts,
      levelNum: String(li + 1),
      levelName: this.nm(m),
      levelDesc: this.L(m.desc, m.descEn),
      levelLabel: this.L('Vùng ', 'Land ') + (li + 1) + ' · ' + this.nm(m),
      monsters: m.monsters.map((x) => ({ img: (st.spr || {})[x.sprite] || '', name: this.nm(x), loss: this.L('mất ' + x.dmg, '−' + x.dmg.replace('tim', 'heart')), dmg: x.dmg, danger: !!x.danger, normal: !x.danger })),
      nextNum: String(Math.min(this.meta.length, li + 2)),
      nextName: this.nm(nx),
      scoreText: String(st.score).padStart(5, '0'),
      yuzuText: String(st.yuzu),
      powerText: st.power || '',
      hasPower: !!st.power, dnMsg: st.dnMsg || '', hasDnMsg: !!st.dnMsg && st.screen === 'play',
      isTitle: st.screen === 'title',
      isIntro: st.screen === 'intro',
      isWin: st.screen === 'win',
      isEnd: st.screen === 'end',
      isOver: st.screen === 'over',
      isShop: st.screen === 'shop',
      ...this.evVals(),
      ...this.bdayVals(),
      capyDay: this.eventKey() === 'bday' && this.isCapyDay(), showFw: (this.eventKey() === 'bday' && this.isCapyDay()) || this.eventKey() === 'tet', crownGift: !!st.crownGift && st.screen === 'home', closeCrown: this.closeCrown, crownSrc: (st.spr || {}).evCrown || '',
      crownTitle: this.L('Chúc mừng sinh nhật Capy!', 'Happy birthday, Capy!'),
      crownText: this.L('Hôm nay là đúng ngày sinh nhật Capy. Bạn nhận được Vương miện sinh nhật, và nến được nhân đôi cả ngày!', "It's Capy's real birthday today. You got the Birthday crown, and candles are doubled all day!"),
      crownOk: this.L('Tuyệt quá!', 'Yay!'),
      ...(() => {
        const ws2 = this.wornSprites(), spr2 = st.spr || {};
        const evHat = { tet: 'tetHat', halloween: 'witchHat', xmas: 'santaHat', bday: 'partyHat', patin: 'helmet', sleep: 'nightcap', choco: 'sweetHat' }[this.eventKey()];
        const head = ws2.head || (evHat ? this.wearItems.find((x) => x.id === evHat) : null);
        const ft = ws2.feet;
        return { hmHasAura: !!ws2.aura, hmHasFeet: !!ft, hmFeet0: ft ? this.shoeUrl(ft.shoe, this.itemColor(ft), 'capy0') : '', hmFeet1: ft ? this.shoeUrl(ft.shoe, this.itemColor(ft), 'capy1') : '', hmHasHead: !!head, hmHead: head ? spr2[head.spr] || '' : '', hmHeadCls: head ? 'pv-' + head.id : '',
          hmHasBody: !!ws2.body, hmBody: ws2.body ? spr2[ws2.body.spr + '0'] || '' : '', hmHasFace: !!ws2.face, hmFace: ws2.face ? spr2[ws2.face.ov] || '' : '', hmHasBag: !!ws2.bag, hmBag: ws2.bag ? spr2[ws2.bag.ov] || '' : '' };
      })(),
      themeCls: this.eventKey() ? 'ev-theme-' + this.eventKey() : '', rootTheme: this.eventKey() ? 'ev-root-' + this.eventKey() : '', mergeTheme: this.eventKey() ? 'ev-merge-' + this.eventKey() : '',
      homeMush: this.eventKey() === 'xmas' ? (st.spr || {}).pine || '' : (st.spr || {}).mush || '', homeShroom: this.eventKey() === 'xmas' ? (st.spr || {}).evTree || '' : (st.spr || {}).shroom || '',
      evNight: ['tet', 'trungthu', 'halloween', 'xmas', 'sleep'].indexOf(this.eventKey()) >= 0, evSleep: this.eventKey() === 'sleep', evChoco: this.eventKey() === 'choco', evTT: this.eventKey() === 'trungthu', evHal: this.eventKey() === 'halloween', evXmas: this.eventKey() === 'xmas', evBday: this.eventKey() === 'bday', evPatin: this.eventKey() === 'patin',
      souvOpen: !!st.souvOpen && st.screen === 'home', openSouv: this.openSouv, closeSouv: this.closeSouv,
      souvBtn: this.L('Lưu niệm', 'Souvenirs'), souvTitle: this.L('Cửa hàng lưu niệm', 'Souvenir shop'),
      souvInfo: this.L('Chỉ mở trong lễ hội. Đồ mua ở đây là của bạn mãi mãi, kể cả khi hết lễ.', 'Open only during festivals. What you buy here is yours forever.'),
      souvList: this.souvItems().map((it) => {
        if (!this.svFns[it.id]) this.svFns[it.id] = () => this.buySouv(it.id);
        const sm = st.shopMsg, canBuy = !it.owned && (st.candles || 0) >= it.price;
        return { icon: it.iconUrl || (st.spr || {})[it.icon] || '', name: it.name, desc: it.desc, owned: it.owned, canBuy, short: !it.owned && !canBuy, buy: this.svFns[it.id],
          label: this.L('Mua · ', 'Buy · ') + it.price + ' ' + this.tokName(), aria: this.L('Mua ', 'Buy ') + it.name + ': ' + it.price + ' ' + this.tokName(), ownedLabel: this.L('Đã có ✓', 'Owned ✓'),
          showMsg: !!(sm && sm.id === 'sv-' + it.id), msg: sm && sm.id === 'sv-' + it.id ? sm.text : '' };
      }),
      codeOpen: !!st.codeOpen && st.screen === 'home', openCode: this.openCode, closeCode: this.closeCode, setCodeInput: this.setCodeInput, onCodeInput: this.onCodeInput, onCodeKey: this.onCodeKey, redeemCode: this.redeemCode,
      codeMsg: st.codeMsg || '', codeErr: !!st.codeMsg && !st.codeOk, codeGood: !!st.codeMsg && !!st.codeOk,
      codeBtn: this.L('Mã code', 'Code'), codeTitle: this.L('Nhập mã code bí mật', 'Enter a secret code'), codeHint: this.L('Mã code tặng kim cương và quà đặc biệt. Mỗi mã dùng 1 lần.', 'Codes give diamonds and special gifts. Each code works once.'),
      codeGo: this.L('Nhận quà', 'Redeem'), codeClose: this.L('Đóng', 'Close'), codePh: this.L('Gõ mã ở đây…', 'Type the code here…'),
      bdayWinText: this.L('+' + 10 * this.candleMul() + ' ' + this.tokName() + ' · Đang có ' + (st.candles || 0), '+' + 10 * this.candleMul() + ' ' + this.tokName() + ' · You have ' + (st.candles || 0)),
      spr: st.spr || {}, hasSpr: !!st.spr,
      isMode: st.screen === 'mode',
      isHome: st.screen === 'home', isGames: st.screen === 'games',
      ...this.mVals(),
      isMenu: st.screen === 'mode' || st.screen === 'home' || st.screen === 'games' || st.screen === 'lang' || st.screen === 'auth',
      isAuth: st.screen === 'auth', authMenu: st.screen === 'auth' && !st.authMode, authForm: st.screen === 'auth' && !!st.authMode,
      authIsCreate: st.authMode === 'create', authTitle: st.authMode === 'create' ? 'Tạo tài khoản mới' : 'Đăng nhập', authTitleEn: st.authMode === 'create' ? 'Create a new account' : 'Sign in',
      authGoLabel: st.authMode === 'create' ? 'Tạo · Create' : 'Đăng nhập · Sign in', authMsg: st.authMsg || '', hasAuthMsg: !!st.authMsg,
      authNote: st.authMode === 'create' ? 'Tên tối đa 16 ký tự, mật khẩu ít nhất 4 ký tự. Tài khoản được lưu trên trình duyệt của máy này. · Saved in this browser on this device.' : 'Nhập đúng tên và mật khẩu đã tạo trên máy này. · Use the name and password you made on this device.',
      setAuthName: this.setAuthName, setAuthPw: this.setAuthPw, onAuthName: this.onAuthName, onAuthPw: this.onAuthPw, onAuthKey: this.onAuthKey, authPwAuto: st.authMode === 'create' ? 'new-password' : 'current-password',
      openLogin: this.openLogin, openCreate: this.openCreate, authBack: this.authBack, authGo: this.authGo,
      welcome: st.welcome || '', hasWelcome: !!st.welcome && st.screen === 'lang',
      logout: this.logout, hasAccount: !!this.account, accLabel: this.L('Tài khoản: ', 'Account: ') + (this.account || ''), logoutLabel: this.L('Đăng xuất', 'Sign out'),
      isLang: st.screen === 'lang', isVi: st.lang !== 'en', isEn: st.lang === 'en', pickVi: this.pickVi, pickEn: this.pickEn,
      openCapy: this.openCapy, openGames: this.openGames, backHome: this.backHome,
      modeClass: 'mode-' + (st.mode || 'desktop'),
      modeName: st.mode === 'mobile' ? this.L('Điện thoại / iPad', 'Phone / iPad') : this.L('Máy tính', 'Computer'),
      pickDesktop: this.pickDesktop, pickMobile: this.pickMobile, openMode: this.openMode,
      setStick: this.setStick, setKnob: this.setKnob, stickDown: this.stickDown, stickMove: this.stickMove, stickUp: this.stickUp,
      showTouch: st.mode === 'mobile' && st.screen === 'play',
      showShopBtn: st.screen !== 'shop',
      showCorner: st.screen !== 'shop' && st.screen !== 'settings' && st.screen !== 'mode' && st.screen !== 'home' && st.screen !== 'games' && st.screen !== 'lang' && st.screen !== 'auth',
      isSettings: st.screen === 'settings',
      isDesktop: st.mode !== 'mobile', isDesktopNot: st.mode === 'mobile',
      musicOn: !!st.musicOn, musicOff: !st.musicOn, musicOnNot: !st.musicOn,
      sfxOn: st.sfxOn !== false, sfxOnNot: st.sfxOn === false,
      trackText: st.musicOn ? this.L('Đang phát: ', 'Now playing: ') + this.nm(this.tracks[st.track || 0]) : this.L('Nhạc đang tắt.', 'Music is off.'),
      pickTrack: !!st.pickTrack, notPickTrack: !st.pickTrack, openTracks: this.openTracks, closeTracks: this.closeTracks,
      trackList: this.visibleTracks().map((i) => this.tracks[i]).map((t, j) => { const i = this.visibleTracks()[j]; return ({ name: this.nm(t), mood: this.L(t.mood, t.moodEn), pick: this.trackPicks[i], current: !!st.musicOn && st.track === i, other: !(st.musicOn && st.track === i) }); }),
      openSettings: this.openSettings, uiSound: this.uiSound, goHome: this.goHome, toggleMusic: this.toggleMusic, randomTrack: this.randomTrack, toggleSfx: this.toggleSfx,
      useDesktop: this.useDesktop, useMobile: this.useMobile,
      shopNote: this.shopFrom === 'play' ? this.L('Game đang tạm dừng — đồ mua sẽ dùng ngay khi bạn quay lại chơi.', 'Game paused — items are used as soon as you resume.') : this.L('Đồ mua sẽ được dùng ngay khi bạn vào vùng.', 'Items are used as soon as you enter a land.'),
      walletText: String(st.wallet || 0),
      boostsText: (() => {
        const b = st.boosts || {};
        const names = this.shopItems.filter((it) => b[it.id]).map((it) => this.nm(it));
        return names.length ? this.L(' · Mang theo: ', ' · Bringing: ') + names.join(', ') : '';
      })(),
      shop: this.shopItems.map((it) => {
        const owned = it.id !== 'heart' && !!(st.boosts || {})[it.id];
        const full = it.id === 'heart' && this.heartRoom() <= 0;
        const canBuy = !owned && !full && (st.wallet || 0) >= it.price;
        const sm = st.shopMsg;
        return { icon: (st.spr || {})[it.icon] || '', name: this.nm(it), desc: this.L(it.desc, it.descEn), price: String(it.price), aria: this.L('Mua ', 'Buy ') + this.nm(it) + ': ' + it.price + ' yuzu', buyLabel: this.L('Mua · ', 'Buy · ') + it.price + ' yuzu', fullLabel: this.L('Đầy tim · ', 'Hearts full · ') + it.price + ' yuzu', buy: this.buyFns[it.id], owned, canBuy, full, short: !owned && !full && !canBuy, showMsg: !!(sm && sm.id === it.id), msg: sm && sm.id === it.id ? sm.text : '' };
      })
    };
  }
}
// methods kept in topic modules (src/game/*.js), attached as if they were written in the class body
const MIXINS = [AccountMethods, SoundMethods, StorageMethods, I18nMethods, EventMethods, OnlineMethods, MergeMethods, ShopMethods];
for (const M of MIXINS) for (const k of Object.getOwnPropertyNames(M.prototype)) if (k !== 'constructor') Object.defineProperty(Component.prototype, k, Object.getOwnPropertyDescriptor(M.prototype, k));
export { Component };
