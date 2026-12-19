// The Phaser scene for a land, moved verbatim from Component.boot(); create() is here, the other methods
// are in level-actions.js and level-play.js and are copied onto the class as if written in its body.
import { levelActions } from './level-actions.js';
import { levelPlay } from './level-play.js';

export function makeLevel(env) {
  const { P, self, hex, LANDS, ET, ECHAR, gfx, makeCommon, makeLand, W, H, TS, GROUND, buildGrid } = env;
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
  }
  for (const M of [levelActions(env), levelPlay(env)]) for (const k of Object.getOwnPropertyNames(M.prototype)) if (k !== 'constructor') Object.defineProperty(Level.prototype, k, Object.getOwnPropertyDescriptor(M.prototype, k));
  return Level;
}
