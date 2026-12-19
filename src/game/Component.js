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
import { installStudio } from './studio.js';
import { installTycoon } from './tycoon.js';
import { installShop, ShopMethods } from './shop.js';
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

    // ---------- palette ----------
    const C = {
      O: '#3b2a52', BR: '#c98b5b', BRD: '#9a6440', BL: '#f0c79a', PK: '#ff9bb8', PKD: '#ff7aa2',
      YL: '#ffe27a', OR: '#ffad42', ORD: '#e0852b', MI: '#a6e8b0', MIL: '#d4f7d8', MID: '#7fd696', GR: '#5cbf74',
      LV: '#c9b6ff', LVL: '#e8deff', LVD: '#9b84e8', SKY: '#bfe6ff', BLU: '#7fc8f0', CR: '#fff3e0', WH: '#ffffff'
    };
    const hex = (s) => parseInt(s.slice(1), 16);

    // ---------- the 5 lands ----------
    const LANDS = [
      { sky: ['#ffd6ec', '#ffdff0', '#ffe8f3', '#f6e9ff', '#e9ecff', '#ddf1ff'], sun: ['#fff3d1', '#fffaf0'], cloudA: 0.9, hills: '#e6dbff',
        caps: ['#ffc4dc', '#c8ecff', '#d7f5d0', '#e7d9ff', '#ffd9b8'], stem: ['#fff6ea', '#f0e0cf'], bush: ['#bdeec8', '#d8f7de'],
        soil: ['#f7cfe0', '#e9a9c6', '#fff0f6'], grass: ['#a6e8b0', '#d4f7d8', '#7fd696'], block: ['#c9b6ff', '#e8deff', '#9b84e8'], flies: 16, liquid: null },
      { sky: ['#bfe3ff', '#cbe9ff', '#d8eeff', '#e6f2ff', '#f3eeff', '#ffe8f4'], sun: ['#fff6c9', '#ffffff'], cloudA: 1, hills: '#f4f8ff',
        caps: ['#ffd1e8', '#d1e8ff', '#fff0b3', '#e0d1ff', '#ffd1e8'], stem: ['#ffffff', '#e2eafa'], bush: ['#ffffff', '#eef3ff'],
        soil: ['#ffffff', '#dfe9fb', '#f2f6ff'], grass: ['#ffc4dc', '#ffe3ef', '#ff9bb8'], block: ['#bfe6ff', '#e6f5ff', '#7fc8f0'], flies: 8, liquid: null },
      { sky: ['#d4fbf2', '#dcf8f5', '#e3f4f8', '#e6eefc', '#e9e8ff', '#efe3ff'], sun: ['#eafffb', '#ffffff'], cloudA: 0.8, hills: '#c6eee7',
        caps: ['#bff3ff', '#d8ccff', '#b8f0dc', '#ffd6ec', '#c6e2ff'], stem: ['#f0fbff', '#d6ecf5'], bush: ['#a8e6df', '#cdf5ee'],
        soil: ['#cfe7ff', '#a9cdf5', '#eef6ff'], grass: ['#9fe8d8', '#d2fff4', '#6fd0bb'], block: ['#a8e6ff', '#e0f7ff', '#6fbde6'], flies: 12, liquid: ['#7fc8f0', '#bfe6ff'] },
      { sky: ['#3f3366', '#483a74', '#524283', '#5d4b91', '#69559f', '#7660ad'], sun: ['#fff3c4', '#fffbe6'], cloudA: 0.15, hills: '#5a4a86',
        caps: ['#ffe27a', '#a6e8b0', '#ff9bb8', '#bfe6ff', '#ffe27a'], stem: ['#d8cfe6', '#b4a8cc'], bush: ['#4d3f7a', '#6b5a9e'],
        soil: ['#8d7cbd', '#7462a8', '#a99be0'], grass: ['#b8f2c4', '#e0ffe6', '#86d69a'], block: ['#a99be0', '#cfc4f5', '#7c6bb8'], flies: 30, liquid: null },
      { sky: ['#ffd9e4', '#ffe9d3', '#fff8cf', '#e2fbd6', '#d6f0ff', '#e6dbff'], sun: ['#fffbe0', '#ffffff'], cloudA: 0.9, hills: '#f6dcff',
        caps: ['#ffb3c8', '#ffd59e', '#fff1a1', '#b9f0c0', '#b8dcff'], stem: ['#fff6ea', '#f0e0cf'], bush: ['#ffd6e8', '#ffeaf3'],
        soil: ['#ffe6cc', '#f5c9a0', '#fff5e8'], grass: ['#ff9bb8', '#ffd1e0', '#ff7aa2'], block: ['#ffd36e', '#fff0b8', '#f0ae3c'], flies: 16, liquid: ['#ff9bb8', '#ffd1e0'] }
    ];

    // monster types
    const ET = {
      slug: { walk: true, speed: 22, dmg: 0.5, stomp: true, flat: 'slugF', body: [14, 8, 1, 4], h: 12, fr: 3 },
      crab: { walk: true, speed: 44, dmg: 0.5, stomp: true, body: [14, 8, 1, 4], h: 12, fr: 7 },
      hedgehog: { walk: true, speed: 18, dmg: 1, stomp: false, body: [14, 8, 1, 3], h: 12, fr: 4 },
      golem: { walk: true, speed: 14, dmg: 1, stomp: true, hp: 2, body: [16, 16, 2, 3], h: 20, fr: 3 },
      bird: { fly: 'sway', dmg: 0.5, stomp: true, body: [10, 7, 3, 3], fr: 6 },
      bat: { fly: 'swoop', dmg: 0.5, stomp: true, body: [10, 6, 3, 2], fr: 8 },
      wisp: { fly: 'chase', dmg: 0.5, stomp: true, body: [8, 10, 2, 2], fr: 6 }
    };
    const ECHAR = { s: 'slug', c: 'crab', h: 'hedgehog', g: 'golem', b: 'bird', v: 'bat', w: 'wisp' };

    const cv = (scene, key, w, h, draw) => {
      if (scene.textures.exists(key)) return;
      const t = scene.textures.createCanvas(key, w, h);
      const c = t.getContext();
      const r = (x, y, ww, hh, col) => { c.fillStyle = col; c.fillRect(x, y, ww, hh); };
      const clr = (x, y, ww, hh) => c.clearRect(x, y, ww || 1, hh || 1);
      draw(r, clr, c);
      t.refresh();
    };
    const gfx = (scene, key, w, h, draw) => {
      if (scene.textures.exists(key)) return;
      const g = scene.make.graphics({ x: 0, y: 0, add: false });
      draw(g);
      g.generateTexture(key, w, h);
      g.destroy();
    };

    const makeCommon = (s) => {
      // capybara frames (24x16, facing right)
      const capy = (legs, blink, tuck) => (r, clr) => {
        legs.forEach((x) => { r(x, tuck ? 11 : 12, 3, 4, C.O); r(x + 1, tuck ? 11 : 12, 1, 3, C.BR); });
        r(1, 5, 17, 9, C.O); r(13, 4, 11, 8, C.O); r(12, 3, 3, 2, C.O);
        r(2, 6, 15, 7, C.BR); r(14, 5, 9, 6, C.BR); r(13, 4, 1, 1, C.BRD);
        clr(1, 5); clr(1, 13); clr(23, 4); clr(23, 11); clr(12, 3);
        r(4, 10, 9, 3, C.BL);
        r(4, 7, 1, 1, C.BRD); r(8, 6, 1, 1, C.BRD); r(11, 8, 1, 1, C.BRD); r(6, 9, 1, 1, C.BRD);
        r(21, 6, 2, 4, C.BRD); r(22, 7, 1, 1, C.O);
        if (blink) r(18, 7, 2, 1, C.O); else r(18, 6, 1, 2, C.O);
        r(19, 9, 2, 1, C.PK);
        r(20, 10, 2, 1, C.O);
        r(15, 1, 5, 3, C.OR); clr(15, 1); clr(19, 1); r(16, 3, 3, 1, C.ORD); r(16, 1, 1, 1, C.YL);
        r(17, 0, 1, 1, C.O); r(18, 0, 2, 1, C.GR);
      };
      cv(s, 'capy0', 24, 16, capy([3, 7, 13, 17], false, false));
      cv(s, 'capyB', 24, 16, capy([3, 7, 13, 17], true, false));
      cv(s, 'capy1', 24, 16, capy([2, 8, 12, 18], false, false));
      cv(s, 'capy2', 24, 16, capy([4, 6, 14, 16], false, false));
      cv(s, 'capy3', 24, 16, capy([3, 15], false, true));

      // --- monsters ---
      const slug = (dx) => (r) => {
        r(7 + dx, 0, 1, 1, C.PKD); r(10 + dx, 0, 1, 1, C.PKD);
        r(7 + dx, 1, 1, 2, C.O); r(10 + dx, 1, 1, 2, C.O);
        r(4 + dx, 3, 8, 3, C.O); r(1, 5, 14, 7, C.O);
        r(5 + dx, 4, 6, 2, C.LV); r(2, 6, 12, 5, C.LV);
        r(5 + dx, 4, 2, 1, C.LVL); r(3, 6, 2, 1, C.LVL);
        r(2, 10, 12, 1, C.LVD);
        r(8 + dx, 6, 1, 2, C.O); r(11 + dx, 6, 1, 2, C.O);
        r(12, 8, 1, 1, C.PK);
      };
      cv(s, 'slug0', 16, 12, slug(0));
      cv(s, 'slug1', 16, 12, slug(1));
      cv(s, 'slugF', 16, 12, (r) => { r(1, 8, 14, 4, C.O); r(2, 9, 12, 2, C.LV); r(5, 9, 1, 1, C.O); r(9, 9, 1, 1, C.O); });

      const bird = (up) => (r) => {
        r(1, 5, 2, 2, C.PK);
        r(4, 3, 8, 1, C.O); r(3, 4, 10, 5, C.O); r(4, 9, 8, 1, C.O);
        r(4, 4, 8, 5, C.WH); r(5, 4, 3, 1, '#f3f7ff');
        r(10, 5, 1, 1, C.O); r(10, 7, 1, 1, C.PK);
        r(13, 5, 2, 2, C.YL); r(13, 6, 2, 1, C.ORD);
        if (up) { r(5, 0, 4, 4, C.O); r(6, 1, 2, 3, '#ffd1e8'); }
        else { r(5, 7, 5, 4, C.O); r(6, 8, 3, 2, '#ffd1e8'); }
      };
      cv(s, 'bird0', 16, 12, bird(true));
      cv(s, 'bird1', 16, 12, bird(false));

      const crab = (dx) => (r) => {
        r(0, 1, 4, 4, C.O); r(1, 2, 2, 2, '#7fd6c4'); r(12, 1, 4, 4, C.O); r(13, 2, 2, 2, '#7fd6c4');
        r(2, 5, 2, 2, C.O); r(12, 5, 2, 2, C.O);
        r(6, 3, 1, 3, C.O); r(9, 3, 1, 3, C.O);
        r(2, 6, 12, 5, C.O); r(3, 7, 10, 3, '#9fe8d8'); r(4, 7, 3, 1, C.WH); r(9, 8, 2, 1, '#d2fff4');
        r(3 + dx, 11, 1, 1, C.O); r(6 + dx, 11, 1, 1, C.O); r(9 + dx, 11, 1, 1, C.O); r(12 - dx, 11, 1, 1, C.O);
      };
      cv(s, 'crab0', 16, 12, crab(0));
      cv(s, 'crab1', 16, 12, crab(1));

      const bat = (up) => (r) => {
        if (up) { r(0, 1, 6, 3, C.O); r(1, 2, 4, 1, '#b8a6ff'); r(10, 1, 6, 3, C.O); r(11, 2, 4, 1, '#b8a6ff'); }
        else { r(0, 4, 6, 4, C.O); r(1, 5, 4, 2, '#b8a6ff'); r(10, 4, 6, 4, C.O); r(11, 5, 4, 2, '#b8a6ff'); }
        r(6, 1, 1, 1, C.O); r(9, 1, 1, 1, C.O);
        r(6, 2, 4, 6, C.O); r(7, 3, 2, 4, C.LVL);
        r(7, 4, 1, 1, C.PKD); r(8, 4, 1, 1, C.PKD);
      };
      cv(s, 'bat0', 16, 10, bat(true));
      cv(s, 'bat1', 16, 10, bat(false));

      const hedgehog = (dx) => (r) => {
        r(1, 1, 12, 5, C.O); r(3, 0, 1, 1, C.O); r(6, 0, 1, 1, C.O); r(9, 0, 1, 1, C.O);
        r(2, 2, 10, 4, C.PKD); r(3, 1, 1, 1, C.PKD); r(6, 1, 1, 1, C.PKD); r(9, 1, 1, 1, C.PKD);
        r(3, 0, 1, 1, C.WH); r(6, 0, 1, 1, C.WH); r(9, 0, 1, 1, C.WH); r(4, 3, 1, 1, '#ffd1e0'); r(8, 4, 1, 1, '#ffd1e0');
        r(1, 5, 14, 6, C.O); r(2, 6, 10, 4, C.BR); r(2, 6, 10, 1, C.PKD);
        r(11, 6, 3, 4, C.CR); r(12, 7, 1, 1, C.O); r(14, 8, 1, 1, C.O); r(12, 9, 1, 1, C.PK);
        r(3 + dx, 11, 2, 1, C.O); r(10 - dx, 11, 2, 1, C.O);
      };
      cv(s, 'hedgehog0', 16, 12, hedgehog(0));
      cv(s, 'hedgehog1', 16, 12, hedgehog(1));

      const wisp = (dx) => (r) => {
        r(4 + dx, 0, 2, 2, C.PKD); r(3, 2, 6, 2, C.PKD); r(2, 4, 8, 6, C.PKD); r(3, 10, 6, 2, C.PKD); r(4, 12, 4, 1, C.PKD);
        r(5 + dx, 2, 1, 1, C.PK); r(4, 4, 4, 6, C.YL); r(5, 3, 2, 1, C.YL); r(4, 10, 4, 1, C.YL);
        r(5, 7, 2, 2, C.WH);
        r(4, 6, 1, 2, C.O); r(7, 6, 1, 2, C.O);
      };
      cv(s, 'wisp0', 12, 14, wisp(0));
      cv(s, 'wisp1', 12, 14, wisp(2));

      const golem = (dx) => (r) => {
        r(0, 8, 3, 7, C.O); r(17, 8, 3, 7, C.O); r(1, 9, 1, 5, C.LVD); r(18, 9, 1, 5, C.LVD);
        r(4 + dx, 17, 4, 3, C.O); r(12 - dx, 17, 4, 3, C.O);
        r(2, 2, 16, 16, C.O); r(3, 3, 14, 14, C.LV);
        r(3, 3, 7, 1, C.LVL); r(3, 10, 14, 1, C.LVD); r(10, 3, 1, 7, C.LVD); r(7, 11, 1, 6, C.LVD);
        r(5, 5, 3, 3, C.O); r(12, 5, 3, 3, C.O); r(6, 6, 1, 1, C.PKD); r(13, 6, 1, 1, C.PKD);
        r(8, 13, 4, 1, C.O); r(4, 14, 2, 1, '#ffd1e0'); r(14, 14, 2, 1, '#ffd1e0');
      };
      cv(s, 'golem0', 20, 20, golem(0));
      cv(s, 'golem1', 20, 20, golem(1));

      // items
      cv(s, 'yuzu', 10, 10, (r) => {
        r(3, 1, 4, 1, C.ORD); r(2, 2, 6, 1, C.ORD); r(1, 3, 8, 5, C.ORD); r(2, 8, 6, 1, C.ORD); r(3, 9, 4, 1, C.ORD);
        r(3, 2, 4, 1, C.OR); r(2, 3, 6, 5, C.OR); r(3, 8, 4, 1, C.OR);
        r(3, 3, 2, 1, C.YL); r(3, 4, 1, 1, C.YL);
        r(4, 0, 1, 1, C.O); r(5, 0, 2, 1, C.GR);
      });
      cv(s, 'thorn', 16, 16, (r) => {
        [1, 6, 11].forEach((x) => { r(x + 2, 7, 1, 2, C.PKD); r(x + 1, 9, 3, 2, C.PKD); r(x, 11, 5, 2, C.PKD); r(x + 2, 7, 1, 1, C.WH); });
        r(0, 13, 16, 3, C.GR); r(0, 13, 16, 1, C.MI);
      });
      cv(s, 'mush', 16, 16, (r) => {
        r(5, 9, 6, 7, C.O); r(6, 9, 4, 7, C.CR);
        r(3, 2, 10, 1, C.O); r(1, 3, 14, 6, C.O);
        r(3, 3, 10, 1, C.PK); r(2, 4, 12, 4, C.PK);
        r(4, 4, 2, 2, C.WH); r(9, 5, 2, 1, C.WH); r(12, 4, 1, 1, C.WH); r(2, 7, 12, 1, C.PKD);
      });
      const flag = (col) => (r) => { r(1, 0, 1, 24, C.O); r(2, 1, 7, 2, col); r(2, 3, 5, 2, col); r(2, 5, 3, 1, col); r(0, 22, 3, 2, C.O); };
      cv(s, 'flagOff', 10, 24, flag(C.LV));
      cv(s, 'flagOn', 10, 24, flag(C.MID));
      cv(s, 'spark', 3, 3, (r) => { r(1, 0, 1, 3, C.YL); r(0, 1, 3, 1, C.YL); r(1, 1, 1, 1, C.WH); });
      cv(s, 'heart', 7, 6, (r) => { r(1, 0, 2, 1, C.PKD); r(4, 0, 2, 1, C.PKD); r(0, 1, 7, 2, C.PKD); r(1, 3, 5, 1, C.PKD); r(2, 4, 3, 1, C.PKD); r(3, 5, 1, 1, C.PKD); r(1, 1, 1, 1, C.WH); });
      cv(s, 'flower', 5, 7, (r, clr) => { r(2, 3, 1, 4, C.GR); r(3, 5, 1, 1, C.GR); r(1, 0, 3, 3, C.PKD); clr(1, 0); clr(3, 0); clr(1, 2); clr(3, 2); r(0, 1, 5, 1, C.PKD); r(2, 1, 1, 1, C.YL); });
      cv(s, 'flower2', 5, 7, (r, clr) => { r(2, 3, 1, 4, C.GR); r(1, 5, 1, 1, C.GR); r(1, 0, 3, 3, C.LVD); clr(1, 0); clr(3, 0); clr(1, 2); clr(3, 2); r(0, 1, 5, 1, C.LVD); r(2, 1, 1, 1, C.WH); });
      cv(s, 'shroom', 7, 7, (r) => { r(2, 4, 3, 3, C.CR); r(1, 0, 5, 1, C.LVD); r(0, 1, 7, 3, C.LVD); r(2, 1, 1, 1, C.WH); r(4, 2, 1, 1, C.WH); });
      cv(s, 'spring', 56, 36, (r) => {
        r(4, 20, 48, 10, C.BLU); r(6, 20, 44, 3, C.SKY); r(12, 24, 6, 1, C.WH); r(30, 26, 8, 1, C.WH); r(22, 21, 4, 1, C.WH);
        [[0, 22, 9, 8], [6, 28, 11, 8], [16, 30, 12, 6], [28, 30, 12, 6], [39, 28, 11, 8], [47, 22, 9, 8]].forEach((b) => {
          r(b[0], b[1], b[2], b[3], C.O); r(b[0] + 1, b[1] + 1, b[2] - 2, b[3] - 2, C.LV); r(b[0] + 1, b[1] + 1, b[2] - 2, 1, C.LVL);
        });
        r(2, 17, 3, 3, C.PKD); r(3, 18, 1, 1, C.YL); r(51, 16, 3, 3, C.PKD); r(52, 17, 1, 1, C.YL);
        r(3, 20, 1, 2, C.GR); r(52, 19, 1, 3, C.GR);
      });
      const boxBase = (fill, hi, sh) => (r) => {
        r(0, 0, 16, 16, C.O); r(1, 1, 14, 14, fill);
        r(1, 1, 14, 1, hi); r(1, 1, 1, 14, hi); r(1, 14, 14, 1, sh); r(14, 1, 1, 14, sh);
        r(2, 2, 1, 1, C.O); r(13, 2, 1, 1, C.O); r(2, 13, 1, 1, C.O); r(13, 13, 1, 1, C.O);
      };
      cv(s, 'qbox', 16, 16, (r) => {
        boxBase(C.YL, '#fff6c2', '#f2b84b')(r);
        r(6, 3, 4, 1, C.O); r(5, 4, 2, 1, C.O); r(9, 4, 2, 2, C.O); r(8, 6, 2, 1, C.O); r(7, 7, 2, 2, C.O); r(7, 10, 2, 2, C.O);
      });
      cv(s, 'qused', 16, 16, boxBase('#d8cfe6', '#ece6f5', '#b4a8cc'));
      const shroomP = (cap, spot) => (r) => {
        r(2, 0, 8, 1, C.O); r(1, 1, 10, 1, C.O); r(0, 2, 12, 5, C.O);
        r(2, 1, 8, 1, cap); r(1, 2, 10, 4, cap);
        r(3, 2, 2, 2, spot); r(8, 3, 2, 1, spot); r(6, 1, 1, 1, spot);
        r(3, 7, 6, 5, C.O); r(4, 7, 4, 4, C.CR);
        r(4, 8, 1, 2, C.O); r(7, 8, 1, 2, C.O);
      };
      cv(s, 'pGrow', 12, 12, shroomP('#ffc23d', C.WH));
      cv(s, 'pShrink', 12, 12, shroomP(C.LVD, C.LVL));
      cv(s, 'pStar', 11, 11, (r) => {
        const rows = [[5, 0, 1], [5, 1, 1], [4, 2, 3], [0, 3, 11], [1, 4, 9], [2, 5, 7], [2, 6, 7], [1, 7, 4], [6, 7, 4], [1, 8, 3], [7, 8, 3], [0, 9, 2], [9, 9, 2]];
        rows.forEach((q) => r(q[0], q[1], q[2], 1, C.YL));
        r(5, 1, 1, 2, C.WH); r(1, 3, 3, 1, C.WH);
        r(4, 4, 1, 2, C.O); r(6, 4, 1, 2, C.O); r(2, 6, 1, 1, C.PK); r(8, 6, 1, 1, C.PK);
      });
      cv(s, 'pStar2', 11, 11, (r) => {
        const rows = [[5, 0, 1], [5, 1, 1], [4, 2, 3], [0, 3, 11], [1, 4, 9], [2, 5, 7], [2, 6, 7], [1, 7, 4], [6, 7, 4], [1, 8, 3], [7, 8, 3], [0, 9, 2], [9, 9, 2]];
        const cols = [C.PKD, C.PKD, C.PK, C.OR, C.YL, C.YL, C.MI, C.SKY, C.SKY, C.LV];
        rows.forEach((q) => r(q[0], q[1], q[2], 1, cols[q[1]]));
        r(5, 1, 1, 2, C.WH); r(1, 3, 3, 1, C.WH);
        r(4, 4, 1, 2, C.O); r(6, 4, 1, 2, C.O);
      });
      cv(s, 'pDouble', 14, 10, (r) => {
        const yz = (x, y) => {
          r(x + 1, y + 1, 4, 1, C.ORD); r(x, y + 2, 6, 4, C.ORD); r(x + 1, y + 6, 4, 1, C.ORD);
          r(x + 1, y + 2, 4, 4, C.OR); r(x + 1, y + 2, 1, 1, C.YL); r(x + 2, y, 2, 1, C.GR);
        };
        yz(0, 3); yz(7, 0);
        r(7, 8, 1, 1, C.O); r(9, 8, 1, 1, C.O); r(8, 9, 1, 1, C.O); r(7, 9, 1, 1, C.O); r(9, 9, 1, 1, C.O);
        r(11, 8, 2, 1, C.O); r(12, 9, 1, 1, C.O); r(11, 9, 1, 1, C.O);
      });
      cv(s, 'pBow', 12, 12, (r) => {
        r(5, 0, 2, 1, C.BRD); r(7, 1, 1, 1, C.BRD); r(8, 2, 1, 2, C.BRD); r(9, 4, 1, 4, C.BRD); r(8, 8, 1, 2, C.BRD); r(7, 10, 1, 1, C.BRD); r(5, 11, 2, 1, C.BRD);
        r(5, 1, 1, 10, C.WH);
        r(0, 5, 10, 1, C.O); r(10, 4, 1, 3, C.O); r(11, 5, 1, 1, C.O);
        r(0, 4, 2, 1, C.PK); r(0, 6, 2, 1, C.PK);
      });
      cv(s, 'arrow', 9, 3, (r) => {
        r(0, 1, 7, 1, C.BRD); r(7, 0, 1, 3, C.O); r(8, 1, 1, 1, C.O);
        r(0, 0, 2, 1, C.PK); r(0, 2, 2, 1, C.PK);
      });
      cv(s, 'wing', 10, 8, (r) => {
        r(2, 0, 7, 1, C.O); r(1, 1, 9, 3, C.O); r(0, 4, 7, 2, C.O); r(1, 6, 4, 1, C.O);
        r(2, 1, 7, 2, C.WH); r(1, 3, 6, 2, C.WH); r(2, 5, 3, 1, C.WH);
        r(7, 2, 2, 1, C.PK); r(3, 3, 3, 1, C.LVL);
      });
      const O_ = '#3b2a52';
      cv(s, 'flyXmas', 40, 16, (r) => {
        r(0, 3, 4, 9, O_); r(1, 4, 2, 7, '#e8475a');
        r(1, 6, 20, 6, O_); r(2, 7, 18, 4, '#e8475a'); r(2, 7, 18, 1, '#ffd36e'); r(4, 9, 3, 1, '#fff8ec'); r(12, 9, 3, 1, '#fff8ec');
        r(5, 12, 1, 1, O_); r(15, 12, 1, 1, O_); r(1, 13, 22, 1, '#c9a24a'); r(22, 11, 1, 2, '#c9a24a'); r(23, 10, 1, 1, '#c9a24a');
        r(21, 8, 5, 1, '#9a6440');
        r(25, 7, 10, 4, O_); r(26, 8, 8, 2, '#b07a4a'); r(24, 7, 1, 1, '#fff8ec');
        r(26, 11, 1, 3, O_); r(28, 11, 1, 2, O_); r(31, 11, 1, 3, O_); r(33, 11, 1, 2, O_);
        r(33, 4, 3, 4, O_); r(34, 5, 1, 3, '#b07a4a');
        r(34, 2, 5, 3, O_); r(35, 3, 3, 1, '#b07a4a'); r(36, 3, 1, 1, '#2b2340'); r(39, 3, 1, 1, '#e8475a');
        r(34, 0, 1, 2, '#9a6440'); r(33, 0, 1, 1, '#9a6440'); r(36, 0, 1, 2, '#9a6440'); r(37, 0, 1, 1, '#9a6440');
        r(30, 7, 2, 1, '#ffd36e');
      });
      cv(s, 'flyBroom', 34, 8, (r) => {
        r(12, 2, 21, 1, O_); r(12, 5, 21, 1, O_); r(12, 3, 21, 2, '#9a6440'); r(33, 2, 1, 4, O_); r(14, 3, 18, 1, '#b07a4a');
        r(0, 0, 12, 8, O_); r(1, 1, 10, 6, '#ffd36e'); r(1, 2, 10, 1, '#e0a82b'); r(1, 5, 10, 1, '#e0a82b');
        r(10, 1, 3, 6, O_); r(11, 2, 1, 4, '#6b4fa0');
      });
      cv(s, 'flyPatin', 24, 20, (r) => {
        [2, 12].forEach((x) => {
          r(x - 2, 10, 3, 1, O_); r(x - 2, 11, 5, 4, O_); r(x - 1, 11, 2, 1, '#ffffff'); r(x - 1, 12, 3, 1, '#ffffff'); r(x - 1, 13, 4, 1, '#ffffff'); r(x, 14, 2, 1, '#cfe9ff');
          r(x, 14, 9, 4, O_); r(x + 1, 15, 7, 2, '#ff7aa2'); r(x + 1, 15, 7, 1, '#ffb3c8');
          r(x + 1, 18, 2, 2, O_); r(x + 6, 18, 2, 2, O_); r(x + 1, 18, 1, 1, '#ffd36e'); r(x + 6, 18, 1, 1, '#ffd36e');
        });
      });
      cv(s, 'flyKoi', 34, 12, (r) => {
        r(9, 2, 19, 8, O_); r(7, 3, 23, 6, O_); r(30, 4, 2, 4, O_);
        r(10, 3, 17, 6, '#ff8a3d'); r(8, 4, 21, 4, '#ff8a3d'); r(30, 5, 1, 2, '#ff8a3d');
        r(12, 7, 14, 1, '#fff8ec'); r(14, 3, 4, 2, '#fff8ec'); r(22, 4, 3, 2, '#e8475a'); r(27, 4, 1, 1, '#2b2340');
        r(16, 0, 6, 2, O_); r(17, 1, 4, 1, '#e8475a');
        r(0, 0, 3, 4, O_); r(0, 8, 3, 4, O_); r(2, 3, 6, 6, O_); r(1, 1, 1, 2, '#e8475a'); r(1, 9, 1, 2, '#e8475a'); r(3, 4, 4, 4, '#e8475a');
        r(31, 8, 2, 1, '#c9a24a');
      });
      cv(s, 'flyMoon', 30, 12, (r) => {
        r(0, 0, 3, 3, O_); r(27, 0, 3, 3, O_); r(1, 2, 4, 4, O_); r(25, 2, 4, 4, O_); r(3, 5, 24, 5, O_); r(6, 10, 18, 2, O_);
        r(1, 1, 1, 1, '#ffd36e'); r(28, 1, 1, 1, '#ffd36e'); r(2, 3, 2, 3, '#ffd36e'); r(26, 3, 2, 3, '#ffd36e'); r(4, 6, 22, 3, '#ffd36e'); r(7, 9, 16, 2, '#ffd36e');
        r(7, 10, 16, 1, '#e0a82b'); r(10, 7, 2, 1, '#e0a82b'); r(18, 8, 2, 1, '#e0a82b'); r(5, 6, 3, 1, '#fff6c2');
      });
      cv(s, 'flyCookie', 28, 10, (r) => {
        r(2, 0, 24, 10, O_); r(0, 2, 28, 6, O_); r(2, 1, 24, 8, '#d9a066'); r(1, 3, 26, 4, '#d9a066'); r(3, 1, 22, 1, '#f0c48a');
        [[5, 3], [10, 6], [15, 3], [20, 5], [24, 3], [8, 4]].forEach((q) => r(q[0], q[1], 2, 2, '#5a3418'));
        r(4, 7, 3, 1, '#ff9bb8'); r(12, 7, 4, 1, '#ff9bb8'); r(19, 7, 3, 1, '#ff9bb8');
      });
      cv(s, 'flyPillow', 28, 11, (r) => {
        r(1, 1, 26, 9, O_); r(0, 2, 28, 7, O_); r(1, 2, 26, 7, '#f4efff'); r(2, 2, 24, 1, '#ffffff'); r(1, 8, 26, 1, '#c9b6ff');
        r(6, 4, 1, 1, '#ffd36e'); r(20, 6, 1, 1, '#ffd36e'); r(13, 3, 1, 1, '#b48cff'); r(16, 6, 1, 1, '#8fd0ff');
        r(0, 0, 2, 2, '#ffd36e'); r(26, 0, 2, 2, '#ffd36e'); r(0, 9, 2, 2, '#ffd36e'); r(26, 9, 2, 2, '#ffd36e');
      });
      cv(s, 'flyBalloon', 20, 22, (r) => {
        const ln = (x0, y0, x1, y1) => { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)); for (let i = 0; i <= n; i++) r(Math.round(x0 + (x1 - x0) * i / n), Math.round(y0 + (y1 - y0) * i / n), 1, 1, O_); };
        ln(3, 12, 10, 21); ln(10, 8, 10, 21); ln(17, 12, 10, 21);
        const b = (x, y, col) => { r(x + 1, y, 4, 1, O_); r(x, y + 1, 6, 5, O_); r(x + 1, y + 6, 4, 1, O_); r(x + 1, y + 1, 4, 5, col); r(x + 2, y + 2, 1, 1, '#ffffff'); r(x + 2, y + 7, 2, 1, O_); };
        b(0, 4, '#ff9bb8'); b(14, 4, '#ffd36e'); b(7, 0, '#8fd0ff');
      });
      // shop icons: the same art, padded so wide things do not overflow the icon box
      ['flyXmas', 'flyBroom', 'flyPatin', 'flyKoi', 'flyMoon', 'flyBalloon', 'flyPillow', 'flyCookie'].forEach((k) => {
        const src = s.textures.get(k).getSourceImage(), w = src.width, h = src.height, H = Math.max(h, Math.ceil(w / 1.4));
        cv(s, k + 'I', w, H, (r, clr, c) => c.drawImage(src, 0, (H - h) >> 1));
      });
      cv(s, 'pWings', 14, 10, (r) => {
        r(1, 1, 4, 1, C.O); r(0, 2, 6, 5, C.O); r(1, 7, 3, 1, C.O);
        r(9, 1, 4, 1, C.O); r(8, 2, 6, 5, C.O); r(10, 7, 3, 1, C.O);
        r(1, 2, 4, 4, C.WH); r(9, 2, 4, 4, C.WH); r(1, 2, 2, 1, C.PK); r(11, 2, 2, 1, C.PK);
        r(2, 4, 2, 1, C.LVL); r(10, 4, 2, 1, C.LVL);
        r(6, 3, 2, 3, C.PKD); r(6, 3, 2, 1, C.WH);
      });

      // holiday art
      const EP = { Z: '#c9a24a', z: '#a8832f', n: '#3a4a8a', x: '#c8c3d6', w: '#e3e3ef', q: '#ff9bb8', Q: '#e0668e', u: '#8fd0ff', c: '#fff8ec', m: '#a6e8b0', v: '#c9b6ff', O: '#3b2a52', R: '#e8475a', r: '#ff8a8a', Y: '#ffd36e', y: '#e0a82b', W: '#ffffff', G: '#4fae66', g: '#a6e8b0', B: '#9a6440', b: '#d9a066', P: '#6b4fa0', p: '#b48cff', K: '#ffad42', k: '#e0852b', S: '#9fd8ff', N: '#2b2340' };
      const grid = (key, rows) => {
        const w = Math.max(...rows.map((q) => q.length));
        cv(s, key, w, rows.length, (r) => rows.forEach((row, y) => { for (let x = 0; x < row.length; x++) { const c = EP[row[x]]; if (c) r(x, y, 1, 1, c); } }));
      };
      grid('evLixi', ['OOOOOOOO', 'ORRRRRRO', 'ORrRRRRO', 'ORRRRRRO', 'OYYYYYYO', 'ORRYYRRO', 'ORRYYRRO', 'ORRRRRRO', 'ORRRRRRO', 'OOOOOOOO']);
      grid('evMai', ['..Y.Y..', '.YYYYY.', 'YYYBYYY', '.YYYYY.', '..Y.Y..']);
      grid('evLantern', ['...OO...', '...YY...', '.OOOOOO.', 'ORRRRRRO', 'ORrRRRRO', 'ORrRRRRO', 'ORRRRRRO', 'ORRRRRRO', '.OOOOOO.', '...YY...', '...Y.Y..', '..Y...Y.']);
      grid('evStarLantern', ['.....O.....', '....OYO....', '....OYO....', 'OOOOOYOOOOO', 'OYYYYrYYYYO', '.OYYYYYYYO.', '..OYYYYYO..', '.OYYYOYYYO.', 'OYYO...OYYO', 'OOO.....OOO', '.....B.....', '.....B.....', '.....B.....']);
      grid('evMooncake', ['..OOOOOO..', '.ObbbbbbO.', 'ObbBbbBbbO', 'ObBbbbbBbO', 'ObbbYYbbbO', 'ObBbbbbBbO', 'ObbBbbBbbO', '.ObbbbbbO.', '..OOOOOO..']);
      grid('evPumpkin', ['.....GG....', '....OGO....', '.OOOOOOOOO.', 'OKKkKKKkKKO', 'OKNNKKKNNKO', 'OKKkKKKkKKO', 'OKNKNKNKNKO', 'OKKNNNNNKKO', 'OKKkKKKkKKO', '.OOOOOOOOO.']);
      grid('evCandy', ['O..OOOOO..O', 'OOOpWpWpOOO', 'OpOpWpWpOpO', 'OOOpWpWpOOO', 'O..OOOOO..O']);
      grid('evSnow', ['...S...', '.S.W.S.', '..SWS..', 'SWWWWWS', '..SWS..', '.S.W.S.', '...S...']);
      grid('evTree', ['....Y....', '...YYY...', '...OGO...', '..OGGRO..', '...OGGO..', '..OGYGGO.', '.OGGGGRGO', '..OGGGGO.', '.OGRGGYGO', 'OGGGGGGGGO', '....BB....', '....BB....']);
      grid('evGift', ['..Y...Y..', '...YYY...', 'OOOOYOOOO', 'ORRRYRRRO', 'ORRRYRRRO', 'OYYYYYYYO', 'ORRRYRRRO', 'ORRRYRRRO', 'OOOOOOOOO']);
      // Capy's birthday
      grid('evCandle', ['..K..', '.KYK.', '..Y..', '..O..', '.OOO.', 'OqWqO', 'OWqWO', 'OqWqO', 'OWqWO', 'OqWqO', 'OOOOO']);
      grid('evCake', ['..K..K..K...', '..q..u..Y...', '..q..u..Y...', '.OOOOOOOOOO.', 'OccWccWccWcO', 'OqcqqcqqcqqO', 'OqqqqqqqqqqO', 'OYYYYYYYYYYO', 'OqqqqqqqqqqO', 'OOOOOOOOOOOO']);
      const balloon = ['..OOO..', '.OqqqO.', 'OqWqqqO', 'OqqqqqO', 'OqqqqqO', '.OqqqO.', '..OOO..', '...O...', '...O...', '..O....', '...O...', '....O..', '...O...'];
      grid('evBalloon', balloon);
      grid('evBalloonB', balloon.map((r) => r.replace(/q/g, 'u')));
      grid('evBalloonY', balloon.map((r) => r.replace(/q/g, 'Y')));
      grid('evPartyHat', ['...YY...', '...OO...', '..OqqO..', '..OuuO..', '.OqqqqO.', '.OYYYYO.', 'OqqqqqqO', 'OOOOOOOO']);
      grid('evCakeHat', ['....K.....', '....Y.....', '....q.....', '..OOOOOO..', '.OcWccWcO.', '.OqcqqcqO.', '.OqqqqqqO.', 'OOYYYYYYOO', '.OOOOOOOO.']);
      grid('evSmoothie', ['....O..', '....u..', '...u...', '.OOuOO.', '.OKKKO.', 'OKKYKKO', 'OKYKKKO', 'OqKKKqO', 'OqqKqqO', 'OqqqqqO', '.OOOOO.']);
      grid('evShirtP', ['.OOO..OOO.', 'OuuuOOuuuO', 'OuquuuuYuO', 'OOOuuquOOO', '..OYuuuO..', '..OuuqYO..', '..OquuuO..', '..OuuYuO..', '..OOOOOO..']);
      grid('evShirtC', ['.OOO..OOO.', 'OqqqOOqqqO', 'OcccccccccO'.slice(0, 10), 'OOOccYcOOO', '..OcqqcO..', '..OqqqqO..', '..ObbbbO..', '..OqqqqO..', '..OOOOOO..']);
      grid('evBeardIcon', ['.WWWWWW.', 'WWWqWWWW', 'WWWWWWWW', '.WWWWWW.', '..WWWW..', '...WW...']);
      grid('evShirtIcon', ['.OOO..OOO.', 'OqqqOOqqqO', 'OqqqqqqqqO', 'OOOqqWqOOO', '..OqqqqO..', '..ORKYmO..', '..OupqWO..', '..OqqqqO..', '..OOOOOO..']);
      grid('evPolkaIcon', ['.OOOO....OOOO.', 'OWqWWO..OWWuWO', 'OWWWYO..OYWWWO', 'OuWWWOOOOWWWqO', 'OWWqWOQQOWqWWO', '.OWWWOQQOWWWO.', '..OOOO..OOOO..']);
      cv(s, 'evPolkaWing', 10, 8, (r) => {
        r(2, 0, 7, 1, '#3b2a52'); r(1, 1, 9, 3, '#3b2a52'); r(0, 4, 7, 2, '#3b2a52'); r(1, 6, 4, 1, '#3b2a52');
        r(2, 1, 7, 2, '#ffffff'); r(1, 3, 6, 2, '#ffffff'); r(2, 5, 3, 1, '#ffffff');
        r(3, 1, 1, 1, '#ff9bb8'); r(6, 2, 1, 1, '#8fd0ff'); r(8, 1, 1, 1, '#ffd36e'); r(2, 4, 1, 1, '#ffd36e'); r(5, 3, 1, 1, '#ff9bb8'); r(3, 5, 1, 1, '#8fd0ff');
      });
      // sparkly rainbow shirt drawn on the capybara's body (same 24x16 frame as the capybara)
      const shirt = (sp) => (r) => {
        r(4, 6, 10, 6, '#ff9bb8'); r(4, 6, 10, 1, '#ffc4dd'); r(13, 6, 1, 6, '#e0668e');
        ['#ff7a7a', '#ffad42', '#ffd36e', '#a6e8b0', '#8fd0ff', '#c9a8ff'].forEach((c, i) => r(4 + i * 2, 9, 2, 1, c));
        sp.forEach((q) => r(q[0], q[1], 1, 1, '#ffffff'));
      };
      cv(s, 'shirt0', 24, 16, shirt([[6, 7], [10, 8], [12, 10]]));
      cv(s, 'shirt1', 24, 16, shirt([[8, 7], [5, 10], [11, 7]]));
      // birthday shirts from the BIRTHDAYCLOTHES code: polka dots or a cake print
      const polka = (sh) => (r) => {
        r(4, 6, 10, 6, '#bfe6ff'); r(4, 6, 10, 1, '#e3f4ff'); r(13, 6, 1, 6, '#8fb8e0');
        [[5, 7, '#ff9bb8'], [8, 8, '#ffd36e'], [11, 7, '#ff9bb8'], [6, 10, '#ffd36e'], [9, 10, '#ff9bb8'], [12, 9, '#ffd36e']].forEach((q) => r(q[0] + (sh && q[1] % 2 ? 1 : 0), q[1], 1, 1, q[2]));
      };
      cv(s, 'shirtP0', 24, 16, polka(false));
      cv(s, 'shirtP1', 24, 16, polka(true));
      const cakeTee = (flame) => (r) => {
        r(4, 6, 10, 6, '#fff8ec'); r(4, 6, 10, 1, '#ff9bb8'); r(13, 6, 1, 6, '#ffc4dd');
        r(8, 7, 1, 1, flame); r(8, 8, 1, 1, '#8fd0ff');
        r(6, 9, 5, 1, '#ff9bb8'); r(6, 10, 5, 1, '#d9a066'); r(6, 11, 5, 1, '#ff9bb8'); r(7, 9, 1, 1, '#ffffff'); r(9, 9, 1, 1, '#ffffff');
      };
      cv(s, 'shirtC0', 24, 16, cakeTee('#ffd36e'));
      cv(s, 'shirtC1', 24, 16, cakeTee('#ffad42'));
      // Santa's beard on the capybara's muzzle
      cv(s, 'beard', 24, 16, (r) => {
        r(18, 9, 4, 1, '#ffffff'); r(16, 10, 7, 1, '#ffffff'); r(15, 11, 8, 1, '#ffffff'); r(16, 12, 6, 1, '#ffffff'); r(17, 13, 4, 1, '#ffffff'); r(18, 14, 2, 1, '#e3e3ef');
        r(15, 12, 1, 1, '#e3e3ef'); r(22, 11, 1, 1, '#e3e3ef'); r(20, 10, 1, 1, '#ff9bb8');
      });
      // ---- outfit art: head sprites, face/bag overlays (24x16) + icons, shirts ----
      const ov = (key, x0, y0, rows) => { cv(s, key, 24, 16, (r) => rows.forEach((row, y) => { for (let x = 0; x < row.length; x++) { const c = EP[row[x]]; if (c) r(x0 + x, y0 + y, 1, 1, c); } })); grid(key + 'I', rows); };
      const tee = (key, base, hi, side, acc, m0, m1) => {
        const f = (m) => (r) => { r(4, 6, 10, 6, base); r(4, 6, 10, 1, hi); r(13, 6, 1, 6, side); m.forEach((q) => r(q[0], q[1], q[2], q[3], q[4])); };
        cv(s, key + '0', 24, 16, f(m0)); cv(s, key + '1', 24, 16, f(m1));
        const T = ['.OOO..OOO.', 'O222OO222O', 'O11111111O', 'OOO1131OOO', '..O1111O..', '..O3113O..', '..O1311O..', '..O1111O..', '..OOOOOO..'];
        const P = { 1: base, 2: hi, 3: acc, O: '#3b2a52' };
        cv(s, key + 'I', 10, 9, (r) => T.forEach((row, y) => { for (let x = 0; x < row.length; x++) { const c = P[row[x]]; if (c) r(x, y, 1, 1, c); } }));
        cv(s, key + 'W', 8, 2, (r) => { r(0, 0, 8, 2, base); r(1, 1, 1, 1, acc); r(4, 0, 1, 1, acc); r(6, 1, 1, 1, acc); });
      };
      grid('evMaiPin', ["..Y.Y..", ".YYYYY.", "YYYKYYY", "YYYYYYY", ".YYGYY.", "...G..."]);
      grid('ghost', ["...WWWWW...", "..WWWWWWW..", ".WWWWWWWWW.", ".WWNWWWNWW.", ".WWNWWWNWW.", ".WqWWWWWqW.", ".WWWWNWWWW.", "WWWWWWWWWWW", "WWWWWWWWWWW", "WWWWWWWWWWW", "WWW.WWW.WWW", ".W...W...W."]);
      grid('witch', [".....P..........", "....PPP.........", "...PPpPP........", "..PPPPPPPP......", "....qqW.........", "...pPPPp........", "..pPPPPPp.......", "BBBBBBBBBBByyyy.", "...N..N....yyyyy", "...........yyyy."]);
      grid('skyLantern', [".OOO.", "OKYKO", "OYWYO", "OKYKO", "OKKKO", ".OOO.", "..Y.."]);
      grid('moonTree', ["....zzzzzz......", "..zzzzzzzzzz....", ".zzzzzzzzzzzz...", "zzzzzzzzzzzzzz..", ".zzzzzzzzzzzz...", "...zzzzzzzz.....", "......zz........", "......zz...z....", "......zz..zzz...", ".....zzzz.zzz...", "...zzzzzzzzzzz.."]);
      grid('sleigh', ["B.B.................", ".BB.................", "BBBB............W...", ".BBBBBByyyyy..RRRR..", ".BBBBBB......RqqRR..", ".B.B.B....RRRRRRRRR.", "..........RYRRRRRRY.", "...........RRRRRRR..", "..........y.......y."]);
      grid('evHelmet', ["..OOOOOO..", ".OuuuuuuO.", "OuWuuuuuuO", "OuuuuYuuuO", "OOOOOOOOOO", ".......OO."]);
      grid('evSticker', ["....Y....", "...YYY...", "YYYYYYYYY", ".YYqYqYY.", "..YYYYY..", ".YYY.YYY.", ".YY...YY."]);
      grid('evCone', ["...O...", "..OKO..", "..OWO..", ".OKKKO.", ".OWWWO.", "OKKKKKO", "OOOOOOO"]);
      grid('evSkateIcon', ["..OOOO......", ".OqqWqO.....", ".OqqWqqOO...", ".OqqqqqqqO..", "OOOOOOOOOOO.", ".OO.....OO..", ".OO.....OO.."]);
      grid('evAuraIcon', ["....Y....", "..Y...Y..", ".........", "Y...W...Y", ".........", "..Y...Y..", "....Y...."]);
      grid('evNightcap', [".........WW.", ".......OOPWW", ".....OOPPPO.", "....OPPYPO..", "...OPPPPPO..", "..OPYPPPPO..", ".WWWWWWWWWW.", ".WWWWWWWWWW."]);
      grid('evPotion', ["..OOO..", "..OWO..", "..OqO..", ".OpppO.", "OpWpppO", "OppYppO", "OpppPPO", ".OOOOO."]);
      grid('evPillow', ["O........O", ".OOOOOOOO.", "OWWWWWWWWO", "OWWvWWWWWO", "OWWWWWYWWO", "OvvvvvvvvO", ".OOOOOOOO.", "O........O"]);
      grid('evMoonZ', ["..YYY....", ".YY...WWW", "YY.....W.", "YY....W..", "YY....WWW", ".YY......", "..YYY...."]);
      grid('zzz', ["WWW....", "..W....", ".W.....", "WWW.WW.", ".....W.", "....WW."]);
      tee('teePajama', '#b9a8ff', '#ddd3ff', '#9682e8', '#ffd36e', [[8, 7, 1, 1, '#ffffff'], [8, 9, 1, 1, '#ffffff'], [8, 11, 1, 1, '#ffffff'], [5, 8, 1, 1, '#ffd36e'], [11, 10, 1, 1, '#ffd36e'], [6, 10, 1, 1, '#8fd0ff'], [11, 7, 1, 1, '#8fd0ff']], [[8, 7, 1, 1, '#ffffff'], [8, 9, 1, 1, '#ffffff'], [8, 11, 1, 1, '#ffffff'], [6, 7, 1, 1, '#ffd36e'], [11, 8, 1, 1, '#ffd36e'], [5, 10, 1, 1, '#8fd0ff'], [12, 10, 1, 1, '#8fd0ff']]);
      grid('evChocoBar', [".OOOOOOOO.", "ORRRRRRRRO", "OYYYYYYYYO", "ObBbBbBbBO", "OBbBbBbBbO", "ObBbBbBbBO", ".OOOOOOOO."]);
      grid('evSweetHat', [".....R....", "....OWO...", "...OWWWO..", "..OWqWWWO.", "..OBBBBBO.", ".OBBWBBWBO", "OBBBBBBBBO", "OqqqqqqqqO"]);
      grid('evTruffle', ["..OOOO..", ".OBqBBO.", "OBBBBWBO", "OBWBBBBO", "OBBBBBBO", ".OOOOOO."]);
      tee('teeChocoB', '#8a5530', '#5a3418', '#6e3f20', '#ff9bb8', [[5, 7, 1, 2, '#5a3418'], [7, 7, 1, 3, '#5a3418'], [10, 7, 1, 2, '#5a3418'], [12, 7, 1, 3, '#5a3418'], [6, 10, 1, 1, '#ff9bb8'], [9, 9, 1, 1, '#ffd36e'], [11, 11, 1, 1, '#fff3e0']], [[5, 7, 1, 3, '#5a3418'], [7, 7, 1, 2, '#5a3418'], [10, 7, 1, 3, '#5a3418'], [12, 7, 1, 2, '#5a3418'], [8, 10, 1, 1, '#ff9bb8'], [6, 11, 1, 1, '#ffd36e'], [11, 9, 1, 1, '#fff3e0']]);
      tee('teeChocoW', '#fff3e0', '#e8cfa8', '#e2c9a6', '#ff9bb8', [[5, 7, 1, 2, '#e8cfa8'], [8, 7, 1, 3, '#e8cfa8'], [11, 7, 1, 2, '#e8cfa8'], [6, 10, 1, 1, '#ff9bb8'], [10, 9, 1, 1, '#8a5530'], [12, 11, 1, 1, '#8fd0ff']], [[5, 7, 1, 3, '#e8cfa8'], [8, 7, 1, 2, '#e8cfa8'], [11, 7, 1, 3, '#e8cfa8'], [7, 11, 1, 1, '#ff9bb8'], [10, 10, 1, 1, '#8a5530'], [12, 8, 1, 1, '#8fd0ff']]);
      grid('pine', [".......Y.......", "......YYY......", ".......G.......", "......GGG......", ".....GGWGG.....", "....GGGRGGG....", ".....WGGGW.....", "....GGGGGGG....", "...GGWGGGYGG...", "..GGGGGGGGGGG..", "....GWGGGWG....", "...GRGGGGGGG...", "..GGWGGGGGRGG..", ".GGGGGGGGGGGGG.", "GGGGWGGGGGWGGGG", "......BB.......", "......BB......."]);
      grid('evCrown', ['.q...Y...u.', 'OYO.OYO.OYO', 'OYYOYYYOYYO', 'OYYYYYYYYYO', 'OYqYYuYYqYO', 'OYYYYYYYYYO', 'OOOOOOOOOOO']);
      grid('evPumpkinHat', ["....GG....", "..OOGOOO..", ".OKKkKKKO.", "OKKkKKkKKO", "OKKkKKkKKO", "OKKkKKkKKO", ".OOOOOOOO."]);
      grid('evRabbitEars', [".OO...OO.", "OWqO.OqWO", "OWqO.OqWO", "OWqO.OqWO", "OOOOOOOOO", "OWWWWWWWO", "OWWqWqWWO", "OWWWWWWWO", "OOOOOOOOO"]);
      grid('evAntlers', [".B..B..B..B.", ".BB.B..B.BB.", "..BBBBBBBB..", "..OBBOOBBO..", ".ObbbbbbbbO.", "OOOOOOOOOOOO", ".ORRRRRRRRO."]);
      ov('fStarGlasses', 13, 4, [".....Y..", "....YYY.", "yyyYY.YY", "...YY.YY", "....YYY.", ".....Y.."]);
      ov('fRedGlasses', 13, 5, ["....RRR", "RRRRR.R", "....R.R", "....RRR"]);
      ov('fBatMask', 15, 4, [".P...P.", "pPPPPPp", "PPP.PPP", ".PP.PP."]);
      ov('fRabbitMask', 15, 4, [".W...W.", "qWWWWWq", "WWW.WWW", ".WW.WW."]);
      ov('fScarf', 12, 8, [".RRR.", "RRRRR", "RWRWR", ".RR..", ".RW..", ".RR.."]);
      ov('bLixi', 3, 5, [".......YY", "......Y..", ".OOOOY...", "ORRRRO...", "ORYYRO...", "ORRRRO...", "ORRRRO...", ".OOOO...."]);
      ov('bBanhChung', 4, 0, [".OOOOOO.", "OGgGGgGO", "OggggggO", "OGgGGgGO", "OGgGGgGO", ".OOOOOO."]);
      ov('bStarLantern', 2, 0, ["...O....", "..OYO...", "OOYYYOO.", "OYYrYYO.", ".OYYYO..", "OYO.OYOB"]);
      ov('bPumpkin', 4, 0, ["..O..O..", ".O....O.", "OOOOOOOO", "OKKkKKkO", "OKNKKNKO", ".OOOOOO."]);
      ov('bGiftSack', 3, 0, ["...RR...", "..OYYO..", ".OWWWWO.", "OWWRWWWO", "OWWWWRWO", ".OOOOOO."]);
      ov('bCakePack', 4, 0, ["...K....", "...q....", ".OOOOOO.", "OcWccWcO", "OqqqqqqO", ".OOOOOO."]);
      tee('teeAoDai', '#e8475a', '#ffd36e', '#b8323f', '#ffd36e', [[8, 6, 1, 6, "#ffd36e"], [6, 8, 1, 1, "#ffd36e"], [11, 9, 1, 1, "#ffd36e"], [5, 10, 1, 1, "#ffd36e"], [12, 7, 1, 1, "#ffffff"]], [[8, 6, 1, 6, "#ffd36e"], [6, 8, 1, 1, "#ffd36e"], [11, 9, 1, 1, "#ffd36e"], [5, 10, 1, 1, "#ffd36e"], [10, 7, 1, 1, "#ffffff"]]);
      tee('teeMoon', '#3a4a8a', '#5a6ab0', '#2a3570', '#ffd36e', [[8, 8, 2, 2, "#ffd36e"], [7, 9, 1, 1, "#ffd36e"], [5, 7, 1, 1, "#ffffff"], [11, 10, 1, 1, "#ffffff"], [12, 7, 1, 1, "#c9b6ff"]], [[8, 8, 2, 2, "#ffd36e"], [7, 9, 1, 1, "#ffd36e"], [6, 10, 1, 1, "#ffffff"], [11, 7, 1, 1, "#ffffff"], [12, 9, 1, 1, "#c9b6ff"]]);
      tee('teePumpkin', '#ffad42', '#ffd36e', '#e0852b', '#3b2a52', [[6, 8, 1, 1, "#3b2a52"], [10, 8, 1, 1, "#3b2a52"], [6, 10, 5, 1, "#3b2a52"], [8, 10, 1, 1, "#ffad42"], [4, 7, 1, 4, "#e0852b"], [12, 7, 1, 4, "#e0852b"]], [[6, 8, 1, 1, "#3b2a52"], [10, 8, 1, 1, "#3b2a52"], [6, 10, 5, 1, "#3b2a52"], [8, 10, 1, 1, "#ffad42"], [4, 7, 1, 4, "#e0852b"], [12, 7, 1, 4, "#e0852b"], [7, 7, 1, 1, "#fff6c2"]]);
      tee('teeSkate', '#2b2340', '#5fe0c8', '#1a1428', '#ffd36e', [[4, 7, 1, 4, "#5fe0c8"], [12, 7, 1, 4, "#5fe0c8"], [9, 7, 2, 1, "#ffd36e"], [8, 8, 2, 1, "#ffd36e"], [9, 9, 2, 1, "#ffd36e"], [8, 10, 2, 1, "#ffd36e"], [6, 8, 1, 1, "#ff7aa2"]], [[4, 7, 1, 4, "#5fe0c8"], [12, 7, 1, 4, "#5fe0c8"], [9, 7, 2, 1, "#ffd36e"], [8, 8, 2, 1, "#ffd36e"], [9, 9, 2, 1, "#ffd36e"], [8, 10, 2, 1, "#ffd36e"], [6, 8, 1, 1, "#ffffff"], [11, 10, 1, 1, "#ffffff"]]);
      tee('teeExplorer', '#c9a86a', '#e8d3a0', '#9a7a40', '#6b4a2a', [[8, 6, 1, 6, "#6b4a2a"], [5, 8, 2, 2, "#9a7a40"], [10, 8, 2, 2, "#9a7a40"], [5, 8, 2, 1, "#6b4a2a"], [10, 8, 2, 1, "#6b4a2a"], [6, 7, 1, 1, "#e8475a"], [12, 10, 1, 1, "#4fae66"]], [[8, 6, 1, 6, "#6b4a2a"], [5, 8, 2, 2, "#9a7a40"], [10, 8, 2, 2, "#9a7a40"], [5, 8, 2, 1, "#6b4a2a"], [10, 8, 2, 1, "#6b4a2a"], [6, 7, 1, 1, "#e8475a"], [12, 10, 1, 1, "#ffd36e"]]);
      tee('teeSweater', '#4fae66', '#e8475a', '#2f8a4a', '#e8475a', [[4, 8, 9, 1, "#e8475a"], [5, 9, 1, 1, "#ffffff"], [7, 9, 1, 1, "#ffffff"], [9, 9, 1, 1, "#ffffff"], [11, 9, 1, 1, "#ffffff"], [6, 11, 1, 1, "#ffffff"], [10, 7, 1, 1, "#ffffff"]], [[4, 8, 9, 1, "#e8475a"], [6, 9, 1, 1, "#ffffff"], [8, 9, 1, 1, "#ffffff"], [10, 9, 1, 1, "#ffffff"], [12, 9, 1, 1, "#ffffff"], [9, 11, 1, 1, "#ffffff"], [5, 7, 1, 1, "#ffffff"]]);
      // shirt bands for the Merge warriors (8x2 over the lower body)
      cv(s, 'wsShirt', 8, 2, (r) => { r(0, 0, 8, 2, '#ff9bb8'); ['#ff7a7a', '#ffad42', '#ffd36e', '#a6e8b0', '#8fd0ff', '#c9a8ff', '#ff9bb8', '#ffffff'].forEach((c, i) => r(i, 1, 1, 1, c)); });
      cv(s, 'wsPolka', 8, 2, (r) => { r(0, 0, 8, 2, '#bfe6ff'); r(1, 0, 1, 1, '#ff9bb8'); r(4, 1, 1, 1, '#ffd36e'); r(6, 0, 1, 1, '#ff9bb8'); });
      cv(s, 'wsCake', 8, 2, (r) => { r(0, 0, 8, 2, '#fff8ec'); r(3, 0, 3, 1, '#ff9bb8'); r(3, 1, 3, 1, '#d9a066'); });
      // capybara costumes
      grid('evHatXmas', ['.........WW.', '.......OORWW', '.....OORRRO.', '....ORRRRO..', '...ORRRRRO..', '..ORRRRRRO..', '.WWWWWWWWWW.', '.WWWWWWWWWW.']);
      grid('evHatWitch', ['.......OO...', '......OPO...', '.....OPPO...', '....OPPPO...', '....OPPPPO..', '...OPPPPPO..', '...OYYYYYO..', '..OPPPPPPPO.', 'OOPPPPPPPPPOO', '.OOOOOOOOOOO.']);
      grid('evHatTet', ['..OOOOOOOO..', '.ORRYRRYRRO.', 'ORRRRRRRRRRO', 'ORYRRYRRYRRO', '.OOOOOOOOOO.']);
      // decorations
      cv(s, 'sign', 16, 18, (r) => {
        r(7, 8, 2, 10, C.BRD); r(1, 1, 14, 8, C.O); r(2, 2, 12, 6, '#f0c79a'); r(2, 2, 12, 1, '#ffe2bf');
        r(4, 4, 6, 1, C.BRD); r(4, 6, 8, 1, C.BRD); r(11, 4, 1, 1, C.PKD);
      });
      const bfly = (up) => (r) => {
        if (up) { r(0, 0, 3, 3, C.PK); r(4, 0, 3, 3, C.PK); r(1, 1, 1, 1, C.WH); r(5, 1, 1, 1, C.WH); }
        else { r(0, 2, 3, 2, C.PK); r(4, 2, 3, 2, C.PK); }
        r(3, 1, 1, 4, C.O);
      };
      cv(s, 'bfly0', 7, 6, bfly(true));
      cv(s, 'bfly1', 7, 6, bfly(false));
      cv(s, 'rock', 12, 7, (r) => { r(2, 0, 7, 1, C.O); r(1, 1, 10, 6, C.O); r(2, 1, 7, 5, '#d8cfe6'); r(2, 1, 4, 1, '#ece6f5'); r(8, 3, 2, 3, '#b4a8cc'); });
      cv(s, 'tuft', 8, 5, (r) => { r(1, 2, 1, 3, C.GR); r(3, 0, 1, 5, C.MID); r(5, 1, 1, 4, C.GR); r(6, 3, 1, 2, C.MID); });
      cv(s, 'bigshroom', 18, 22, (r) => {
        r(7, 11, 4, 11, C.O); r(8, 11, 2, 11, C.CR);
        r(3, 2, 12, 1, C.O); r(1, 3, 16, 8, C.O); r(3, 3, 12, 1, '#ffd1e8'); r(2, 4, 14, 6, '#ffd1e8');
        r(4, 4, 3, 2, C.WH); r(11, 6, 2, 2, C.WH); r(8, 3, 2, 1, C.WH); r(2, 9, 14, 1, C.PK);
      });
      cv(s, 'cloudlet', 18, 9, (r) => { r(4, 0, 6, 1, C.O); r(2, 1, 14, 1, C.O); r(1, 2, 17, 6, C.O); r(3, 1, 6, 1, C.WH); r(2, 2, 15, 5, C.WH); r(4, 2, 4, 1, '#f3f7ff'); r(2, 6, 15, 1, '#e2eafa'); });
      cv(s, 'crystal', 10, 14, (r) => {
        r(4, 0, 2, 1, C.O); r(3, 1, 4, 13, C.O); r(1, 6, 2, 8, C.O); r(7, 4, 2, 10, C.O);
        r(4, 1, 2, 12, '#bff3ff'); r(2, 7, 1, 6, '#a8e6df'); r(7, 5, 1, 8, '#d8ccff'); r(4, 2, 1, 5, C.WH);
      });
      cv(s, 'lantern', 10, 16, (r) => {
        r(4, 0, 1, 4, C.O); r(2, 4, 6, 1, C.O); r(1, 5, 8, 8, C.O); r(2, 13, 6, 1, C.O);
        r(2, 5, 6, 8, C.YL); r(3, 6, 2, 3, C.WH); r(2, 11, 6, 2, C.OR);
      });
      cv(s, 'lolli', 12, 20, (r) => {
        r(5, 9, 2, 11, C.WH); r(6, 9, 1, 11, '#ece6f5');
        r(2, 0, 8, 1, C.O); r(1, 1, 10, 9, C.O); r(2, 10, 8, 1, C.O);
        r(2, 1, 8, 9, C.PK); r(3, 3, 6, 1, C.YL); r(3, 4, 1, 3, C.YL); r(4, 6, 4, 1, C.SKY); r(7, 5, 1, 1, C.SKY); r(3, 2, 2, 1, C.WH);
      });
      const A = s.anims;
      if (!A.exists('bfly')) A.create({ key: 'bfly', frames: [{ key: 'bfly0' }, { key: 'bfly1' }], frameRate: 8, repeat: -1 });
      if (!A.exists('capy-run')) A.create({ key: 'capy-run', frames: [{ key: 'capy1' }, { key: 'capy0' }, { key: 'capy2' }, { key: 'capy0' }], frameRate: 12, repeat: -1 });
      if (!A.exists('capy-idle')) A.create({ key: 'capy-idle', frames: [{ key: 'capy0', duration: 1800 }, { key: 'capyB', duration: 140 }], frameRate: 8, repeat: -1 });
      Object.keys(ET).forEach((t) => {
        if (!A.exists(t + '-move')) A.create({ key: t + '-move', frames: [{ key: t + '0' }, { key: t + '1' }], frameRate: ET[t].fr, repeat: -1 });
      });
    };

    const makeLand = (s, li, L) => {
      const k = (n) => n + li;
      cv(s, k('gtop'), 16, 16, (r) => {
        r(0, 0, 16, 16, L.soil[0]);
        [[3, 8], [10, 10], [6, 13], [13, 14], [1, 12]].forEach((p) => r(p[0], p[1], 1, 1, L.soil[1]));
        [[8, 7], [12, 12], [2, 10]].forEach((p) => r(p[0], p[1], 1, 1, L.soil[2]));
        r(0, 0, 16, 4, L.grass[0]); r(0, 0, 16, 1, L.grass[1]); r(0, 3, 16, 1, L.grass[2]);
        r(1, 4, 2, 1, L.grass[2]); r(5, 4, 1, 2, L.grass[2]); r(9, 4, 2, 1, L.grass[2]); r(13, 4, 1, 2, L.grass[2]);
      });
      cv(s, k('gfill'), 16, 16, (r) => {
        r(0, 0, 16, 16, L.soil[0]);
        [[2, 3], [11, 2], [7, 8], [14, 9], [4, 13], [10, 14]].forEach((p) => r(p[0], p[1], 1, 1, L.soil[1]));
        [[6, 2], [13, 6], [1, 9], [9, 12]].forEach((p) => r(p[0], p[1], 1, 1, L.soil[2]));
      });
      cv(s, k('block'), 16, 16, (r) => {
        r(0, 0, 16, 16, C.O); r(1, 1, 14, 14, L.block[0]);
        r(1, 1, 14, 1, L.block[1]); r(1, 1, 1, 14, L.block[1]); r(1, 14, 14, 1, L.block[2]); r(14, 1, 1, 14, L.block[2]);
        r(7, 6, 1, 3, C.WH); r(6, 7, 3, 1, C.WH);
      });
      gfx(s, k('sky'), 320, 180, (g) => {
        L.sky.forEach((col, i) => { g.fillStyle(hex(col), 1); g.fillRect(0, i * 30, 320, 30); });
        for (let i = 0; i < 5; i++) {
          g.fillStyle(hex(L.sky[i + 1]), 1);
          for (let x = (i % 2) * 2; x < 320; x += 4) g.fillRect(x, i * 30 + 28, 2, 2);
        }
        g.fillStyle(hex(L.sun[0]), 1); g.fillCircle(252, 42, 20);
        g.fillStyle(hex(L.sun[1]), 1); g.fillCircle(252, 42, 15);
        g.fillStyle(0xffffff, L.cloudA);
        [[40, 30, 12], [56, 26, 10], [70, 32, 9], [170, 54, 10], [184, 50, 12], [198, 56, 8]].forEach((c) => g.fillCircle(c[0], c[1], c[2]));
        g.fillRect(36, 32, 44, 8); g.fillRect(164, 56, 40, 8);
      });
      gfx(s, k('hills'), 320, 180, (g) => {
        g.fillStyle(hex(L.hills), 1);
        [[30, 60], [120, 46], [200, 70], [290, 50]].forEach((h) => { [-320, 0, 320].forEach((o) => g.fillCircle(h[0] + o, 186, h[1])); });
        g.fillRect(0, 160, 320, 20);
      });
      gfx(s, k('trees'), 320, 180, (g) => {
        const trees = [[24, 78, 0, 46], [92, 104, 1, 58], [160, 70, 2, 42], [228, 96, 3, 54], [296, 82, 4, 44]];
        trees.forEach((t) => {
          [-320, 0, 320].forEach((o) => {
            const x = t[0] + o, top = 156 - t[1];
            g.fillStyle(hex(L.stem[0]), 1); g.fillRect(x - 4, top, 8, t[1] + 24);
            g.fillStyle(hex(L.stem[1]), 1); g.fillRect(x + 2, top, 2, t[1] + 24);
            g.fillStyle(hex(L.caps[t[2]]), 1); g.fillEllipse(x, top, t[3], Math.round(t[3] * 0.5));
            g.fillStyle(0xffffff, 0.85);
            g.fillRect(x - Math.round(t[3] * 0.25), top - 6, 3, 3); g.fillRect(x + 4, top - 8, 2, 2); g.fillRect(x + Math.round(t[3] * 0.25), top - 2, 3, 3);
          });
        });
      });
      gfx(s, k('bushes'), 320, 180, (g) => {
        g.fillStyle(hex(L.bush[0]), 1);
        for (let x = 0; x < 340; x += 26) { const rr = 10 + ((x * 7) % 9); g.fillCircle(x, 158, rr); }
        g.fillRect(0, 156, 320, 24);
        g.fillStyle(hex(L.bush[1]), 1);
        for (let x = 6; x < 330; x += 26) g.fillRect(x, 150 - ((x * 5) % 6), 3, 2);
      });
    };

    // ---------- level layouts ----------
    const W = 124, H = 12, TS = 16, GROUND = 10;
    const LAYOUTS = [
      (a) => { // 1 · Rừng Nấm Mộng Mơ — sên tím
        a.ground(0, 22); a.row(5, 8, 4, 'o'); a.put(14, 9, 's'); a.row(17, 7, 4, '='); a.row(17, 6, 4, 'o');
        a.row(23, 7, 3, 'o');
        a.ground(26, 40); a.put(30, 9, 'M'); a.row(32, 3, 5, '='); a.row(32, 2, 5, 'o'); a.put(35, 9, 's'); a.put(38, 9, '^'); a.put(39, 9, '^');
        a.row(41, 7, 3, 'o');
        a.ground(44, 60); a.put(46, 9, 'F'); a.row(50, 6, 5, '='); a.row(50, 5, 5, 'o'); a.put(52, 9, 's'); a.put(57, 9, 's'); a.put(59, 9, '^');
        a.row(62, 8, 2, '='); a.row(62, 7, 2, 'o');
        a.ground(66, 80); a.stairs(70); a.put(68, 9, 's'); a.put(75, 9, 'M'); a.row(76, 3, 4, 'o'); a.row(77, 2, 2, 'o');
        a.row(82, 7, 2, '='); a.row(82, 6, 2, 'o');
        a.ground(85, 106); a.put(88, 9, 'F'); a.put(90, 9, 's'); a.put(93, 9, '^'); a.put(94, 9, '^'); a.row(96, 6, 4, '='); a.row(96, 5, 4, 'o'); a.put(100, 9, 's'); a.put(103, 9, 's');
        a.ground(107, 123); a.row(108, 8, 3, 'o'); a.put(116, 9, 'G');
        a.put(10, 6, '?'); a.put(11, 6, '='); a.put(12, 6, '?'); a.put(13, 6, '=');
        a.put(48, 6, '?'); a.put(49, 6, '?'); a.put(56, 6, '?'); a.put(86, 6, '?'); a.put(87, 6, '?'); a.put(109, 5, '?');
      },
      (a) => { // 2 · Đảo Mây Kẹo Bông — chim mây
        a.ground(0, 14); a.row(4, 8, 3, 'o'); a.put(8, 6, '?'); a.put(9, 6, '='); a.put(10, 6, '?');
        a.row(15, 7, 3, 'o');
        a.ground(18, 26); a.put(22, 9, 'b'); a.put(25, 5, 'b');
        a.row(28, 7, 3, '='); a.row(28, 6, 3, 'o');
        a.ground(32, 44); a.put(36, 9, 'M'); a.row(38, 3, 4, '='); a.row(38, 2, 4, 'o'); a.put(41, 6, 'b'); a.put(43, 9, '^');
        a.row(46, 8, 2, '='); a.row(46, 7, 2, 'o');
        a.ground(49, 62); a.put(51, 9, 'F'); a.put(54, 6, '?'); a.put(55, 6, '?'); a.put(58, 9, 'b'); a.row(57, 8, 4, 'o'); a.put(61, 9, '^');
        a.row(64, 7, 2, '='); a.row(64, 6, 2, 'o'); a.put(65, 3, 'b');
        a.ground(67, 78); a.put(70, 9, 'b'); a.put(73, 9, '#'); a.put(74, 8, '#'); a.put(74, 9, '#'); a.put(77, 5, 'b');
        a.row(80, 6, 2, '='); a.row(80, 5, 2, 'o');
        a.ground(83, 98); a.put(85, 9, 'F'); a.put(88, 6, '?'); a.put(91, 9, 'b'); a.put(94, 9, '^'); a.put(96, 6, 'b');
        a.row(100, 7, 2, '='); a.row(100, 6, 2, 'o');
        a.ground(103, 123); a.put(107, 9, 'b'); a.row(108, 8, 3, 'o'); a.put(112, 6, '?'); a.put(111, 4, 'b'); a.put(117, 9, 'G');
      },
      (a) => { // 3 · Hồ Pha Lê — cua pha lê
        a.ground(0, 20); a.put(14, 9, 'c'); a.row(4, 8, 4, 'o'); a.put(9, 6, '?'); a.put(10, 6, '='); a.put(11, 6, '?');
        a.row(22, 7, 2, '='); a.row(22, 6, 2, 'o');
        a.ground(25, 42); a.put(30, 9, 'c'); a.put(38, 9, 'c'); a.row(32, 6, 4, '='); a.row(32, 5, 4, 'o'); a.put(35, 9, '^'); a.put(41, 9, 'M');
        a.row(43, 3, 4, '='); a.row(43, 2, 4, 'o'); a.put(45, 8, '=');
        a.ground(47, 64); a.put(49, 9, 'F'); a.put(53, 9, 'c'); a.put(60, 9, 'c'); a.put(56, 6, '?'); a.put(57, 6, '?'); a.put(58, 6, '='); a.put(63, 9, '^');
        a.row(66, 7, 2, '='); a.row(66, 6, 2, 'o');
        a.ground(69, 86); a.put(73, 9, 'c'); a.put(76, 9, '#'); a.put(77, 8, '#'); a.put(77, 9, '#'); a.put(81, 9, 'c'); a.row(82, 6, 3, '='); a.row(82, 5, 3, 'o');
        a.row(88, 7, 2, '='); a.row(88, 6, 2, 'o');
        a.ground(91, 123); a.put(93, 9, 'F'); a.put(97, 9, 'c'); a.put(100, 9, '^'); a.put(103, 9, 'c'); a.put(106, 6, '?'); a.row(109, 8, 3, 'o'); a.put(112, 9, 'c'); a.put(117, 9, 'G');
      },
      (a) => { // 4 · Hang Đom Đóm — dơi đêm, nhím gai (1 tim)
        a.ground(0, 18); a.put(11, 4, 'v'); a.row(4, 8, 4, 'o'); a.put(7, 6, '?'); a.put(8, 6, '=');
        a.row(19, 7, 3, 'o');
        a.ground(22, 40); a.put(29, 9, 'h'); a.row(25, 6, 4, '='); a.row(25, 5, 4, 'o'); a.put(33, 4, 'v'); a.put(37, 9, 'M'); a.row(38, 3, 3, '='); a.row(38, 2, 3, 'o');
        a.row(42, 7, 2, '='); a.row(42, 6, 2, 'o');
        a.ground(45, 62); a.put(47, 9, 'F'); a.put(52, 9, 'h'); a.put(55, 4, 'v'); a.put(57, 6, '?'); a.put(58, 6, '?'); a.put(61, 9, 'h');
        a.row(64, 8, 2, '='); a.row(64, 7, 2, 'o'); a.put(65, 3, 'v');
        a.ground(67, 84); a.stairs(70); a.put(77, 9, 'h'); a.put(79, 4, 'v'); a.put(82, 9, '^');
        a.row(86, 7, 2, '='); a.row(86, 6, 2, 'o');
        a.ground(89, 123); a.put(91, 9, 'F'); a.put(96, 9, 'h'); a.put(99, 4, 'v'); a.put(101, 6, '?'); a.put(104, 9, '^'); a.put(108, 9, 'h'); a.row(110, 8, 3, 'o'); a.put(113, 4, 'v'); a.put(118, 9, 'G');
      },
      (a) => { // 5 · Lâu Đài Cầu Vồng — ma lửa, khổng lồ đá kẹo (1 tim)
        a.ground(0, 18); a.put(13, 6, 'w'); a.row(4, 8, 4, 'o'); a.put(8, 6, '?'); a.put(9, 6, '='); a.put(10, 6, '?');
        a.row(20, 7, 2, '='); a.row(20, 6, 2, 'o');
        a.ground(23, 42); a.put(31, 9, 'g'); a.row(26, 6, 3, '='); a.row(26, 5, 3, 'o'); a.put(35, 5, 'w'); a.put(38, 9, '^'); a.put(39, 9, '^'); a.put(41, 9, 'M');
        a.row(43, 3, 4, '='); a.row(43, 2, 4, 'o'); a.put(46, 8, '=');
        a.ground(48, 66); a.put(50, 9, 'F'); a.put(55, 9, 'g'); a.put(58, 6, 'w'); a.put(60, 6, '?'); a.put(61, 6, '?'); a.put(64, 9, 'g');
        a.row(68, 7, 2, '='); a.row(68, 6, 2, 'o'); a.put(69, 3, 'w');
        a.ground(71, 90); a.stairs(74); a.put(81, 9, 'g'); a.row(83, 6, 3, '='); a.row(83, 5, 3, 'o'); a.put(85, 3, 'w'); a.put(88, 9, '^');
        a.row(92, 7, 2, '='); a.row(92, 6, 2, 'o');
        a.ground(95, 123); a.put(97, 9, 'F'); a.put(102, 9, 'g'); a.put(105, 5, 'w'); a.put(108, 9, '^'); a.put(110, 6, '?'); a.put(113, 9, 'g'); a.row(110, 8, 2, 'o'); a.put(119, 9, 'G');
      }
    ];
    const buildGrid = (li) => {
      const g = [];
      for (let y = 0; y < H; y++) g.push(new Array(W).fill('.'));
      const put = (x, y, c) => { if (x >= 0 && x < W && y >= 0 && y < H) g[y][x] = c; };
      const api = {
        put,
        ground: (a, b) => { for (let x = a; x <= b; x++) for (let y = GROUND; y < H; y++) put(x, y, '#'); },
        row: (x, y, n, c) => { for (let i = 0; i < n; i++) put(x + i, y, c); },
        stairs: (x) => { put(x, 9, '#'); put(x + 1, 8, '#'); put(x + 1, 9, '#'); put(x + 2, 7, '#'); put(x + 2, 8, '#'); put(x + 2, 9, '#'); }
      };
      LAYOUTS[li](api);
      return g;
    };

    class Level extends P.Scene {
      constructor() { super('Level'); }

      create(data) {
        const d = (data && data.level !== undefined) ? data : (self.pendingData || {});
        const li = this.li = Math.max(0, Math.min(LANDS.length - 1, d.level | 0));
        const L = this.L = LANDS[li];
        makeCommon(this);
        makeLand(this, li, L);
        if (!self.spritesReady) {
          const map = {};
          ['capy0', 'capy1', 'capyB', 'slug0', 'bird0', 'crab0', 'bat0', 'hedgehog0', 'wisp0', 'golem0', 'yuzu', 'heart', 'pWings', 'flyXmasI', 'flyBroomI', 'flyPatinI', 'flyKoiI', 'flyMoonI', 'flyBalloonI', 'flyPillowI', 'flyCookieI', 'evChocoBar', 'evSweetHat', 'evTruffle', 'teeChocoB0', 'teeChocoBI', 'teeChocoBW', 'teeChocoW0', 'teeChocoWI', 'teeChocoWW', 'evNightcap', 'evPotion', 'evPillow', 'evMoonZ', 'teePajama0', 'teePajamaI', 'teePajamaW', 'pBow', 'pStar', 'pStar2', 'pDouble', 'mush', 'flower', 'flower2', 'shroom', 'qbox', 'evLixi', 'evMai', 'evLantern', 'evStarLantern', 'evMooncake', 'evPumpkin', 'evCandy', 'evSnow', 'evTree', 'evGift', 'evCandle', 'evCake', 'evBalloon', 'evBalloonB', 'evBalloonY', 'evPartyHat', 'evCakeHat', 'evSmoothie', 'evShirtIcon', 'evPolkaIcon', 'evShirtP', 'evShirtC', 'evBeardIcon', 'evHatXmas', 'shirt0', 'shirtP0', 'shirtC0', 'beard', 'wsShirt', 'wsPolka', 'wsCake', 'evCrown', 'evAuraIcon', 'teeExplorer0', 'teeExplorerI', 'teeExplorerW', 'teeSkate0', 'teeSkateI', 'teeSkateW', 'pine', 'evHelmet', 'evSticker', 'evCone', 'evSkateIcon', 'ghost', 'witch', 'skyLantern', 'moonTree', 'sleigh', 'bBanhChung', 'bBanhChungI', 'bCakePack', 'bCakePackI', 'bGiftSack', 'bGiftSackI', 'bLixi', 'bLixiI', 'bPumpkin', 'bPumpkinI', 'bStarLantern', 'bStarLanternI', 'beard', 'capy0', 'evAntlers', 'evBeardIcon', 'evCakeHat', 'evHatTet', 'evHatWitch', 'evHatXmas', 'evMaiPin', 'evPartyHat', 'evPumpkinHat', 'evRabbitEars', 'evShirtC', 'evShirtIcon', 'evShirtP', 'fBatMask', 'fBatMaskI', 'fRabbitMask', 'fRabbitMaskI', 'fRedGlasses', 'fRedGlassesI', 'fScarf', 'fScarfI', 'fStarGlasses', 'fStarGlassesI', 'shirt0', 'shirtC0', 'shirtP0', 'teeAoDai0', 'teeAoDaiI', 'teeAoDaiW', 'teeMoon0', 'teeMoonI', 'teeMoonW', 'teePumpkin0', 'teePumpkinI', 'teePumpkinW', 'teeSweater0', 'teeSweaterI', 'teeSweaterW', 'wsCake', 'wsPolka', 'wsShirt'].forEach((k) => {
            try { map[k] = this.textures.getBase64(k); } catch (e) {}
          });
          self.spritesReady = true;
          self.setState({ spr: map });
        }

        this.playing = !!d.playing;
        this.ended = false;
        this.invulnUntil = 0;
        this.fastUntil = 0;
        this.floatUntil = 0;
        this.sweetUntil = 0; this.sleepUntil = 0;
        this.knockUntil = 0;
        this.lastGround = -9999;
        this.jumpBufferUntil = 0;
        self.ctl.jumpPressed = false;
        this.form = 'normal';
        this.starUntil = 0;
        this.tinyUntil = 0;
        this.tinted = false;
        this.doubleUntil = 0;
        this.bowUntil = 0;
        this.superUntil = 0;
        this.nextShot = 0;
        this.wingsUntil = 0;
        this.facing = 1;
        self.setPower('');

        const grid = this.grid = buildGrid(li);
        const worldW = W * TS, worldH = H * TS;
        this.physics.resume();
        this.physics.world.setBounds(0, 0, worldW, worldH + 200);
        this.physics.world.setBoundsCollision(true, true, false, false);
        this.cameras.main.setBackgroundColor(L.sky[5]);

        this.bg = ['sky', 'hills', 'trees', 'bushes'].map((n, i) => this.add.tileSprite(0, 0, 320, 180, n + li).setOrigin(0).setScrollFactor(0).setDepth(i));
        this.bgFactor = [0.03, 0.12, 0.3, 0.55];

        for (let i = 0; i < L.flies; i++) {
          const f = this.add.image(10 + (i * 37) % 600, 30 + (i * 53) % 120, 'spark').setScrollFactor(0.45).setDepth(4).setAlpha(0.2);
          this.tweens.add({ targets: f, alpha: 0.95, y: f.y - 8 - (i % 4) * 3, duration: 1400 + (i % 5) * 300, yoyo: true, repeat: -1, delay: i * 130, ease: 'Sine.inOut' });
        }

        const solidAt = (x, y) => x >= 0 && x < W && y >= 0 && y < H && (grid[y][x] === '#' || grid[y][x] === '=' || grid[y][x] === '?');
        this.solidAt = solidAt;

        this.solids = this.physics.add.staticGroup();
        this.hazards = this.physics.add.staticGroup();
        this.mushes = this.physics.add.staticGroup();
        this.yuzus = this.physics.add.staticGroup();
        this.flags = this.physics.add.staticGroup();
        this.walkers = this.physics.add.group();
        this.flyers = this.physics.add.group({ allowGravity: false });
        this.powers = this.physics.add.group();
        this.arrows = this.physics.add.group({ allowGravity: false });
        this.respawn = { x: 2 * TS + 8, y: 9 * TS };
        let total = 0;

        for (let y = 0; y < H; y++) {
          for (let x = 0; x < W; x++) {
            const c = grid[y][x], X = x * TS, Y = y * TS;
            if (c === '#') {
              const top = !(y > 0 && grid[y - 1][x] === '#');
              this.solids.create(X + 8, Y + 8, (top ? 'gtop' : 'gfill') + li).setDepth(6);
              if (top && grid[y - 1] && grid[y - 1][x] === '.') {
                if ((x * 7) % 5 === 1) this.add.image(X + 4 + ((x * 13) % 9), Y, 'flower').setOrigin(0.5, 1).setDepth(5);
                else if ((x * 3) % 7 === 2) this.add.image(X + 6 + ((x * 5) % 5), Y, x % 2 ? 'shroom' : 'flower2').setOrigin(0.5, 1).setDepth(5);
                else if ((x * 11) % 13 === 5) this.add.image(X + 8, Y, ['bigshroom', 'cloudlet', 'crystal', 'lantern', 'lolli'][li]).setOrigin(0.5, 1).setDepth(5);
                else if ((x * 5) % 9 === 4) this.add.image(X + 4 + (x % 8), Y, 'tuft').setOrigin(0.5, 1).setDepth(5);
                else if ((x * 7) % 17 === 3) this.add.image(X + 8, Y, 'rock').setOrigin(0.5, 1).setDepth(5);
              }
            } else if (c === '=') {
              this.solids.create(X + 8, Y + 8, 'block' + li).setDepth(6);
            } else if (c === '?') {
              const bx = this.solids.create(X + 8, Y + 8, 'qbox').setDepth(6);
              bx.qkind = 'random'; bx.qused = false;
            } else if (c === 'o') {
              const yz = this.yuzus.create(X + 8, Y + 8, 'yuzu').setDepth(7);
              this.tweens.add({ targets: yz, y: Y + 6, duration: 700, yoyo: true, repeat: -1, ease: 'Sine.inOut', delay: (x * 90) % 700 });
              total++;
            } else if (ECHAR[c]) {
              const type = ECHAR[c], T = ET[type];
              let e;
              if (T.walk) {
                e = this.walkers.create(X + 8, Y + 16 - T.h / 2, type + '0').setDepth(8);
                e.dir = -1;
              } else {
                e = this.flyers.create(X + 8, Y + 8, type + '0').setDepth(8);
                e.body.moves = false;
                e.x0 = X + 8; e.y0 = Y + 8; e.cx = X + 8; e.ph = x * 0.7;
              }
              e.body.setSize(T.body[0], T.body[1]).setOffset(T.body[2], T.body[3]);
              e.etype = type; e.hp = T.hp || 1; e.speed = T.speed || 0; e.noHit = 0;
              e.play(type + '-move');
            } else if (c === '^') {
              const h = this.hazards.create(X + 8, Y + 8, 'thorn').setDepth(6);
              h.body.setSize(12, 6, false); h.body.setOffset(2, 9);
            } else if (c === 'M') {
              const m = this.mushes.create(X + 8, Y + 8, 'mush').setDepth(6);
              m.body.setSize(14, 7, false); m.body.setOffset(1, 3);
            } else if (c === 'F') {
              const f = this.flags.create(X + 6, Y + 4, 'flagOff').setDepth(5);
              f.lit = false;
            } else if (c === 'G') {
              this.add.image(X + 8, Y + 16, 'spring').setOrigin(0.5, 1).setDepth(5);
              this.goal = this.add.zone(X + 8, Y + 6, 36, 20);
              this.physics.add.existing(this.goal, true);
              this.time.addEvent({ delay: 260, loop: true, callback: () => {
                const p = this.add.rectangle(X - 12 + Math.random() * 40, Y + 4, 2, 2, 0xffffff, 0.85).setDepth(7);
                this.tweens.add({ targets: p, y: p.y - 20 - Math.random() * 12, x: p.x + (Math.random() * 8 - 4), alpha: 0, duration: 1400, onComplete: () => p.destroy() });
              } });
            }
          }
        }

        // liquid in the pits (Hồ Pha Lê, Lâu Đài Cầu Vồng)
        // welcome sign and butterflies
        this.add.image(TS + 2, GROUND * TS, 'sign').setOrigin(0.5, 1).setDepth(5);
        const bTints = [0xffffff, 0xd8ccff, 0xbff3ff, 0xfff1a1];
        for (let i = 0; i < 7; i++) {
          const bx = 140 + i * 270 + (i * 37) % 90, by = 60 + (i * 29) % 60;
          const bf = this.add.sprite(bx, by, 'bfly0').setDepth(7.5).setTint(bTints[i % 4]);
          bf.play('bfly');
          this.tweens.add({ targets: bf, x: bx + 46, duration: 2600 + i * 300, yoyo: true, repeat: -1, ease: 'Sine.inOut' });
          this.tweens.add({ targets: bf, y: by - 14, duration: 900 + i * 120, yoyo: true, repeat: -1, ease: 'Sine.inOut' });
        }

        if (L.liquid) {
          for (let x = 0; x < W; x++) {
            if (grid[GROUND][x] !== '.') continue;
            this.add.rectangle(x * TS, 172, TS, 20, hex(L.liquid[0]), 0.92).setOrigin(0).setDepth(9.5);
            const w = this.add.rectangle(x * TS + ((x * 5) % 10), 172, 4, 1, hex(L.liquid[1]), 1).setOrigin(0).setDepth(9.6);
            this.tweens.add({ targets: w, x: w.x + 4, duration: 900, yoyo: true, repeat: -1, ease: 'Sine.inOut' });
          }
        }

        this.stats = { score: d.score || 0, yuzu: 0, lives: d.lives || self.startLives(), total };
        self.sync(this.stats);

        const pl = this.player = this.physics.add.sprite(this.respawn.x, this.respawn.y, 'capy0').setDepth(9);
        pl.body.setSize(18, 10).setOffset(3, 6);
        pl.body.setMaxVelocity(200, 420);
        pl.setCollideWorldBounds(true);
        pl.play('capy-idle');
        this.wing = this.add.image(pl.x, pl.y, 'wing').setDepth(9.2).setVisible(false);
        // ---- holiday event in the level ----
        const ev = this.ev = self.eventKey();
        this.costume = null;
        if (ev) {
          if (ev === 'tet') {
            // Tết night: deep blue sky (behind the hills), red & gold blocks
            this.add.rectangle(0, 0, 320, 180, 0x14205a, 0.88).setOrigin(0).setScrollFactor(0).setDepth(0.5);
            for (let i = 0; i < 26; i++) { const st = this.add.rectangle((i * 47) % 320, 6 + (i * 29) % 70, 1, 1, 0xfff3c4, 0.9).setScrollFactor(0).setDepth(0.6); this.tweens.add({ targets: st, alpha: 0.2, duration: 700 + (i % 5) * 220, yoyo: true, repeat: -1 }); }
            this.solids.children.iterate((b) => { if (!b) return; const k = b.texture.key; if (k === 'qbox') b.setTint(0xff9a6b); else if (k.indexOf('block') === 0) b.setTint(0xff8c8c); });
          }
          // ---- festival skies (behind the hills) ----
          const night = { trungthu: 0x0b1230, halloween: 0x0a1316, xmas: 0x0a1c28 }[ev];
          if (night) {
            this.add.rectangle(0, 0, 320, 180, night, 0.86).setOrigin(0).setScrollFactor(0).setDepth(0.5);
            for (let i = 0; i < 30; i++) { const st = this.add.rectangle((i * 47 + 13) % 320, 5 + (i * 29) % 80, 1, 1, 0xfff8e0, 0.9).setScrollFactor(0).setDepth(0.55); this.tweens.add({ targets: st, alpha: 0.15, duration: 600 + (i % 6) * 230, yoyo: true, repeat: -1 }); }
          }
          if (ev === 'bday') {
            [0x4a2a7a, 0x6a3a8f, 0x8f4a9a, 0xb35aa5, 0xd56fae, 0xf08bb6].forEach((c, i) => this.add.rectangle(0, i * 30, 320, 30, c, 0.62).setOrigin(0).setScrollFactor(0).setDepth(0.5));
          }
          if (!this.textures.exists('glow')) {
            const gt = this.textures.createCanvas('glow', 32, 32), gc = gt.getContext(), gr = gc.createRadialGradient(16, 16, 0, 16, 16, 16);
            gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.3, 'rgba(255,255,255,0.6)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
            gc.fillStyle = gr; gc.fillRect(0, 0, 32, 32); gt.refresh();
          }
          const glow = (x, y, r, col) => this.add.image(x, y, 'glow').setTint(col).setScale(r / 5).setAlpha(0.85).setScrollFactor(0).setDepth(0.56).setBlendMode('ADD');
          if (ev === 'trungthu') {
            glow(262, 42, 16, 0xffd36e);
            this.add.circle(262, 42, 16, 0xfff1b0, 1).setScrollFactor(0).setDepth(0.57);
            this.add.image(262, 46, 'moonTree').setScrollFactor(0).setDepth(0.58).setAlpha(0.7);
            const lantern = (lx, ly) => {
              const g = this.add.image(lx, ly, 'glow').setTint(0xff9a3a).setScale(0.75).setAlpha(0.9).setScrollFactor(0).setDepth(0.6).setBlendMode('ADD');
              const l = this.add.image(lx, ly, 'skyLantern').setScrollFactor(0).setDepth(0.61);
              const dur = (ly + 30) * (70 + Math.random() * 40);
              this.tweens.add({ targets: [g, l], y: -24, x: lx + 10 + Math.random() * 16, duration: dur, onComplete: () => { g.destroy(); l.destroy(); } });
              this.tweens.add({ targets: g, alpha: 0.5, duration: 700, yoyo: true, repeat: -1 });
            };
            for (let i = 0; i < 12; i++) lantern(12 + (i * 67) % 296, 20 + (i * 37) % 150);
            this.time.addEvent({ delay: 1000, loop: true, callback: () => lantern(10 + Math.random() * 300, 192) });
          }
          if (ev === 'halloween') {
            glow(262, 36, 14, 0xfff3c4);
            this.add.circle(262, 36, 14, 0xfff3c4, 1).setScrollFactor(0).setDepth(0.57);
            this.add.circle(268, 32, 13, 0x0a1316, 1).setScrollFactor(0).setDepth(0.58);
            for (let i = 0; i < 4; i++) {
              const gh = this.add.image(40 + i * 75, 40 + (i % 2) * 26, 'ghost').setScrollFactor(0).setDepth(0.62).setAlpha(0.85);
              this.tweens.add({ targets: gh, x: gh.x + 18, y: gh.y - 10, duration: 2400 + i * 400, yoyo: true, repeat: -1, ease: 'Sine.inOut' });
            }
            const wt = this.add.image(-30, 30, 'witch').setScrollFactor(0).setDepth(0.63);
            this.tweens.add({ targets: wt, x: 360, duration: 9000, repeat: -1, repeatDelay: 3000 });
            this.tweens.add({ targets: wt, y: 44, duration: 1300, yoyo: true, repeat: -1, ease: 'Sine.inOut' });
            for (let i = 0; i < 7; i++) {
              const wx = 20 + i * 45, wy = 110 + (i % 3) * 18;
              const a = this.add.image(wx, wy, 'glow').setTint(0x6effbe).setScale(0.6).setScrollFactor(0.3).setDepth(4.4).setBlendMode('ADD');
              const b = this.add.circle(wx, wy, 2, 0xc4ffe6, 1).setScrollFactor(0.3).setDepth(4.41);
              this.tweens.add({ targets: [a, b], x: '+=22', y: '-=14', alpha: { from: 1, to: 0.3 }, duration: 1800 + i * 300, yoyo: true, repeat: -1, ease: 'Sine.inOut' });
            }
            this.solids.children.iterate((bk) => { if (bk && bk.texture.key.indexOf('block') === 0) bk.setTint(0xc9a8ff); });
          }
          if (ev === 'xmas') {
            // pine trees instead of the mushroom trees
            gfx(this, 'xmasTrees', 320, 180, (g) => {
              [[24, 84], [92, 108], [160, 76], [228, 100], [296, 88]].forEach((t) => [-320, 0, 320].forEach((o) => {
                const x = t[0] + o, h = t[1], base = 160;
                g.fillStyle(0x6b4a2a, 1); g.fillRect(x - 4, base - 10, 8, 30);
                for (let k = 0; k < 4; k++) {
                  const w = h * 0.62 * (1 - k * 0.2), y0 = base - 6 - k * h * 0.22, th = h * 0.36;
                  g.fillStyle(k % 2 ? 0x2f8a4a : 0x267a40, 1); g.fillTriangle(x - w / 2, y0, x + w / 2, y0, x, y0 - th);
                  g.fillStyle(0xffffff, 0.92); g.fillTriangle(x - w * 0.18, y0 - th * 0.62, x + w * 0.18, y0 - th * 0.62, x, y0 - th);
                }
                g.fillStyle(0xffd36e, 1); g.fillRect(x - 2, base - 6 - 3 * h * 0.22 - h * 0.36 - 4, 4, 4);
                [[-8, -20, 0xff5c6c], [6, -34, 0xffd36e], [-4, -48, 0x8fd0ff], [9, -14, 0xff5c6c]].forEach((q) => { g.fillStyle(q[2], 1); g.fillRect(x + q[0], base + q[1], 2, 2); });
              }));
            });
            this.bg[2].setTexture('xmasTrees');
            this.children.list.forEach((o) => { if (o.texture && o.texture.key === 'bigshroom') o.setTexture('pine'); else if (o.texture && o.texture.key === 'shroom') o.setTexture('evTree'); });
            glow(262, 38, 15, 0xe6f2ff);
            this.add.circle(262, 38, 15, 0xf2f8ff, 1).setScrollFactor(0).setDepth(0.57);
            const sl = this.add.image(-40, 24, 'sleigh').setScrollFactor(0).setDepth(0.63);
            this.tweens.add({ targets: sl, x: 380, duration: 11000, repeat: -1, repeatDelay: 4000 });
            this.tweens.add({ targets: sl, y: 34, duration: 1500, yoyo: true, repeat: -1, ease: 'Sine.inOut' });
            const lc = [0xff5c6c, 0xffd36e, 0x4fae66, 0x8fd0ff];
            for (let i = 0; i < 27; i++) { const bl = this.add.circle(6 + i * 12, 4 + (i % 2) * 3, 1.5, lc[i % 4], 1).setScrollFactor(0).setDepth(4.5); this.tweens.add({ targets: bl, alpha: 0.25, duration: 500, yoyo: true, repeat: -1, delay: (i % 2) * 500 }); }
          }
          if (ev === 'bday') {
            const bk = ['evBalloon', 'evBalloonB', 'evBalloonY'];
            for (let i = 0; i < 9; i++) {
              const bx = 15 + (i * 71) % 300, b = this.add.image(bx, 200 + (i % 3) * 14, bk[i % 3]).setScrollFactor(0).setDepth(0.62).setAlpha(0.85);
              this.tweens.add({ targets: b, y: -20, x: '+=10', duration: 11000 + (i % 4) * 2000, repeat: -1, delay: i * 900 });
            }
          }
          const tint = { tet: [0xff6b6b, 0.07], trungthu: [0xffc94d, 0.08], halloween: [0x5a3a8a, 0.14], xmas: [0xd6ecff, 0.12], bday: [0xffb3d1, 0.08], patin: [0xbff0ff, 0.06], sleep: [0xb9a8ff, 0.05], choco: [0xc98a5a, 0.07] }[ev];
          this.add.rectangle(0, 0, 320, 180, tint[0], tint[1]).setOrigin(0).setScrollFactor(0).setDepth(3.5);
          // hanging lanterns (Tết, Trung Thu)
          if (ev === 'tet' || ev === 'trungthu') {
            for (let x = 3; x < W; x += 9) {
              const lx = x * TS + 8, ly = 18 + (x * 7) % 22;
              this.add.rectangle(lx, 0, 1, ly, 0x3b2a52, 0.7).setOrigin(0.5, 0).setDepth(4.5);
              const ln = this.add.image(lx, ly, ev === 'tet' ? 'evLantern' : 'evStarLantern').setOrigin(0.5, 0).setDepth(4.5);
              this.tweens.add({ targets: ln, angle: { from: -7, to: 7 }, duration: 1300 + (x % 5) * 140, yoyo: true, repeat: -1, ease: 'Sine.inOut' });
            }
          }
          // fireworks in the sky on Capy's real birthday (23/5)
          if ((ev === 'bday' && self.isCapyDay()) || ev === 'tet') {
            const fwc = ev === 'tet' ? [0xffd36e, 0xff5c6c, 0xfff3c4, 0xffad42, 0xff8ad8] : [0xff7aa2, 0xffd36e, 0x8fd0ff, 0xa6e8b0, 0xc9a8ff, 0xffad42];
            const fwDepth = ev === 'tet' ? 0.7 : 4.6;
            this.time.addEvent({ delay: 1100, loop: true, callback: () => {
              const cx = 30 + Math.random() * 260, cy = 18 + Math.random() * 50, col = fwc[Math.floor(Math.random() * fwc.length)];
              for (let i = 0; i < 12; i++) {
                const a = (i / 12) * Math.PI * 2, d = 18 + Math.random() * 8;
                const sp = this.add.rectangle(cx, cy, 2, 2, col, 1).setScrollFactor(0).setDepth(fwDepth);
                this.tweens.add({ targets: sp, x: cx + Math.cos(a) * d, y: cy + Math.sin(a) * d + 6, alpha: 0, duration: 900, ease: 'Cubic.out', onComplete: () => sp.destroy() });
              }
            } });
          }
          // floating balloons + confetti (Capy's birthday)
          if (ev === 'bday') {
            const bk = ['evBalloon', 'evBalloonB', 'evBalloonY'];
            for (let x = 3; x < W; x += 8) {
              const bl = this.add.image(x * TS + 8, 22 + (x * 7) % 26, bk[x % 3]).setDepth(4.5);
              this.tweens.add({ targets: bl, y: bl.y - 6, angle: { from: -5, to: 5 }, duration: 1500 + (x % 5) * 160, yoyo: true, repeat: -1, ease: 'Sine.inOut' });
            }
            const cc = [0xff9bb8, 0xffd36e, 0x8fd0ff, 0xa6e8b0, 0xc9a8ff];
            for (let i = 0; i < 40; i++) {
              const f = this.add.rectangle((i * 53) % 330, -10 - (i * 17) % 120, 2, 2, cc[i % 5], 1).setScrollFactor(0.6).setDepth(8.5);
              this.tweens.add({ targets: f, y: 200, x: f.x + ((i % 2) ? 14 : -14), angle: 360, duration: 4600 + (i % 7) * 500, repeat: -1, delay: (i * 211) % 4000 });
            }
          }
          if (ev === 'choco') {
            // caramel sky with melting chocolate dripping from the top
            [0xffe7d6, 0xfbd9c2, 0xf6cbae, 0xf0bd9b, 0xeab08a, 0xe3a37a].forEach((c, i) => this.add.rectangle(0, i * 30, 320, 30, c, 0.6).setOrigin(0).setScrollFactor(0).setDepth(0.5));
            this.add.rectangle(0, 0, 320, 9, 0x5a3418, 1).setOrigin(0).setScrollFactor(0).setDepth(0.62);
            this.add.rectangle(0, 9, 320, 2, 0x8a5530, 1).setOrigin(0).setScrollFactor(0).setDepth(0.62);
            for (let i = 0; i < 24; i++) {
              const x = 4 + i * 13 + (i * 7) % 5, w = 4 + (i % 3), h = 6 + (i * 11) % 18;
              const d = this.add.rectangle(x, 8, w, h, 0x5a3418, 1).setOrigin(0.5, 0).setScrollFactor(0).setDepth(0.61);
              const tip = this.add.circle(x, 8 + h, w / 2 + 0.5, 0x5a3418, 1).setScrollFactor(0).setDepth(0.61);
              this.tweens.add({ targets: d, scaleY: { from: 0.7, to: 1.5 }, duration: 2600 + (i % 5) * 500, yoyo: true, repeat: -1, ease: 'Sine.inOut', delay: i * 170, onUpdate: () => tip.setY(8 + h * d.scaleY) });
              if (i % 4 === 1) {
                const drop = this.add.circle(x, 8 + h, 1.5, 0x5a3418, 1).setScrollFactor(0).setDepth(0.6).setAlpha(0);
                this.tweens.add({ targets: drop, y: { from: 14 + h, to: 150 }, alpha: { from: 1, to: 0 }, duration: 2400, repeat: -1, repeatDelay: 1800 + (i % 3) * 900, delay: i * 400, ease: 'Quad.in' });
              }
            }
          }
          if (ev === 'sleep') {
            this.cycleStart = this.time.now; this.isNight = false;
            this.nightSky = this.add.rectangle(0, 0, 320, 180, 0x1d1648, 1).setAlpha(0).setOrigin(0).setScrollFactor(0).setDepth(0.5);
            this.nightStars = [];
            for (let i = 0; i < 30; i++) this.nightStars.push(this.add.rectangle((i * 47 + 13) % 320, 5 + (i * 29) % 80, 1, 1, 0xfff8e0, 1).setScrollFactor(0).setDepth(0.55).setAlpha(0));
            this.nightMoon = this.add.image(270, 26, 'evMoonZ').setScrollFactor(0).setDepth(0.56).setScale(2).setAlpha(0);
            this.nightShade = this.add.rectangle(0, 0, 320, 180, 0x2a2070, 1).setAlpha(0).setOrigin(0).setScrollFactor(0).setDepth(8.7);
          }
          // ground decorations
          const gKey = { tet: 'evMai', trungthu: 'evMooncake', halloween: 'evPumpkin', xmas: 'evTree', bday: 'evCake', patin: 'evCone', sleep: 'evPillow', choco: 'evTruffle' }[ev];
          for (let x = 4; x < W; x += 7) {
            for (let y = 1; y < H; y++) {
              if (grid[y][x] === '#' && grid[y - 1][x] === '.') { this.add.image(x * TS + 4, y * TS, gKey).setOrigin(0.5, 1).setDepth(5.2); break; }
            }
          }
          // falling snow (Giáng Sinh) / drifting bats (Halloween)
          if (ev === 'xmas') {
            for (let i = 0; i < 46; i++) {
              const f = this.add.rectangle((i * 53) % 330, -10 - (i * 17) % 120, 2, 2, 0xffffff, 0.9).setScrollFactor(0.6).setDepth(8.5);
              this.tweens.add({ targets: f, y: 200, x: f.x + 18, duration: 4200 + (i % 7) * 500, repeat: -1, delay: (i * 211) % 4000 });
            }
          }
          if (ev === 'halloween') {
            for (let i = 0; i < 4; i++) {
              const bt = this.add.sprite(60 + i * 80, 30 + (i % 2) * 22, 'bat0').setScrollFactor(0.5).setDepth(4.4).setAlpha(0.75).setTint(0x8a6bc8);
              bt.play('bat-move');
              this.tweens.add({ targets: bt, x: bt.x + 40, y: bt.y + 10, duration: 2200 + i * 300, yoyo: true, repeat: -1, ease: 'Sine.inOut' });
            }
          }
          // holiday bonus items: +5 yuzu each
          const itemKey = { tet: 'evLixi', trungthu: 'evMooncake', halloween: 'evCandy', xmas: 'evGift', bday: 'evCandle', patin: 'evSticker', sleep: 'evNightcap', choco: 'evChocoBar' }[ev];
          this.evItems = this.physics.add.staticGroup();
          [9, 21, 33, 47, 63, 79, 95, 111].forEach((x) => {
            let y = 7;
            while (y > 2 && grid[y][x] !== '.') y--;
            if (grid[y][x] !== '.') return;
            const it = this.evItems.create(x * TS + 8, y * TS + 8, itemKey).setDepth(7);
            this.tweens.add({ targets: it, y: it.y - 3, duration: 650, yoyo: true, repeat: -1, ease: 'Sine.inOut', delay: x * 30 });
            if (ev === 'patin') {
              // stickers sparkle so they are easy to spot
              it.glowImg = this.add.image(it.x, it.y, 'glow').setTint(0xfff27a).setScale(0.9).setDepth(6.9).setBlendMode('ADD');
              this.tweens.add({ targets: it.glowImg, scale: 1.3, alpha: 0.45, duration: 520, yoyo: true, repeat: -1, ease: 'Sine.inOut' });
              this.tweens.add({ targets: it.glowImg, y: it.y - 3, duration: 650, yoyo: true, repeat: -1, ease: 'Sine.inOut', delay: x * 30 });
            }
          });
          if (ev === 'patin') {
            this.time.addEvent({ delay: 260, loop: true, callback: () => {
              const live = this.evItems.getChildren().filter((c) => c.active);
              if (!live.length) return;
              const c = live[Math.floor(Math.random() * live.length)];
              const sp = this.add.image(c.x + (Math.random() * 14 - 7), c.y + (Math.random() * 12 - 6), 'spark').setDepth(7.1).setBlendMode('ADD');
              this.tweens.add({ targets: sp, scale: { from: 0.4, to: 1.4 }, alpha: { from: 1, to: 0 }, angle: 90, duration: 500, onComplete: () => sp.destroy() });
              c.setTint(0xffffff); this.tweens.addCounter({ from: 0, to: 1, duration: 120, onComplete: () => c.active && c.clearTint() });
            } });
          }
          this.physics.add.overlap(pl, this.evItems, (p, it) => {
            it.disableBody(true, true);
            if (it.glowImg) { it.glowImg.destroy(); it.glowImg = null; }
            if (ev === 'bday') { this.stats.score += 20; self.sync(this.stats); self.addCandles(1, true); self.sfx('coin'); this.burst(it.x, it.y, 'spark', 8); return; }
            this.stats.score += 50; this.stats.yuzu += 5; self.sync(this.stats); self.addWallet(5); self.addCandles(ev === 'tet' ? 2 : 1, true);
            self.sfx('double'); this.burst(it.x, it.y, 'spark', 10);
          });
        }
        // capybara costume: bought cake hat first, otherwise the event outfit; plus the rainbow shirt
        this.shirt = null; this.beard = null;
        this.refreshCostume = () => {
          const wear = (self.state.wardrobe || {}).wear || {}, p = this.player, find = (id) => self.wearItems.find((x) => x.id === id && self.canWear(id)) || null;
          ['costume', 'shirt', 'beard', 'bagSpr', 'shoe'].forEach((k) => { if (this[k]) { this[k].destroy(); this[k] = null; } });
          (this.auraDots || []).forEach((d) => d.destroy()); this.auraDots = null;
          let ck = null;
          const h = find(wear.head);
          if (h) { ck = h.spr; this.costumeOff = h.off; }
          else if (this.ev) {
            ck = { tet: 'evHatTet', trungthu: 'evStarLantern', halloween: 'evHatWitch', xmas: 'evHatXmas', bday: 'evPartyHat', patin: 'evHelmet', sleep: 'evNightcap', choco: 'evSweetHat' }[this.ev];
            this.costumeOff = { tet: [5, -5.5], trungthu: [15, -1], halloween: [5.5, -8], xmas: [5, -7], bday: [6, -7], patin: [5, -6], sleep: [5, -7], choco: [5, -7] }[this.ev];
          }
          this.costumeFixed = ck === 'evStarLantern';
          if (ck) { this.costume = this.add.image(p.x, p.y, ck).setDepth(9.3); if (this.costumeFixed) this.costume.setScale(0.75); }
          const bd = find(wear.body); this.shirtKey = bd ? bd.spr : '';
          if (this.shirtKey) this.shirt = this.add.image(p.x, p.y, this.shirtKey + '0').setDepth(9.1);
          const bg = find(wear.bag); if (bg) this.bagSpr = this.add.image(p.x, p.y, bg.ov).setDepth(9.12);
          const fc = find(wear.face); if (fc) this.beard = this.add.image(p.x, p.y, fc.ov).setDepth(9.15);
          if (find(wear.aura)) {
            if (!this.textures.exists('glow')) {
              const gt = this.textures.createCanvas('glow', 32, 32), gc = gt.getContext(), gr = gc.createRadialGradient(16, 16, 0, 16, 16, 16);
              gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.3, 'rgba(255,255,255,0.6)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
              gc.fillStyle = gr; gc.fillRect(0, 0, 32, 32); gt.refresh();
            }
            this.auraDots = [];
            for (let i = 0; i < 6; i++) {
              this.auraDots.push(this.add.image(p.x, p.y, 'glow').setTint(0xffc21a).setScale(0.3).setDepth(9.4));
              this.auraDots.push(this.add.rectangle(p.x, p.y, 2, 2, 0xffd84a, 1).setStrokeStyle(0.5, 0xb8860b).setDepth(9.41));
            }
          }
          const ft = find(wear.feet) || (this.ev === 'patin' ? find('sneakerW') : null);
          this.skates = !!(ft && ft.fast);
          this.shoeKind = ft ? ft.shoe : ''; this.shoeColor = ft ? self.itemColor(ft) : ''; this.shoeFrame = '';
          if (ft) this.shoe = this.add.image(p.x, p.y, this.shoeTex('capy0')).setDepth(9.05);
          this.trail = !!(ft && ft.trail);
        };
        this.refreshCostume();
        // online friends in this land
        this.ghosts = {};
        if (this.playing) self.enterLand(li);
        this.botTrail = []; this.botList = null; this.myEmo = null; this.myEmoEl = null; this.emoBar = null;
        if (this.playing) this.makeEmoBar();
        this.events.once('shutdown', () => { if (this.emoBar) this.emoBar.remove(); if (this.myEmoEl) this.myEmoEl.remove(); this.emoBar = this.myEmoEl = null; });
        this.events.once('shutdown', () => { Object.keys(this.ghosts || {}).forEach((k) => this.dropGhost(k)); });
        const ovSync = () => this.syncOverlays();
        this.events.on('postupdate', ovSync);
        this.events.once('shutdown', () => this.events.off('postupdate', ovSync));

        // items bought in the shop
        if (this.playing && d.boosts) {
          const bo = d.boosts;
          this.time.delayedCall(300, () => this.applyBoosts(bo));
        }

        this.physics.add.collider(pl, this.solids, (p, t) => this.bump(p, t));
        this.physics.add.collider(this.walkers, this.solids);
        this.physics.add.collider(this.walkers, this.mushes);
        this.physics.add.collider(this.powers, this.solids);
        this.physics.add.collider(this.powers, this.mushes);
        this.physics.add.collider(this.arrows, this.solids, (a) => a.destroy());
        const arrowHit = (a, e) => {
          if (e.dead || !a.active) return;
          a.destroy();
          if (e.hp > 1) { e.hp -= 1; e.speed *= 2.2; e.setTint(0xffb3c8); self.sfx('clang'); this.burst(e.x, e.y, 'spark', 4); return; }
          this.kickEnemy(e);
        };
        this.physics.add.overlap(this.arrows, this.walkers, arrowHit);
        this.physics.add.overlap(this.arrows, this.flyers, arrowHit);
        this.physics.add.collider(pl, this.mushes, (p, m) => {
          if (p.body.touching.down || p.body.blocked.down) {
            p.setVelocityY(-470);
            this.lastGround = -9999;
            self.sfx('bounce');
            this.tweens.add({ targets: m, scaleY: 0.7, scaleX: 1.15, duration: 80, yoyo: true });
          }
        });
        this.physics.add.overlap(pl, this.hazards, () => this.hurt(undefined, 0.5));
        const touchEnemy = (p, e) => this.touchEnemy(p, e);
        this.physics.add.overlap(pl, this.walkers, touchEnemy);
        this.physics.add.overlap(pl, this.flyers, touchEnemy);
        this.physics.add.overlap(pl, this.powers, (p, pw) => {
          if (!pw.ready) return;
          const kind = pw.kind;
          pw.destroy();
          this.stats.score += 100; self.sync(this.stats);
          this.applyPower(kind);
        });
        this.physics.add.overlap(pl, this.yuzus, (p, y) => {
          y.disableBody(true, true);
          const mul = this.time.now < this.doubleUntil ? 2 : 1;
          this.stats.score += 10 * mul; this.stats.yuzu += mul; self.sync(this.stats); self.addWallet(mul);
          self.sfx('coin'); this.burst(y.x, y.y, 'spark', 5 * mul);
        });
        this.physics.add.overlap(pl, this.flags, (p, f) => {
          if (f.lit) return;
          f.lit = true; f.setTexture('flagOn');
          this.respawn = { x: f.x + 6, y: f.y };
          self.sfx('flag'); this.burst(f.x + 4, f.y - 8, 'spark', 8);
        });
        if (this.goal) this.physics.add.overlap(pl, this.goal, () => this.win());

        const cam = this.cameras.main;
        cam.setBounds(0, 0, worldW, worldH);
        cam.startFollow(pl, true, 0.14, 0.14);
        cam.setDeadzone(24, 24);
        cam.setRoundPixels(true);
      }

      applyBoosts(bo) {
        if (!bo || this.ended) return;
        if (bo.heart) { this.stats.lives = Math.min(self.maxLives(), this.stats.lives + bo.heart); self.sync(this.stats); self.sfx('flag'); }
        if (bo.wings) this.applyPower('wings');
        if (bo.bow) this.applyPower('bow');
        if (bo.star) this.applyPower('star');
        if (bo.double) { this.doubleUntil = this.time.now + 30000; self.sfx('double'); }
      }

      shiftTimers(dt) {
        ['sweetUntil', 'sleepUntil', 'cycleStart', 'fastUntil', 'floatUntil', 'invulnUntil', 'starUntil', 'superUntil', 'doubleUntil', 'bowUntil', 'wingsUntil', 'liftUntil', 'tinyUntil', 'knockUntil', 'nextShot', 'jumpBufferUntil', 'lastGround'].forEach((k) => {
          if (this[k] > 0) this[k] += dt;
        });
      }

      touchEnemy(p, e) {
        if (e.dead || !this.playing || this.ended) return;
        const now = this.time.now;
        if (now < e.noHit) return;
        const T = ET[e.etype];
        if (now < this.starUntil) { this.kickEnemy(e); return; }
        if (now < this.sweetUntil) return; // sweet capybara: monsters just wander past
        const fromAbove = p.body.velocity.y > 30 && p.body.bottom <= e.body.top + 7;
        if (this.asleep && !(fromAbove && T.stomp)) return; // sleeping monsters don't attack
        if (fromAbove && T.stomp) {
          p.setVelocityY(self.ctl.jump ? -330 : -230);
          if (e.hp > 1) {
            e.hp -= 1; e.noHit = now + 400; e.speed *= 2.2;
            e.setTint(0xffb3c8);
            this.tweens.add({ targets: e, scaleY: 0.8, duration: 90, yoyo: true });
            this.stats.score += 20; self.sync(this.stats);
            self.sfx('clang'); this.burst(e.x, e.y - 8, 'spark', 5);
            return;
          }
          this.stats.score += e.etype === 'golem' ? 150 : 50; self.sync(this.stats);
          self.sfx('stomp'); this.burst(e.x, e.y, 'spark', 6);
          if (T.flat) {
            e.dead = true; e.body.enable = false; e.anims.stop(); e.setTexture(T.flat);
            this.tweens.add({ targets: e, alpha: 0, duration: 400, delay: 200, onComplete: () => e.destroy() });
          } else {
            this.kickEnemy(e, true);
          }
        } else {
          this.hurt(e.x, T.dmg);
        }
      }

      kickEnemy(e, quiet) {
        e.dead = true; e.body.enable = false; e.anims.stop(); e.setFlipY(true);
        this.tweens.add({ targets: e, y: e.y - 12, duration: 160, ease: 'Quad.out', onComplete: () => {
          this.tweens.add({ targets: e, y: e.y + 160, duration: 700, ease: 'Quad.in', onComplete: () => e.destroy() });
        } });
        if (!quiet) {
          this.stats.score += 50; self.sync(this.stats);
          self.sfx('stomp'); this.burst(e.x, e.y, 'spark', 6);
        }
      }

      burst(x, y, key, n) {
        for (let i = 0; i < n; i++) {
          const a = (Math.PI * 2 * i) / n + Math.random() * 0.4;
          const sp = this.add.image(x, y, key).setDepth(10);
          this.tweens.add({ targets: sp, x: x + Math.cos(a) * 14, y: y + Math.sin(a) * 14, alpha: 0, duration: 380, onComplete: () => sp.destroy() });
        }
      }

      bump(p, t) {
        if (!t.qkind || t.qused || this.ended) return;
        if (!(p.body.touching.up || p.body.blocked.up)) return;
        if (t.y > p.y || Math.abs(t.x - p.x) > 11) return;
        t.qused = true;
        t.setTexture('qused');
        this.tweens.add({ targets: t, y: t.y - 4, duration: 70, yoyo: true });
        self.sfx('bump');
        // random reward: 30% 1 yuzu, 25% yuzu x2 (10s), 20% cung tên (8s), 10% đôi cánh bay (8s), 10% sao nhảy cao + bất bại (8s), 5% sao cầu vồng: nhảy cao + bất bại + đi nhanh (8s)
        const roll = Math.random();
        const kind = roll < 0.30 ? 'coin' : roll < 0.55 ? 'double' : roll < 0.75 ? 'bow' : roll < 0.85 ? 'wings' : roll < 0.95 ? 'star' : 'super';
        if (kind === 'coin') {
          const y = this.add.image(t.x, t.y - 10, 'yuzu').setDepth(7);
          this.tweens.add({ targets: y, y: y.y - 26, alpha: 0, duration: 480, ease: 'Quad.out', onComplete: () => y.destroy() });
          const mul = this.time.now < this.doubleUntil ? 2 : 1;
          this.stats.score += 10 * mul; this.stats.yuzu += mul; self.sync(this.stats); self.addWallet(mul);
          self.sfx('coin');
        } else {
          this.spawnPower(t, kind);
        }
      }

      spawnPower(box, kind) {
        const key = kind === 'wings' ? self.flyer().icon : { double: 'pDouble', bow: 'pBow', star: 'pStar', super: 'pStar2' }[kind];
        const pw = this.powers.create(box.x, box.y, key).setDepth(5);
        if (kind === 'wings' && key !== 'pWings') pw.setScale(Math.min(1, 16 / pw.width));
        pw.kind = kind; pw.dir = 1; pw.ready = false;
        pw.body.enable = false;
        self.sfx('appear');
        this.tweens.add({ targets: pw, y: box.y - 14, duration: 420, onComplete: () => {
          if (!pw.active) return;
          pw.setDepth(7);
          pw.body.enable = true;
          pw.body.reset(pw.x, pw.y);
          pw.ready = true;
          if (kind === 'star' || kind === 'super') pw.setVelocityY(-200);
        } });
      }

      setForm(f) {
        if (this.form === f) return;
        const p = this.player;
        const oldS = p.scaleY;
        const sc = f === 'big' ? 1.45 : (f === 'tiny' ? 0.6 : 1);
        const vx = p.body.velocity.x, vy = p.body.velocity.y;
        const bottom = p.y + 8 * oldS;
        this.form = f;
        p.setScale(sc);
        p.body.reset(p.x, bottom - 8 * sc);
        p.setVelocity(vx, vy);
        this.burst(p.x, p.y, 'spark', 8);
      }

      shoeTex(frame, kind, color) {
        kind = kind || this.shoeKind; color = color || this.shoeColor;
        const key = 'shoe-' + kind + color + '-' + frame;
        if (!this.textures.exists(key)) {
          const L = self.shoeLegs[frame] || self.shoeLegs.capy0;
          cv(this, key, 24, 16, (r) => self.drawShoes(r, L[0], L[1], kind, color));
        }
        return key;
      }

      // emoji bar over the game: tap to show an emoji over your capybara (friends and the computer players see it)
      makeEmoBar() {
        const cvs = this.game.canvas, host = cvs && cvs.parentElement; if (!host) return;
        if (getComputedStyle(host).position === 'static') host.style.position = 'relative';
        const bar = document.createElement('div'); bar.className = 'capy-emo-bar';
        bar.style.cssText = 'position:absolute;left:' + (cvs.offsetLeft + cvs.clientWidth / 2) + 'px;top:' + (cvs.offsetTop + 6) + 'px;transform:translateX(-50%);display:flex;gap:1px;z-index:4;background:rgba(255,248,236,.88);border:3px solid #3b2a52;border-radius:12px;padding:2px 5px';
        self.EMOS.forEach((em) => { const b = document.createElement('button'); b.type = 'button'; b.tabIndex = -1; b.textContent = em; b.setAttribute('aria-label', em); b.style.cssText = 'font-size:19px;line-height:1;background:none;border:0;cursor:pointer;padding:2px 3px';
          b.addEventListener('pointerdown', (e) => { e.preventDefault(); e.stopPropagation(); this.sendEmo(em); }); bar.appendChild(b); });
        host.appendChild(bar); this.emoBar = bar;
      }

      sendEmo(em) {
        this.myEmo = { em, et: Date.now() };
        try { self.sfx('ui'); } catch (e) {}
        (this.botList || []).forEach((b, i) => { if (Math.random() < 0.25) return; setTimeout(() => { b.em = self.EMOS[Math.floor(Math.random() * self.EMOS.length)]; b.et = Date.now(); }, 700 + i * 600 + Math.random() * 900); });
      }

      // a DOM bubble over a sprite position (names and emojis stay crisp over the low-res canvas)
      bubbleAt(el, x, y, show) {
        if (!el) return;
        const cvs = this.game.canvas, cam = this.cameras.main, k = cvs.clientWidth / this.scale.width;
        el.style.transform = 'translate(' + Math.round(cvs.offsetLeft + (x - cam.scrollX) * k) + 'px,' + Math.round(cvs.offsetTop + (y - cam.scrollY) * k) + 'px) translate(-50%,-100%)';
        el.style.display = show ? '' : 'none';
      }
      emoEl() {
        const host = this.game.canvas.parentElement; const el = document.createElement('span');
        el.className = 'capy-peer-name'; el.setAttribute('aria-hidden', 'true'); el.style.fontSize = '22px'; el.style.background = 'rgba(255,255,255,.92)'; el.style.borderRadius = '10px'; el.style.padding = '1px 4px';
        if (host) host.appendChild(el); return el;
      }
      syncMyEmo() {
        if (this.emoBar) { const cvs = this.game.canvas, l = (cvs.offsetLeft + cvs.clientWidth / 2) + 'px', tp = (cvs.offsetTop + 6) + 'px'; if (this.emoBar.style.left !== l) this.emoBar.style.left = l; if (this.emoBar.style.top !== tp) this.emoBar.style.top = tp; }
        const p = this.player; if (!p || !this.myEmo) { if (this.myEmoEl) this.myEmoEl.style.display = 'none'; return; }
        if (!this.myEmoEl) this.myEmoEl = this.emoEl();
        if (this.myEmoEl.textContent !== this.myEmo.em) this.myEmoEl.textContent = this.myEmo.em;
        this.bubbleAt(this.myEmoEl, p.x, p.y - 22 * Math.abs(p.scaleX || 1), Date.now() - this.myEmo.et < 2600);
      }

      // 2 computer players join while fewer than 5 real players are in this land; they follow your path a little behind you
      botPeers() {
        if (!this.playing || !this.player) return [];
        const real = self.online.land ? self.online.peers.length + 1 : 1;
        if (real >= 5) return [];
        if (!this.botList) this.botList = self.makeBots();
        const now = this.time.now, tr = this.botTrail, wall = Date.now();
        return this.botList.map((b, i) => {
          const want = now - 1100 - i * 1100; let e = null;
          for (let k = tr.length - 1; k >= 0; k--) if (tr[k].t <= want) { e = tr[k]; break; }
          if (!e) e = tr[0]; if (!e) return null;
          if (now > b.coinAt) { if (b.coinAt) b.coins += 1 + Math.floor(Math.random() * 3); b.coinAt = now + 2500 + Math.random() * 4000; }
          if (!b.emoAt) b.emoAt = now + 9000 + Math.random() * 15000;
          if (now > b.emoAt) { b.emoAt = now + 14000 + Math.random() * 20000; b.em = self.EMOS[Math.floor(Math.random() * self.EMOS.length)]; b.et = wall; }
          return { peer: 'bot' + i, kind: 'viewer', bot: true, presence: { n: '🤖 ' + b.n + ' · 🍊' + b.coins, x: e.x - 24 - i * 22, y: e.y, f: e.f, fr: e.fr, s: e.s, lv: this.li, em: b.em, et: b.et } };
        }).filter(Boolean);
      }

      dropGhost(k) {
        const g = this.ghosts[k]; if (!g) return;
        ['spr', 'hat', 'body', 'face', 'bag', 'shoe', 'label', 'emo'].forEach((n) => { if (g[n]) g[n].destroy(); });
        delete this.ghosts[k];
      }

      // other players in this land: drawn a little see-through, with their name above
      syncGhosts() {
        const peers = (self.online.land ? self.online.peers : []).concat(this.botPeers());
        const seen = {};
        const okTex = (k) => typeof k === 'string' && k.length < 40 && this.textures.exists(k);
        peers.forEach((pp) => {
          const pr = pp.presence || {};
          if (typeof pr.x !== 'number' || typeof pr.y !== 'number' || pr.lv !== this.li) return;
          seen[pp.peer] = 1;
          let g = this.ghosts[pp.peer];
          if (!g) {
            g = this.ghosts[pp.peer] = { x: pr.x, y: pr.y, spr: this.add.image(pr.x, pr.y, 'capy0').setDepth(8.6).setAlpha(0.9) };
            // names are crisp DOM tags over the canvas (the game itself draws at low resolution)
            const cvs = this.game.canvas, host = cvs.parentElement;
            if (host && getComputedStyle(host).position === 'static') host.style.position = 'relative';
            g.label = document.createElement('span'); g.label.className = 'capy-peer-name'; g.label.text = '';
            g.label.setAttribute('aria-hidden', 'true');
            g.label.destroy = () => g.label.remove();
            if (host) host.appendChild(g.label);
          }
          g.x += (pr.x - g.x) * 0.35; g.y += (pr.y - g.y) * 0.35;
          const fl = pr.f === 1, scl = typeof pr.s === 'number' ? Math.max(0.4, Math.min(2, pr.s)) : 1, f = fl ? -1 : 1;
          g.spr.setTexture(okTex(pr.fr) && /^capy/.test(pr.fr) ? pr.fr : 'capy0').setPosition(g.x, g.y).setFlipX(fl).setScale(scl);
          const layer = (n, key, depth, frameKey) => {
            if (!key || !okTex(frameKey || key)) { if (g[n]) { g[n].destroy(); g[n] = null; } return null; }
            if (!g[n]) g[n] = this.add.image(g.x, g.y, frameKey || key).setDepth(depth).setAlpha(0.9);
            g[n].setTexture(frameKey || key).setPosition(g.x, g.y).setFlipX(fl).setScale(scl);
            return g[n];
          };
          layer('body', pr.b, 8.61, pr.b ? pr.b + '0' : '');
          layer('bag', pr.bg, 8.62);
          layer('face', pr.fc, 8.63);
          if (typeof pr.sk === 'string' && /^(skate|sneaker)$/.test(pr.sk) && typeof pr.sc === 'string' && /^#[0-9a-f]{6}$/i.test(pr.sc)) {
            const sk = this.shoeTex(/^capy/.test(pr.fr) && self.shoeLegs[pr.fr] ? pr.fr : 'capy0', pr.sk, pr.sc);
            layer('shoe', sk, 8.605);
          } else layer('shoe', '', 0);
          const hat = layer('hat', pr.h, 8.7);
          if (hat) { const hx = +pr.hx || 0, hy = +pr.hy || 0; hat.setPosition(g.x + f * hx * scl, g.y + hy * scl).setScale(pr.hs ? 0.75 : scl); }
          const nm = (typeof pr.n === 'string' && pr.n.trim().slice(0, pp.bot ? 30 : 16)) || self.L('Bạn chơi', 'Player');
          if (g.label.text !== nm) { g.label.text = nm; g.label.textContent = nm.slice(0, pp.bot ? 30 : 18); }
          const cvs = this.game.canvas, cam = this.cameras.main, k = cvs.clientWidth / this.scale.width;
          const lx = cvs.offsetLeft + (g.x - cam.scrollX) * k, ly = cvs.offsetTop + (g.y - 13 * scl + (pr.h ? -7 : 0) - cam.scrollY) * k;
          const vis = g.x - cam.scrollX > -20 && g.x - cam.scrollX < this.scale.width + 20;
          g.label.style.transform = 'translate(' + Math.round(lx) + 'px,' + Math.round(ly) + 'px) translate(-50%,-100%)';
          g.label.style.display = vis ? '' : 'none';
          { const ek = typeof pr.em === 'string' && self.EMOS.indexOf(pr.em) >= 0 ? pr.em + '|' + pr.et : '';
            if (ek && ek !== g.emK) { const first = g.emK === undefined; g.emK = ek; if (!first) { g.emAt = Date.now(); if (!pp.bot && this.botList) this.botList.forEach((b, i) => { if (Math.random() < 0.3) return; setTimeout(() => { b.em = self.EMOS[Math.floor(Math.random() * self.EMOS.length)]; b.et = Date.now(); }, 800 + i * 700 + Math.random() * 900); }); } } else if (!ek) g.emK = '';
            const on = g.emAt && Date.now() - g.emAt < 2600;
            if (on && !g.emo) { g.emo = this.emoEl(); g.emo.destroy = () => g.emo.remove(); }
            if (g.emo) { if (on && g.emo.textContent !== pr.em) g.emo.textContent = pr.em; this.bubbleAt(g.emo, g.x, g.y - 22 * scl - (pr.h ? 7 : 0) - 9, on && vis); } }
        });
        Object.keys(this.ghosts).forEach((k) => { if (!seen[k]) this.dropGhost(k); });
      }

      useBagItem(id) {
        const now = this.time.now;
        if (id === 'smoothie') { this.fastUntil = now + 20000; self.sfx('star'); }
        else if (id === 'cake') { this.sweetUntil = now + 20000; self.sfx('double'); }
        else if (id === 'sleepPotion') { this.sleepUntil = now + 20000; self.sfx('double'); }
        else if (id === 'wings') { this.fly = self.flyer(); this.wing.setTexture(this.fly.tex); this.wingsUntil = now + 20000; this.liftUntil = now + 450; self.sfx('wings'); }
        else if (id === 'pwings') {
          this.fly = self.flyers['']; this.wing.setTexture('evPolkaWing');
          if (Math.random() < 0.5) { this.wingsUntil = now + 20000; this.liftUntil = now + 450; }
          else { this.floatUntil = now + 20000; }
          self.sfx('wings');
        }
        this.burst(this.player.x, this.player.y, 'spark', 12);
      }

      applyPower(kind) {
        const now = this.time.now;
        if (kind === 'wings') { this.fly = self.flyer(); this.wing.setTexture(this.fly.tex); }
        if (kind === 'double') { this.doubleUntil = now + 10000; self.sfx('double'); }
        else if (kind === 'bow') { this.bowUntil = now + 8000; this.nextShot = now; self.sfx('bow'); }
        else if (kind === 'wings') { this.wingsUntil = now + 20000; this.liftUntil = now + 450; self.sfx('wings'); }
        else if (kind === 'star') { this.starUntil = Math.max(this.starUntil, now + 8000); self.sfx('star'); }
        else if (kind === 'super') { this.starUntil = Math.max(this.starUntil, now + 8000); this.superUntil = now + 8000; self.sfx('star'); }
        this.burst(this.player.x, this.player.y, 'spark', 12);
      }

      hurt(fromX, amount) {
        const dmg = amount || 0.5;
        if (this.ended || !this.playing) return;
        const now = this.time.now;
        if (now < this.invulnUntil || now < this.starUntil) return;
        const d = fromX !== undefined && fromX > this.player.x ? -1 : 1;
        if (this.form === 'big') {
          this.setForm('normal');
          self.sfx('shrink');
          this.invulnUntil = now + 1300;
          this.player.setVelocity(d * 140, -200);
          this.knockUntil = now + 220;
          return;
        }
        this.stats.lives = Math.max(0, Math.round((this.stats.lives - dmg) * 2) / 2); self.sync(this.stats);
        self.sfx(dmg >= 1 ? 'bighurt' : 'hurt');
        this.cameras.main.shake(dmg >= 1 ? 240 : 140, dmg >= 1 ? 0.018 : 0.01);
        if (this.stats.lives <= 0) { this.gameOver(); return; }
        this.invulnUntil = now + 1300;
        this.player.setVelocity(d * 140, -220);
        this.knockUntil = now + 220;
      }

      fell() {
        if (this.ended) return;
        if (!this.playing) { this.player.setPosition(this.respawn.x, this.respawn.y); this.player.setVelocity(0, 0); return; }
        this.setForm('normal');
        this.starUntil = 0;
        this.superUntil = 0;
        this.tinyUntil = 0;
        this.invulnUntil = 0;
        this.hurt(undefined, 1);
        if (this.ended) return;
        this.player.setPosition(this.respawn.x, this.respawn.y);
        this.player.setVelocity(0, 0);
        this.invulnUntil = this.time.now + 1000;
      }

      gameOver() {
        this.ended = true;
        this.player.setAlpha(1).setTint(0xb8a8d8);
        this.physics.pause();
        self.setPower('');
        this.time.delayedCall(500, () => self.onGameOver());
      }

      win() {
        if (this.ended || !this.playing) return;
        this.ended = true;
        this.player.setVelocity(0, 0).setAlpha(1).clearTint();
        self.setPower('');
        this.physics.pause();
        this.player.play('capy-idle');
        this.tweens.add({ targets: this.player, y: this.player.y - 8, duration: 180, yoyo: true, repeat: 2 });
        for (let i = 0; i < 6; i++) {
          const h = this.add.image(this.player.x + (i - 2.5) * 6, this.player.y - 8, 'heart').setDepth(10);
          this.tweens.add({ targets: h, y: h.y - 28 - (i % 3) * 6, alpha: 0, duration: 1100, delay: i * 90, onComplete: () => h.destroy() });
        }
        self.sfx('win');
        const stats = { score: this.stats.score, lives: this.stats.lives, yuzu: this.stats.yuzu };
        this.time.delayedCall(1000, () => self.onLevelWin(stats));
      }

      update(time, delta) {
        const cam = this.cameras.main;
        for (let i = 0; i < this.bg.length; i++) this.bg[i].tilePositionX = cam.scrollX * this.bgFactor[i];
        if (this.ended) return;

        const p = this.player, b = p.body;
        const ctl = self.ctl;
        const grounded = b.blocked.down || b.touching.down;
        if (grounded) this.lastGround = time;

        // power-up timers, star tint, HUD label
        if (this.form === 'tiny' && this.tinyUntil && time > this.tinyUntil) { this.tinyUntil = 0; this.setForm('normal'); self.sfx('grow'); }
        const starOn = time < this.starUntil;
        if (starOn) { p.setTint([0xff9bb8, 0xffe27a, 0xa6e8b0, 0xbfe6ff, 0xc9b6ff][Math.floor(time / 70) % 5]); this.tinted = true; }
        else if (this.tinted) { p.clearTint(); this.tinted = false; }
        const parts = [];
        const sec = (u) => Math.ceil((u - time) / 1000) + 's';
        // rest night: 30 s of day (monsters awake), then 20 s of night (monsters asleep), on repeat
        if (this.ev === 'sleep' && this.nightShade) {
          const el = Math.max(0, time - this.cycleStart), cyc = el % 50000, night = cyc >= 30000, ps = night ? cyc - 30000 : cyc, left = Math.ceil(((night ? 20000 : 30000) - ps) / 1000);
          if (night !== this.isNight) {
            this.isNight = night;
            self.sfx(night ? 'grow' : 'appear');
            self.flash(night ? self.L('Trời tối: quái vật đi ngủ!', 'Night: monsters are asleep!') : self.L('Trời sáng: quái vật thức dậy!', 'Morning: monsters wake up!'));
          }
          const k = Math.min(1, ps < 1500 && el > 1500 ? ps / 1500 : 1), t = night ? k : 1 - k;
          this.nightShade.setAlpha(0.4 * t); this.nightSky.setAlpha(0.88 * t); this.nightMoon.setAlpha(t);
          this.nightStars.forEach((st, i) => st.setAlpha(t * (0.5 + 0.5 * Math.sin(time * 0.003 + i))));
          parts.push((night ? self.L('Ban đêm ', 'Night ') : self.L('Ban ngày ', 'Day ')) + Math.floor(left / 60) + ':' + String(left % 60).padStart(2, '0'));
        }
        const asleep = this.asleep = (this.ev === 'sleep' && this.isNight) || time < this.sleepUntil;
        if (time < this.sleepUntil) parts.push(self.L('Thuốc ngủ ', 'Sleeping potion ') + sec(this.sleepUntil));
        if (asleep && time > (this.zzAt || 0)) {
          this.zzAt = time + 900;
          const cam2 = this.cameras.main.worldView;
          [this.walkers, this.flyers].forEach((g) => g.children.iterate((e) => {
            if (!e || e.dead || !e.active || !cam2.contains(e.x, e.y)) return;
            const z = this.add.image(e.x + 4, e.y - 10, 'zzz').setDepth(9.5).setScale(0.8);
            this.tweens.add({ targets: z, x: z.x + 8, y: z.y - 14, alpha: 0, scale: 1.2, duration: 1300, onComplete: () => z.destroy() });
          }));
        }
        const superOn = time < this.superUntil;
        if (time < this.doubleUntil) parts.push(self.L('Yuzu x2 ', 'Double yuzu ') + sec(this.doubleUntil));
        if (time < this.bowUntil) parts.push(self.L('Cung tên ', 'Bow ') + sec(this.bowUntil));
        const wingsOn = this.playing && time < this.wingsUntil;
        if (wingsOn) parts.push(self.L('Bay ', 'Flying ') + sec(this.wingsUntil));
        const fastOn = this.playing && time < this.fastUntil, floatOn = this.playing && time < this.floatUntil, sweetOn = this.playing && time < this.sweetUntil;
        if (sweetOn) {
          parts.push(self.L('Ngọt ngào ', 'Sweet ') + sec(this.sweetUntil));
          if (!starOn) { p.setTint(Math.floor(time / 220) % 2 ? 0xffc4dd : 0xffe4ef); this.tinted = true; }
          if (time > (this.heartAt || 0)) {
            this.heartAt = time + 450;
            const h = this.add.image(p.x + (Math.random() * 14 - 7), p.y - 8, 'heart').setDepth(10).setScale(0.6);
            this.tweens.add({ targets: h, y: h.y - 16, alpha: 0, duration: 800, onComplete: () => h.destroy() });
          }
        } else if (this.tinted && !starOn) { p.clearTint(); this.tinted = false; }
        if (fastOn) parts.push(self.L('Sinh tố ', 'Smoothie ') + sec(this.fastUntil));
        if (floatOn) parts.push(self.L('Không trọng lực ', 'Low gravity ') + sec(this.floatUntil));
        if (b.gravity.y !== (floatOn ? -340 : 0)) b.setGravityY(floatOn ? -340 : 0);
        if (superOn) parts.push(self.L('Siêu tốc ', 'Super speed ') + sec(this.superUntil));
        else if (starOn) parts.push(self.L('Bất bại ', 'Invincible ') + sec(this.starUntil));
        self.setPower(parts.join(' · '));

        // power-ups wander
        this.powers.children.iterate((pw) => {
          if (!pw || !pw.ready || !pw.body) return;
          if (pw.testItem) { pw.setVelocityX(0); return; }
          if (pw.body.blocked.left) pw.dir = 1; else if (pw.body.blocked.right) pw.dir = -1;
          const bouncy = pw.kind === 'star' || pw.kind === 'super';
          pw.setVelocityX((bouncy ? 60 : 42) * pw.dir);
          if (bouncy && pw.body.blocked.down) pw.setVelocityY(-240);
          if (pw.y > H * TS + 30) pw.destroy();
        });

        // walking monsters
        this.walkers.children.iterate((e) => {
          if (!e || e.dead || !e.body) return;
          if (e.anims) { if (asleep && !e.anims.isPaused) e.anims.pause(); else if (!asleep && e.anims.isPaused) e.anims.resume(); }
          if (asleep) { e.setVelocityX(0); if (e.y > H * TS + 40) e.destroy(); return; }
          if (e.body.blocked.left) e.dir = 1; else if (e.body.blocked.right) e.dir = -1;
          if (e.body.blocked.down) {
            const aheadX = Math.floor((e.x + e.dir * (e.body.halfWidth + 2)) / TS), belowY = Math.floor((e.body.bottom + 2) / TS);
            if (!this.solidAt(aheadX, belowY)) e.dir *= -1;
          }
          e.setVelocityX(e.speed * e.dir);
          e.setFlipX(e.dir < 0);
          if (e.y > H * TS + 40) e.destroy();
        });

        // flying monsters
        const dt = delta || 16;
        this.flyers.children.iterate((e) => {
          if (!e || e.dead) return;
          if (e.anims) { if (asleep && !e.anims.isPaused) e.anims.pause(); else if (!asleep && e.anims.isPaused) e.anims.resume(); }
          if (asleep) return;
          const T = ET[e.etype];
          if (T.fly === 'sway') {
            const s = time * 0.0011 + e.ph;
            e.x = e.x0 + Math.sin(s) * 40;
            e.y = e.y0 + Math.sin(time * 0.005 + e.ph) * 5;
            e.setFlipX(Math.cos(s) < 0);
          } else if (T.fly === 'swoop') {
            e.x = e.x0 + Math.sin(time * 0.0013 + e.ph) * 44;
            e.y = e.y0 + (1 - Math.cos(time * 0.0026 + e.ph * 2)) * 32;
          } else {
            if (this.playing && time >= this.sweetUntil && Math.abs(p.x - e.cx) < 140) e.cx += Math.sign(p.x - e.cx) * dt * 0.024;
            else if (time < this.sweetUntil) e.cx += Math.sin(time * 0.0015 + e.ph) * dt * 0.02;
            e.cx = Math.max(e.x0 - 72, Math.min(e.x0 + 72, e.cx));
            e.x = e.cx + Math.sin(time * 0.002 + e.ph) * 6;
            e.y = e.y0 + Math.sin(time * 0.003 + e.ph) * 10;
            e.setFlipX(p.x < e.x);
          }
        });

        // bow: auto-fire arrows in the facing direction
        if (this.playing && time < this.bowUntil && time >= this.nextShot) {
          this.nextShot = time + 260;
          const a = this.arrows.create(p.x + this.facing * 10, p.y + 1, 'arrow').setDepth(9);
          a.setFlipX(this.facing < 0);
          a.setVelocityX(this.facing * 270);
          a.dieAt = time + 700;
          self.sfx('shoot');
        }
        this.arrows.children.iterate((a) => { if (a && a.active && time > a.dieAt) a.destroy(); });
        if (superOn && grounded && Math.abs(b.velocity.x) > 60 && time > (this.trailAt || 0)) {
          this.trailAt = time + 50;
          const t = this.add.image(p.x - this.facing * 8, p.y + 6, 'spark').setDepth(8);
          this.tweens.add({ targets: t, alpha: 0, y: t.y - 4, duration: 300, onComplete: () => t.destroy() });
        }

        if (p.y > H * TS + 30) { this.fell(); return; }

        let dir = 0;
        if (this.playing) {
          if (ctl.left) dir -= 1;
          if (ctl.right) dir += 1;
          if (ctl.jumpPressed) { this.jumpBufferUntil = time + 130; ctl.jumpPressed = false; }
        } else {
          ctl.jumpPressed = false;
        }

        const knocked = this.knockUntil && time < this.knockUntil;
        if (!knocked) {
          const target = dir * (superOn || fastOn ? 165 : this.skates ? 148 : 104);
          const k = grounded ? 0.28 : 0.14;
          p.setVelocityX(b.velocity.x + (target - b.velocity.x) * k);
          if (Math.abs(b.velocity.x) < 2 && dir === 0) p.setVelocityX(0);
        }

        if (this.playing && !wingsOn && time < this.jumpBufferUntil && time - this.lastGround < 100) {
          p.setVelocityY(starOn ? -410 : floatOn ? -330 : (this.form === 'tiny' ? -285 : -325));
          this.jumpBufferUntil = 0;
          this.lastGround = -9999;
          self.sfx('jump');
        }
        if (this.playing && !wingsOn && !ctl.jump && b.velocity.y < -150) p.setVelocityY(-150);
        // wings: capybara flies on its own — jump/↑ to rise, ↓ to descend, otherwise hover and drift down slowly
        if (wingsOn) {
          if (b.allowGravity) b.setAllowGravity(false);
          this.jumpBufferUntil = 0;
          let vy;
          if (time < this.liftUntil) vy = -150;
          else if (ctl.jump) vy = -120;
          else if (ctl.down) vy = 120;
          else vy = 18 + Math.sin(time * 0.006) * 14;
          p.setVelocityY(vy);
          if (p.y < 14 && vy < 0) p.setVelocityY(0);
        } else if (!b.allowGravity) {
          b.setAllowGravity(true);
        }

        if (dir !== 0) { p.setFlipX(dir < 0); this.facing = dir; }
        if (!grounded) {
          if (p.anims.isPlaying) p.anims.stop();
          p.setTexture('capy3');
        } else if (Math.abs(b.velocity.x) > 12) {
          p.play('capy-run', true);
        } else {
          p.play('capy-idle', true);
        }

        p.setAlpha(time < this.invulnUntil ? (Math.floor(time / 80) % 2 ? 0.35 : 1) : 1);
        // outfit & wings follow the capybara after physics has moved it (see syncOverlays)
        this.ovWing = wingsOn || floatOn; this.ovWingsOn = wingsOn; this.ovGrounded = grounded;
        if (this.playing && p) { const tr = this.botTrail; tr.push({ t: time, x: p.x, y: p.y, fr: p.texture.key, f: p.flipX ? 1 : 0, s: +p.scaleX.toFixed(2) }); if (tr.length > 500) tr.splice(0, 150); }
        if (self.online.land && this.playing) self.sendOnline(this);
        this.syncGhosts(); this.syncMyEmo();
      }

      // runs after the physics step, so hats, shirts, shoes and wings stay glued to the capybara when it jumps
      syncOverlays() {
        const p = this.player; if (!p || !p.active) return;
        const time = this.time.now;
        if (this.ovWing) {
          const sc = p.scaleX;
          const ending = (this.ovWingsOn ? this.wingsUntil : this.floatUntil) - time < 2000 && Math.floor(time / 120) % 2 === 0;
          const fl = (this.ovWingsOn && this.fly) || self.flyers[''], f = p.flipX ? -1 : 1;
          this.wing.setVisible(true).setScale(sc).setFlipX(p.flipX);
          if (fl.mode === 'back') {
            this.wing.setDepth(9.2).setFlipY(!this.ovGrounded && Math.floor(time / 90) % 2 === 0);
            this.wing.setPosition(p.x - this.facing * 5 * sc, p.y - 6 * sc);
          } else {
            const bob = fl.bob === 0 || this.ovGrounded ? 0 : Math.round(Math.sin(time / 160));
            this.wing.setDepth(fl.mode === 'above' ? 8.95 : 9.25).setFlipY(false);
            this.wing.setPosition(p.x + f * fl.ox * sc, p.y + (fl.oy + bob) * sc);
          }
          this.wing.setAlpha(ending ? 0.3 : p.alpha);
        } else if (this.wing.visible) {
          this.wing.setVisible(false);
        }
        if (this.costume) {
          const sc = p.scaleX, f = p.flipX ? -1 : 1, o = this.costumeOff;
          this.costume.setPosition(p.x + f * o[0] * sc, p.y + o[1] * sc).setFlipX(p.flipX).setAlpha(p.alpha);
          if (!this.costumeFixed) this.costume.setScale(sc);
        }
        if (this.shirt) this.shirt.setPosition(p.x, p.y).setFlipX(p.flipX).setScale(p.scaleX).setAlpha(p.alpha).setTexture(this.shirtKey + (Math.floor(time / 220) % 2 ? '1' : '0'));
        if (this.beard) this.beard.setPosition(p.x, p.y).setFlipX(p.flipX).setScale(p.scaleX).setAlpha(p.alpha);
        if (this.bagSpr) this.bagSpr.setPosition(p.x, p.y).setFlipX(p.flipX).setScale(p.scaleX).setAlpha(p.alpha);
        if (this.auraDots) {
          const sc = p.scaleX;
          for (let i = 0; i < 6; i++) {
            const a = time * 0.0025 + i * Math.PI / 3, x = p.x + Math.cos(a) * 16 * sc, y = p.y - 1 + Math.sin(a) * 11 * sc, tw = 0.55 + 0.45 * Math.sin(time * 0.008 + i * 1.7);
            this.auraDots[i * 2].setPosition(x, y).setAlpha(tw * p.alpha);
            this.auraDots[i * 2 + 1].setPosition(x, y).setAlpha(Math.min(1, tw + 0.2) * p.alpha);
          }
        }
        if (this.trail && this.shoe && this.shoe.visible && Math.abs(p.body.velocity.x) + Math.abs(p.body.velocity.y) > 30 && time > (this.trailAt2 || 0)) {
          this.trailAt2 = time + 35;
          const cols = [0x5a3418, 0xfff3e0, 0xff9bb8, 0x8a5530], f2 = p.flipX ? -1 : 1, n = (this.trailN = ((this.trailN || 0) + 1) % 4);
          const tx = p.x - f2 * (8 + Math.random() * 3) * p.scaleX, ty = p.y + (5 + Math.random() * 3) * p.scaleY;
          const dot = this.add.rectangle(tx, ty, 3, 3, cols[n], 1).setDepth(8.95);
          this.tweens.add({ targets: dot, alpha: 0, scale: 0.3, y: ty + 1, duration: 650, onComplete: () => dot.destroy() });
          if (n % 2 === 0) {
            const sp = this.add.image(tx, ty - 1, 'spark').setDepth(8.96).setScale(0.6).setTint(0xffe6f0);
            this.tweens.add({ targets: sp, alpha: 0, scale: 1.1, angle: 90, duration: 500, onComplete: () => sp.destroy() });
          }
        }
        if (this.shoe) this.shoe.setVisible(!(this.ovWing && this.ovWingsOn && this.fly && this.fly.tex === 'flyPatin'));
        if (this.shoe) {
          const fk = p.texture.key;
          if (fk !== this.shoeFrame) { this.shoeFrame = fk; this.shoe.setTexture(this.shoeTex(fk)); }
          this.shoe.setPosition(p.x, p.y).setFlipX(p.flipX).setScale(p.scaleX).setAlpha(p.alpha);
        }
      }
    }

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
