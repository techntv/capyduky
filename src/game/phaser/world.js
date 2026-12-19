// The Phaser game's world, moved verbatim from Component.boot(): palette, the 5 lands, enemy types, the
// canvas texture painters (common sprites and each land's tiles and backdrops) and the level layouts.

export function makeWorld() {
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
  return { C, hex, LANDS, ET, ECHAR, cv, gfx, makeCommon, makeLand, W, H, TS, GROUND, LAYOUTS, buildGrid };
}
