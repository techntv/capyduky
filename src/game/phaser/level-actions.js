// Level scene methods: boosts, enemies, power-ups, forms, emotes, online ghosts, damage, game over and win.

export function levelActions({ self, ET, cv }) {
  return class {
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
  };
}
