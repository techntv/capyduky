// Saved progress in localStorage: JSON helpers, unlocked lands, wallet, xu and candles.

export class StorageMethods {
  loadJSON(key, def) {
    try { const o = JSON.parse(window.localStorage.getItem(key) || 'null'); if (o && typeof o === 'object') return Object.assign({}, def, o); } catch (e) {}
    return Object.assign({}, def);
  }

  saveJSON(key, o) { try { window.localStorage.setItem(key, JSON.stringify(o)); } catch (e) {} }

  loadUnlocked() {
    let n = 1;
    try { n = parseInt(window.localStorage.getItem('capyDuKy.unlocked') || '1', 10); } catch (e) {}
    return Math.max(1, Math.min(5, isNaN(n) ? 1 : n));
  }

  unlockUpTo(n) {
    const v = Math.max(this.state.unlocked || 1, Math.min(this.meta.length, n));
    if (v === this.state.unlocked) return;
    try { window.localStorage.setItem('capyDuKy.unlocked', String(v)); } catch (e) {}
    this.setState({ unlocked: v });
  }

  loadWallet() {
    // the yuzu wallet lasts only while the game is open: every new visit starts at 0
    try { window.localStorage.removeItem('capyDuKy.wallet'); } catch (e) {}
    return 0;
  }

  addWallet(n) {
    this.attemptYuzu = (this.attemptYuzu || 0) + n;
    const wallet = (this.state.wallet || 0) + n;
    this.saveWallet(wallet);
    this.setState({ wallet });
  }

  saveWallet(n) {
    // not stored: the wallet resets when the player leaves the game
  }

  // ---- xu: one coin wallet for every game (kept between visits) ----
  loadXu() {
    try { const v = window.localStorage.getItem('capyDuKy.xu'); if (v !== null && v !== '') return Math.max(0, parseInt(v, 10) || 0); } catch (e) {}
    return 30;
  }

  addXu(n) {
    const xu = Math.max(0, (this.state.xu || 0) + n);
    try { window.localStorage.setItem('capyDuKy.xu', String(xu)); } catch (e) {}
    this.setState({ xu });
  }

  exchangeXu(n) {
    const have = this.state.xu || 0;
    this.ensureAudio();
    const amt = n < 0 ? have : n;
    if (amt <= 0 || have < amt) {
      this.sfx('bump');
      this.flashShop('xu', have <= 0 ? this.L('Bạn chưa có kim cương', 'You have no diamonds') : this.L('Thiếu ' + (amt - have) + ' kim cương', 'Need ' + (amt - have) + ' more diamonds'));
      return;
    }
    this.addXu(-amt);
    this.setState({ wallet: (this.state.wallet || 0) + amt });
    this.sfx('coin');
    this.flashShop('xu', this.L('+' + amt + ' yuzu', '+' + amt + ' yuzu'));
  }

  loadCandles() {
    if (!this.eventKey()) return 0;
    try { const o = JSON.parse(window.localStorage.getItem('capyDuKy.candles') || 'null'); if (o && o.season === this.candleSeason()) return o.n | 0; } catch (e) {}
    return 0;
  }

  addCandles(n, inAttempt) {
    if (!this.eventKey() || !n) return;
    if (n > 0 && arguments[2] !== 'raw') n *= this.candleMul();
    const c = Math.max(0, (this.state.candles || 0) + n);
    if (inAttempt) this.attemptCandles = (this.attemptCandles || 0) + n;
    try { window.localStorage.setItem('capyDuKy.candles', JSON.stringify({ season: this.candleSeason(), n: c })); } catch (e) {}
    this.setState({ candles: c });
  }
}
