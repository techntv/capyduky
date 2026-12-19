// Level scene methods run every frame: update() (movement, physics, enemies, camera) and syncOverlays().

export function levelPlay({ self, ET, H, TS }) {
  return class {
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
  };
}
