// Music and sound effects (Web Audio): the settings handlers, the track list, playback and the sfx synth.

export function installSound() {
  // home-screen settings (music + sound effects)
  this.openHomeSet = () => { this.ensureAudio(); this.setState({ homeSetOpen: true }); };
  this.closeHomeSet = () => this.setState({ homeSetOpen: false });
  this.musicOnFn = () => { this.ensureAudio(); if (!this.state.musicOn) this.playTrack(typeof this.state.track === 'number' ? this.state.track : this.firstTrack()); };
  this.musicOffFn = () => { if (this.state.musicOn) this.stopMusic(); };
  this.sfxOnFn = () => { this.setState({ sfxOn: true }); setTimeout(() => this.sfx('ui'), 0); };
  this.sfxOffFn = () => this.setState({ sfxOn: false });
  this.toggleMusic = () => { this.ensureAudio(); if (this.state.musicOn) this.stopMusic(); else this.playTrack(typeof this.state.track === 'number' ? this.state.track : this.firstTrack()); };
  // a random song of the current event (Christmas has several), else any song
  this.firstTrack = () => { const ev = this.eventKey(); const evs = this.visibleTracks().filter((i) => this.tracks[i].ev); return evs.length ? evs[Math.floor(Math.random() * evs.length)] : this.randomTrackIndex(); };
  this.randomTrack = () => { this.ensureAudio(); this.playTrack(this.randomTrackIndex()); };
  this.tracks = [
    { name: 'Rừng nấm vui vẻ', en: 'Happy Mushroom Forest', mood: 'tươi vui', moodEn: 'cheerful', bpm: 132, lead: 'square', mel: 'E5 G5 C6 G5 A5 G5 E5 - F5 A5 C6 A5 G5 E5 C5 - D5 F5 A5 F5 E5 G5 C6 E5 D5 C5 D5 E5 C5 - - -', bass: 'C3 C3 F3 F3 C3 C3 G3 G3 D3 D3 C3 C3 G2 G2 C3 C3' },
    { name: 'Mây kẹo bông', en: 'Cotton Candy Clouds', mood: 'nhẹ nhàng', moodEn: 'gentle', bpm: 116, lead: 'square', mel: 'A5 - C6 A5 G5 - F5 - G5 A5 G5 F5 D5 - C5 - A4 C5 F5 A5 G5 F5 E5 G5 F5 - - - C5 - - -', bass: 'F2 F2 C3 C3 D3 D3 A2 A2 Bb2 Bb2 C3 C3 F2 F2 C3 C3' },
    { name: 'Hồ pha lê', en: 'Crystal Lake', mood: 'bí ẩn', moodEn: 'mysterious', bpm: 104, lead: 'triangle', mel: 'A5 E5 C5 E5 A5 B5 C6 B5 G5 D5 B4 D5 G5 A5 B5 G5 F5 C5 A4 C5 F5 G5 A5 F5 E5 B4 G#4 B4 E5 - - -', bass: 'A2 A2 A2 A2 G2 G2 G2 G2 F2 F2 F2 F2 E2 E2 E2 E2' },
    { name: 'Đom đóm đêm', en: 'Firefly Night', mood: 'chậm, êm', moodEn: 'slow, calm', bpm: 92, lead: 'sine', mel: 'D5 - F5 - A5 - G5 F5 E5 - C5 - D5 - - - F5 - A5 - D6 - C6 A5 Bb5 - A5 G5 A5 - - -', bass: 'D3 D3 A2 A2 C3 C3 D3 D3 Bb2 Bb2 F2 F2 A2 A2 D3 D3' },
    { name: 'Cầu vồng phiêu lưu', en: 'Rainbow Adventure', mood: 'sôi động', moodEn: 'lively', bpm: 150, lead: 'square', mel: 'G5 B5 D6 B5 G5 B5 D6 G6 F#6 D6 A5 D6 F#6 E6 D6 - E6 C6 G5 C6 E6 D6 C6 B5 A5 B5 C6 D6 G5 - G5 -', bass: 'G2 G2 D3 D3 D3 D3 A2 A2 C3 C3 G2 G2 D3 D3 G2 G2' },
    { ev: 'tet', name: 'Xuân về', en: 'Spring Is Here', mood: 'nhạc Tết', moodEn: 'Lunar New Year', bpm: 120, lead: 'square', mel: 'G5 A5 B5 D6 B5 A5 G5 - E5 G5 A5 B5 A5 G5 E5 - D5 E5 G5 A5 B5 D6 E6 D6 B5 A5 G5 A5 G5 - - -', bass: 'G2 G2 D3 D3 E3 E3 D3 D3 C3 C3 G2 G2 D3 D3 G2 G2' },
    { ev: 'trungthu', name: 'Đêm trăng rằm', en: 'Full Moon Night', mood: 'nhạc Trung Thu', moodEn: 'Mid-Autumn', bpm: 110, lead: 'triangle', mel: 'C5 D5 E5 G5 A5 G5 E5 - D5 E5 G5 E5 D5 C5 A4 - C5 D5 E5 G5 A5 C6 A5 G5 E5 D5 C5 D5 C5 - - -', bass: 'C3 C3 A2 A2 F2 F2 G2 G2 C3 C3 A2 A2 F2 F2 C3 C3' },
    { ev: 'halloween', name: 'Bí ngô ma quái', en: 'Spooky Pumpkins', mood: 'nhạc Halloween', moodEn: 'Halloween', bpm: 100, lead: 'square', mel: 'E5 - G5 F#5 E5 - B4 - C5 - E5 D#5 E5 - - - E5 G5 B5 A5 G5 F#5 E5 D#5 E5 - B4 - E5 - - -', bass: 'E2 E2 E2 E2 C3 C3 B2 B2 E2 E2 E2 E2 A2 A2 B2 B2' },
    { ev: 'xmas', name: 'Tuyết rơi', en: 'Snowfall', mood: 'nhạc Giáng Sinh', moodEn: 'Christmas', bpm: 116, lead: 'square', mel: 'C6 B5 A5 G5 A5 B5 C6 - G5 A5 B5 C6 D6 C6 B5 - A5 B5 C6 A5 G5 E5 F5 G5 C6 B5 A5 B5 C6 - - -', bass: 'C3 C3 G2 G2 A2 A2 E2 E2 F2 F2 C3 C3 G2 G2 C3 C3' },
    { ev: 'patin', name: 'Lướt patin', en: 'Skate park', mood: 'nhạc trượt patin', moodEn: 'roller skating', bpm: 164, lead: 'square', mel: 'E5 G5 A5 B5 A5 G5 E5 - D5 E5 G5 A5 G5 E5 D5 - E5 G5 A5 B5 D6 B5 A5 G5 A5 G5 E5 D5 E5 - - -', bass: 'E3 E3 A2 A2 D3 D3 G2 G2 E3 E3 A2 A2 B2 B2 E3 E3' },
    { ev: 'sleep', name: 'Ru ngủ', en: 'Lullaby', mood: 'nhạc ru ngủ', moodEn: 'lullaby', bpm: 84, lead: 'sine', mel: 'E5 - G5 - C6 - B5 A5 G5 - E5 - G5 - - - F5 - A5 - D6 - C6 B5 A5 - F5 - G5 - - -', bass: 'C3 C3 G2 G2 A2 A2 E2 E2 F2 F2 C3 C3 D3 D3 G2 G2' },
    { ev: 'choco', name: 'Sô-cô-la ngọt ngào', en: 'Sweet chocolate', mood: 'nhạc sô-cô-la', moodEn: 'chocolate', bpm: 124, lead: 'triangle', mel: 'G5 E5 C5 E5 G5 A5 G5 - F5 D5 B4 D5 F5 G5 F5 - E5 G5 C6 B5 A5 F5 D5 - C5 E5 G5 E5 C5 - - -', bass: 'C3 C3 A2 A2 D3 D3 G2 G2 C3 C3 F2 F2 G2 G2 C3 C3' },
    { ev: 'bday', name: 'Tiệc sinh nhật Capy', en: "Capy's party", mood: 'nhạc sinh nhật', moodEn: 'birthday', bpm: 150, lead: 'square', mel: 'C5 E5 G5 C6 B5 G5 A5 - F5 A5 C6 F6 E6 C6 D6 - G5 B5 D6 G6 F6 D6 E6 C6 A5 C6 F6 E6 D6 B5 C6 -', bass: 'C3 C3 F2 F2 G2 G2 C3 C3 F2 F2 C3 C3 G2 G2 C3 C3' },
    // public-domain carols, for the Christmas event (legato: a '-' after a note holds it instead of resting)
    { ev: 'xmas', name: 'Leng keng', en: 'Jingle Bells', mood: 'nhạc Giáng Sinh', moodEn: 'Christmas', bpm: 112, legato: true, lead: 'square', mel: 'E5 - E5 - E5 - - - E5 - E5 - E5 - - - E5 - G5 - C5 - - D5 E5 - - - - - - - F5 - F5 - F5 - - F5 F5 - E5 - E5 - E5 E5 E5 - D5 - D5 - E5 - D5 - - - G5 - - - E5 - E5 - E5 - - - E5 - E5 - E5 - - - E5 - G5 - C5 - - D5 E5 - - - - - - - F5 - F5 - F5 - F5 - F5 - E5 - E5 - E5 E5 G5 - G5 - F5 - D5 - C5 - - - - - - -', bass: 'C3 G2 C3 G2 C3 G2 C3 G2 C3 G2 C3 G2 C3 G2 C3 G2 F2 C3 F2 C3 C3 G2 C3 G2 D3 A2 D3 A2 G2 D3 G2 D3 C3 G2 C3 G2 C3 G2 C3 G2 C3 G2 C3 G2 C3 G2 C3 G2 F2 C3 F2 C3 C3 G2 C3 G2 G2 D3 G2 D3 C3 G2 C3 G2' },
    { ev: 'xmas', name: 'Chúc mừng Giáng Sinh', en: 'We Wish You a Merry Christmas', mood: 'nhạc Giáng Sinh', moodEn: 'Christmas', bpm: 116, legato: true, lead: 'square', mel: '- - - - D5 - G5 - G5 A5 G5 F#5 E5 - E5 - E5 - A5 - A5 B5 A5 G5 F#5 - D5 - D5 - B5 - B5 C6 B5 A5 G5 - E5 - D5 D5 E5 - A5 - F#5 - G5 - - - - -', bass: '- - D3 G2 D3 B2 C3 G2 C3 A2 E3 A2 D3 A2 D3 B2 F#2 B2 E3 B2 C3 D3 A2 D3 G2 D3 G2' },
    { ev: 'xmas', name: 'Trang hoàng nhà cửa', en: 'Deck the Halls', mood: 'nhạc Giáng Sinh', moodEn: 'Christmas', bpm: 108, legato: true, lead: 'triangle', mel: 'G5 - - F5 E5 - D5 - C5 - D5 - E5 - C5 - D5 E5 F5 D5 E5 - - D5 C5 - B4 - C5 - - - D5 - - E5 F5 - D5 - E5 - - F5 G5 - D5 - E5 F#5 G5 - A5 B5 C6 - B5 - A5 - G5 - - - G5 - - F5 E5 - D5 - C5 - D5 - E5 - C5 - A5 A5 A5 A5 G5 - - F5 E5 - D5 - C5 - - -', bass: 'C3 G2 C3 G2 C3 G2 C3 G2 G2 D3 G2 D3 G2 G2 C3 C3 G2 D3 G2 D3 C3 G2 C3 G2 D3 A2 D3 A2 G2 D3 G2 D3 C3 G2 C3 G2 C3 G2 C3 G2 F2 C3 F2 C3 G2 G2 C3 C3' },
    { ev: 'xmas', name: 'Đêm thánh vô cùng', en: 'Silent Night', mood: 'nhạc Giáng Sinh', moodEn: 'Christmas', bpm: 66, legato: true, lead: 'sine', mel: 'G5 - - A5 G5 - E5 - - - - - G5 - - A5 G5 - E5 - - - - - D6 - - - D6 - B5 - - - - - C6 - - - C6 - G5 - - - - - A5 - - - A5 - C6 - - B5 A5 - G5 - - A5 G5 - E5 - - - - - A5 - - - A5 - C6 - - B5 A5 - G5 - - A5 G5 - E5 - - - - - D6 - - - D6 - F6 - - D6 B5 - C6 - - - - - E6 - - - - - C6 - G5 - E5 - G5 - - F5 D5 - C5 - - - - - - - - - - -', bass: 'C3 G2 C3 C3 G2 C3 C3 G2 C3 C3 G2 C3 G2 D3 G2 G2 D3 G2 C3 G2 C3 C3 G2 C3 F2 C3 F2 F2 C3 F2 C3 G2 C3 C3 G2 C3 F2 C3 F2 F2 C3 F2 C3 G2 C3 C3 G2 C3 G2 D3 G2 G2 D3 G2 C3 G2 C3 C3 G2 C3 C3 G2 C3 G2 D3 G2 C3 G2 C3 C3 G2 C3' },
  ];
  this.trackPicks = this.tracks.map((t, i) => () => { this.ensureAudio(); this.playTrack(i); });
}

export class SoundMethods {
  // ---- chiptune music (generated with Web Audio) ----
  visibleTracks() {
    const ev = this.eventKey();
    return this.tracks.map((t, i) => i).filter((i) => !this.tracks[i].ev || this.tracks[i].ev === ev);
  }

  randomTrackIndex() {
    const pool = this.visibleTracks().filter((i) => i !== this.state.track);
    const list = pool.length ? pool : this.visibleTracks();
    return list[Math.floor(Math.random() * list.length)];
  }

  noteFreq(tok) {
    if (!tok || tok === '-') return 0;
    const m = /^([A-G])([#b]?)(\d)$/.exec(tok);
    if (!m) return 0;
    const base = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }[m[1]] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0);
    const midi = (parseInt(m[3], 10) + 1) * 12 + base;
    return 440 * Math.pow(2, (midi - 69) / 12);
  }

  playTrack(idx) {
    this.stopMusic(true);
    const a = this.actx;
    if (!a) return;
    const tr = this.tracks[idx];
    const toks = tr.mel.split(' ');
    const mel = toks.map((t) => this.noteFreq(t));
    // how many eighths each note lasts: 1, or with legato the note plus the '-' after it
    const len = toks.map((t, i) => { let n = 1; while (tr.legato && toks[i + n] === '-') n += 1; return n; });
    const bass = tr.bass.split(' ').map((t) => this.noteFreq(t));
    const eighth = 60 / tr.bpm / 2;
    const out = a.createGain();
    out.gain.value = 0.9;
    out.connect(a.destination);
    const tone = (f, t, d, type, vol) => {
      const o = a.createOscillator(), g = a.createGain();
      o.type = type; o.frequency.setValueAtTime(f, t);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(vol, t + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, t + d);
      o.connect(g); g.connect(out); o.start(t); o.stop(t + d + 0.02);
    };
    let noise = null;
    try {
      noise = a.createBuffer(1, Math.floor(a.sampleRate * 0.05), a.sampleRate);
      const ch = noise.getChannelData(0);
      for (let i = 0; i < ch.length; i++) ch[i] = (Math.random() * 2 - 1) * (1 - i / ch.length);
    } catch (e) {}
    let step = 0, next = a.currentTime + 0.08;
    const tick = () => {
      while (next < a.currentTime + 0.3) {
        const f = mel[step % mel.length];
        if (f) tone(f, next, eighth * 0.9 * len[step % mel.length], tr.lead, tr.lead === 'square' ? 0.022 : 0.04);
        if (step % 2 === 0) {
          const bf = bass[(step / 2) % bass.length];
          if (bf) tone(bf, next, eighth * 1.7, 'triangle', 0.07);
        }
        if (noise && step % 2 === 1) {
          const s = a.createBufferSource(), g = a.createGain();
          s.buffer = noise; g.gain.value = 0.025; s.connect(g); g.connect(out); s.start(next);
        }
        next += eighth; step += 1;
      }
    };
    tick();
    this.music = { timer: setInterval(tick, 60), out };
    this.setState({ musicOn: true, track: idx });
  }

  stopMusic(silent) {
    if (this.music) {
      clearInterval(this.music.timer);
      const out = this.music.out;
      try { out.gain.setTargetAtTime(0, this.actx.currentTime, 0.05); setTimeout(() => { try { out.disconnect(); } catch (e) {} }, 400); } catch (e) {}
      this.music = null;
    }
    if (!silent || this.state.musicOn) { if (this.state.musicOn) this.setState({ musicOn: false }); }
  }

  ensureAudio() {
    if (this.actx) { if (this.actx.state === 'suspended') { try { this.actx.resume(); } catch (e) {} } return; }
    try { const AC = window.AudioContext || window.webkitAudioContext; if (AC) this.actx = new AC(); } catch (e) {}
  }

  sfx(kind) {
    if (!(this.props.sound ?? true) || this.state.sfxOn === false || !this.actx) return;
    const notes = {
      jump: [[520, 820, 0.11]],
      coin: [[988, 988, 0.06], [1319, 1319, 0.1, 0.06]],
      stomp: [[320, 110, 0.13]],
      clang: [[200, 160, 0.08], [150, 120, 0.1, 0.08]],
      hurt: [[260, 80, 0.3]],
      bighurt: [[220, 60, 0.45], [180, 50, 0.3, 0.12]],
      bounce: [[300, 1100, 0.22]],
      flag: [[660, 660, 0.08], [880, 880, 0.08, 0.08], [1175, 1175, 0.14, 0.16]],
      win: [[523, 523, 0.1], [659, 659, 0.1, 0.1], [784, 784, 0.1, 0.2], [1047, 1047, 0.3, 0.3]],
      bump: [[180, 130, 0.07]],
      appear: [[440, 880, 0.3]],
      grow: [[392, 392, 0.07], [523, 523, 0.07, 0.07], [659, 659, 0.07, 0.14], [784, 784, 0.12, 0.21]],
      shrink: [[784, 784, 0.07], [622, 622, 0.07, 0.07], [494, 494, 0.07, 0.14], [330, 330, 0.14, 0.21]],
      star: [[880, 1760, 0.12], [1047, 2093, 0.12, 0.12], [1319, 2637, 0.18, 0.24]],
      shoot: [[1100, 600, 0.05]],
      double: [[988, 988, 0.06], [1319, 1319, 0.06, 0.06], [1568, 1568, 0.12, 0.12]],
      bow: [[523, 523, 0.06], [784, 784, 0.06, 0.06], [523, 523, 0.06, 0.12], [1047, 1047, 0.14, 0.18]],
      wings: [[660, 1320, 0.15], [880, 1760, 0.2, 0.12]],
      flap: [[420, 620, 0.06]],
      ui: [[660, 660, 0.04]],
      uiToggle: [[520, 520, 0.04], [780, 780, 0.05, 0.045]],
      uiOpen: [[440, 440, 0.05], [660, 660, 0.05, 0.05], [880, 880, 0.07, 0.1]],
      uiBack: [[700, 700, 0.05], [470, 470, 0.07, 0.05]],
      uiStart: [[523, 523, 0.06], [659, 659, 0.06, 0.06], [784, 784, 0.06, 0.12], [1047, 1047, 0.12, 0.18]]
    }[kind];
    if (!notes) return;
    try {
      const a = this.actx, t0 = a.currentTime;
      notes.forEach((n) => {
        const t = t0 + (n[3] || 0), o = a.createOscillator(), g = a.createGain();
        o.type = 'square';
        o.frequency.setValueAtTime(n[0], t);
        if (n[1] !== n[0]) o.frequency.exponentialRampToValueAtTime(n[1], t + n[2]);
        g.gain.setValueAtTime(0.05, t);
        g.gain.exponentialRampToValueAtTime(0.0001, t + n[2]);
        o.connect(g); g.connect(a.destination);
        o.start(t); o.stop(t + n[2] + 0.02);
      });
    } catch (e) {}
  }
}
