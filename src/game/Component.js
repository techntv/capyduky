// The game, moved verbatim from the <script type="text/x-dc"> block of legacy/index.html (lines 1230-7489).
// Only changes: these imports (the x-dc runtime used to pass DCLogic, StreamableLogic and React as parameters),
// the export at the end, and the two three.js loaders using the npm copy (threeUrl) instead of cdnjs.
import React from 'react';
import { DCLogic, StreamableLogic } from '../dc.js';
import threeUrl from 'three/build/three.min.js?url';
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

    // ---- game flow ----
    this.newGame = (li) => {
      if ((li || 0) >= (this.state.unlocked || 1)) return;
      this.ensureAudio();
      this.run = { level: li || 0, score: 0, lives: this.startLives() };
      this.showIntro();
    };
    this.startNew = () => this.newGame(0);
    this.TT = {"k0": ["Capybara Du Ký", "Capybara Quest"], "k1": ["Mục tiêu: tìm tới suối nước nóng", "Goal: reach the hot spring"], "k2": ["ở cuối mỗi vùng đất", "at the end of each land"], "k3": ["Vùng", "Land"], "k4": ["5 vùng đất thần tiên", "5 fairy lands"], "k5": ["Bé capybara đội quả yuzu lên đường qua 5 vùng đất, mỗi vùng một loài quái vật khác nhau. Nhặt yuzu, nhảy lên nấm hồng để bật cao, tránh bụi gai.", "A little capybara with a yuzu on its head sets off across 5 lands, each with its own monsters. Grab yuzu, bounce on pink mushrooms and avoid the thorns."], "k6": ["Húc đầu vào hộp", "Bump into"], "k7": ["để nhận quà bất ngờ: yuzu x2, cung tên, đôi cánh, sao bất bại…", "boxes for surprise gifts: double yuzu, bow, wings, invincible star…"], "k8": ["Bắt đầu chơi", "Start"], "k9": ["hoặc chọn vùng đã mở:", "or pick an unlocked land:"], "k10": ["Qua vùng trước mới mở khoá được vùng sau · Ví: {{ walletText }} yuzu", "Clear a land to unlock the next · Wallet: {walletText} yuzu"], "k11": ["Vùng {{ levelNum }} / 5", "Land {levelNum} / 5"], "k12": ["Bụi gai: mất ½ tim · Rơi xuống vực: mất 1 tim", "Thorns: −½ heart · Falling: −1 heart"], "k13": ["Ví: {{ walletText }} yuzu{{ boostsText }}", "Wallet: {walletText} yuzu{boostsText}"], "k14": ["Vào vùng", "Enter land"], "k15": ["Cửa hàng yuzu", "Yuzu shop"], "k16": ["Đã mua", "Bought"], "k17": ["Quay lại", "Back"], "k18": ["Cài đặt", "Settings"], "k19": ["Chọn một bài để nghe:", "Pick a song:"], "k20": ["♪ Đang phát", "♪ Playing"], "k21": ["← Về cài đặt", "← Back to settings"], "k22": ["Chơi trên", "Play on"], "k23": ["✓ Máy tính", "✓ Computer"], "k24": ["Điện thoại / iPad", "Phone / iPad"], "k25": ["Máy tính", "Computer"], "k26": ["✓ Điện thoại / iPad", "✓ Phone / iPad"], "k27": ["Nhạc nền", "Music"], "k28": ["✓ Bật", "✓ On"], "k29": ["Tắt", "Off"], "k30": ["Nhạc ngẫu nhiên", "Random song"], "k31": ["Chọn nhạc", "Pick a song"], "k32": ["Âm thanh hiệu ứng", "Sound effects"], "k33": ["Màn hình chính", "Main menu"], "k34": ["Tới suối nước nóng rồi!", "You reached the hot spring!"], "k35": ["Yuzu {{ yuzuText }} · Điểm {{ scoreText }}", "Yuzu {yuzuText} · Score {scoreText}"], "k36": ["Ví yuzu: {{ walletText }} quả", "Yuzu wallet: {walletText}"], "k37": ["Tiếp theo: Vùng {{ nextNum }} · {{ nextName }}", "Next: Land {nextNum} · {nextName}"], "k38": ["Đi tiếp", "Continue"], "k39": ["Hoàn thành chuyến du ký!", "Journey complete!"], "k40": ["Capybara đã đi qua cả 5 vùng đất thần tiên và ngâm mình trong suối cầu vồng.", "The capybara crossed all 5 fairy lands and is now soaking in the rainbow spring."], "k41": ["Tổng điểm {{ scoreText }}", "Total score {scoreText}"], "k42": ["Chơi lại từ đầu", "Play again from the start"], "k43": ["Hết tim rồi", "Out of hearts"], "k44": ["Capybara cần nghỉ một chút. Thử lại {{ levelName }} nhé?", "The capybara needs a little rest. Try {levelName} again?"], "k45": ["Thử lại vùng này", "Retry this land"], "k46": ["Nhảy", "Jump"], "k47": ["Cửa hàng · {{ walletText }}", "Shop · {walletText}"], "k48": ["di chuyển", "move"], "k49": ["nhảy (giữ để nhảy cao)", "jump (hold to jump higher)"], "k50": ["Khi có cánh:", "With wings:"], "k51": ["bay lên,", "fly up,"], "k52": ["hạ xuống", "fly down"], "k53": ["chơi lại vùng", "restart land"], "k54": ["Phiêu lưu cùng capybara qua 5 vùng đất thần tiên", "Adventure with the capybara across 5 fairy lands"], "k55": ["Chơi", "Play"], "k56": ["Bắt đầu chuyến du ký", "Start the journey"], "k57": ["Trò chơi khác", "More games"], "k58": ["More games", "Pick another game"], "k59": ["1 · Ghép Chiến Binh", "1 · Merge Warriors"], "k60": ["Ghép 2 chiến binh giống nhau thành con mạnh hơn, đánh quái tới level 20", "Merge 2 matching warriors into a stronger one and fight monsters up to level 20"], "k61": ["2 · Sắp có", "2 · Coming soon"], "k62": ["Mở tiệm trà sữa, mua máy, làm giàu!", "Run a milk tea shop, buy machines, get rich!"], "k63": ["3 · Capy Tycoon 3D", "3 · Capy Tycoon 3D"], "kStudio": ["4 · Capies Studio", "4 · Capies Studio"], "kStudioD": ["Tự làm trò chơi 2D/3D, đăng lên và chơi trò của bạn bè", "Build your own 2D/3D games, publish them and play your friends' games"], "k64": ["← Quay lại", "← Back"], "k65": ["Bạn chơi trên thiết bị nào?", "Which device are you playing on?"], "k66": ["Chơi bằng bàn phím: ← → để đi, Space để nhảy", "Use the keyboard: ← → to move, Space to jump"], "k67": ["Như bản máy tính, thêm cần điều khiển tròn để đi và nút Nhảy để chạm", "Like the computer version, plus a round joystick to move and a Jump button to tap"], "k68": ["Bạn có thể đổi lại trong Cài đặt.", "You can change this in Settings."], "k69": ["← Danh sách", "← Games"], "k70": ["Ghép Chiến Binh", "Merge Warriors"], "k71": ["{{ mCoins }} xu", "{mCoins} coins"], "k72": ["Chạm 1 chiến binh rồi chạm con cùng màu để ghép. Chạm ô trống để dời chỗ. Mọi chiến binh trên bàn đều ra trận.", "Tap a warrior, then tap one of the same colour to merge. Tap an empty square to move it. Every warrior on the board joins the battle."], "k73": ["Mua chiến binh xanh:", "Buy a green warrior:"], "k74": ["Quái vật level {{ mLevel }}", "Level {mLevel} monster"], "k75": ["Máu {{ mMonHpText }} · Sức đánh {{ mMonAtk }}", "HP {mMonHpText} · Attack {mMonAtk}"], "k76": ["Đội của bạn: {{ mTeamCount }} chiến binh · Máu {{ mTeamHp }} · Sức đánh {{ mTeamAtk }}", "Your team: {mTeamCount} warriors · HP {mTeamHp} · Attack {mTeamAtk}"], "k77": ["Đội của bạn", "Your team"], "k78": ["NHẤN!", "TAP!"], "k79": ["đánh mạnh x1,5", "x1.5 power hit"], "k80": ["Tiếp tục", "Continue"], "k81": ["Chiến đấu · Level {{ mLevel }}", "Fight · Level {mLevel}"], "k82": ["Màn chơi Capybara Du Ký", "Capybara Quest game"], "k83": ["Số tim còn lại", "Hearts left"], "k84": ["Chơi lại vùng này", "Restart this land"], "k85": ["Tắt nhạc", "Music off"], "k86": ["Bật nhạc", "Music on"], "k87": ["Mở cửa hàng", "Open shop"], "k88": ["Sang trái", "Left"], "k89": ["Sang phải", "Right"], "k90": ["Nhấn để đội đánh mạnh gấp 1,5 lần", "Tap for a x1.5 power hit"], "langLabel": ["Ngôn ngữ", "Language"]};
    this.pickFns = this.meta.map((m, i) => () => this.newGame(i));
    // ---- language ----
    this.L = (vi, en) => (this.state.lang === 'en' ? en : vi);
    this.nm = (o) => (o ? (this.state.lang === 'en' && o.en ? o.en : o.name) : '');
    this.monName = (lvl) => (this.state.lang === 'en' ? this.mMonstersEn : this.mMonsters)[lvl - 1];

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
    // ---- online play: players in the same land see each other (room capability, Claude link only)
    this.online = { room: null, user: null, land: null, landName: '', peers: [], names: {}, sentAt: 0, last: '' };
    this.onlineReady = null;
    this.onlineInit = () => {
      if (this.onlineReady) return this.onlineReady;
      const use = (n) => { try { return window.claude && typeof window.claude.use === 'function' ? window.claude.use(n).catch(() => null) : Promise.resolve(null); } catch (e) { return Promise.resolve(null); } };
      this.onlineReady = use('room').then((room) => { this.online.room = room; return room; });
      return this.onlineReady;
    };
    this.EMOS = ['😀', '😂', '😍', '👍', '🎉', '❤️', '😮', '😢'];
    this.makeBots = () => { const pool = ['Bông', 'Mochi', 'Đậu Đỏ', 'Sữa Chua', 'Bánh Bao', 'Kẹo Dẻo', 'Trà Đá', 'Xíu Mại', 'Su Kem', 'Bơ Sữa'], out = []; for (let i = 0; i < 2; i++) out.push({ n: pool.splice(Math.floor(Math.random() * pool.length), 1)[0], coins: 3 + Math.floor(Math.random() * 30), coinAt: 0, em: '', et: 0, emoAt: 0, gap: 0 }); return out; };
    this.playSolo = () => { this.leaveLand(); this.setState({ playOnline: false, onlineAsk: false, onlineMsg: '' }); };
    this.playerName = (() => { try { return (localStorage.getItem('capyDuKy.name') || '').slice(0, 16); } catch (e) { return ''; } })();
    this.nameText = this.playerName;
    this.setNameInput = (el) => { if (el) { this.nameInput = el; if (!el.value && this.nameText) el.value = this.nameText; } };
    this.onNameInput = (e) => { this.nameText = (e && e.target && e.target.value) || ''; if (this.state.onlineMsg) this.setState({ onlineMsg: '' }); };
    this.onNameKey = (e) => { if (e && e.key === 'Enter') { e.preventDefault(); this.joinOnline(); } };
    this.playOnlineFn = () => {
      this.ensureAudio(); this.sfx('ui');
      this.leaveLand();
      this.setState({ playOnline: false, onlineAsk: true, onlineMsg: '' });
      setTimeout(() => { try { if (this.nameInput) { this.nameInput.value = this.nameText || ''; this.nameInput.focus(); } } catch (e) {} }, 50);
    };
    this.joinOnline = () => {
      const nm = String(this.nameText || (this.nameInput && this.nameInput.value) || '').replace(/\s+/g, ' ').trim().slice(0, 16);
      if (!nm) { this.setState({ onlineMsg: this.L('Bạn hãy đặt tên trước nhé!', 'Please choose a name first!') }); try { this.nameInput && this.nameInput.focus(); } catch (e) {} return; }
      this.playerName = nm; this.nameText = nm; this.online.last = '';
      try { localStorage.setItem('capyDuKy.name', nm); } catch (e) {}
      this.setState({ onlineMsg: this.L('Đang kết nối…', 'Connecting…') });
      this.onlineInit().then((room) => {
        if (!room) { this.setState({ playOnline: false, onlineAsk: false, onlineMsg: this.L('Chưa chơi online được ở đây: chỉ có khi mở game bằng link Claude và đã đăng nhập. Bạn đang chơi một mình.', "Online play isn't available here: it only works on the Claude link while signed in. You're playing solo.") }); return; }
        this.sfx('win');
        this.setState({ playOnline: true, onlineAsk: false, onlineMsg: this.L('Chào ' + nm + '! Chọn thiết bị bên dưới rồi vào vùng đất là thấy các bạn đang chơi cùng vùng.', 'Hi ' + nm + '! Pick your device below, then enter a land to see everyone playing there.') });
      });
    };
    this.setPwInput = (el) => { if (el) this.pwInput = el; };
    this.onPwInput = (e) => { this.pwText = (e && e.target && e.target.value) || ''; if (this.state.pwMsg) this.setState({ pwMsg: '' }); };
    this.onPwKey = (e) => { if (e && e.key === 'Enter') { e.preventDefault(); this.checkPw(); } else if (e && e.key === 'Escape') this.closePw(); };
    this.closePw = () => this.setState({ adminAuth: false, pwMsg: '' });
    this.checkPw = () => {
      const v = String(this.pwText || (this.pwInput && this.pwInput.value) || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/\s+/g, '');
      this.ensureAudio();
      if (v !== 'capybarahongchaymui') { this.sfx('bump'); this.setState({ pwMsg: this.L('Sai mật mã rồi', 'Wrong password') }); return; }
      this.setState({ adminAuth: false, pwMsg: '' });
      this.redeem('__ADMIN_OK__');
    };
    // secrets: tap the walking capybara 5 times -> adventure vest; tap the sky decorations 5 times -> golden sparkles
    this.secretTap = (slot, itemId) => {
      const now = Date.now(), t = (this.secretTaps = this.secretTaps || {});
      if (!t[slot] || now - t[slot].at > 2500) t[slot] = { n: 0, at: now };
      t[slot].at = now; t[slot].n += 1;
      this.ensureAudio(); this.sfx('ui');
      if (t[slot].n < 5) return;
      t[slot].n = 0;
      if (((this.state.wardrobe || {}).owned || {})[itemId]) return;
      this.ownWear(itemId); this.sfx('win');
      this.setState({ eggToast: true, eggItem: itemId });
      clearTimeout(this._eggT); this._eggT = setTimeout(() => this.setState({ eggToast: false }), 4500);
    };
    this.tapCapy = () => this.secretTap('capy', 'adventureVest');
    this.tapSky = () => this.secretTap('sky', 'goldSparkle');
    this.openCode = () => { this.codeText = ''; this.setState({ codeOpen: true, codeMsg: '', codeOk: false }); setTimeout(() => { try { if (this.codeInput) this.codeInput.focus(); } catch (e) {} }, 50); };
    this.closeCode = () => this.setState({ codeOpen: false, codeMsg: '' });
    this.setCodeInput = (el) => { if (el) this.codeInput = el; };
    this.onCodeInput = (e) => { this.codeText = (e && e.target && e.target.value) || ''; if (this.state.codeMsg) this.setState({ codeMsg: '' }); };
    this.onCodeKey = (e) => { if (e && e.key === 'Enter') { e.preventDefault(); this.redeemCode(); } else if (e && e.key === 'Escape') this.closeCode(); };
    this.redeemCode = () => this.redeem(this.codeText || (this.codeInput && this.codeInput.value) || '');
    this.pickVi = () => this.setLang('vi');
    this.useVi = () => { try { window.localStorage.setItem('capyDuKy.lang', 'vi'); } catch (e) {} this.setState({ lang: 'vi' }); };
    this.useEn = () => { try { window.localStorage.setItem('capyDuKy.lang', 'en'); } catch (e) {} this.setState({ lang: 'en' }); };
    this.pickEn = () => this.setLang('en');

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
    // ---- Ghép Chiến Binh (merge battler) ----
    this.mTiers = [
      null,
      { name: 'Xanh lá', en: 'Green', color: '#8fe39a', dark: '#4fb36a', eye: '#3b2a52', stripes: 'M0 0', sc: '#ffffff', fx: '', aura: '' },
      { name: 'Hồng', en: 'Pink', color: '#ff9bb8', dark: '#e0668e', eye: '#3b2a52', stripes: 'M0 0', sc: '#ffffff', fx: '', aura: '' },
      { name: 'Xanh dương', en: 'Blue', color: '#8fd0ff', dark: '#4a98d6', eye: '#3b2a52', stripes: 'M0 0', sc: '#ffffff', fx: '', aura: '' },
      { name: 'Tím', en: 'Purple', color: '#c9a8ff', dark: '#8a63d6', eye: '#3b2a52', stripes: 'M0 0', sc: '#ffffff', fx: '', aura: '' },
      { name: 'Vàng', en: 'Gold', color: '#ffd86b', dark: '#d9a12b', eye: '#3b2a52', stripes: 'M0 0', sc: '#ffffff', fx: '', aura: '' },
      { name: 'Đen', en: 'Black', color: '#3e3e4c', dark: '#24242e', eye: '#ffffff', stripes: 'M0 0', sc: '#ffffff', fx: '', aura: '' },
      { name: 'Đen sọc', en: 'Striped black', color: '#3e3e4c', dark: '#24242e', eye: '#ffffff', stripes: 'M3 2h1v7h-1zM6 2h1v7h-1zM9 3h1v5h-1z', sc: '#a3a3b8', fx: '', aura: '' },
      { name: 'San hô', en: 'Coral', color: '#ff8a7a', dark: '#d9574a', eye: '#3b2a52', stripes: 'M0 0', sc: '#ffffff', fx: 'fx8', aura: '' },
      { name: 'Cam lửa', en: 'Flame orange', color: '#ffb86b', dark: '#e08a2b', eye: '#3b2a52', stripes: 'M0 0', sc: '#ffffff', fx: 'fx9', aura: '' },
      { name: 'Bạc hà', en: 'Mint', color: '#7ff0d0', dark: '#3fbf9f', eye: '#3b2a52', stripes: 'M0 0', sc: '#ffffff', fx: 'fx10', aura: '' },
      { name: 'Ngọc lam', en: 'Turquoise', color: '#6fe0ff', dark: '#2fa8d0', eye: '#3b2a52', stripes: 'M0 0', sc: '#ffffff', fx: 'fx11', aura: '' },
      { name: 'Chàm', en: 'Indigo', color: '#8f9bff', dark: '#5560d6', eye: '#3b2a52', stripes: 'M0 0', sc: '#ffffff', fx: 'fx12', aura: '' },
      { name: 'Hoa cà', en: 'Lilac', color: '#e0a8ff', dark: '#b06bd6', eye: '#3b2a52', stripes: 'M0 0', sc: '#ffffff', fx: 'fx13', aura: '' },
      { name: 'Hồng ngọc', en: 'Ruby', color: '#ff5f8f', dark: '#c02f5f', eye: '#3b2a52', stripes: 'M0 0', sc: '#ffffff', fx: 'fx14', aura: '' },
      { name: 'Lục bảo', en: 'Emerald', color: '#4fd68a', dark: '#249a5a', eye: '#3b2a52', stripes: 'M0 0', sc: '#ffffff', fx: 'fx15', aura: 'aura15' },
      { name: 'Bạch kim', en: 'Platinum', color: '#eef2f8', dark: '#aab4c4', eye: '#3b2a52', stripes: 'M0 0', sc: '#ffffff', fx: 'fx16', aura: 'aura16' },
      { name: 'Thiên hà', en: 'Galaxy', color: '#5a4fa0', dark: '#2e2766', eye: '#ffffff', stripes: 'M3 3h1v1h-1zM8 6h1v1h-1zM5 7h1v1h-1zM9 3h1v1h-1z', sc: '#ffffff', fx: 'fx17', aura: 'aura17' },
      { name: 'Cầu vồng', en: 'Rainbow', color: '#ffffff', dark: '#ece6f5', eye: '#3b2a52', stripes: 'M0 0', sc: '#ffffff', fx: '', aura: 'aura18', bcls: 'm-b18', scls: 'm-s18' }
    ];
    this.mMaxTier = this.mTiers.length - 1;
    this.mMonstersEn = ['Mud Slug', 'Poison Shroom', 'Spiky Crab', 'Stone Bat', 'Mist Ghost', 'Moss Snake', 'Ice Bear', 'Sand Giant', 'Baby Dragon', 'Shadow King', 'Sea Octopus', 'Haunted Tree', 'Fire Scorpion', 'Crystal Spider', 'Angry Snowman', 'Flying Shark', 'Iron Robot', 'Witch Cat', 'Fire Phoenix', 'Ancient Dragon God'];
    this.mMonsters = ['Sên Bùn', 'Nấm Độc', 'Cua Gai', 'Dơi Đá', 'Ma Sương', 'Rắn Rêu', 'Gấu Băng', 'Khổng Lồ Cát', 'Rồng Con', 'Vua Bóng Tối', 'Bạch Tuộc Biển', 'Cây Ma', 'Bọ Cạp Lửa', 'Nhện Pha Lê', 'Người Tuyết Giận', 'Cá Mập Bay', 'Robot Sắt', 'Mèo Phù Thuỷ', 'Phượng Hoàng Lửa', 'Rồng Thần Cổ Đại'];
    this.mShapes = [{"o": "M3 1h1v1h-1zM9 1h1v1h-1zM2 2h1v1h-1zM4 2h1v1h-1zM8 2h1v1h-1zM10 2h1v1h-1zM3 3h1v1h-1zM9 3h1v1h-1zM3 4h1v1h-1zM9 4h1v1h-1zM2 5h3v1h-3zM8 5h3v1h-3zM2 6h1v1h-1zM4 6h1v1h-1zM8 6h1v1h-1zM10 6h1v1h-1zM2 7h11v1h-11zM1 8h1v1h-1zM13 8h2v1h-2zM0 9h1v1h-1zM15 9h1v1h-1zM0 10h1v1h-1zM14 10h1v1h-1zM0 11h1v1h-1zM14 11h1v1h-1zM1 12h1v1h-1zM13 12h1v1h-1zM2 13h11v1h-11z", "c": "M2 8h11v1h-11zM1 9h2v1h-2zM5 9h10v1h-10zM1 10h13v1h-13zM2 11h10v1h-10zM13 11h1v1h-1z", "d": "M1 11h1v1h-1zM12 11h1v1h-1zM2 12h11v1h-11z", "w": "M3 6h1v1h-1zM9 6h1v1h-1zM3 9h2v1h-2z", "a": "M3 2h1v1h-1zM9 2h1v1h-1z"}, {"o": "M5 0h6v1h-6zM3 1h2v1h-2zM11 1h2v1h-2zM2 2h1v1h-1zM13 2h1v1h-1zM1 3h1v1h-1zM14 3h1v1h-1zM1 4h1v1h-1zM14 4h1v1h-1zM0 5h1v1h-1zM15 5h1v1h-1zM0 6h16v1h-16zM3 7h1v1h-1zM12 7h1v1h-1zM3 8h1v1h-1zM5 8h1v1h-1zM10 8h1v1h-1zM12 8h1v1h-1zM3 9h1v1h-1zM12 9h1v1h-1zM3 10h1v1h-1zM6 10h4v1h-4zM12 10h1v1h-1zM3 11h1v1h-1zM12 11h1v1h-1zM4 12h8v1h-8z", "c": "M5 1h5v1h-5zM3 2h2v1h-2zM7 2h6v1h-6zM2 3h7v1h-7zM11 3h3v1h-3zM2 4h12v1h-12zM1 5h3v1h-3zM6 5h7v1h-7zM14 5h1v1h-1z", "d": "M0 0", "w": "M10 1h1v1h-1zM5 2h2v1h-2zM9 3h2v1h-2zM4 5h2v1h-2zM13 5h1v1h-1zM4 7h8v1h-8zM4 8h1v1h-1zM6 8h4v1h-4zM11 8h1v1h-1zM4 9h8v1h-8zM4 10h2v1h-2zM10 10h2v1h-2zM4 11h8v1h-8z", "a": "M0 0"}, {"o": "M1 0h2v1h-2zM13 0h2v1h-2zM0 1h1v1h-1zM3 1h1v1h-1zM12 1h1v1h-1zM15 1h1v1h-1zM0 2h1v1h-1zM3 2h1v1h-1zM12 2h1v1h-1zM15 2h1v1h-1zM0 3h1v1h-1zM3 3h1v1h-1zM6 3h1v1h-1zM9 3h1v1h-1zM12 3h1v1h-1zM15 3h1v1h-1zM1 4h2v1h-2zM6 4h1v1h-1zM9 4h1v1h-1zM13 4h2v1h-2zM2 5h1v1h-1zM5 5h1v1h-1zM7 5h1v1h-1zM9 5h1v1h-1zM11 5h1v1h-1zM14 5h1v1h-1zM2 6h12v1h-12zM1 7h1v1h-1zM14 7h1v1h-1zM0 8h1v1h-1zM14 8h1v1h-1zM0 9h1v1h-1zM4 9h1v1h-1zM11 9h1v1h-1zM15 9h1v1h-1zM1 10h1v1h-1zM5 10h6v1h-6zM13 10h1v1h-1zM2 11h1v1h-1zM12 11h1v1h-1zM2 12h1v1h-1zM4 12h1v1h-1zM6 12h1v1h-1zM9 12h1v1h-1zM11 12h1v1h-1zM13 12h1v1h-1zM1 13h1v1h-1zM4 13h1v1h-1zM6 13h1v1h-1zM9 13h1v1h-1zM11 13h1v1h-1zM14 13h1v1h-1z", "c": "M1 1h2v1h-2zM13 1h2v1h-2zM2 2h1v1h-1zM13 2h1v1h-1zM1 3h2v1h-2zM13 3h2v1h-2zM2 7h12v1h-12zM1 8h2v1h-2zM4 8h10v1h-10zM1 9h3v1h-3zM5 9h6v1h-6zM12 9h3v1h-3zM2 10h3v1h-3zM11 10h2v1h-2zM3 11h9v1h-9z", "d": "M0 0", "w": "M6 5h1v1h-1zM10 5h1v1h-1zM3 8h1v1h-1z", "a": "M1 2h1v1h-1zM14 2h1v1h-1z"}, {"o": "M0 1h1v1h-1zM6 1h1v1h-1zM9 1h1v1h-1zM15 1h1v1h-1zM0 2h2v1h-2zM6 2h4v1h-4zM14 2h2v1h-2zM0 3h1v1h-1zM2 3h1v1h-1zM5 3h1v1h-1zM10 3h1v1h-1zM13 3h1v1h-1zM15 3h1v1h-1zM0 4h1v1h-1zM3 4h2v1h-2zM11 4h2v1h-2zM15 4h1v1h-1zM0 5h1v1h-1zM4 5h1v1h-1zM6 5h2v1h-2zM9 5h1v1h-1zM11 5h1v1h-1zM15 5h1v1h-1zM0 6h1v1h-1zM15 6h1v1h-1zM0 7h1v1h-1zM15 7h1v1h-1zM1 8h1v1h-1zM3 8h2v1h-2zM11 8h2v1h-2zM14 8h1v1h-1zM1 9h2v1h-2zM5 9h1v1h-1zM10 9h1v1h-1zM13 9h2v1h-2zM6 10h1v1h-1zM9 10h1v1h-1zM7 11h2v1h-2z", "c": "M1 3h1v1h-1zM6 3h4v1h-4zM14 3h1v1h-1zM1 4h2v1h-2zM5 4h1v1h-1zM7 4h2v1h-2zM10 4h1v1h-1zM13 4h2v1h-2zM1 5h3v1h-3zM5 5h1v1h-1zM8 5h1v1h-1zM10 5h1v1h-1zM12 5h3v1h-3zM1 6h14v1h-14zM1 7h5v1h-5zM10 7h5v1h-5zM2 8h1v1h-1zM5 8h2v1h-2zM9 8h2v1h-2zM13 8h1v1h-1zM6 9h4v1h-4zM7 10h2v1h-2z", "d": "M0 0", "w": "M6 4h1v1h-1zM9 4h1v1h-1zM7 8h2v1h-2z", "a": "M6 7h4v1h-4z"}, {"o": "M5 0h6v1h-6zM3 1h2v1h-2zM11 1h2v1h-2zM2 2h1v1h-1zM13 2h1v1h-1zM1 3h1v1h-1zM14 3h1v1h-1zM1 4h1v1h-1zM4 4h1v1h-1zM10 4h1v1h-1zM14 4h1v1h-1zM1 5h1v1h-1zM4 5h2v1h-2zM10 5h2v1h-2zM14 5h1v1h-1zM1 6h1v1h-1zM14 6h1v1h-1zM1 7h1v1h-1zM7 7h2v1h-2zM14 7h1v1h-1zM1 8h1v1h-1zM7 8h2v1h-2zM14 8h1v1h-1zM1 9h1v1h-1zM14 9h1v1h-1zM1 10h1v1h-1zM14 10h1v1h-1zM1 11h1v1h-1zM4 11h1v1h-1zM8 11h1v1h-1zM11 11h1v1h-1zM14 11h1v1h-1zM1 12h1v1h-1zM3 12h1v1h-1zM5 12h3v1h-3zM9 12h2v1h-2zM12 12h1v1h-1zM14 12h1v1h-1zM2 13h1v1h-1zM12 13h1v1h-1z", "c": "M5 1h6v1h-6zM3 2h10v1h-10zM2 3h2v1h-2zM6 3h5v1h-5zM12 3h2v1h-2zM2 4h2v1h-2zM6 4h4v1h-4zM12 4h2v1h-2zM2 5h2v1h-2zM6 5h4v1h-4zM12 5h2v1h-2zM2 6h12v1h-12zM2 7h4v1h-4zM10 7h4v1h-4zM2 8h5v1h-5zM9 8h5v1h-5zM2 9h12v1h-12zM2 10h12v1h-12zM2 11h2v1h-2zM5 11h3v1h-3zM9 11h2v1h-2zM12 11h2v1h-2zM2 12h1v1h-1zM13 12h1v1h-1z", "d": "M0 0", "w": "M4 3h2v1h-2zM11 3h1v1h-1zM5 4h1v1h-1zM11 4h1v1h-1z", "a": "M6 7h1v1h-1zM9 7h1v1h-1z"}, {"o": "M7 0h4v1h-4zM6 1h1v1h-1zM11 1h1v1h-1zM5 2h1v1h-1zM9 2h1v1h-1zM12 2h1v1h-1zM5 3h1v1h-1zM12 3h1v1h-1zM5 4h1v1h-1zM12 4h1v1h-1zM6 5h3v1h-3zM2 6h4v1h-4zM8 6h1v1h-1zM11 6h1v1h-1zM1 7h1v1h-1zM6 7h1v1h-1zM8 7h1v1h-1zM11 7h1v1h-1zM0 8h1v1h-1zM7 8h1v1h-1zM9 8h1v1h-1zM12 8h1v1h-1zM0 9h1v1h-1zM3 9h1v1h-1zM5 9h1v1h-1zM8 9h2v1h-2zM12 9h1v1h-1zM0 10h1v1h-1zM3 10h1v1h-1zM6 10h1v1h-1zM12 10h1v1h-1zM1 11h1v1h-1zM4 11h1v1h-1zM7 11h1v1h-1zM12 11h1v1h-1zM2 12h1v1h-1zM5 12h3v1h-3zM12 12h1v1h-1zM3 13h10v1h-10z", "c": "M7 1h4v1h-4zM6 2h2v1h-2zM10 2h1v1h-1zM6 3h6v1h-6zM6 4h3v1h-3zM9 5h3v1h-3zM9 6h2v1h-2zM2 7h4v1h-4zM9 7h2v1h-2zM1 8h2v1h-2zM5 8h2v1h-2zM10 8h2v1h-2zM1 9h2v1h-2zM6 9h2v1h-2zM10 9h2v1h-2zM1 10h2v1h-2zM7 10h5v1h-5zM2 11h2v1h-2zM8 11h4v1h-4zM3 12h2v1h-2zM8 12h4v1h-4z", "d": "M3 8h2v1h-2z", "w": "M8 2h1v1h-1zM11 2h1v1h-1z", "a": "M9 4h3v1h-3zM13 5h1v1h-1zM13 6h1v1h-1z"}, {"o": "M2 0h3v1h-3zM11 0h3v1h-3zM1 1h1v1h-1zM5 1h1v1h-1zM10 1h1v1h-1zM14 1h1v1h-1zM1 2h1v1h-1zM5 2h6v1h-6zM13 2h1v1h-1zM2 3h1v1h-1zM13 3h1v1h-1zM1 4h1v1h-1zM14 4h1v1h-1zM1 5h1v1h-1zM5 5h1v1h-1zM12 5h1v1h-1zM14 5h1v1h-1zM1 6h1v1h-1zM4 6h2v1h-2zM11 6h2v1h-2zM14 6h1v1h-1zM1 7h1v1h-1zM14 7h1v1h-1zM1 8h1v1h-1zM7 8h2v1h-2zM14 8h1v1h-1zM2 9h1v1h-1zM13 9h1v1h-1zM1 10h1v1h-1zM14 10h1v1h-1zM0 11h1v1h-1zM15 11h1v1h-1zM0 12h1v1h-1zM3 12h1v1h-1zM11 12h1v1h-1zM15 12h1v1h-1zM1 13h2v1h-2zM4 13h2v1h-2zM10 13h2v1h-2zM13 13h2v1h-2z", "c": "M2 1h1v1h-1zM4 1h1v1h-1zM11 1h1v1h-1zM13 1h1v1h-1zM2 2h3v1h-3zM11 2h2v1h-2zM3 3h10v1h-10zM2 4h12v1h-12zM2 5h2v1h-2zM6 5h5v1h-5zM13 5h1v1h-1zM2 6h2v1h-2zM6 6h5v1h-5zM13 6h1v1h-1zM2 7h4v1h-4zM11 7h3v1h-3zM2 8h3v1h-3zM11 8h3v1h-3zM3 9h3v1h-3zM10 9h3v1h-3zM2 10h12v1h-12zM1 11h14v1h-14zM1 12h2v1h-2zM4 12h7v1h-7zM12 12h3v1h-3z", "d": "M0 0", "w": "M4 5h1v1h-1zM11 5h1v1h-1zM6 7h5v1h-5zM5 8h2v1h-2zM9 8h2v1h-2zM6 9h4v1h-4z", "a": "M3 1h1v1h-1zM12 1h1v1h-1z"}, {"o": "M3 0h10v1h-10zM3 1h1v1h-1zM12 1h1v1h-1zM3 2h1v1h-1zM6 2h1v1h-1zM8 2h1v1h-1zM12 2h1v1h-1zM3 3h1v1h-1zM12 3h1v1h-1zM1 4h13v1h-13zM0 5h1v1h-1zM15 5h1v1h-1zM0 6h1v1h-1zM15 6h1v1h-1zM0 7h1v1h-1zM2 7h2v1h-2zM12 7h2v1h-2zM15 7h1v1h-1zM0 8h1v1h-1zM2 8h1v1h-1zM4 8h1v1h-1zM12 8h1v1h-1zM15 8h1v1h-1zM0 9h2v1h-2zM4 9h1v1h-1zM12 9h1v1h-1zM14 9h2v1h-2zM4 10h1v1h-1zM12 10h1v1h-1zM4 11h1v1h-1zM7 11h1v1h-1zM9 11h1v1h-1zM12 11h1v1h-1zM3 12h1v1h-1zM7 12h1v1h-1zM9 12h1v1h-1zM13 12h1v1h-1zM3 13h5v1h-5zM9 13h5v1h-5z", "c": "M4 1h6v1h-6zM11 1h1v1h-1zM4 2h1v1h-1zM7 2h1v1h-1zM10 2h2v1h-2zM4 3h6v1h-6zM11 3h1v1h-1zM1 5h14v1h-14zM1 6h2v1h-2zM4 6h7v1h-7zM12 6h3v1h-3zM1 7h1v1h-1zM4 7h8v1h-8zM14 7h1v1h-1zM1 8h1v1h-1zM5 8h7v1h-7zM14 8h1v1h-1zM5 9h2v1h-2zM8 9h4v1h-4zM5 10h7v1h-7zM5 11h2v1h-2zM10 11h2v1h-2zM4 12h3v1h-3zM10 12h3v1h-3z", "d": "M10 1h1v1h-1zM10 3h1v1h-1zM3 6h1v1h-1zM11 6h1v1h-1zM7 9h1v1h-1z", "w": "M0 0", "a": "M5 2h1v1h-1zM9 2h1v1h-1z"}, {"o": "M2 0h1v1h-1zM10 0h1v1h-1zM2 1h2v1h-2zM9 1h2v1h-2zM3 2h7v1h-7zM2 3h1v1h-1zM10 3h1v1h-1zM13 3h2v1h-2zM1 4h1v1h-1zM5 4h1v1h-1zM11 4h1v1h-1zM13 4h1v1h-1zM15 4h1v1h-1zM1 5h1v1h-1zM4 5h2v1h-2zM11 5h2v1h-2zM15 5h1v1h-1zM1 6h1v1h-1zM14 6h1v1h-1zM2 7h1v1h-1zM13 7h1v1h-1zM3 8h4v1h-4zM14 8h1v1h-1zM0 9h2v1h-2zM5 9h1v1h-1zM15 9h1v1h-1zM0 10h1v1h-1zM3 10h1v1h-1zM5 10h1v1h-1zM14 10h1v1h-1zM1 11h1v1h-1zM4 11h2v1h-2zM13 11h1v1h-1zM2 12h5v1h-5zM9 12h1v1h-1zM11 12h1v1h-1zM14 12h1v1h-1zM7 13h3v1h-3zM12 13h3v1h-3z", "c": "M3 3h7v1h-7zM2 4h2v1h-2zM6 4h5v1h-5zM14 4h1v1h-1zM2 5h2v1h-2zM6 5h5v1h-5zM13 5h2v1h-2zM2 6h12v1h-12zM7 7h6v1h-6zM7 8h7v1h-7zM6 9h2v1h-2zM11 9h4v1h-4zM1 10h2v1h-2zM6 10h2v1h-2zM11 10h3v1h-3zM2 11h2v1h-2zM6 11h7v1h-7zM7 12h2v1h-2zM12 12h2v1h-2z", "d": "M8 9h3v1h-3zM8 10h3v1h-3z", "w": "M4 4h1v1h-1z", "a": "M3 7h4v1h-4z"}, {"o": "M3 1h1v1h-1zM5 1h1v1h-1zM7 1h1v1h-1zM9 1h1v1h-1zM1 3h12v1h-12zM0 4h1v1h-1zM13 4h1v1h-1zM0 5h1v1h-1zM4 5h1v1h-1zM9 5h1v1h-1zM13 5h1v1h-1zM0 6h1v1h-1zM3 6h2v1h-2zM9 6h2v1h-2zM13 6h1v1h-1zM0 7h1v1h-1zM13 7h1v1h-1zM0 8h1v1h-1zM3 8h1v1h-1zM6 8h1v1h-1zM9 8h1v1h-1zM13 8h1v1h-1zM1 9h1v1h-1zM4 9h1v1h-1zM6 9h1v1h-1zM8 9h1v1h-1zM10 9h1v1h-1zM13 9h1v1h-1zM1 10h1v1h-1zM5 10h6v1h-6zM13 10h1v1h-1zM0 11h1v1h-1zM14 11h1v1h-1zM0 12h1v1h-1zM3 12h1v1h-1zM5 12h1v1h-1zM9 12h1v1h-1zM11 12h1v1h-1zM14 12h1v1h-1zM1 13h2v1h-2zM5 13h5v1h-5zM12 13h2v1h-2z", "c": "M1 4h12v1h-12zM1 5h1v1h-1zM5 5h4v1h-4zM12 5h1v1h-1zM1 6h1v1h-1zM5 6h4v1h-4zM12 6h1v1h-1zM1 7h12v1h-12zM1 8h2v1h-2zM11 8h2v1h-2zM2 9h2v1h-2zM11 9h2v1h-2zM2 10h3v1h-3zM11 10h2v1h-2zM1 11h13v1h-13zM1 12h2v1h-2zM6 12h3v1h-3zM12 12h2v1h-2z", "d": "M0 0", "w": "M2 5h2v1h-2zM10 5h2v1h-2zM2 6h1v1h-1zM11 6h1v1h-1zM5 9h1v1h-1zM7 9h1v1h-1zM9 9h1v1h-1z", "a": "M2 0h1v1h-1zM5 0h1v1h-1zM8 0h1v1h-1zM11 0h1v1h-1zM2 1h1v1h-1zM4 1h1v1h-1zM6 1h1v1h-1zM8 1h1v1h-1zM10 1h2v1h-2zM2 2h10v1h-10zM4 8h2v1h-2zM7 8h2v1h-2zM10 8h1v1h-1z"}, {"o": "M5 0h6v1h-6zM3 1h2v1h-2zM11 1h2v1h-2zM2 2h1v1h-1zM13 2h1v1h-1zM2 3h1v1h-1zM13 3h1v1h-1zM2 4h1v1h-1zM5 4h1v1h-1zM9 4h1v1h-1zM11 4h1v1h-1zM14 4h1v1h-1zM2 5h1v1h-1zM4 5h2v1h-2zM10 5h2v1h-2zM13 5h1v1h-1zM2 6h1v1h-1zM13 6h1v1h-1zM2 7h1v1h-1zM13 7h1v1h-1zM3 8h1v1h-1zM13 8h1v1h-1zM2 9h1v1h-1zM4 9h1v1h-1zM6 9h1v1h-1zM8 9h1v1h-1zM10 9h1v1h-1zM12 9h1v1h-1zM1 10h1v1h-1zM4 10h1v1h-1zM7 10h1v1h-1zM10 10h1v1h-1zM14 10h1v1h-1zM1 11h1v1h-1zM4 11h1v1h-1zM7 11h1v1h-1zM10 11h1v1h-1zM14 11h1v1h-1zM4 12h1v1h-1zM7 12h1v1h-1zM10 12h1v1h-1z", "c": "M5 1h6v1h-6zM3 2h2v1h-2zM6 2h7v1h-7zM3 3h10v1h-10zM3 4h1v1h-1zM6 4h3v1h-3zM12 4h2v1h-2zM3 5h1v1h-1zM6 5h4v1h-4zM12 5h1v1h-1zM3 6h10v1h-10zM3 7h3v1h-3zM10 7h3v1h-3zM4 8h9v1h-9zM3 9h1v1h-1zM5 9h1v1h-1zM7 9h1v1h-1zM9 9h1v1h-1zM11 9h1v1h-1zM13 9h1v1h-1zM2 10h1v1h-1zM5 10h1v1h-1zM8 10h1v1h-1zM11 10h1v1h-1zM13 10h1v1h-1zM5 11h1v1h-1zM8 11h1v1h-1zM11 11h1v1h-1z", "d": "M0 0", "w": "M5 2h1v1h-1zM4 4h1v1h-1zM10 4h1v1h-1z", "a": "M6 7h4v1h-4z"}, {"o": "M4 0h2v1h-2zM8 0h2v1h-2zM11 0h2v1h-2zM3 1h1v1h-1zM6 1h2v1h-2zM10 1h1v1h-1zM13 1h1v1h-1zM2 2h1v1h-1zM14 2h1v1h-1zM1 3h1v1h-1zM15 3h1v1h-1zM1 4h1v1h-1zM14 4h1v1h-1zM2 5h2v1h-2zM12 5h2v1h-2zM4 6h1v1h-1zM7 6h2v1h-2zM11 6h1v1h-1zM4 7h1v1h-1zM6 7h2v1h-2zM9 7h3v1h-3zM4 8h1v1h-1zM7 8h2v1h-2zM11 8h1v1h-1zM4 9h1v1h-1zM11 9h1v1h-1zM2 10h3v1h-3zM11 10h3v1h-3zM1 11h1v1h-1zM3 11h1v1h-1zM5 11h1v1h-1zM11 11h1v1h-1zM13 11h1v1h-1zM15 11h1v1h-1zM1 12h1v1h-1zM5 12h1v1h-1zM8 12h1v1h-1zM11 12h1v1h-1zM15 12h1v1h-1zM4 13h3v1h-3zM9 13h3v1h-3z", "c": "M4 1h2v1h-2zM8 1h2v1h-2zM11 1h2v1h-2zM3 2h11v1h-11zM2 3h3v1h-3zM6 3h4v1h-4zM11 3h4v1h-4zM2 4h12v1h-12z", "d": "M5 3h1v1h-1zM10 3h1v1h-1zM4 5h8v1h-8zM5 6h1v1h-1zM9 6h1v1h-1zM12 6h1v1h-1zM5 7h1v1h-1zM8 7h1v1h-1zM12 7h1v1h-1zM5 8h2v1h-2zM9 8h2v1h-2zM5 9h1v1h-1zM10 9h1v1h-1zM5 10h6v1h-6zM2 11h1v1h-1zM6 11h5v1h-5zM14 11h1v1h-1zM6 12h2v1h-2zM9 12h2v1h-2z", "w": "M6 6h1v1h-1zM10 6h1v1h-1z", "a": "M6 9h4v1h-4z"}, {"o": "M11 0h3v1h-3zM10 1h1v1h-1zM14 1h1v1h-1zM11 2h1v1h-1zM14 2h1v1h-1zM12 3h1v1h-1zM14 3h1v1h-1zM1 4h2v1h-2zM12 4h1v1h-1zM14 4h1v1h-1zM0 5h1v1h-1zM3 5h1v1h-1zM5 5h8v1h-8zM14 5h1v1h-1zM0 6h1v1h-1zM2 6h1v1h-1zM4 6h1v1h-1zM14 6h1v1h-1zM1 7h3v1h-3zM7 7h1v1h-1zM10 7h1v1h-1zM14 7h1v1h-1zM3 8h1v1h-1zM14 8h1v1h-1zM3 9h1v1h-1zM13 9h1v1h-1zM2 10h1v1h-1zM4 10h1v1h-1zM6 10h1v1h-1zM9 10h1v1h-1zM11 10h1v1h-1zM13 10h1v1h-1zM1 11h1v1h-1zM4 11h1v1h-1zM6 11h1v1h-1zM9 11h1v1h-1zM11 11h1v1h-1zM14 11h1v1h-1z", "c": "M11 1h1v1h-1zM13 1h1v1h-1zM12 2h2v1h-2zM13 3h1v1h-1zM13 4h1v1h-1zM1 5h2v1h-2zM13 5h1v1h-1zM1 6h1v1h-1zM5 6h9v1h-9zM4 7h2v1h-2zM8 7h1v1h-1zM11 7h3v1h-3zM4 8h10v1h-10z", "d": "M4 9h9v1h-9z", "w": "M6 7h1v1h-1zM9 7h1v1h-1z", "a": "M12 1h1v1h-1z"}, {"o": "M0 1h1v1h-1zM3 1h1v1h-1zM7 1h2v1h-2zM12 1h1v1h-1zM15 1h1v1h-1zM1 2h1v1h-1zM4 2h1v1h-1zM6 2h1v1h-1zM9 2h1v1h-1zM11 2h1v1h-1zM14 2h1v1h-1zM2 3h2v1h-2zM5 3h1v1h-1zM10 3h1v1h-1zM12 3h2v1h-2zM3 4h2v1h-2zM11 4h2v1h-2zM1 5h2v1h-2zM4 5h1v1h-1zM11 5h1v1h-1zM13 5h2v1h-2zM0 6h1v1h-1zM4 6h1v1h-1zM11 6h1v1h-1zM15 6h1v1h-1zM3 7h2v1h-2zM11 7h2v1h-2zM2 8h1v1h-1zM5 8h1v1h-1zM10 8h1v1h-1zM13 8h1v1h-1zM1 9h1v1h-1zM4 9h1v1h-1zM6 9h1v1h-1zM9 9h1v1h-1zM11 9h1v1h-1zM14 9h1v1h-1zM0 10h1v1h-1zM3 10h1v1h-1zM7 10h2v1h-2zM12 10h1v1h-1zM15 10h1v1h-1z", "c": "M7 2h2v1h-2zM6 3h4v1h-4zM5 4h6v1h-6zM5 5h1v1h-1zM7 5h2v1h-2zM10 5h1v1h-1zM5 6h1v1h-1zM7 6h2v1h-2zM10 6h1v1h-1zM5 7h6v1h-6zM6 8h4v1h-4zM7 9h2v1h-2z", "d": "M0 0", "w": "M6 5h1v1h-1zM9 5h1v1h-1z", "a": "M6 6h1v1h-1zM9 6h1v1h-1z"}, {"o": "M5 0h6v1h-6zM5 1h1v1h-1zM10 1h1v1h-1zM3 2h10v1h-10zM4 3h1v1h-1zM11 3h1v1h-1zM3 4h1v1h-1zM12 4h1v1h-1zM3 5h1v1h-1zM5 5h2v1h-2zM9 5h2v1h-2zM12 5h1v1h-1zM3 6h1v1h-1zM6 6h1v1h-1zM9 6h1v1h-1zM12 6h1v1h-1zM3 7h1v1h-1zM12 7h1v1h-1zM4 8h1v1h-1zM6 8h4v1h-4zM11 8h1v1h-1zM0 9h1v1h-1zM4 9h1v1h-1zM11 9h1v1h-1zM15 9h1v1h-1zM1 10h1v1h-1zM3 10h1v1h-1zM12 10h1v1h-1zM14 10h1v1h-1zM2 11h1v1h-1zM13 11h1v1h-1zM2 12h1v1h-1zM13 12h1v1h-1zM3 13h10v1h-10z", "c": "M5 3h6v1h-6zM4 4h8v1h-8zM4 5h1v1h-1zM7 5h2v1h-2zM11 5h1v1h-1zM4 6h1v1h-1zM7 6h2v1h-2zM11 6h1v1h-1zM4 7h3v1h-3zM10 7h2v1h-2zM5 8h1v1h-1zM10 8h1v1h-1zM5 9h6v1h-6zM4 10h8v1h-8zM3 11h4v1h-4zM8 11h5v1h-5zM3 12h4v1h-4zM8 12h5v1h-5z", "d": "M0 0", "w": "M5 6h1v1h-1zM10 6h1v1h-1zM7 11h1v1h-1zM7 12h1v1h-1z", "a": "M6 1h4v1h-4zM7 7h3v1h-3z"}, {"o": "M7 0h2v1h-2zM6 1h1v1h-1zM9 1h1v1h-1zM5 2h1v1h-1zM9 2h1v1h-1zM2 3h4v1h-4zM10 3h4v1h-4zM1 4h1v1h-1zM14 4h2v1h-2zM0 5h1v1h-1zM4 5h1v1h-1zM15 5h1v1h-1zM0 6h1v1h-1zM3 6h2v1h-2zM15 6h1v1h-1zM0 7h1v1h-1zM14 7h1v1h-1zM0 8h1v1h-1zM13 8h2v1h-2zM1 9h1v1h-1zM14 9h1v1h-1zM2 10h11v1h-11zM14 10h2v1h-2zM11 11h1v1h-1zM14 11h1v1h-1z", "c": "M7 1h2v1h-2zM6 2h3v1h-3zM6 3h4v1h-4zM2 4h12v1h-12zM1 5h2v1h-2zM5 5h10v1h-10zM1 6h2v1h-2zM5 6h10v1h-10zM5 7h9v1h-9zM1 8h1v1h-1zM5 8h8v1h-8zM12 9h2v1h-2z", "d": "M2 9h10v1h-10z", "w": "M3 5h1v1h-1zM2 8h3v1h-3z", "a": "M1 7h4v1h-4z"}, {"o": "M7 0h2v1h-2zM3 2h10v1h-10zM3 3h1v1h-1zM12 3h1v1h-1zM3 4h1v1h-1zM6 4h1v1h-1zM10 4h1v1h-1zM12 4h1v1h-1zM3 5h1v1h-1zM5 5h2v1h-2zM9 5h2v1h-2zM12 5h1v1h-1zM3 6h1v1h-1zM12 6h1v1h-1zM3 7h10v1h-10zM1 8h2v1h-2zM4 8h1v1h-1zM11 8h1v1h-1zM13 8h2v1h-2zM0 9h1v1h-1zM2 9h3v1h-3zM11 9h2v1h-2zM14 9h1v1h-1zM0 10h1v1h-1zM2 10h1v1h-1zM4 10h1v1h-1zM11 10h1v1h-1zM13 10h1v1h-1zM15 10h1v1h-1zM1 11h2v1h-2zM4 11h1v1h-1zM11 11h1v1h-1zM13 11h2v1h-2zM4 12h3v1h-3zM9 12h3v1h-3zM4 13h1v1h-1zM6 13h1v1h-1zM9 13h1v1h-1zM11 13h1v1h-1z", "c": "M4 3h8v1h-8zM4 4h1v1h-1zM7 4h2v1h-2zM11 4h1v1h-1zM4 5h1v1h-1zM7 5h2v1h-2zM11 5h1v1h-1zM4 6h2v1h-2zM10 6h2v1h-2zM5 8h6v1h-6zM1 9h1v1h-1zM5 9h2v1h-2zM9 9h2v1h-2zM13 9h1v1h-1zM1 10h1v1h-1zM5 10h2v1h-2zM9 10h2v1h-2zM14 10h1v1h-1zM5 11h6v1h-6z", "d": "M7 9h2v1h-2zM7 10h2v1h-2zM5 13h1v1h-1zM10 13h1v1h-1z", "w": "M5 4h1v1h-1zM9 4h1v1h-1z", "a": "M7 1h2v1h-2zM6 6h4v1h-4z"}, {"o": "M6 0h2v1h-2zM5 1h1v1h-1zM8 1h1v1h-1zM4 2h1v1h-1zM9 2h1v1h-1zM3 3h8v1h-8zM1 4h2v1h-2zM11 4h2v1h-2zM2 5h1v1h-1zM5 5h1v1h-1zM8 5h1v1h-1zM11 5h1v1h-1zM2 6h1v1h-1zM6 6h3v1h-3zM11 6h1v1h-1zM2 7h1v1h-1zM11 7h1v1h-1zM2 8h1v1h-1zM5 8h1v1h-1zM8 8h1v1h-1zM11 8h1v1h-1zM2 9h1v1h-1zM11 9h1v1h-1zM14 9h1v1h-1zM3 10h1v1h-1zM11 10h1v1h-1zM13 10h1v1h-1zM15 10h1v1h-1zM3 11h1v1h-1zM11 11h1v1h-1zM13 11h2v1h-2zM2 12h1v1h-1zM5 12h1v1h-1zM9 12h1v1h-1zM12 12h1v1h-1zM2 13h3v1h-3zM6 13h3v1h-3zM10 13h3v1h-3z", "c": "M6 1h2v1h-2zM5 2h4v1h-4zM3 5h2v1h-2zM9 5h2v1h-2zM3 6h3v1h-3zM9 6h2v1h-2zM3 7h1v1h-1zM6 7h2v1h-2zM10 7h1v1h-1zM3 8h2v1h-2zM6 8h2v1h-2zM9 8h2v1h-2zM3 9h3v1h-3zM8 9h3v1h-3zM4 10h7v1h-7zM14 10h1v1h-1zM4 11h7v1h-7zM3 12h2v1h-2zM6 12h3v1h-3zM10 12h2v1h-2z", "d": "M0 0", "w": "M4 7h2v1h-2zM8 7h2v1h-2z", "a": "M3 4h8v1h-8zM6 9h2v1h-2z"}, {"o": "M7 0h1v1h-1zM9 0h1v1h-1zM6 1h1v1h-1zM8 1h1v1h-1zM10 1h1v1h-1zM6 2h1v1h-1zM10 2h1v1h-1zM1 3h1v1h-1zM5 3h1v1h-1zM8 3h1v1h-1zM11 3h1v1h-1zM15 3h1v1h-1zM1 4h2v1h-2zM5 4h1v1h-1zM10 4h1v1h-1zM14 4h2v1h-2zM1 5h1v1h-1zM3 5h1v1h-1zM5 5h1v1h-1zM11 5h1v1h-1zM13 5h1v1h-1zM15 5h1v1h-1zM1 6h1v1h-1zM4 6h2v1h-2zM10 6h3v1h-3zM15 6h1v1h-1zM2 7h1v1h-1zM14 7h1v1h-1zM3 8h1v1h-1zM12 8h1v1h-1zM4 9h1v1h-1zM11 9h1v1h-1zM5 10h1v1h-1zM10 10h1v1h-1zM4 11h1v1h-1zM6 11h1v1h-1zM9 11h1v1h-1zM11 11h1v1h-1zM3 12h1v1h-1zM6 12h1v1h-1zM9 12h1v1h-1zM12 12h1v1h-1zM2 13h1v1h-1zM6 13h1v1h-1zM9 13h1v1h-1zM13 13h1v1h-1z", "c": "M7 2h3v1h-3zM6 3h1v1h-1zM9 3h2v1h-2zM6 4h4v1h-4zM2 5h1v1h-1zM6 5h3v1h-3zM14 5h1v1h-1zM2 6h2v1h-2zM6 6h4v1h-4zM13 6h2v1h-2zM3 7h11v1h-11zM4 8h8v1h-8zM5 9h6v1h-6z", "d": "M6 10h4v1h-4z", "w": "M7 3h1v1h-1z", "a": "M7 1h1v1h-1zM9 1h1v1h-1zM9 5h2v1h-2zM5 11h1v1h-1zM7 11h2v1h-2zM10 11h1v1h-1zM4 12h1v1h-1zM7 12h2v1h-2zM11 12h1v1h-1z"}, {"o": "M13 0h2v1h-2zM12 1h1v1h-1zM14 1h1v1h-1zM1 2h5v1h-5zM11 2h1v1h-1zM14 2h1v1h-1zM0 3h1v1h-1zM6 3h1v1h-1zM10 3h1v1h-1zM13 3h1v1h-1zM0 4h1v1h-1zM7 4h1v1h-1zM9 4h1v1h-1zM12 4h1v1h-1zM0 5h1v1h-1zM7 5h2v1h-2zM11 5h2v1h-2zM1 6h1v1h-1zM13 6h1v1h-1zM2 7h1v1h-1zM12 7h1v1h-1zM14 7h1v1h-1zM1 8h2v1h-2zM12 8h1v1h-1zM14 8h2v1h-2zM0 9h1v1h-1zM11 9h1v1h-1zM13 9h1v1h-1zM15 9h1v1h-1zM0 10h1v1h-1zM3 10h1v1h-1zM11 10h1v1h-1zM14 10h1v1h-1zM1 11h2v1h-2zM4 11h1v1h-1zM7 11h1v1h-1zM10 11h1v1h-1zM4 12h1v1h-1zM6 12h3v1h-3zM10 12h1v1h-1z", "c": "M13 1h1v1h-1zM12 2h2v1h-2zM1 3h1v1h-1zM3 3h1v1h-1zM5 3h1v1h-1zM11 3h2v1h-2zM1 4h6v1h-6zM10 4h2v1h-2zM3 5h4v1h-4zM9 5h2v1h-2zM2 6h11v1h-11zM3 7h3v1h-3zM8 7h4v1h-4zM13 7h1v1h-1zM3 8h3v1h-3zM8 8h4v1h-4zM1 9h5v1h-5zM8 9h3v1h-3zM14 9h1v1h-1zM1 10h2v1h-2zM4 10h7v1h-7zM5 11h2v1h-2zM8 11h2v1h-2z", "d": "M6 7h2v1h-2zM6 8h2v1h-2zM6 9h2v1h-2z", "w": "M2 3h1v1h-1zM4 3h1v1h-1z", "a": "M1 0h1v1h-1zM3 0h1v1h-1zM5 0h1v1h-1zM1 1h5v1h-5zM1 5h2v1h-2zM5 12h1v1h-1zM9 12h1v1h-1z"}];
    this.mMonColors = ['#c9b6ff', '#ff9bb8', '#8fd0ff', '#b4a8cc', '#e8deff', '#8fe39a', '#bfe6ff', '#f5c9a0', '#ff7aa2', '#7c6bb8', '#ff9bd2', '#8fbf6f', '#ff8a5c', '#b8f0ff', '#eef6ff', '#7fa8d6', '#b4b8c4', '#9b7bd6', '#ff6b5c', '#ffcf4d'];
    this.mMaxLevel = 20;
    this.mStats = (t) => ({ atk: 3 * Math.pow(2.2, t - 1), hp: 20 * Math.pow(2.2, t - 1) });
    this.mMon = (L) => ({ hp: 40 * Math.pow(1.75, L - 1), atk: 4 * Math.pow(1.6, L - 1) });
    this.mFresh = () => { const board = [0, 0, 0, 0, 1, 0, 0, 0, 0]; return { coins: 30, level: 1, board, sel: -1, msg: '', battle: null, result: null }; };
    // Merge Warriors progress (coins, level, board) is saved, so it belongs to the signed-in account
    this.mLoad = () => {
      const g = this.mFresh();
      try {
        const o = JSON.parse(window.localStorage.getItem('capyDuKy.merge') || 'null');
        if (o && Array.isArray(o.board) && o.board.length === 9) { g.board = o.board.map((v) => Math.max(0, v | 0)); g.coins = Math.max(0, o.coins | 0); g.level = Math.max(1, o.level | 0); }
      } catch (e) {}
      return g;
    };
    this.mGame = this.mLoad();
    this.mSet = (patch) => {
      this.mGame = Object.assign({}, this.mGame, patch);
      if ('board' in patch || 'coins' in patch || 'level' in patch) { try { window.localStorage.setItem('capyDuKy.merge', JSON.stringify({ coins: this.mGame.coins, level: this.mGame.level, board: this.mGame.board })); } catch (e) {} }
      this.setState({ m: this.mGame });
    };
    // ================= Mukbang (game 2): eat with sounds, shop at the market, earn by selling jelly or milk tea =================
    this.MK = {"pal": {"O": "#3b2a52", "W": "#ffffff", "Y": "#ffd36e", "y": "#e0a82b", "R": "#e8475a", "r": "#ff8a8a", "G": "#4fae66", "g": "#a6e8b0", "B": "#9a6440", "b": "#d9a066", "K": "#ff8a3d", "k": "#e0852b", "P": "#6b4fa0", "p": "#b48cff", "q": "#ff9bb8", "N": "#2b2340", "S": "#8fd0ff", "C": "#fff3e0", "D": "#5a3418", "H": "#4a2e22", "s": "#ffd9c0", "m": "#c0485e", "T": "#ff9bb8", "L": "#ffe4ef"}, "foods": [["ramen", "Mì cay", "Spicy ramen", 60, "slurp", [".........B..", "........B...", ".OOOOOOBOOO.", "OCYCYCBYCYCO", "OYCYWWYCYCYO", "OCYWYYWCYKCO", "OOOOOOOOOOOO", ".ORRRRRRRRO.", "..ORRRRRRO..", "...OOOOOO..."]], ["chicken", "Gà rán", "Fried chicken", 80, "crunch", ["....OOOO....", "...ObbbbO...", "..ObKbbKbO..", "..ObbbKbbO..", "..ObKbbbbO..", "...ObbKbO...", "....ObbO....", ".....OWO....", "....OWWWO...", "....OO.OO..."]], ["pizza", "Pizza", "Pizza", 70, "munch", ["OOOOOOOOOOO.", "ObbbbbbbbbO.", ".OYYRYYYYO..", ".OYYYYRYYO..", "..OYRYYYO...", "..OYYYGYO...", "...OYRYO....", "...OYYYO....", "....OYO.....", ".....O......"]], ["burger", "Hamburger", "Burger", 90, "munch", ["...OOOOOO...", "..ObbWbbbO..", ".ObbbbbWbbO.", ".OOOOOOOOOO.", ".OGgGgGgGgO.", ".OYYYYYYYYO.", ".ODDDDDDDDO.", ".ORrRrRrRrO.", ".ObbbbbbbbO.", "..OOOOOOOO.."]], ["sushi", "Sushi", "Sushi", 100, "chew", ["............", ".OOOO..OOOO.", "OKkKkOOKkKkO", "OWWWWOOWWWWO", "OWWWWOOWWWWO", ".OOOO..OOOO.", "OOOOOOOOOOOO", "OGGGGGGGGGGO", ".OOOOOOOOOO."]], ["tteok", "Bánh gạo cay", "Spicy rice cakes", 50, "chew", ["............", "..OO.OO.OO..", ".ORrORrORrO.", "OOOOOOOOOOOO", "OWRrRRrRRrWO", "OWWWWWWWWWWO", ".OWWWWWWWWO.", "..OOOOOOOO.."]], ["dumpling", "Há cảo", "Dumplings", 45, "chew", ["............", "..OOO..OOO..", ".OWWWOOWWWO.", ".OWCWWOWCWO.", "OOOOOOOOOOOO", "ObBbBbBbBbBO", ".OOOOOOOOOO."]], ["corn", "Bắp nướng", "Grilled corn", 25, "crunch", ["....OOOO....", "...OYyYyO...", "..OGYyYyGO..", "..OGyYyYGO..", "..OGYyYyGO..", "..OGyYyYGO..", "...OGYyGO...", "....OGGO....", ".....OO....."]], ["melon", "Dưa hấu", "Watermelon", 20, "crunch", ["OOOOOOOOOOOO", "ORRNRRRRNRRO", ".ORRRRNRRRO.", "..ORNRRRRO..", "...ORRRRO...", "....OWWO....", "....OGGO....", ".....OO....."]], ["cake", "Bánh kem dâu", "Strawberry cake", 40, "munch", ["....OOR.....", "...OWWWO....", "..OWqqqWOO..", ".OWWWWWWWWO.", ".OqqqqqqqqO.", ".OCCCCCCCCO.", ".OqqqqqqqqO.", ".OCCCCCCCCO.", ".OOOOOOOOOO."]], ["icecream", "Kem ốc quế", "Ice cream cone", 30, "slurp", ["...OOOO.....", "..OqqqqO....", ".OqWqqqqO...", ".OqqqqRqO...", ".OOOOOOOO...", "..OyByByO...", "..OByByBO...", "...OyByO....", "...OByBO....", "....OyO.....", ".....O......"]], ["boba", "Trà sữa trân châu", "Bubble tea", 35, "sip", ["....OO......", "....OS......", "OOOOOSOOOO..", "OWWWWWWWWO..", ".ObbbbbbO...", ".ObbbbbbO...", ".ObNbbNbO...", "..ONbNbO....", "..OOOOOO...."], "drink"], ["oj", "Nước cam", "Orange juice", 25, "sip", ["......S.....", ".......S....", ".OOOOOOOSOO.", ".OWWWWWWSWO.", ".OKKKKKKKKOK", ".OKYKKKKKKKK", ".OKKKKKYKKOK", "..OKKKKKKO..", "..OKKKKKKO..", "...OOOOOO..."], "drink"], ["peachtea", "Trà đào", "Peach tea", 30, "sip", ["......S.....", ".......S....", ".OOOOOOOSOO.", ".OWWWWWWSWO.", ".OkkkkkkkkO.", ".OkqqkkkkkO.", ".OkqqkkYkkO.", "..OkkkkkkO..", "..OkkkkkkO..", "...OOOOOO..."], "drink"], ["mango", "Sinh tố xoài", "Mango smoothie", 35, "sip", ["......S.....", ".....OSO....", ".OOOOOOSOOO.", ".OWWWWWWWWO.", ".OYYYYYYYYO.", ".OYyYYYYYYO.", ".OYYYYyYYYO.", "..OYYYYYYO..", "..OYYYYYYO..", "...OOOOOO..."], "drink"], ["coconut", "Nước dừa", "Coconut water", 40, "sip", ["......S.....", ".......S....", "...OOOOSOO..", "..OWWWWWSWO.", ".OBGGGGGGBO.", ".OGGgGGGGGO.", ".OGGGGGgGGO.", ".OGGGGGGGGO.", "..OGGGGGGO..", "...OOOOOO..."], "drink"], ["milk", "Sữa dâu", "Strawberry milk", 20, "gulp", ["....OOOO....", "...OWWWWO...", "..OWWWWWWO..", "..OOOOOOOO..", "..OqqqqqqO..", "..OqWWqqqO..", "..OqWWqqqO..", "..OqqqqqqO..", "..OqqqqqqO..", "..OOOOOOOO.."], "drink"], ["soda", "Soda dâu có ga", "Strawberry soda", 30, "fizz", [".W..W...W...", "...OOOOOO...", "..OCCCCCCO..", "..OqqqqqqO..", "..OqWqqqqO..", "..OqqRRqqO..", "..OqRRRRqO..", "..OqqRRqqO..", "..OCCCCCCO..", "...OOOOOO..."], "drink"], ["cola", "Nước ngọt có ga", "Fizzy pop", 20, "fizz", ["..W....W....", "...OOOOOO...", "..OCCCCCCO..", "..ORRRRRRO..", "..ORWWRRRO..", "..ORRWWRRO..", "..ORRRWWRO..", "..ORRRRRRO..", "..OCCCCCCO..", "...OOOOOO..."], "drink"]], "flavors": [["dau", "Dâu", "Strawberry", "#ff6b8a", "#ffb3c4"], ["xoai", "Xoài", "Mango", "#ffc24a", "#ffe7a8"], ["matcha", "Trà xanh", "Matcha", "#7ed08a", "#c8f0cf"], ["vietquat", "Việt quất", "Blueberry", "#8a7bff", "#c9c1ff"], ["dua", "Dừa", "Coconut", "#eeeae2", "#ffffff"]], "molds": [["tim", "Trái tim", "Heart", [".OO...OO..", "OJjO.OJJO.", "OjJJOJJJJO", "OJJJJJJJJO", ".OJJJJJJO.", "..OJJJJO..", "...OJJO...", "....OO...."]], ["sao", "Ngôi sao", "Star", ["....OO....", "...OJJO...", "OOOJjJJOOO", "OJJJJJJJJO", ".OJJJJJJO.", "..OJJJJO..", ".OJJOOJJO.", ".OOO..OOO."]], ["gau", "Gấu", "Bear", [".OO....OO.", "OJJOOOOJJO", "OJJJJJJJJO", "OJNJJJJNJO", "OJJjNNjJJO", "OJJJJJJJJO", ".OJJJJJJO.", "..OOOOOO.."]], ["tron", "Tròn", "Dome", ["...OOOO...", "..OjJJJO..", ".OjJJJJJO.", "OJJJJJJJJO", "OJJJJJJJJO", "OOOOOOOOOO"]]], "bottle": ["..OO..", "..OO..", ".OWWO.", "OJJJJO", "OJjJJO", "OJJJJO", "OJJJJO", "OOOOOO"], "teas": [["truyenthong", "Trà sữa truyền thống", "Classic milk tea", "#c98a5a"], ["matcha", "Trà sữa matcha", "Matcha milk tea", "#8fcf8a"], ["khoaimon", "Trà sữa khoai môn", "Taro milk tea", "#b9a0e8"], ["dau", "Trà sữa dâu", "Strawberry milk tea", "#ff9bb8"]], "tops": [["tranchau", "Trân châu đen", "Black pearls", "#2b2340"], ["thachdua", "Thạch dừa", "Coconut jelly", "#ffffff"], ["pudding", "Pudding trứng", "Egg pudding", "#ffd36e"]], "cup": ["....OO....", "....OS....", "OOOOOSOOOO", "OWWWWWWWWO", ".OTTTTTTO.", ".OTTTTTTO.", ".OTpTTpTO.", "..OpTpTO..", "..OOOOOO.."], "person": ["......HHHHHHHH......", "....HHHHHHHHHHHH....", "...HHHHHHHHHHHHHH...", "..HHHsssssssssHHHH..", "..HHssssssssssssHH..", "..HssssssssssssssH..", "..HssNNssssssNNssH..", "..HssNWssssssNWssH..", "..HsqqssssssssqqsH..", "..HsssssssmmsssssH..", "...ssssssssssssss...", "....ssssssssssss....", "......ssssssss......", ".......ssssss.......", "....TTTTTTTTTTTT....", "..TTTTTTTTTTTTTTTT..", ".TTTTTTTTLLTTTTTTTT.", ".TTTTTTTTTTTTTTTTTT.", "TTTTTTTTTTTTTTTTTTTT", "TTTTTTTTTTTTTTTTTTTT"], "personOpen": ["......HHHHHHHH......", "....HHHHHHHHHHHH....", "...HHHHHHHHHHHHHH...", "..HHHsssssssssHHHH..", "..HHssssssssssssHH..", "..HssssssssssssssH..", "..HssNNssssssNNssH..", "..HssNWssssssNWssH..", "..HsqqssssssssqqsH..", "..HssssssOOOOssssH..", "...sssssORROsssss...", "....ssssssssssss....", "......ssssssss......", ".......ssssss.......", "....TTTTTTTTTTTT....", "..TTTTTTTTTTTTTTTT..", ".TTTTTTTTLLTTTTTTTT.", ".TTTTTTTTTTTTTTTTTT.", "TTTTTTTTTTTTTTTTTTTT", "TTTTTTTTTTTTTTTTTTTT"]};
    // ---- eating reactions: hearts, stars, happy eyes; rainbow food -> a rainbow out of the mouth; spicy food -> fire (small or big)
    ['#ff5c7a', '#ffa04a', '#ffe14a', '#7ed08a', '#5fb8ff', '#a07aff'].forEach((c, i) => { this.MK.pal[String(i + 1)] = c; });
    this.MK.foods = this.MK.foods.concat([["rbcake", "Bánh kem cầu vồng", "Rainbow cake", 60, "munch", ["..OOOOOOOO..", ".OWWWWWWWWO.", "O1111111111O", "O2222222222O", "O3333333333O", "O4444444444O", "O5555555555O", "O6666666666O", "OOOOOOOOOOOO"]], ["rbice", "Kem cầu vồng", "Rainbow soft serve", 45, "slurp", [".....OO.....", "....O11O....", "...O1122O...", "...O2233O...", "..O334455O..", "..O445566O..", ".OOOOOOOOOO.", "..ObbbbbbO..", "...ObbbbO...", "....ObbO....", ".....OO....."]], ["rbcandy", "Kẹo mút cầu vồng", "Rainbow lollipop", 30, "crunch", ["...OOOOOO...", "..O111111O..", ".O12222221O.", ".O12333321O.", ".O12344321O.", ".O12333321O.", ".O12222221O.", "..O111111O..", "...OOOOOO...", ".....OO.....", ".....bb.....", ".....OO....."]], ["snackcay", "Snack siêu cay", "Fiery crisps", 35, "crunch", [".OOOOOOOOOO.", ".ORRRRRRRRO.", ".OKKKKKKKKO.", ".OKRRRRRRKO.", ".OKRYYYYRKO.", ".OKRRRRRRKO.", ".OKKKKKKKKO.", ".OKKRRRRKKO.", ".OKKKKKKKKO.", ".ORRRRRRRRO.", ".OOOOOOOOOO."]]].filter((f) => !this.MK.foods.some((g) => g[0] === f[0])));
    this.MK.foods = this.MK.foods.concat([["rbboba", "Trà sữa cầu vồng", "Rainbow bubble tea", 45, "sip", ["......RR....", "......RR....", "OOOOOORROOOO", "OWWWWWWWWWWO", ".O11111111O.", ".O22222222O.", ".O33333333O.", ".O44444444O.", "..O555555O..", "..ONN66NNO..", "..OOOOOOOO.."], "drink"], ["rbsoda", "Soda cầu vồng", "Rainbow soda", 35, "fizz", ["..OOOOOOOO..", "..OSSSSSSO..", "..O1W1111O..", "..O222W22O..", "..O33333WO..", "..O4W4444O..", "..O5555W5O..", "..O66W666O..", "..OOOOOOOO.."], "drink"], ["rbsmoothie", "Sinh tố cầu vồng", "Rainbow smoothie", 40, "gulp", ["....OOOO....", "...OWWWWO...", "..OOOOOOOO..", ".O11111111O.", ".O22222222O.", "..O333333O..", "..O444444O..", "...O5555O...", "...O6666O...", "....OOOO....", ".....OO.....", "...OOOOOO..."], "drink"], ["rbjuice", "Nước ép cầu vồng", "Rainbow juice", 35, "sip", ["...OOOOOO...", "..OSSSSSSO..", "..OOOOOOOO..", ".O66666666O.", ".O55555555O.", ".O44444444O.", ".O33333333O.", ".O22222222O.", ".O11111111O.", "..OOOOOOOO.."], "drink"], ["rbshake", "Sữa lắc cầu vồng", "Rainbow milkshake", 50, "slurp", [".....RR.....", "....OWWO....", "...OW1W3O...", "..OWW5WW2O..", "..OOOOOOOO..", "..O444444O..", "..O333333O..", "...O2222O...", "...O1111O...", "....OOOO...."], "drink"]].filter((f) => !this.MK.foods.some((g) => g[0] === f[0])));
    this.MKFX = { spicy: { tteok: 2, ramen: 2, snackcay: 2, chicken: 1 }, rainbow: ['rbcake', 'rbice', 'rbcandy', 'rbboba', 'rbsoda', 'rbsmoothie', 'rbjuice', 'rbshake'] };
    this.mkEmote = (pl) => {
      if (!pl) return;
      const sp = pl.spicy || (pl.id && this.MKFX.spicy[pl.id]) || 0;
      const k = pl.rainbow || (pl.id && this.MKFX.rainbow.indexOf(pl.id) >= 0) ? 'rainbow' : pl.icy ? 'cold' : sp > 1 ? 'fire2' : sp ? 'fire1' : ['heart', 'star', 'happy'][Math.floor(Math.random() * 3)];
      this.mk.emote = null; clearTimeout(this.mkEmoteT); clearTimeout(this.mkEmoteT2);
      this.mkEmoteT2 = setTimeout(() => {
        this.mk.emote = k; this.mkRender();
        if (k === 'rainbow') this.mkSound('magic'); else if (k === 'fire1' || k === 'fire2') this.mkSound(k);
        this.mkEmoteT = setTimeout(() => { this.mk.emote = null; this.mkRender(); }, k === 'fire2' || k === 'rainbow' || k === 'cold' ? 1700 : 1300);
      }, 40);
    };
    // ---- packaged food: sold wrapped, tap once on the table to open; snack bags open into a pile of chips that shrinks bite by bite
    this.MK.pal.l = '#e6f6ff';
    this.MKP = { pile: { chips: ['#ffd36e', '#c98a1a'], snackcay: ['#ff7a2a', '#c0303f'] }, wrap: ['onigiri', 'popsicle', 'rbcandy', 'cookie', 'icecream', 'rbice', 'rbcake', 'donut', 'banhmi'] };
    this.mkIsPack = (id) => !!(id && (this.MKP.pile[id] || this.MKP.wrap.indexOf(id) >= 0));
    this.mkWrapRows = (rows) => {
      const W = rows[0].length + 2, g = [new Array(W).fill('.')].concat(rows.map((r) => ('.' + r + '.').split(''))).concat([new Array(W).fill('.')]);
      let x0 = W, x1 = 0, y0 = g.length, y1 = 0;
      g.forEach((r, y) => r.forEach((c, x) => { if (c !== '.') { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); } }));
      x0 -= 1; x1 += 1; y0 -= 1; y1 += 1;
      for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
        const edge = y === y0 || y === y1 || x === x0 || x === x1;
        if (edge) g[y][x] = 'S';
        else if (g[y][x] === '.') g[y][x] = 'l';
        else if ((x + y) % 6 === 0 && g[y][x] !== 'O') g[y][x] = 'W';
      }
      const mx = Math.floor((x0 + x1) / 2); g[y0][mx] = 'R'; g[y0][mx + 1] = 'R'; g[y1][mx] = 'R'; g[y1][mx + 1] = 'R';
      return g.map((r) => r.join(''));
    };
    this.mkPileRows = (left, bites) => {
      const g = ['............', '............', '............', '............', '............', '.OKKKKKKKKO.', 'OKYYYYYYYYKO', 'OKRRWWWWRRKO', 'OKYYYYYYYYKO', '.OOOOOOOOOO.'].map((r) => r.split(''));
      const spots = [[1, 3], [7, 3], [4, 3], [2, 1], [6, 1], [4, 0]], n = Math.round(spots.length * Math.max(0, left) / bites);
      spots.slice(0, n).forEach((p) => { const x = p[0], y = p[1]; [[1, 0, 'c'], [2, 0, 'c'], [0, 1, 'c'], [1, 1, 'a'], [2, 1, 'a'], [3, 1, 'c'], [1, 2, 'c'], [2, 2, 'c']].forEach((q) => { const yy = y + q[1], xx = x + q[0]; if (g[yy] && g[yy][xx] !== undefined) g[yy][xx] = q[2]; }); });
      return g.map((r) => r.join(''));
    };
    this._mkFoodUrlRaw = (id) => { const f = this.mkFood(id); return f ? this.pxUrl('food-' + id, f[5]) : ''; };
    this.mkFoodOpenUrl = (id, left, bites) => {
      const P = this.MKP.pile[id];
      if (P) { const n = Math.round(6 * Math.max(0, left) / bites); return this.pxUrl('pile-' + id + '-' + n, this.mkPileRows(left, bites), { a: P[0], c: P[1] }); }
      return this._mkFoodUrlRaw(id);
    };
    // ---- packaging v2: printed wrappers, clear boxes with ribbons, onigiri film, domes, paper bags; drinks come sealed and get a straw on the first tap
    this.MKP2 = { drinks: {"soda": ["can", "#ff9bb8", "#ffe4ef", ""], "cola": ["can", "#e8475a", "#ffffff", ""], "rbsoda": ["can", "#8fd0ff", "rainbow", ""], "peachtea": ["can", "#ffb48a", "#ffe8d6", ""], "milk": ["bottle", "#ffc4dd", "#ff9bb8", "#a6e8b0"], "coconut": ["bottle", "#fffaf0", "#d8f0c8", "#7ed08a"], "oj": ["bottle", "#ffd36e", "#ffa53c", "#ff8a3d"], "mango": ["bottle", "#ffe08a", "#ffc24a", "#4fae66"], "rbjuice": ["bottle", "#e3f4ff", "rainbow", "#ff5c7a"], "boba": ["cup", "#c98a5a", "#2b2340", ""], "rbboba": ["cup", "rainbow", "#2b2340", ""], "rbsmoothie": ["cup", "rainbow", "#ffffff", ""], "rbshake": ["cup", "rainbow", "#ffb3d0", ""]}, foods: {"onigiri": ["tri"], "popsicle": ["pillow", "#ff9bb8", "#ffe4ef", "#ffd36e"], "cookie": ["pillow", "#d9a066", "#fff3e0", "#5a3418"], "donut": ["bow", "#ff9bb8"], "rbcandy": ["bow", "#b48cff"], "rbcake": ["box", "#ffd36e"], "icecream": ["dome"], "rbice": ["dome"], "banhmi": ["paper"]} };
    this.MKP.wrap = Object.keys(this.MKP2.foods).concat(Object.keys(this.MKP2.drinks));
    this.mkRainbowRows = (rows, letter, from, to) => rows.map((r, y) => (y < from || y > to ? r : r.split(letter).join(String(1 + Math.min(5, Math.floor((y - from) * 6 / (to - from + 1)))))));
    this.mkDrinkPack = (id, straw) => {
      const D = this.MKP2.drinks[id]; if (!D) return null;
      const T = {
        can: ['...OOOOOO...', '..OSSSSSSO..', '..OSSOOSSO..', '.OOOOOOOOOO.', '.OAAAAAAAAO.', '.OAWAAAAAAO.', '.OBBBBBBBBO.', '.OBBWWWWBBO.', '.OBBWAAWBBO.', '.OBBWWWWBBO.', '.OBBBBBBBBO.', '.OAAAAAAAAO.', '.OOOOOOOOOO.'],
        bottle: ['....OOOO....', '...OCCCCO...', '...OCWCCO...', '..OOOOOOOO..', '..OAAAAAAO..', '.OAAWAAAAAO.', '.OAAAAAAAAO.', '.OBBWWWWBBO.', '.OBBWAAWBBO.', '.OBBBBBBBBO.', '.OBBBBBBBBO.', '..OBBBBBBO..', '...OOOOOO...'],
        cup: ['OOOOOOOOOOOO', 'OSSSWSSSSSSO', 'OOOOOOOOOOOO', '.OAAAAAAAAO.', '.OAWAAAAAAO.', '.OAAAAAAAAO.', '.OAAAAAAAAO.', '.OAAAAAAAAO.', '..OBBBBBBO..', '..OBNBBNBO..', '..OOOOOOOO..'],
      }[D[0]];
      let rows = T.slice();
      if (D[1] === 'rainbow') rows = this.mkRainbowRows(rows, 'A', 3, rows.length - 2);
      if (D[2] === 'rainbow') rows = this.mkRainbowRows(rows, 'B', 6, rows.length - 2);
      const top = straw ? ['.......RR...', '.......rR...', '......RR....'] : [];
      if (straw) { const y = 0; rows = rows.map((r, k) => (k === 0 ? r.slice(0, 6) + 'RR' + r.slice(8) : r)); }
      rows = top.concat(rows);
      const pal = { A: D[1] === 'rainbow' ? '#ffffff' : D[1], B: D[2] === 'rainbow' ? '#ffffff' : D[2], C: D[3] || '#ffffff' };
      return { rows, pal };
    };
    this.mkFoodPack = (id) => {
      const P = this.MKP2.foods[id], f = this.mkFood(id); if (!P || !f) return null;
      const pad = (rows) => { const W = rows[0].length + 2; return [''.padEnd(W, '.')].concat(rows.map((r) => '.' + r + '.')).concat([''.padEnd(W, '.')]).map((r) => r.split('')); };
      const film = (g, round) => { let x0 = 99, x1 = 0, y0 = 99, y1 = 0; g.forEach((r, y) => r.forEach((c, x) => { if (c !== '.') { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); } }));
        x0--; x1++; y0--; y1++;
        for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const corner = round && (y === y0 || y === y1) && (x === x0 || x === x1); if (corner) continue; const edge = y === y0 || y === y1 || x === x0 || x === x1 || (round && (y === y0 + 1 || y === y1 - 1) && (x === x0 || x === x1)); if (edge) g[y][x] = 'S'; else if (g[y][x] === '.') g[y][x] = 'l'; else if ((x + y) % 5 === 0 && g[y][x] !== 'O') g[y][x] = 'W'; }
        return [x0, x1, y0, y1]; };
      if (P[0] === 'tri') {
        const g = pad(f[5]); film(g, true);
        g.forEach((r, y) => r.forEach((c, x) => { const d = x + y; if ((d === 9 || d === 10 || d === 11) && c !== '.' && c !== 'S' && y > 3) g[y][x] = d === 10 && x % 2 ? 'Y' : 'K'; }));
        return { rows: g.map((r) => r.join('')), pal: {} };
      }
      if (P[0] === 'pillow') {
        const rows = ['O.O.O.O.O.O.O.', 'OOOOOOOOOOOOOO', 'OAAAAAAAAAAAAO', 'OAWWWWWAAIIIAO', 'OAAAAAAAIIIIIO', 'OAWWWAAAAIIIAO', 'OAAAAAAAAAAAAO', 'OBBBBBBBBBBBBO', 'OOOOOOOOOOOOOO', 'O.O.O.O.O.O.O.'];
        return { rows, pal: { A: P[1], B: P[2], I: P[3] } };
      }
      if (P[0] === 'bow' || P[0] === 'box' || P[0] === 'dome') {
        const g = [''.padEnd(f[5][0].length + 2, '.').split(''), ''.padEnd(f[5][0].length + 2, '.').split('')].concat(pad(f[5]));
        const b = film(g, P[0] !== 'box'), mx = Math.floor((b[0] + b[1]) / 2);
        if (P[0] === 'box') { for (let y = b[2]; y <= b[3]; y++) g[y][mx] = 'u'; for (let x = b[0]; x <= b[1]; x++) g[Math.floor((b[2] + b[3]) / 2)][x] = 'u'; }
        if (P[0] !== 'dome') { const y = b[2]; [[-2, -1], [-1, -1], [1, -1], [2, -1], [-1, 0], [0, 0], [1, 0], [-2, -2], [2, -2]].forEach((q) => { const yy = y + q[1], xx = mx + q[0]; if (g[yy] && g[yy][xx] !== undefined) g[yy][xx] = 'u'; }); }
        return { rows: g.map((r) => r.join('')), pal: { u: P[1] || '#ffd36e' } };
      }
      if (P[0] === 'paper') {
        return { rows: ['..OOOOOOOO..', '..ORWRWRWO..', '..OWRWRWRO..', '.OObbbbbbOO.', '.ObbbbbbbbO.', '.ObbWWWWbbO.', '.ObbWyyWbbO.', '.ObbWWWWbbO.', '.ObbbbbbbbO.', '.ObbbbbbbbO.', '.OOOOOOOOOO.'], pal: {} };
      }
      return null;
    };
    // ================= Supermarket: door -> aisles with shelves -> basket -> scan at the register -> eat live =================
    this.MK.foods = this.MK.foods.concat([["donut", "Bánh donut", "Donut", 35, "munch", ["...OOOOOO...", ".OOqqTqqqOO.", "OqqWqqqTqqqO", "OqTqqOOqqWqO", "ObqqO..OqqbO", "ObbqqOOqqbbO", ".ObbbbbbbbO.", "..OOOOOOOO.."]], ["banhmi", "Bánh mì", "Banh mi", 45, "crunch", ["......OOOOO.", "...OOObbbbbO", ".OObbYbbYbbO", "OGRGRGRGRGO.", "ObbbbbbbbOO.", ".OOOOOOOO..."]], ["hotdog", "Xúc xích kẹp", "Hot dog", 55, "munch", ["..OOOOOOOO..", ".ObbbbbbbbO.", "ObbbbbbbbbbO", "ORYRRYRRYRRO", "ObbbbbbbbbbO", ".ObbbbbbbbO.", "..OOOOOOOO.."]], ["onigiri", "Cơm nắm", "Onigiri", 40, "chew", [".....OO.....", "....OWWO....", "...OWWWWO...", "..OWWWWWWO..", ".OWWWWWWWWO.", ".OWWNNNNWWO.", "OWWWNNNNWWWO", "OWWWNNNNWWWO", ".OOOOOOOOOO."]], ["popsicle", "Kem que", "Ice pop", 25, "slurp", ["....OOOO....", "...OqqqqO...", "..OqWqqqqO..", "..OqqqqqqO..", "..OSSSSSSO..", "..OSWSSSSO..", "..OYYYYYYO..", "..OYYYYYYO..", "...OOOOOO...", "....ObbO....", "....ObbO....", "....OOOO...."]], ["cookie", "Bánh quy", "Cookie", 30, "crunch", ["...OOOOOO...", ".OObbbbbbOO.", "ObbDbbbbDbbO", "ObbbbbDbbbbO", "ObDbbbbbbDbO", "ObbbbDbbbbbO", ".ObbbbbbDbO.", "..OOOOOOOO.."]], ["chips", "Snack khoai", "Crisps", 35, "crunch", [".OOOOOOOOOO.", ".OKKKKKKKKO.", ".OYYYYYYYYO.", ".OYRRRRRRYO.", ".OYRWWWWRYO.", ".OYRRRRRRYO.", ".OYYYYYYYYO.", ".OYYbbbbYYO.", ".OYYYYYYYYO.", ".OKKKKKKKKO.", ".OOOOOOOOOO."]], ["pudding", "Bánh flan", "Pudding", 40, "squish", ["....OOOO....", "...ODDDDO...", "..ODDDDDDO..", "..OYYYYYYO..", ".OYWYYYYYYO.", ".OYYYYYYYYO.", "OYYYYYYYYYYO", "OWWWWWWWWWWO", ".OOOOOOOOOO."]]].filter((f) => !this.MK.foods.some((g) => g[0] === f[0])));
    this.MKS = {"aisles": [["moi", "Hàng mới về", "New arrivals", 0, [["sushi", "rbcake"], ["onigiri", "dumpling"], ["chicken"]]], ["combo", "Combo giảm giá", "Combo deals", 0, []], ["cauvong", "Góc cầu vồng", "Rainbow corner", 0, [["rbboba", "rbsoda"], ["rbshake", "rbsmoothie", "rbjuice"], ["rbcake", "rbice", "rbcandy"]]], ["nhanh", "Đồ ăn nhanh", "Fast food", 0, [["burger"], ["hotdog"], ["pizza", "chicken"]]], ["cay", "Mì & món cay", "Noodles & spicy", 0, [["ramen"], ["tteok"], ["snackcay", "chicken"]]], ["banh", "Tiệm bánh", "Bakery", 0, [["cake"], ["donut"], ["banhmi", "cookie"]]], ["kem", "Tủ kem", "Ice cream fridge", 1, [["icecream", "rbice"], ["popsicle"], ["pudding"]]], ["vat", "Ăn vặt", "Snacks", 0, [["chips", "snackcay"], ["cookie", "corn"], ["melon", "rbcandy"]]], ["uong", "Đồ uống", "Drinks", 1, [["boba", "peachtea", "rbboba"], ["oj", "mango", "coconut", "rbjuice"], ["milk", "soda", "cola", "rbsoda"]]]], "chat": [["Âm thanh nghe đã tai thật!", "That sound is so satisfying!"], ["Nhìn ngon quá trời!", "That looks so good!"], ["Mình đang chảy nước miếng nè!", "I'm drooling!"], ["Bạn thích món nào nhất?", "Which one is your favourite?"], ["Ăn từ từ thôi nha!", "Take it slow!"], ["Xem bạn ăn mà mình đói luôn!", "Watching you makes me hungry!"], ["Mai mình cũng đi siêu thị!", "I'm going shopping tomorrow too!"], ["Siêu thị này ở đâu vậy?", "Where is this market?"], ["Bạn ăn ngon miệng ghê!", "You eat so happily!"], ["Làm thêm video ăn uống nữa nha!", "Make more eating videos!"], ["Món này mình thử rồi, ngon lắm!", "I've tried that one, so good!"], ["Cảm giác như đang ăn cùng bạn!", "Feels like eating with you!"]], "cashier": ["...OO......OO...", "..ObbO....ObbO..", "..OOOOOOOOOOOO..", ".OSSSSSSSSSSSSO.", ".OSWSSSSSSSSSSO.", "OOOOOOOOOOOOOOOO", ".ObbbbbbbbbbbbO.", ".ObNNbbbbbbNNbO.", ".ObbbbbbbbbbbbO.", ".OqbbbBBBBbbbqO.", ".ObbbbbDDbbbbbO.", "..ObbbbbbbbbbO..", "...OOOOOOOOOO...", "..OSSSSSSSSSSO..", ".OSSSSSWWSSSSSO.", ".OSSSSSWWSSSSSO."]};
    // ---- combos: 3 items at a discount; the items stay grouped in the basket
    this.MKC = [["dbcapy", "Combo Capy", "Capy combo", ["sushi", "rbcake", "rbshake"], 30, 1], ["dbmukbang", "Combo Mukbang", "Mukbang combo", ["ramen", "chicken", "rbboba"], 30, 1], ["sacmau", "Combo cầu vồng sắc màu", "Rainbow colours combo", ["rbcake", "rbjuice", "rbcandy"], 20], ["snacktrua", "Combo snack buổi trưa", "Lunch snack combo", ["chips", "onigiri", "milk"], 20], ["sieucay", "Combo siêu cay", "Super spicy combo", ["tteok", "snackcay", "cola"], 20], ["tiembanh", "Combo tiệm bánh", "Bakery combo", ["donut", "cookie", "boba"], 15], ["ansang", "Combo ăn sáng", "Breakfast combo", ["banhmi", "pudding", "oj"], 15], ["matlanh", "Combo mát lạnh", "Cool treats combo", ["icecream", "popsicle", "mango"], 15], ["fastfood", "Combo đồ ăn nhanh", "Fast food combo", ["burger", "chicken", "soda"], 20]];
    this.mkCombo = (cid) => this.MKC.find((c) => c[0] === cid);
    this.mkComboOf = (tag) => (tag ? this.mkCombo(String(tag).split('#')[0]) : null);
    this.mkComboOff = (C) => Math.round(C[3].reduce((a, id) => a + this.mkFood(id)[3], 0) * C[4] / 100);
    this.mkCartTotal = (ids, tags) => {
      let t = ids.reduce((a, id) => a + this.mkFood(id)[3], 0); const seen = {};
      (tags || []).forEach((tg) => { if (tg) seen[tg] = (seen[tg] || 0) + 1; });
      Object.keys(seen).forEach((tg) => { const C = this.mkComboOf(tg); if (C && seen[tg] >= C[3].length) t -= this.mkComboOff(C); });
      return t;
    };
    this.mkComboFns = {}; this.MKC.forEach((C) => { this.mkComboFns[C[0]] = (ev) => {
      if (Date.now() - (this._mkSwipe || 0) < 350) return;
      this.ensureAudio(); const mk = this.mk; mk.cartTag = mk.cartTag || [];
      while (mk.cartTag.length < mk.cart.length) mk.cartTag.push(null);
      if (mk.cart.length + C[3].length > 5) { this.sfx('bump'); mkSay('Giỏ không đủ chỗ cho combo (cần ' + C[3].length + ' chỗ, giỏ tối đa 5 món)', 'Not enough room for the combo (needs ' + C[3].length + ' spots, 5 max)'); return this.mkRender(); }
      this._mkComboN = (this._mkComboN || 0) + 1; const tag = C[0] + '#' + this._mkComboN;
      this.sfx('coin'); this.mkFly(ev); C[3].forEach((id) => { mk.cart.push(id); mk.cartTag.push(tag); }); mk.msg = ''; this.mkRender();
    }; });
    this.mkShopNew = () => ({ step: 'door', open: false, aisle: 0, dir: 0, bill: [], items: [], thanks: false });
    this.mkShopOpen = () => {
      const s = this.mk.shop; if (!s || s.open) return;
      this.ensureAudio(); this.sfx('uiOpen'); s.open = true; this.mkRender();
      clearTimeout(this.mkShopT); this.mkShopT = setTimeout(() => { if (this.mk.shop === s) { s.step = 'aisle'; this.mkRender(); } }, 800);
    };
    this.mkAisleGo = (d) => () => { const s = this.mk.shop, n = this.MKS.aisles.length; if (!s) return; this.ensureAudio(); this.sfx('ui'); s.aisle = (s.aisle + d + n) % n; s.dir = d; this.mkRender(); };
    this.mkAislePrev = this.mkAisleGo(-1); this.mkAisleNext = this.mkAisleGo(1);
    this.mkAisleSwipe = (ev) => {
      if (!ev || (ev.button != null && ev.button > 0)) return;
      const sx = ev.clientX, sy = ev.clientY;
      const up = (e) => {
        window.removeEventListener('pointerup', up); window.removeEventListener('pointercancel', up);
        const dx = e.clientX - sx, dy = e.clientY - sy;
        if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.3) { this._mkSwipe = Date.now(); this.mkAisleGo(dx < 0 ? 1 : -1)(); }
      };
      window.addEventListener('pointerup', up); window.addEventListener('pointercancel', up);
    };
    // an item flies from the shelf into the basket
    this.mkFly = (ev) => {
      try {
        const img = ev && ev.currentTarget && ev.currentTarget.querySelector && ev.currentTarget.querySelector('img'), bk = document.querySelector('.mk-basket');
        if (!img || !bk || !img.animate) return;
        const a = img.getBoundingClientRect(), b = bk.getBoundingClientRect(), g = img.cloneNode();
        g.className = 'mk-flyer'; g.style.left = a.left + 'px'; g.style.top = a.top + 'px'; g.style.width = a.width + 'px'; g.style.height = a.height + 'px';
        document.body.appendChild(g);
        const dx = b.left + b.width / 2 - (a.left + a.width / 2), dy = b.top + b.height * 0.3 - (a.top + a.height / 2);
        const an = g.animate([{ transform: 'translate(0,0) scale(1)' }, { transform: 'translate(' + dx * 0.5 + 'px,' + (dy * 0.5 - 60) + 'px) scale(1.2)' }, { transform: 'translate(' + dx + 'px,' + dy + 'px) scale(.6)' }], { duration: 520, easing: 'ease-in' });
        an.onfinish = () => g.remove(); setTimeout(() => g.remove(), 900);
      } catch (e) {}
    };
    this.mkShopAdd = {}; this.MK.foods.forEach((f) => { this.mkShopAdd[f[0]] = (ev) => {
      if (Date.now() - (this._mkSwipe || 0) < 350) return;
      if (this._mkHeld && Date.now() - (this._mkHeldAt || 0) < 4000) { this._mkHeld = false; return; }
      this.ensureAudio();
      if (this.mk.cart.length >= 5) { this.sfx('bump'); mkSay('Giỏ đầy rồi (tối đa 5 món). Bấm ✓ để tính tiền nhé!', 'The basket is full (5 items max). Tap ✓ to check out!'); return this.mkRender(); }
      this.sfx('coin'); this.mkFly(ev); this.mk.cartTag = this.mk.cartTag || []; while (this.mk.cartTag.length < this.mk.cart.length) this.mk.cartTag.push(null); this.mk.cart.push(f[0]); this.mk.cartTag.push(null); this.mk.msg = ''; this.mkRender();
    }; });
    // ---- long-press an item on the shelf to see its name
    this.mkHoldFns = {}; this.MK.foods.forEach((f) => { this.mkHoldFns[f[0]] = (ev) => {
      if (!ev || (ev.button != null && ev.button > 0)) return;
      this._mkHeld = false; const sx = ev.clientX, sy = ev.clientY; clearTimeout(this.mkHoldT);
      const stop = () => { clearTimeout(this.mkHoldT); window.removeEventListener('pointerup', up); window.removeEventListener('pointercancel', up); window.removeEventListener('pointermove', mv); };
      const up = () => { stop(); if (this._mkHeld) { clearTimeout(this.mkPeekT); this.mkPeekT = setTimeout(() => { if (this.mk.shop) { this.mk.shop.peek = null; this.mkRender(); } }, 1400); } };
      const mv = (e) => { if (Math.hypot(e.clientX - sx, e.clientY - sy) > 12) stop(); };
      window.addEventListener('pointerup', up); window.addEventListener('pointercancel', up); window.addEventListener('pointermove', mv);
      this.mkHoldT = setTimeout(() => { if (!this.mk.shop) return; this._mkHeld = true; this._mkHeldAt = Date.now(); clearTimeout(this.mkPeekT); this.mk.shop.peek = f[0]; this.ensureAudio(); this.sfx('ui'); this.mkRender(); }, 480);
    }; });
    this.mkShopOk = () => {
      const s = this.mk.shop; if (!s) return;
      this.ensureAudio();
      const total = this.mkCartTotal(this.mk.cart, this.mk.cartTag);
      if (this.mk.cart.length < 3) { this.sfx('bump'); mkSay('Chọn ít nhất 3 món rồi bấm ✓ nhé', 'Pick at least 3 items, then tap ✓'); return this.mkRender(); }
      if (total > this.mk.money) { this.sfx('bump'); mkSay('Không đủ xu: cần ' + total + ', bạn có ' + this.mk.money + '. Bỏ bớt món hoặc bán thạch, trà sữa để kiếm thêm!', 'Not enough coins: need ' + total + ', you have ' + this.mk.money + '. Remove something or sell jelly or milk tea!'); return this.mkRender(); }
      this.sfx('uiOpen'); s.step = 'scan'; s.items = this.mk.cart.slice(); s.tags = (this.mk.cartTag || []).slice(0, s.items.length); s.bill = []; s.thanks = false; this.mk.msg = ''; this.mkRender();
    };
    this.mkShopClose = () => {
      const s = this.mk.shop; this.ensureAudio(); this.sfx('uiBack');
      if (s && s.step === 'scan' && !s.thanks) { s.step = 'aisle'; s.bill = []; s.dir = 0; return this.mkRender(); }
      if (s && s.thanks) return;
      clearTimeout(this.mkShopT); this.mk.shop = null; this.mk.cart = []; this.mk.cartTag = []; this.mk.view = 'table'; this.mk.msg = ''; this.mkRender();
    };
    this.mkDragTo = (ev, sel, onDrop) => {
      if (!ev || (ev.button != null && ev.button > 0)) return;
      const btn = ev.currentTarget, img = btn && btn.querySelector('img'), tgt = document.querySelector(sel); if (!img || !tgt) return;
      this.ensureAudio(); try { ev.preventDefault(); } catch (e) {}
      const r0 = img.getBoundingClientRect(), g = img.cloneNode();
      g.className = 'mk-ghost'; g.style.width = Math.round(r0.width * 1.2) + 'px'; g.style.height = Math.round(r0.height * 1.2) + 'px'; g.style.left = ev.clientX + 'px'; g.style.top = ev.clientY + 'px';
      document.body.appendChild(g); img.style.visibility = 'hidden';
      const sx = ev.clientX, sy = ev.clientY; let moved = false;
      const near = (x, y) => { const r = tgt.getBoundingClientRect(); return x > r.left - 50 && x < r.right + 50 && y > r.top - 80 && y < r.bottom + 40; };
      const move = (e) => { g.style.left = e.clientX + 'px'; g.style.top = e.clientY + 'px'; if (Math.hypot(e.clientX - sx, e.clientY - sy) > 6) moved = true; tgt.classList.toggle('hot', near(e.clientX, e.clientY)); };
      const up = (e) => {
        window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up); window.removeEventListener('pointercancel', up);
        g.remove(); img.style.visibility = ''; tgt.classList.remove('hot');
        if (!moved) return;
        this._mkNoClick = Date.now();
        if (e.type === 'pointerup' && near(e.clientX, e.clientY)) onDrop();
      };
      window.addEventListener('pointermove', move); window.addEventListener('pointerup', up); window.addEventListener('pointercancel', up);
    };
    this.mkScan = (i) => {
      const s = this.mk.shop; if (!s || s.step !== 'scan' || s.thanks || s.bill.indexOf(i) >= 0 || i >= s.items.length) return;
      this.ensureAudio(); this.mkSound('beep'); s.bill.push(i); this.mkRender();
      if (s.bill.length === s.items.length) { clearTimeout(this.mkShopT); this.mkShopT = setTimeout(() => this.mkShopPay(), 900); }
    };
    this.mkScanFns = [0, 1, 2, 3, 4].map((i) => () => { if (Date.now() - (this._mkNoClick || 0) < 400) return; this.mkScan(i); });
    this.mkScanDrag = [0, 1, 2, 3, 4].map((i) => (ev) => this.mkDragTo(ev, '.mk-scanner', () => this.mkScan(i)));
    this.mkShopPay = () => {
      const s = this.mk.shop; if (!s || s.step !== 'scan' || s.thanks) return;
      const total = this.mkCartTotal(s.items, s.tags);
      if (total > this.mk.money) { this.sfx('bump'); s.step = 'aisle'; s.bill = []; mkSay('Không đủ xu để trả ' + total + ' xu', 'Not enough coins to pay ' + total); return this.mkRender(); }
      const before = this.mk.money; this.mk.money -= total; this.mk.cart = []; this.mk.cartTag = []; this.mkSave();
      this.sfx('win'); s.thanks = true; s.paid = total;
      mkSay('Đã trả: ' + before + ' − ' + total + ' = ' + this.mk.money + ' xu. Lên sóng ăn thôi!', 'Paid: ' + before + ' − ' + total + ' = ' + this.mk.money + ' coins. Time to eat live!', true);
      this.mkRender();
      clearTimeout(this.mkShopT); this.mkShopT = setTimeout(() => { if (this.mk.shop === s) this.mkMartLive(s.items, s.tags); }, 1900);
    };
    // eat everything you bought on a live stream inside the market
    this.mkMartLive = (ids, tags) => {
      this.mkStash();
      const e = this.mk.eat;
      this.mkLiveStart(); const lv = this.mk.live; lv.kind = 'mart'; lv.phase = 'eat';
      this.mkChatPush(this.L('Hôm nay mình ăn ngay tại siêu thị nè!', "Today I'm eating right here at the market!"), true);
      e.who = 0; e.live = true; e.mart = true; e.earned = 0;
      e.plates = ids.map((id, k) => { const f = this.mkFood(id), C = this.mkComboOf((tags || [])[k]); return { icon: this.mkFoodUrl(id), name: this.L(f[1], f[2]), bites: f[6] === 'drink' ? 2 : 3, done: 0, sound: f[4], pay: Math.round(f[3] * 0.9 * (C ? 1 - C[4] / 100 : 1)), id, drink: f[6] === 'drink', dkey: 'food-' + id, drows: f[5], dpal: {}, wrapped: this.mkIsPack(id), pile: !!this.MKP.pile[id], noodle: id === 'ramen' }; });
      this.mk.shop = null; this.mk.view = 'table';
      mkSay('Đang live ở siêu thị! Kéo từng món lên miệng để ăn cho người xem xem nhé!', "You're live at the market! Drag each item to the mouth for your viewers!", true);
      this.mkRender();
    };
    // ---- quick comments the player can post during the market live
    this.MKQ = [['Cảm ơn!', 'Thank you!'], ['Đồ ăn này rất ngon và tuyệt vời!', 'This food is so tasty and amazing!'], ['Combo hôm nay rất tuyệt!', "Today's combo is great!"]];
    this.MKQR = [['Không có gì nha!', 'You are welcome!'], ['Nhìn là biết ngon rồi!', 'I can tell it is yummy!'], ['Mình cũng muốn ăn combo này!', 'I want this combo too!'], ['Bạn dễ thương quá!', 'You are so cute!'], ['Thả tim cho bạn nè!', 'Hearts for you!']];
    this.mkQuickFns = this.MKQ.map((q) => () => {
      const lv = this.mk.live; if (!lv) return;
      if (Date.now() - (this._mkQuickAt || 0) < 900) return; this._mkQuickAt = Date.now();
      this.ensureAudio(); this.sfx('ui');
      this.mkChatPush(this.L(q[0], q[1]), true);
      lv.viewers += 40 + Math.floor(Math.random() * 120);
      const em = ['❤', '♥', '★']; lv.fx.push({ id: lv.n + 0.5, ch: em[Math.floor(Math.random() * 3)], cls: 'mk-emo e' + (lv.n % 4) }); if (lv.fx.length > 6) lv.fx.shift();
      this.mkRender();
      clearTimeout(this.mkQuickT); this.mkQuickT = setTimeout(() => { if (this.mk.live === lv) { const r = this.MKQR[Math.floor(Math.random() * this.MKQR.length)]; this.mkChatPush(this.L(r[0], r[1])); this.mkRender(); } }, 1100);
    });
    this.mkMartPlateDone = (pl) => {
      const e = this.mk.eat; this.mk.money += pl.pay; e.earned = (e.earned || 0) + pl.pay; this.mkSave();
      this.sfx('coin'); this.mk.float = '+' + pl.pay + ' xu'; clearTimeout(this.mkFloatT); this.mkFloatT = setTimeout(() => { this.mk.float = ''; this.mkRender(); }, 1500);
      if (this.mk.live) { const c = this.MKS.chat[Math.floor(Math.random() * this.MKS.chat.length)]; this.mkChatPush(this.L(c[0], c[1])); }
      if (!e.plates.every((x) => x.done >= x.bites)) return;
      setTimeout(() => {
        const lv = this.mk.live, n = e.plates.length;
        this.mkEvGain(3);
        this.mk.liveEnd = { earned: e.earned, bonus: 10 * n + 5 * Math.floor(Math.random() * 4), viewers: lv ? lv.viewers : 0 };
        e.plates = []; e.live = false; e.mart = false; this.mkLiveStop(); this.sfx('win'); this.mk.msg = ''; this.mkRender();
      }, 800);
    };
    this.mkEndTake = () => {
      const r = this.mk.liveEnd; if (!r) return;
      this.ensureAudio(); this.sfx('coin'); this.mk.money += r.bonus; this.mkSave(); this.mk.liveEnd = null;
      this.mk.float = '+' + r.bonus + ' xu'; clearTimeout(this.mkFloatT); this.mkFloatT = setTimeout(() => { this.mk.float = ''; this.mkRender(); }, 1500);
      mkSay('Buổi live kết thúc! Tiền ăn ' + r.earned + ' xu + thưởng ' + r.bonus + ' xu.', 'Stream over! ' + r.earned + ' coins from eating + ' + r.bonus + ' bonus.', true);
      this.mkRender();
    };
    this.mkPeople = [{ H: '#4a2e22', T: '#ff9bb8', L: '#ffe4ef' }, { H: '#e0852b', T: '#8fd0ff', L: '#e3f4ff' }, { H: '#2b2340', T: '#a6e8b0', L: '#eafbee' }, { H: '#c0485e', T: '#ffd36e', L: '#fff3c4' }, { H: '#6b4fa0', T: '#ffad42', L: '#ffe2c0' }];
    this.pxCache = {};
    this.pxUrl = (key, rows, extra) => {
      if (this.pxCache[key]) return this.pxCache[key];
      try {
        const w = rows[0].length, h = rows.length, c = document.createElement('canvas'); c.width = w; c.height = h;
        const x = c.getContext('2d'), pal = Object.assign({}, this.MK.pal, extra || {});
        rows.forEach((row, y) => { for (let i = 0; i < row.length; i++) { const col = pal[row[i]]; if (col) { x.fillStyle = col; x.fillRect(i, y, 1, 1); } } });
        this.pxCache[key] = c.toDataURL();
      } catch (e) { this.pxCache[key] = ''; }
      return this.pxCache[key];
    };
    this.mkFood = (id) => this.MK.foods.find((f) => f[0] === id);
    this.mkFoodUrl = (id) => { const f = this.mkFood(id); if (!f) return ''; if (this.MKP2 && (this.MKP2.foods[id] || this.MKP2.drinks[id])) { const q = this.MKP2.drinks[id] ? this.mkDrinkPack(id, false) : this.mkFoodPack(id); if (q) return this.pxUrl('pack2-' + id, q.rows, q.pal); } return this.pxUrl('food-' + id, f[5]); };
    this.mkJellyUrl = (fl, mo) => { const F = this.MK.flavors.find((x) => x[0] === fl), M = this.MK.molds.find((x) => x[0] === mo); return F && M ? this.pxUrl('jelly-' + fl + mo, M[3], { J: F[3], j: F[4] }) : ''; };
    this.mkBottleUrl = (fl) => { const F = this.MK.flavors.find((x) => x[0] === fl); return F ? this.pxUrl('bottle-' + fl, this.MK.bottle, { J: F[3], j: F[4] }) : ''; };
    this.mkMoldUrl = (mo) => { const M = this.MK.molds.find((x) => x[0] === mo); return M ? this.pxUrl('mold-' + mo, M[3], { J: '#e8eef5', j: '#ffffff', N: '#c8c3d6' }) : ''; };
    this.mkDrinkUrl = (key, rows, pal, done, bites) => {
      if (!done) return this.pxUrl(key, rows, pal);
      let rim = rows.findIndex((r) => (r.match(/O/g) || []).length >= 4); if (rim < 0) rim = 0;
      const body = rows.length - 1 - (rim + 1), empty = Math.round(body * Math.min(1, done / bites));
      const out = rows.map((r, y) => (y > rim && y <= rim + empty ? r.replace(/[^O.S]/g, 'e') : r));
      return this.pxUrl(key + '-lv' + done + '/' + bites, out, Object.assign({ e: '#e6f4ff' }, pal || {}));
    };
    this.mkCupUrl = (b, t) => { const B = this.MK.teas.find((x) => x[0] === b), T = this.MK.tops.find((x) => x[0] === t); return this.pxUrl('cup-' + (b || '') + (t || ''), this.MK.cup, { T: B ? B[3] : '#f4f4f4', p: T ? T[3] : (B ? B[3] : '#f4f4f4') }); };
    this.MKD = {"hairs": [["#4a2e22", "Nâu", "Brown"], ["#2b2340", "Đen", "Black"], ["#e0852b", "Cam", "Ginger"], ["#ffd36e", "Vàng", "Blonde"], ["#ff9bb8", "Hồng", "Pink"], ["#8a7bff", "Tím", "Purple"], ["#8fd0ff", "Xanh", "Blue"]], "shirts": [["#ff9bb8", "#ffe4ef", "Hồng", "Pink"], ["#8fd0ff", "#e3f4ff", "Xanh dương", "Blue"], ["#a6e8b0", "#eafbee", "Xanh lá", "Green"], ["#ffd36e", "#fff3c4", "Vàng", "Yellow"], ["#b48cff", "#ece0ff", "Tím", "Purple"], ["#e8475a", "#ffd6dc", "Đỏ", "Red"], ["#ffffff", "#ff9bb8", "Trắng", "White"], ["#3b2a52", "#ffd36e", "Đen", "Black"]], "accs": [["none", "Không đội", "Nothing", 0, []], ["glasses", "Kính tròn", "Round glasses", 30, ["....................", "....................", "....................", "....................", "....................", "....OOOO....OOOO....", "....O..OOOOOO..O....", "....O..O....O..O....", "....OOOO....OOOO....", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "...................."]], ["bow", "Nơ hồng", "Pink bow", 30, ["............qq..qq..", "............qmWWmq..", "............qq..qq..", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "...................."]], ["sunglasses", "Kính râm", "Sunglasses", 40, ["....................", "....................", "....................", "....................", "....................", "...OOOOOOOOOOOOOO...", "...ONNNNOOOONNNNO...", "....ONNO....ONNO....", ".....OO......OO.....", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "...................."]], ["catears", "Tai mèo", "Cat ears", 50, ["..OOO..........OOO..", "..OqO..........OqO..", "...O............O...", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "...................."]], ["flowers", "Băng đô hoa", "Flower headband", 50, ["....................", ".......Y...q........", "....qYqGGqYqGqYq....", ".....G.....Y........", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "...................."]], ["chef", "Mũ đầu bếp", "Chef hat", 60, ["....OOOOOOOOOOOO....", "...OWWWWWWWWWWWWO...", "...OWWWWCWWWWCWWO...", "....OWWWWWWWWWWO....", "....OCCCCCCCCCCO....", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "...................."]], ["crown", "Vương miện", "Crown", 80, [".....Y...Y...Y......", ".....YY.YYY.YY......", ".....YYYYqYYYY......", ".....YyYyYyYyY......", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "...................."]]]};
    this.MKF = [["sunset", "Hoàng hôn", "Sunset", 40, ["#ff6b8a", "#ff8a6b", "#ffad42", "#ffc24a", "#ffd36e", "#ffe08a"], "", ""], ["ocean", "Đại dương", "Ocean", 40, ["#2b4a9a", "#3a6ad6", "#4a98d6", "#5fb8e8", "#7fd8f0", "#a6f0f0"], "", ""], ["cotton", "Kẹo bông", "Cotton candy", 50, ["#ff9bb8", "#ffb3d0", "#e0b8ff", "#c9b6ff", "#b0d0ff", "#9fd8ff"], "", ""], ["mint", "Chanh bạc hà", "Lime mint", 50, ["#4fd0a0", "#6fdc9a", "#a6e8b0", "#cdee8a", "#e8f07a", "#fff08a"], "", ""], ["peach", "Đào sữa", "Peach milk", 60, ["#ffffff", "#fff0e6", "#ffd9c0", "#ffc4a8", "#ffad8f", "#ff9b80"], "", "dots"], ["rainbow", "Cầu vồng chuyển màu", "Shifting rainbow", 100, ["#ff5c6c", "#ffad42", "#ffd36e", "#7ed08a", "#5fb8e8", "#b48cff"], "fx-rainbow", ""], ["galaxy", "Dải ngân hà", "Galaxy", 120, ["#1e1640", "#2b1e5a", "#3a2a7a", "#4a2f8f", "#3a2a7a", "#2b1e5a"], "fx-galaxy", "stars"], ["gold", "Kim tuyến vàng", "Gold glitter", 90, ["#e0a82b", "#ffd36e", "#e0a82b", "#ffe08a", "#e0a82b", "#ffd36e"], "fx-gold", "glitter"], ["aurora", "Cực quang chuyển màu", "Shifting aurora", 110, ["#4fd0a0", "#4fb8c8", "#5f98e8", "#8a7bff", "#c08aff", "#ff8ad0"], "fx-aurora", ""]];
    // person rows with the shirt painted by row (special shirts), optionally with sparkle pixels
    this.MKH = [["classic", "Tóc ngắn ngang vai", "Classic bob", 0, ["..........HHHHHHHH..........", "........HHHHHHHHHHHH........", ".......HHHHHHHHHHHHHH.......", "......HHH.........HHHH......", "......HH............HH......", "......H..............H......", "......H..............H......", "......H..............H......", "......H..............H......", "......H..............H......", "............................", "............................", "............................", "............................", "............................", "............................", "............................", "............................", "............................", "............................"]], ["twintails", "Hai chùm", "Twin tails", 0, ["..........HHHHHHHH..........", "........HHHHHHHHHHHH........", ".......HHHHHHHHHHHHHH.......", ".....XHHH.........HHHHX.....", "...HHXHH............HHXHH...", "...HH.H..............H.HH...", "..HHHHH..............HHHHH..", "..HhHHH..............HHHhH..", "..HHHHH..............HHHHH..", "..HhHHH..............HHHhH..", "..HHHH................HHHH..", "...HH..................HH...", "...H....................H...", "............................", "............................", "............................", "............................", "............................", "............................", "............................"]], ["long", "Tóc dài con gái", "Long hair", 40, ["..........HHHHHHHH..........", "........HHHHHHHHHHHH........", ".......HHHHHHHHHHHHHH.......", "....HHHHHHHHHH....HHHHHH....", "....HHHHHH..........HHHH....", "....hHH..............HHh....", "....hHH..............HHh....", "....hHH..............HHh....", "....hHH..............HHh....", "....hHH..............HHh....", "....hHH..............HHh....", "....hHH..............HHh....", "....hHH..............HHh....", "....hHH..............HHh....", "....hHH..............HHh....", "....hHH..............HHh....", ".....HH..............HH.....", "............................", "............................", "............................"]], ["short", "Tóc ngắn con trai", "Short hair", 30, ["...........HHHHHH...........", ".........HHHHHHHHHH.........", ".......HHHHHHHHHHHHHH.......", "......HHHHHHHHHHHHHHHH......", "......HH............HH......", "......H..............H......", "............................", "............................", "............................", "............................", "............................", "............................", "............................", "............................", "............................", "............................", "............................", "............................", "............................", "............................"]], ["spiky", "Tóc dựng", "Spiky hair", 50, [".........H..H..H..H.........", "........HhHHhHHhHHhH........", ".......HHHHHHHHHHHHHH.......", "......HHH.........HHHH......", "......HH............HH......", "......H..............H......", "......H..............H......", "......H..............H......", "............................", "............................", "............................", "............................", "............................", "............................", "............................", "............................", "............................", "............................", "............................", "............................"]], ["braids", "Hai bím", "Two braids", 50, ["..........HHHHHHHH..........", "........HHHHHHHHHHHH........", ".......HHHHHHHHHHHHHH.......", "......HHH.........HHHH......", "......HH............HH......", "......H..............H......", "....HHH..............HHH....", "....hhH..............Hhh....", "....HHH..............HHH....", "....hhH..............Hhh....", "....HH................HH....", "....hh................hh....", "....HH................HH....", "....hh................hh....", "....HH................HH....", "....hh................hh....", "....XX................XX....", "....HH................HH....", "............................", "............................"]], ["curly", "Tóc xoăn", "Curly hair", 60, [".........hH..HH..Hh.........", ".......hHHhHHhHHhHHhH.......", ".....hHHhHHhHHhHHhHHhHH.....", "....HHhHH.........hHHhHH....", "....hHH..............HhH....", "....HhH..............HHh....", "....HHh..............hHH....", "....hHH..............HhH....", "....HhH..............HHh....", "....HHh..............hHH....", "....hHH..............HhH....", ".....hH..............HH.....", ".....H................H.....", "............................", "............................", "............................", "............................", "............................", "............................", "............................"]]];
    this.mkBase = (open) => (open ? this.MK.personOpen : this.MK.person).map((row, y) => '....' + row.split('').map((c, x) => (c !== 'H' ? c : y >= 3 && x >= 3 && x <= 16 ? 's' : '.')).join('') + '....');
    this.MKE = [["normal", "Mắt tròn", "Round eyes", 0, [[9, 6, "N"], [10, 6, "N"], [9, 7, "N"], [10, 7, "W"], [17, 6, "N"], [18, 6, "N"], [17, 7, "N"], [18, 7, "W"]]], ["smile", "Mắt cười", "Smiling eyes", 0, [[8, 7, "N"], [9, 6, "N"], [10, 6, "N"], [11, 7, "N"], [19, 7, "N"], [18, 6, "N"], [17, 6, "N"], [16, 7, "N"]]], ["sleepy", "Mắt buồn ngủ", "Sleepy eyes", 30, [[8, 7, "N"], [9, 7, "N"], [10, 7, "N"], [11, 7, "N"], [9, 8, "N"], [10, 8, "N"], [19, 7, "N"], [18, 7, "N"], [17, 7, "N"], [16, 7, "N"], [18, 8, "N"], [17, 8, "N"]]], ["wink", "Mắt nháy", "Wink", 40, [[9, 6, "N"], [10, 6, "N"], [9, 7, "N"], [10, 7, "W"], [16, 6, "N"], [17, 7, "N"], [18, 7, "N"], [19, 6, "N"]]], ["lashes", "Mắt mi cong", "Long lashes", 40, [[9, 6, "N"], [10, 6, "N"], [9, 7, "N"], [10, 7, "W"], [8, 6, "N"], [8, 5, "N"], [9, 5, "N"], [10, 5, "N"], [7, 4, "N"], [18, 6, "N"], [17, 6, "N"], [18, 7, "N"], [17, 7, "W"], [19, 6, "N"], [19, 5, "N"], [18, 5, "N"], [17, 5, "N"], [20, 4, "N"]]], ["cat", "Mắt mèo", "Cat eyes", 50, [[9, 5, "N"], [10, 5, "N"], [11, 5, "N"], [12, 4, "N"], [9, 6, "G"], [10, 6, "N"], [11, 6, "G"], [9, 7, "G"], [10, 7, "N"], [11, 7, "G"], [16, 5, "N"], [17, 5, "N"], [18, 5, "N"], [15, 4, "N"], [16, 6, "G"], [17, 6, "N"], [18, 6, "G"], [16, 7, "G"], [17, 7, "N"], [18, 7, "G"]]], ["sparkle", "Mắt long lanh", "Sparkly eyes", 50, [[9, 5, "N"], [10, 5, "N"], [8, 6, "N"], [9, 6, "W"], [10, 6, "N"], [11, 6, "N"], [8, 7, "N"], [9, 7, "N"], [10, 7, "S"], [11, 7, "N"], [9, 8, "N"], [10, 8, "N"], [18, 5, "N"], [17, 5, "N"], [19, 6, "N"], [18, 6, "W"], [17, 6, "N"], [16, 6, "N"], [19, 7, "N"], [18, 7, "N"], [17, 7, "S"], [16, 7, "N"], [18, 8, "N"], [17, 8, "N"]]], ["star", "Mắt ngôi sao", "Star eyes", 60, [[10, 5, "k"], [8, 6, "k"], [9, 6, "Y"], [10, 6, "W"], [11, 6, "Y"], [12, 6, "k"], [9, 7, "k"], [11, 7, "k"], [17, 5, "k"], [19, 6, "k"], [18, 6, "Y"], [17, 6, "W"], [16, 6, "Y"], [15, 6, "k"], [18, 7, "k"], [16, 7, "k"]]], ["heart", "Mắt trái tim", "Heart eyes", 60, [[9, 6, "R"], [11, 6, "R"], [9, 7, "R"], [10, 7, "R"], [11, 7, "R"], [10, 8, "R"], [18, 6, "R"], [16, 6, "R"], [18, 7, "R"], [17, 7, "R"], [16, 7, "R"], [17, 8, "R"]]]];
    this.mkPersonRows = (open, hs, es) => {
      const st = this.MKH.find((x) => x[0] === hs) || this.MKH[0], base = this.mkBase(open);
      const g = base.map((row, y) => row.split('').map((c, x) => (st[4][y][x] !== '.' ? st[4][y][x] : c)));
      const E = es && es !== 'normal' ? this.MKE.find((x) => x[0] === es) : null;
      if (E) {
        [[9, 6], [10, 6], [9, 7], [10, 7], [17, 6], [18, 6], [17, 7], [18, 7]].forEach((q) => { g[q[1]][q[0]] = 's'; });
        E[4].forEach((q) => { if (g[q[1]] && g[q[1]][q[0]] !== undefined) g[q[1]][q[0]] = q[2]; });
      }
      return g.map((r) => r.join(''));
    };
    this.mkEyeFns = {}; this.MKE.forEach((E) => { this.mkEyeFns[E[0]] = () => {
      this.ensureAudio();
      const own = this.mk.owned, key = 'eye:' + E[0];
      if (E[3] && own.indexOf(key) < 0) {
        if (this.mk.money < E[3]) { this.sfx('bump'); this.mk.msg = this.L('Không đủ xu để mua ' + E[1] + ' (cần ' + E[3] + ' xu)', 'Not enough coins for ' + E[2] + ' (needs ' + E[3] + ')'); this.mk.msgOk = false; return this.mkRender(); }
        this.mk.money -= E[3]; own.push(key); this.sfx('coin');
        this.mk.msg = this.L('Đã mua ' + E[1] + ': ' + (this.mk.money + E[3]) + ' − ' + E[3] + ' = ' + this.mk.money + ' xu', 'Bought ' + E[2] + ': ' + (this.mk.money + E[3]) + ' − ' + E[3] + ' = ' + this.mk.money + ' coins'); this.mk.msgOk = true;
      } else { this.sfx('ui'); this.mk.msg = ''; }
      this.mk.style.es = E[0]; this.mkSave(); this.mkRender();
    }; });
    this.mkShade = (hex) => { const n = parseInt(hex.slice(1), 16), f = (v) => Math.max(0, Math.round(v * 0.72)); return '#' + [n >> 16, (n >> 8) & 255, n & 255].map((v) => f(v).toString(16).padStart(2, '0')).join(''); };
    this.mkHairPal = (H) => ({ H, h: this.mkShade(H), X: '#ff5c8a' });
    // ---- Mukbang events: same dates as the main game, event tokens earned in Mukbang buy event outfits
    this.MKEV = { accs: [["evtethat", "Mũ Tết đỏ vàng", "Lunar New Year hat", 6, ["......RRRRRRRR......", ".....RRRRYYRRRR.....", "....RRRRYYYYRRRR....", "...YYYYYYYYYYYYYY...", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "...................."], "tet"], ["evbunny", "Tai thỏ ngọc", "Jade rabbit ears", 6, ["...OO..........OO...", "..OWWO........OWWO..", "..OWqO........OqWO..", "...OWO........OWO...", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "...................."], "trungthu"], ["evwitch", "Mũ phù thủy", "Witch hat", 6, ["........OPPO........", ".......OPPPPO.......", "......OPPYYPPO......", "...OPPPPPPPPPPPPO...", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "...................."], "halloween"], ["evsanta", "Mũ ông già Noel", "Santa hat", 6, ["......RRRRRRR..WW...", "....RRRRRRRRRRRWW...", "...RRRRRRRRRRRRR....", "...WWWWWWWWWWWWWW...", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "...................."], "xmas"], ["evparty", "Mũ tiệc sinh nhật", "Party hat", 6, [".........qq.........", "........YqqY........", ".......qYqqYq.......", "......YqYqqYqY......", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "...................."], "bday"], ["evhelmet", "Mũ bảo hiểm patin", "Skating helmet", 6, ["......OSSSSSSO......", "....OSSWSSSSSSSO....", "...OSSSSSSSSSSSSO...", "...OOOOOOOOOOOOOO...", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "...................."], "patin"], ["evnightcap", "Nón ngủ sao", "Starry nightcap", 6, ["...........pp..WW...", "......ppppppppWWW...", "....pppYpppppp......", "...WWWWWWWWWWWWWW...", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "...................."], "sleep"], ["evchocobow", "Nơ sô-cô-la", "Chocolate bow", 6, ["......DD....DD......", ".....DbDD..DDbD.....", "......DDDDDDDD......", ".....DD.DDDD.DD.....", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "...................."], "choco"]], shirts: [["evtetshirt", "Áo Tết đỏ", "New Year shirt", 8, ["#c8202a", "#e8475a", "#ffd36e", "#e8475a", "#c8202a", "#ffd36e"], "fx-gold", "glitter", "tet"], ["evmoonshirt", "Áo trăng rằm", "Full moon shirt", 8, ["#ffe08a", "#ffd36e", "#ffad42", "#ff8a3d", "#ffad42", "#ffd36e"], "", "dots", "trungthu"], ["evpumpkin", "Áo bí ngô", "Pumpkin shirt", 8, ["#ff8a3d", "#2b2340", "#ff8a3d", "#2b2340", "#ff8a3d", "#2b2340"], "", "", "halloween"], ["evxmasshirt", "Áo Giáng Sinh", "Christmas shirt", 8, ["#e8475a", "#ffffff", "#4fae66", "#ffffff", "#e8475a", "#4fae66"], "", "stars", "xmas"], ["evpartyshirt", "Áo tiệc sinh nhật", "Party shirt", 8, ["#ffc4dd", "#ffe4ef", "#c9b6ff", "#bfe6ff", "#fff3c4", "#ffc4dd"], "", "dots", "bday"], ["evskateshirt", "Áo trượt patin", "Skating shirt", 8, ["#5fb8e8", "#8fd0ff", "#ffffff", "#4fd0a0", "#8fd0ff", "#5fb8e8"], "", "", "patin"], ["evpajama", "Áo ngủ sao đêm", "Starry pajamas", 8, ["#241a52", "#3a2a7a", "#4a3a8f", "#3a2a7a", "#241a52", "#4a3a8f"], "fx-galaxy", "stars", "sleep"], ["evchocoshirt", "Áo sô-cô-la chảy", "Melting chocolate shirt", 8, ["#ffd9c0", "#c08a5a", "#8a5530", "#5a3418", "#8a5530", "#5a3418"], "", "", "choco"]], bg: { tet: '#ffe6e0', trungthu: '#fff3cf', halloween: '#efe4ff', xmas: '#e6f5ff', bday: '#ffe8f2', patin: '#e2f6ff', sleep: '#e4def8', choco: '#f6e3d6' } };
    this.MKEV.accs.forEach((A) => { if (!this.MKD.accs.some((x) => x[0] === A[0])) this.MKD.accs.push(A); });
    this.MKEV.shirts.forEach((F) => { if (!this.MKF.some((x) => x[0] === F[0])) this.MKF.push(F); });
    this.mkFancyRows = (F, open, onlyShirt, hs) => {
      const base = this.mkPersonRows(open, hs || 'classic', (this.mk.style || {}).es);
      return base.map((row, y) => {
        let out = '';
        for (let x = 0; x < row.length; x++) {
          const c = row[x];
          if (y >= 14 && c === 'T') {
            const k = String(y - 13);
            if (F[6] === 'stars' && ((x * 7 + y * 3) % 11 === 0)) out += 'W';
            else if (F[6] === 'glitter' && ((x + y) % 4 === 0)) out += 'W';
            else if (F[6] === 'dots' && ((x + y * 2) % 5 === 0)) out += 'q';
            else out += k;
          } else out += onlyShirt ? (y >= 14 && c === 'L' ? 'L' : '.') : c;
        }
        return out;
      });
    };
    this.mkHairFnsS = {}; this.MKH.forEach((S) => { this.mkHairFnsS[S[0]] = () => {
      this.ensureAudio();
      const own = this.mk.owned, key = 'hair:' + S[0];
      if (S[3] && own.indexOf(key) < 0) {
        if (this.mk.money < S[3]) { this.sfx('bump'); this.mk.msg = this.L('Không đủ xu để mua kiểu ' + S[1] + ' (cần ' + S[3] + ' xu)', 'Not enough coins for ' + S[2] + ' (needs ' + S[3] + ')'); this.mk.msgOk = false; return this.mkRender(); }
        this.mk.money -= S[3]; own.push(key); this.sfx('coin');
        this.mk.msg = this.L('Đã mua kiểu ' + S[1] + ': ' + (this.mk.money + S[3]) + ' − ' + S[3] + ' = ' + this.mk.money + ' xu', 'Bought ' + S[2] + ': ' + (this.mk.money + S[3]) + ' − ' + S[3] + ' = ' + this.mk.money + ' coins'); this.mk.msgOk = true;
      } else { this.sfx('ui'); this.mk.msg = ''; }
      this.mk.style.hs = S[0]; this.mkSave(); this.mkRender();
    }; });
    this.mkFancyPal = (F) => { const o = { L: '#ffffff' }; F[4].forEach((c, i) => { o[String(i + 1)] = c; }); return o; };
    this.mkFancy = () => { const id = (this.mk.style || {}).f; return id ? this.MKF.find((x) => x[0] === id) || null : null; };
    this.mkShirtFxUrl = (F) => { const hs = (this.mk.style || {}).hs || 'classic'; return F && F[5] ? this.pxUrl('shirtfx-' + F[0] + hs, this.mkFancyRows(F, false, true, hs), this.mkFancyPal(F)) : ''; };
    this.mkFancyIcon = (F) => this.pxUrl('shirti-' + F[0], this.mkFancyRows(F, false, true, 'short').slice(14).map((r) => r.slice(4, 24)), this.mkFancyPal(F));
    this.mkFancyFns = {}; this.MKF.forEach((F) => { this.mkFancyFns[F[0]] = () => {
      this.ensureAudio();
      const own = this.mk.owned, key = 'shirt:' + F[0];
      if (own.indexOf(key) < 0) {
        if (this.mk.money < F[3]) { this.sfx('bump'); this.mk.msg = this.L('Không đủ xu để mua áo ' + F[1] + ' (cần ' + F[3] + ' xu)', 'Not enough coins for the ' + F[2] + ' shirt (needs ' + F[3] + ')'); this.mk.msgOk = false; return this.mkRender(); }
        this.mk.money -= F[3]; own.push(key); this.sfx('coin');
        this.mk.msg = this.L('Đã mua áo ' + F[1] + ': ' + (this.mk.money + F[3]) + ' − ' + F[3] + ' = ' + this.mk.money + ' xu', 'Bought the ' + F[2] + ' shirt: ' + (this.mk.money + F[3]) + ' − ' + F[3] + ' = ' + this.mk.money + ' coins'); this.mk.msgOk = true;
      } else { this.sfx('ui'); this.mk.msg = ''; }
      this.mk.style.f = F[0]; this.mkSave(); this.mkRender();
    }; });
    this.mkStyle = () => { const st = this.mk.style || {}; const h = this.MKD.hairs[st.h | 0] || this.MKD.hairs[0], t = this.MKD.shirts[st.t | 0] || this.MKD.shirts[0]; return { H: h[0], T: t[0], L: t[1] }; };
    // ---- reaction faces drawn into the pixel sprite: heart eyes, star eyes, happy closed eyes, rainbow mouth, fire ><
    this.mkFaceRows = (rows, face) => {
      if (!face) return rows;
      const g = rows.map((r) => r.split('')), put = (x, y, c) => { if (g[y] && g[y][x] !== undefined) g[y][x] = c; };
      for (let y = 5; y <= 8; y++) for (let x = 7; x <= 20; x++) if (g[y][x] === 'N' || g[y][x] === 'W') g[y][x] = 's';
      const pat = (x0, y0, p, map) => p.forEach((row, dy) => row.split('').forEach((c, dx) => { if (c !== '.') put(x0 + dx, y0 + dy, map[c] || c); }));
      const eyesArc = () => { put(9, 6, 'N'); put(10, 6, 'N'); put(8, 7, 'N'); put(11, 7, 'N'); put(17, 6, 'N'); put(18, 6, 'N'); put(16, 7, 'N'); put(19, 7, 'N'); };
      const mouth = (p, x0) => { for (let y = 9; y <= 12; y++) for (let x = 10; x <= 18; x++) if (g[y] && 'ORmNq'.indexOf(g[y][x]) >= 0 && !(y === 8)) g[y][x] = 's'; pat(x0 == null ? 11 : x0, 9, p, {}); };
      if (face === 'heart') { const h = ['.mm.mm.', 'mqWmqqm', 'mqqqqqm', '.mqqqm.', '..mqm..', '...m...']; pat(5, 4, h, {}); pat(16, 4, h, {}); mouth(['..OOO..', '..ORO..', '...O.S.']); }
      else if (face === 'star') { const h = ['..Y..', 'YYWYY', '.YYY.', 'Y...Y']; pat(7, 5, h, {}); pat(16, 5, h, {}); mouth(['..OOO..', '..ORO..', '...O...']); }
      else if (face === 'happy') { eyesArc(); mouth(['..OOOO.', '..ORRO.', '...OO..']); }
      else if (face === 'rainbow') { eyesArc(); mouth(['..OOOOO', '..ORRRO', '..OOOOO']); }
      else if (face === 'cold') { eyesArc(); for (let y = 7; y <= 9; y++) for (let x = 5; x <= 22; x++) if (g[y] && g[y][x] === 'q') g[y][x] = 'S'; mouth(['..OOOO.', '..OWWO.', '...OO..']); }
      else if (face === 'fire') { put(8, 5, 'N'); put(9, 6, 'N'); put(10, 6, 'N'); put(8, 7, 'N'); put(19, 5, 'N'); put(18, 6, 'N'); put(17, 6, 'N'); put(19, 7, 'N'); put(12, 7, 'q'); put(13, 7, 'q'); put(15, 7, 'q'); put(16, 7, 'q'); mouth(['.OOOOOOO', '.ORRRRRO', '.ORqqqRO', '..OOOOO.'], 10); }
      return g.map((r) => r.join(''));
    };
    this.mkPersonUrl = (i, open, face) => {
      if (i === 99) return this.pxUrl('capycust' + (open ? 'o' : '') + (face || ''), this.mkFaceRows(this.MKCAPY[open ? 1 : 0], face), { r: '#ff8a8a' });
      if (i === 0) {
        const S = this.mkStyle(), F = this.mkFancy(), hs = (this.mk.style || {}).hs || 'classic', es = (this.mk.style || {}).es || 'normal', hp = this.mkHairPal(S.H);
        if (F) return this.pxUrl('mef-' + S.H + hs + es + F[0] + (open ? 'o' : '') + (face || ''), this.mkFaceRows(this.mkFancyRows(F, open, false, hs), face), Object.assign({}, hp, this.mkFancyPal(F)));
        return this.pxUrl('me-' + S.H + hs + es + S.T + (open ? 'o' : '') + (face || ''), this.mkFaceRows(this.mkPersonRows(open, hs, es), face), Object.assign({ T: S.T, L: S.L }, hp));
      }
      const P = this.mkPeople[i % this.mkPeople.length], hs = this.MKH[(i * 3) % this.MKH.length][0];
      return this.pxUrl('person-' + i + (open ? 'o' : '') + (face || ''), this.mkFaceRows(this.mkPersonRows(open, hs), face), Object.assign({ T: P.T, L: P.L }, this.mkHairPal(P.H)));
    };
    this.mkAccUrl = (id) => { const A = this.MKD.accs.find((a) => a[0] === id); return A && A[4].length ? this.pxUrl('acc-' + id, A[4].map((r) => '....' + r + '....')) : ''; };
    // dressing room
    this.mkHairFns = this.MKD.hairs.map((x, i) => () => { this.sfx('ui'); this.mk.style.h = i; this.mkSave(); this.mkRender(); });
    this.mkShirtFns = this.MKD.shirts.map((x, i) => () => { this.sfx('ui'); this.mk.style.t = i; this.mk.style.f = ''; this.mkSave(); this.mkRender(); });
    this.mkAccFns = {}; this.MKD.accs.forEach((A) => { this.mkAccFns[A[0]] = () => {
      this.ensureAudio();
      const own = this.mk.owned;
      if (A[3] && own.indexOf(A[0]) < 0) {
        if (this.mk.money < A[3]) { this.sfx('bump'); this.mk.msg = this.L('Không đủ xu để mua ' + A[1] + ' (cần ' + A[3] + ' xu)', 'Not enough coins for the ' + A[2] + ' (needs ' + A[3] + ')'); this.mk.msgOk = false; return this.mkRender(); }
        this.mk.money -= A[3]; own.push(A[0]); this.sfx('coin');
        this.mk.msg = this.L('Đã mua ' + A[1] + ': ' + (this.mk.money + A[3]) + ' − ' + A[3] + ' = ' + this.mk.money + ' xu', 'Bought the ' + A[2] + ': ' + (this.mk.money + A[3]) + ' − ' + A[3] + ' = ' + this.mk.money + ' coins'); this.mk.msgOk = true;
      } else { this.sfx('ui'); this.mk.msg = ''; }
      this.mk.style.acc = A[0]; this.mkSave(); this.mkRender();
    }; });
    // ---- Mukbang decorations for each festival
    this.MKDECO = { spr: {"lantern": ["...OO...", "..OYYO..", ".ORRRRO.", "ORRYRRRO", "ORRRRRRO", "ORRYRRRO", ".ORRRRO.", "..OYYO..", "...YY...", "..Y..Y.."], "blossom": ["..q.q..", ".qqWqq.", "qqWYWqq", ".qqWqq.", "..q.q.."], "starlantern": ["....O....", "...OYO...", "OOOOYOOOO", "OYYYYYYYO", ".OYYYYYO.", "..OYYYO..", ".OYYOYYO.", "OYO...OYO", "OO.....OO"], "moon": ["..OOOO..", ".OYYYYO.", "OYYYyYYO", "OYyYYYYO", "OYYYYyYO", ".OYYYYO.", "..OOOO.."], "pumpkin": ["....GG....", "..OOGOOO..", ".OKKkKKkKO", "OKKkKKkKKO", "OKYkKKkYKO", "OKKkKYkKKO", ".OKKkKKkO.", "..OOOOOO.."], "bat": ["N........N", "NN..NN..NN", "NNNNNNNNNN", ".NNNWNWNN.", "..NNNNNN..", "...N..N..."], "ornament": ["...OO...", "..OYYO..", ".ORRRRO.", "ORWRRRRO", "ORRRRRRO", ".ORRRRO.", "..OOOO.."], "ornament2": ["...OO...", "..OYYO..", ".OGGGGO.", "OGWGGGGO", "OGGGGGGO", ".OGGGGO.", "..OOOO.."], "tree": ["....Y....", "...OGO...", "..OGGGO..", "..OGRGO..", ".OGGGGGO.", ".OGYGGRO.", "OGGGGGGGO", "OOOOBOOOO", "....B...."], "snow": ["..W..", "W.W.W", ".WWW.", "W.W.W", "..W.."], "balloon": [".OOO.", "OqqqO", "OqWqO", "OqqqO", ".OqO.", "..O..", "..O..", "...O."], "balloon2": [".OOO.", "OSSSO", "OSWSO", "OSSSO", ".OSO.", "..O..", "..O..", ".O..."], "balloon3": [".OOO.", "OYYYO", "OYWYO", "OYYYO", ".OYO.", "..O..", "..O..", "...O."], "gift": ["..q.q..", "...q...", "OOOOOOO", "OSSqSSO", "OSSqSSO", "OSSqSSO", "OOOOOOO"], "sticker": ["...Y...", "..YYY..", "YYYYYYY", ".YYYYY.", ".YY.YY."], "skate": ["OOO.....", "OSO.....", "OSSOOOO.", "OSSSSSSO", "OOOOOOOO", ".O....O.", "ORO..ORO", ".O....O."], "star": [".Y.", "YYY", ".Y."], "crescent": ["..OOO.", ".OYYO.", "OYYO..", "OYYO..", "OYYYO.", ".OYYYO", "..OOO."], "chocoheart": [".DD.DD.", "DbDDDDD", "DDDDDDD", ".DDDDD.", "..DDD..", "...D..."], "chocobar": ["OOOOOOO", "ODbDDbO", "ODDDDDO", "ODbDDbO", "ODDDDDO", "OqqqqqO", "OqWqqqO", "OOOOOOO"]}, ev: {"tet": [["lantern", "dk1", "sw"], ["blossom", "dk2", ""], ["blossom", "dk3", ""], ["lantern", "dk4", "sw"], ["blossom", "dk5", ""], ["lantern", "dk6", "sw"]], "trungthu": [["starlantern", "dk1", "sw"], ["moon", "dk2", ""], ["starlantern", "dk4", "sw"], ["star", "dk3", "tw"], ["starlantern", "dk5", "sw"], ["star", "dk6", "tw"]], "halloween": [["bat", "dk1", "fly"], ["pumpkin", "dk5", ""], ["bat", "dk3", "fly"], ["bat", "dk2", "fly"], ["pumpkin", "dk6", ""], ["moon", "dk4", ""]], "xmas": [["ornament", "dk1", "sw"], ["ornament2", "dk2", "sw"], ["ornament", "dk3", "sw"], ["ornament2", "dk4", "sw"], ["tree", "dk5", ""], ["tree", "dk6", ""], ["snow", "dk7", "fall"], ["snow", "dk8", "fall"], ["snow", "dk9", "fall"]], "bday": [["balloon", "dk1", "bob"], ["balloon2", "dk2", "bob"], ["balloon3", "dk3", "bob"], ["balloon", "dk4", "bob"], ["gift", "dk5", ""], ["gift", "dk6", ""]], "patin": [["sticker", "dk1", "tw"], ["skate", "dk5", ""], ["sticker", "dk2", "tw"], ["sticker", "dk3", "tw"], ["skate", "dk6", ""], ["sticker", "dk4", "tw"]], "sleep": [["crescent", "dk1", ""], ["star", "dk2", "tw"], ["star", "dk3", "tw"], ["star", "dk4", "tw"], ["star", "dk5", "tw"], ["star", "dk6", "tw"]], "choco": [["chocoheart", "dk1", "bob"], ["chocobar", "dk5", ""], ["chocoheart", "dk2", "bob"], ["chocoheart", "dk3", "bob"], ["chocobar", "dk6", ""], ["chocoheart", "dk4", "bob"]]} };
    this.mkEvKey = () => { try { const k = this.eventKey(); return k && this.TOK[k] ? k : ''; } catch (e) { return ''; } };
    this.mkEvName = (k) => { const m = (this.evModes || []).find((x) => x[0] === k); return m ? this.L(m[1].replace(/ \(.*\)/, ''), m[2].replace(/ \(.*\)/, '')) : k; };
    this.mkEvGain = (n) => {
      const k = this.mkEvKey(); if (!k) return; const mk = this.mk; mk.ev = mk.ev || {}; mk.ev[k] = (mk.ev[k] || 0) + n; this.mkSave();
      const T = this.TOK[k]; mk.float2 = '+' + n + ' ' + this.L(T[0], T[1]); clearTimeout(this.mkFloat2T); this.mkFloat2T = setTimeout(() => { this.mk.float2 = ''; this.mkRender(); }, 1900);
    };
    this.mkEvBuyFns = {}; this.MKEV.accs.concat(this.MKEV.shirts).forEach((X) => { this.mkEvBuyFns[X[0]] = () => {
      this.ensureAudio(); const mk = this.mk, isShirt = X.length > 6, ev = isShirt ? X[7] : X[5], key = isShirt ? 'shirt:' + X[0] : X[0];
      if (mk.owned.indexOf(key) < 0) {
        const k = this.mkEvKey(), T = this.TOK[ev];
        if (k !== ev) { this.sfx('bump'); mk.msg = this.L(X[1] + ' chỉ đổi được trong sự kiện ' + this.mkEvName(ev), X[2] + ' can only be redeemed during ' + this.mkEvName(ev)); mk.msgOk = false; return this.mkRender(); }
        const have = (mk.ev || {})[ev] || 0;
        if (have < X[3]) { this.sfx('bump'); mk.msg = this.L('Chưa đủ ' + T[0] + ': cần ' + X[3] + ', bạn có ' + have + '. Live ở siêu thị, làm thạch, bán trà sữa để nhận thêm!', 'Not enough ' + T[1] + ': need ' + X[3] + ', you have ' + have + '. Stream at the market, make jelly or sell milk tea to earn more!'); mk.msgOk = false; return this.mkRender(); }
        mk.ev[ev] = have - X[3]; mk.owned.push(key); this.sfx('win');
        mk.msg = this.L('Đã đổi ' + X[1] + ' bằng ' + X[3] + ' ' + T[0] + '!', 'Redeemed ' + X[2] + ' for ' + X[3] + ' ' + T[1] + '!'); mk.msgOk = true;
      } else { this.sfx('ui'); mk.msg = ''; }
      if (isShirt) mk.style.f = X[0]; else mk.style.acc = X[0];
      this.mkSave(); this.mkRender();
    }; });
    this.mkToDress = () => { this.ensureAudio(); this.sfx('uiOpen'); this.mk.view = 'dress'; this.mk.msg = ''; this.mkRender(); };
    this.mkLoad = () => {
      let o = null; try { o = JSON.parse(window.localStorage.getItem('capyDuKy.mukbang') || 'null'); } catch (e) {}
      const ok = o && typeof o.money === 'number';
      this.mk = { money: ok ? Math.max(0, Math.round(o.money)) : 300, pantry: ok && Array.isArray(o.pantry) ? o.pantry.filter((id) => this.mkFood(id)).slice(0, 30) : [], view: 'table', cart: [], msg: '', msgOk: false, eat: { who: 0, plates: [], reward: 0 }, chew: false, float: '', jelly: null, tea: null,
        style: ok && o.style && typeof o.style === 'object' ? { h: o.style.h | 0, t: o.style.t | 0, acc: typeof o.style.acc === 'string' ? o.style.acc : 'none', f: typeof o.style.f === 'string' ? o.style.f : '', hs: typeof o.style.hs === 'string' ? o.style.hs : 'classic', es: typeof o.style.es === 'string' ? o.style.es : 'normal' } : { h: 0, t: 0, acc: 'none', f: '', hs: 'classic', es: 'normal' }, owned: ok && Array.isArray(o.owned) ? o.owned.filter((x) => typeof x === 'string') : [] };
      this.mk.lv = ok && o.lv >= 1 ? Math.min(11, Math.floor(o.lv)) : 1; this.mk.xp = ok && o.xp >= 0 ? Math.floor(o.xp) : 0; this.mk.tlv = ok && o.tlv >= 1 ? Math.min(7, Math.floor(o.tlv)) : 1; this.mk.txp = ok && o.txp >= 0 ? Math.floor(o.txp) : 0; this.mk.ev = ok && o.ev && typeof o.ev === 'object' ? o.ev : {}; this.mk.wlv = ok && o.wlv && typeof o.wlv === 'object' ? o.wlv : {}; this.mk.wxp = ok && o.wxp && typeof o.wxp === 'object' ? o.wxp : {};
      if (this.mk.style.acc !== 'none' && this.mk.owned.indexOf(this.mk.style.acc) < 0) this.mk.style.acc = 'none';
      if (this.mk.style.f && this.mk.owned.indexOf('shirt:' + this.mk.style.f) < 0) this.mk.style.f = '';
      { const S = this.MKH.find((x) => x[0] === this.mk.style.hs); if (!S || (S[3] && this.mk.owned.indexOf('hair:' + S[0]) < 0)) this.mk.style.hs = 'classic'; }
      { const E = this.MKE.find((x) => x[0] === this.mk.style.es); if (!E || (E[3] && this.mk.owned.indexOf('eye:' + E[0]) < 0)) this.mk.style.es = 'normal'; }
    };
    this.mkSave = () => { const e = this.mk.eat, onTable = e && e.who === 0 ? e.plates.filter((x) => x.id && x.done < x.bites).map((x) => x.id) : []; try { window.localStorage.setItem('capyDuKy.mukbang', JSON.stringify({ money: this.mk.money, pantry: onTable.concat(this.mk.pantry), style: this.mk.style, owned: this.mk.owned, lv: this.mk.lv || 1, xp: this.mk.xp || 0, tlv: this.mk.tlv || 1, txp: this.mk.txp || 0, ev: this.mk.ev || {}, wlv: this.mk.wlv || {}, wxp: this.mk.wxp || {} })); } catch (e2) {} };
    this.mkStash = () => { const e = this.mk.eat; if (e.who === 0 && e.plates.length) { e.plates.forEach((x) => { if (x.id && x.done < x.bites) this.mk.pantry.unshift(x.id); }); e.plates = []; } };
    this.mkRender = () => this.setState({ mkTick: (this.state.mkTick || 0) + 1 });
    this.mkLoad();
    this.mkSound = (kind) => {
      if (!(this.props.sound ?? true) || this.state.sfxOn === false || !this.actx) return;
      try {
        const a = this.actx, t0 = a.currentTime;
        if (!this.mkNoise) { const n = a.createBuffer(1, a.sampleRate, a.sampleRate), d = n.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; this.mkNoise = n; }
        const burst = (t, dur, type, f0, f1, vol, q) => {
          const src = a.createBufferSource(), fl = a.createBiquadFilter(), g = a.createGain();
          src.buffer = this.mkNoise; fl.type = type; fl.Q.value = q || 1; fl.frequency.setValueAtTime(f0, t); if (f1 !== f0) fl.frequency.exponentialRampToValueAtTime(f1, t + dur);
          g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + Math.min(0.02, dur / 3)); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
          src.connect(fl); fl.connect(g); g.connect(a.destination); src.start(t, Math.random() * 0.5); src.stop(t + dur + 0.02);
        };
        const tone = (t, dur, f0, f1, vol, type) => { const o = a.createOscillator(), g = a.createGain(); o.type = type || 'sine'; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + dur); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur); o.connect(g); g.connect(a.destination); o.start(t); o.stop(t + dur + 0.02); };
        if (kind === 'beep') { tone(t0, 0.11, 1760, 1760, 0.16, 'square'); tone(t0 + 0.13, 0.09, 2350, 2350, 0.12, 'square'); return; }
        if (kind === 'magic') { [0, 0.08, 0.16, 0.24, 0.32, 0.4].forEach((d, i) => tone(t0 + d, 0.18, 700 + i * 160, 900 + i * 200, 0.07, 'triangle')); return; }
        if (kind === 'fire1' || kind === 'fire2') { const big = kind === 'fire2'; burst(t0, big ? 1.1 : 0.55, 'bandpass', big ? 900 : 1200, 220, big ? 0.45 : 0.28, 0.6); burst(t0 + 0.05, big ? 0.9 : 0.4, 'lowpass', 500, 160, big ? 0.3 : 0.15); return; }
        if (kind === 'crunch') { [0, 0.07, 0.15, 0.26].forEach((d, i) => burst(t0 + d, 0.06, 'bandpass', 2600 + i * 300, 1800, 0.35, 0.8)); burst(t0 + 0.4, 0.12, 'lowpass', 700, 400, 0.12); }
        else if (kind === 'munch') { [0, 0.22, 0.44].forEach((d) => { burst(t0 + d, 0.14, 'lowpass', 900, 500, 0.25); burst(t0 + d + 0.03, 0.05, 'bandpass', 1800, 1500, 0.08, 2); }); }
        else if (kind === 'chew') { [0, 0.25, 0.5].forEach((d) => burst(t0 + d, 0.16, 'lowpass', 650, 380, 0.22)); tone(t0 + 0.7, 0.12, 320, 140, 0.06); }
        else if (kind === 'slurp') { burst(t0, 0.45, 'bandpass', 700, 2600, 0.3, 3); burst(t0 + 0.12, 0.3, 'bandpass', 1200, 3200, 0.15, 4); tone(t0 + 0.5, 0.12, 300, 120, 0.06); }
        else if (kind === 'squish') { burst(t0, 0.18, 'lowpass', 500, 260, 0.3); tone(t0, 0.2, 220, 90, 0.08); burst(t0 + 0.28, 0.16, 'lowpass', 450, 250, 0.22); }
        else if (kind === 'gulp') { [0, 0.28, 0.56].forEach((d) => { tone(t0 + d, 0.16, 320, 130, 0.12); burst(t0 + d, 0.12, 'lowpass', 600, 300, 0.12); }); tone(t0 + 0.9, 0.1, 500, 700, 0.04); }
        else if (kind === 'fizz') { for (let k = 0; k < 14; k++) burst(t0 + k * 0.035 + Math.random() * 0.02, 0.025, 'highpass', 5000, 5000, 0.08); burst(t0 + 0.5, 0.3, 'bandpass', 900, 2000, 0.2, 5); }
        else if (kind === 'sip') { burst(t0, 0.3, 'bandpass', 900, 2000, 0.22, 5); burst(t0 + 0.32, 0.1, 'bandpass', 600, 400, 0.12, 3); }
        else if (kind === 'pour') { burst(t0, 1.1, 'lowpass', 1400, 900, 0.18); burst(t0 + 0.1, 0.9, 'bandpass', 2400, 1600, 0.05, 2); }
        else if (kind === 'shake') { [0, 0.09, 0.18].forEach((d) => burst(t0 + d, 0.06, 'highpass', 3000, 3000, 0.18)); }
        else if (kind === 'fridge') { tone(t0, 0.25, 1320, 1320, 0.05, 'triangle'); tone(t0 + 0.25, 0.4, 1760, 1760, 0.05, 'triangle'); }
      } catch (e) {}
    };
    const mkSay = (vi, en, ok) => { this.mk.msg = this.L(vi, en); this.mk.msgOk = !!ok; };
    this.openTycoon = (opts) => {
      const VIS = opts && opts.visit && (/^[a-z0-9]{10}$/.test(String(opts.visit.id || '')) || /^bot[01]$/.test(String(opts.visit.id || ''))) ? opts.visit : null;
      const app = this; try { app.ensureAudio(); app.sfx('uiOpen'); } catch (e) {}
      if (document.getElementById('capy-ty')) return;
      const L = (vi, en) => app.L(vi, en);
      const SKEY = 'capyDuKy.tycoon';
      const ITEMS = [
        { id: 'm1', vi: 'Máy Trà Sữa', en: 'Milk Tea Machine', price: 0, kind: 'mac', x: -10.5, col: '#ffb3cf', tea: '#e8c8a8', val: 5, sec: 2.2 },
        { id: 'm2', vi: 'Máy Khoai Môn', en: 'Taro Machine', price: 50, kind: 'mac', x: -7.5, col: '#c9a2ff', tea: '#c9a2ff', val: 8, sec: 2.4 },
        { id: 'gate', vi: 'Cổng Topping x2', en: 'Topping Gate x2', price: 150, kind: 'gate' },
        { id: 'm3', vi: 'Máy Xoài', en: 'Mango Machine', price: 300, kind: 'mac', x: -4.5, col: '#ffd36e', tea: '#ffd36e', val: 12, sec: 2.6 },
        { id: 'cash', vi: 'Capy Thu Ngân', en: 'Capy Cashier', price: 500, kind: 'cashier', bonus: 0.15 },
        { id: 'tables', vi: 'Bàn ghế khách', en: 'Guest Tables', price: 700, kind: 'tables', bonus: 0.1 },
        { id: 'm4', vi: 'Máy Đường Đen', en: 'Brown Sugar Machine', price: 1200, kind: 'mac', x: -1.5, col: '#b07a4a', tea: '#b88a5c', val: 18, sec: 2.8 },
        { id: 'fast', vi: 'Băng chuyền nhanh', en: 'Fast Conveyor', price: 2000, kind: 'fast' },
        { id: 'm5', vi: 'Máy Matcha', en: 'Matcha Machine', price: 3500, kind: 'mac', x: 4.5, col: '#9ad27a', tea: '#b5e08f', val: 45, sec: 3 },
        { id: 'deco', vi: 'Vườn hoa', en: 'Flower Garden', price: 5000, kind: 'deco', bonus: 0.1 },
        { id: 'm6', vi: 'Máy Cầu Vồng', en: 'Rainbow Machine', price: 8000, kind: 'mac', x: 7.5, col: '#ff9bb8', tea: 'rainbow', val: 90, sec: 3.2 },
        { id: 'sign', vi: 'Bảng hiệu sao', en: 'Star Sign', price: 12000, kind: 'sign', bonus: 0.2 }
      ];
      const SPOTS = [[-10.5, 1.5], [-6, 1.5], [-1.5, 1.5], [-10.5, 6.5], [-6, 6.5], [-1.5, 6.5]];
      const SHIRTS = [
        { id: 'plain', vi: 'Áo thường', en: 'Plain Tee', price: 1000, x: 1.5 },
        { id: 'pink', vi: 'Áo hồng', en: 'Pink Tee', price: 5000, x: 2 },
        { id: 'dots', vi: 'Áo đốm', en: 'Polka Dot Tee', price: 15000, x: 2.5 },
        { id: 'flower', vi: 'Áo hoa', en: 'Flower Shirt', price: 40000, x: 3 },
        { id: 'stripe', vi: 'Áo sọc kẹo', en: 'Candy Stripe Tee', price: 100000, x: 4 },
        { id: 'rainbow', vi: 'Áo cầu vồng', en: 'Rainbow Tee', price: 250000, x: 5 }
      ];
      const PATS = {};
      const drawPat = (key) => {
        if (PATS[key]) return PATS[key];
        const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d');
        const fill = (col) => { g.fillStyle = col; g.fillRect(0, 0, 64, 64); };
        const dot = (x, y, r, col) => { g.fillStyle = col; g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill(); };
        if (key === 'plain') { fill('#8fd0ff'); g.fillStyle = '#6fb6ea'; g.fillRect(0, 0, 64, 6); }
        else if (key === 'pink') { fill('#ff9bb8'); g.fillStyle = '#ffc6d6'; g.fillRect(0, 0, 64, 6); dot(32, 34, 7, '#ff6b8a'); dot(27, 30, 4, '#ff6b8a'); dot(37, 30, 4, '#ff6b8a'); }
        else if (key === 'dots') { fill('#ffffff'); for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) dot(8 + x * 16 + (y % 2) * 8, 8 + y * 16, 4.5, ['#ff6b8a', '#5fb8e8', '#ffd36e', '#7ed08a'][(x + y) % 4]); }
        else if (key === 'flower') { fill('#3cc3b5'); const fl = (x, y, col) => { for (let k = 0; k < 5; k++) { const a = k * 1.2566; dot(x + Math.cos(a) * 5, y + Math.sin(a) * 5, 3.6, col); } dot(x, y, 2.6, '#ffe14a'); };
          fl(14, 14, '#ff9bb8'); fl(46, 20, '#ffffff'); fl(28, 44, '#ff6b8a'); fl(54, 52, '#ffd36e'); fl(6, 50, '#ffffff'); g.fillStyle = '#2b8f66'; g.fillRect(30, 18, 8, 3); g.fillRect(40, 40, 8, 3); }
        else if (key === 'stripe') { fill('#ffffff'); g.fillStyle = '#ff5a7a'; for (let i = 0; i < 64; i += 16) g.fillRect(i, 0, 8, 64); }
        else if (key === 'rainbow') { ['#ff6b8a', '#ffad42', '#ffe14a', '#7ed08a', '#5fb8e8', '#b48cff'].forEach((col, i) => { g.fillStyle = col; g.fillRect(0, Math.floor(i * 64 / 6), 64, 11); }); }
        else if (key === 'star') { fill('#3b4f9a'); const st = (x, y) => { g.fillStyle = '#ffe14a'; g.beginPath(); for (let k = 0; k < 10; k++) { const r = k % 2 ? 2.5 : 6, a = k * Math.PI / 5 - Math.PI / 2; g.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); } g.fill(); }; st(16, 16); st(48, 28); st(24, 48); st(54, 56); }
        PATS[key] = c; return c;
      };
      let sv = { cash: 0, vault: 0, owned: [], reb: 0, shirts: [], wear: '' };
      try { const o = JSON.parse(window.localStorage.getItem(SKEY) || 'null'); if (o && typeof o === 'object') sv = Object.assign(sv, o); } catch (e) {}
      if (!Array.isArray(sv.owned)) sv.owned = []; if (!Array.isArray(sv.shirts)) sv.shirts = [];
      const own = sv;
      // computer players: 2 bots with their own shops, kept on this device and simulated while you are away
      const BKEY = 'capyDuKy.tyBots';
      const BOTN = ['Bông', 'Mochi', 'Đậu Đỏ', 'Sữa Chua', 'Bánh Bao', 'Kẹo Dẻo', 'Trà Đá', 'Xíu Mại', 'Su Kem', 'Bơ Sữa'];
      let botRecs = []; try { botRecs = JSON.parse(window.localStorage.getItem(BKEY) || '[]') || []; } catch (e) {}
      if (!Array.isArray(botRecs) || botRecs.length !== 2) { const pool = BOTN.slice(); botRecs = [0, 1].map(() => { const n = pool.splice(Math.floor(Math.random() * pool.length), 1)[0]; const k = 1 + Math.floor(Math.random() * 4); return { n, reb: 0, owned: ITEMS.slice(0, k).map((x) => x.id), cash: Math.floor(Math.random() * 200), vault: 0, total: 0, t: Date.now(), ct: 0, sk: ['plain', 'pink', 'dots', 'flower', 'stripe', 'star'][Math.floor(Math.random() * 6)] }; }); }
      botRecs.forEach((r) => { r.n = String(r.n || 'Capy').slice(0, 12); r.shirts = []; r.wear = ''; if (!Array.isArray(r.owned)) r.owned = []; ['cash', 'vault', 'total', 'reb', 'ct'].forEach((k) => { r[k] = Math.max(0, +r[k] || 0); }); if (!r.t) r.t = Date.now(); });
      const BASE = { m1: [5, 2.2, 1], m2: [8, 2.4, 1], m3: [12, 2.6, 1], m4: [18, 2.8, 1], m5: [45, 3, 0], m6: [90, 3.2, 0] }, BON = { cash: 0.15, tables: 0.1, deco: 0.1, sign: 0.2 };
      const botRate = (r) => { const has = (id) => r.owned.indexOf(id) >= 0; let v = 0, m = 1; Object.keys(BASE).forEach((id) => { if (has(id)) { const b = BASE[id]; v += b[0] * (b[2] && has('gate') ? 2 : 1) / b[1]; } }); Object.keys(BON).forEach((id) => { if (has(id)) m += BON[id]; }); return v * m * (1 + r.reb); };
      const botStep = (r) => { const nx = ITEMS.find((x) => r.owned.indexOf(x.id) < 0); if (nx) { if (r.cash >= nx.price) { r.cash -= nx.price; r.owned.push(nx.id); return true; } } else if (r.cash >= 20000 * (1 + r.reb)) { r.reb += 1; r.cash = 0; r.vault = 0; r.owned = ['m1']; return true; } return false; };
      const simBot = (r, secs) => { secs = Math.min(secs, 3 * 3600); if (!(secs > 0)) return; const step = Math.max(1, secs / 3000); for (let tt = 0; tt < secs; tt += step) { const inc = botRate(r) * step * 0.35; r.vault += inc; r.total += inc; r.ct += step; if (r.ct >= 35) { r.ct = 0; r.cash += Math.round(r.vault); r.vault = 0; } let g = 0; while (botStep(r) && g++ < 20); } r.vault = Math.round(r.vault); r.total = Math.round(r.total); r.cash = Math.round(r.cash); };
      const saveBots = () => { try { window.localStorage.setItem(BKEY, JSON.stringify(botRecs.map((r) => ({ n: r.n, reb: r.reb, owned: r.owned, cash: Math.round(r.cash), vault: Math.round(r.vault), total: Math.round(r.total), t: r.t, ct: r.ct, sk: r.sk })))); } catch (e) {} };
      const VBOT = VIS && /^bot[01]$/.test(VIS.id) ? +VIS.id.slice(3) : -1;
      botRecs.forEach((r) => { simBot(r, (Date.now() - r.t) / 1000); r.t = Date.now(); }); saveBots();
      if (VBOT >= 0) sv = botRecs[VBOT];
      else if (VIS) { const d = VIS.data || {}; sv = { cash: 0, vault: 0, reb: Math.max(0, Math.min(999, parseInt(d.reb, 10) || 0)), owned: (Array.isArray(d.owned) ? d.owned : []).filter((x) => typeof x === 'string').slice(0, 20), shirts: [], wear: '' }; }
      const THEMES = [
        { k: 'tea', vi: 'Trà Sữa', en: 'Milk Tea', sign: '🧋 CAPY TRÀ SỮA', aw: ['#ff7aa8', '#ffffff'], wall: '#ffe6f0', trim: '#ff9bb8', tile: '#f0bfce', gate: ['Cổng Topping x2', 'Topping Gate x2', 'x2 Topping'],
          m: [['Máy Trà Sữa', 'Milk Tea Machine', '#ffb3cf', '#e8c8a8'], ['Máy Khoai Môn', 'Taro Machine', '#c9a2ff', '#c9a2ff'], ['Máy Xoài', 'Mango Machine', '#ffd36e', '#ffd36e'], ['Máy Đường Đen', 'Brown Sugar Machine', '#b07a4a', '#b88a5c'], ['Máy Matcha', 'Matcha Machine', '#9ad27a', '#b5e08f'], ['Máy Cầu Vồng', 'Rainbow Machine', '#ff9bb8', 'rainbow']] },
        { k: 'burger', vi: 'Burger', en: 'Burger', sign: '🍔 CAPY BURGER', aw: ['#e8475a', '#ffd36e'], wall: '#fff0d6', trim: '#e8475a', tile: '#f7d9a0', gate: ['Cổng Phô Mai x2', 'Cheese Gate x2', 'x2 Phô Mai'],
          m: [['Burger Bò', 'Beef Burger', '#e8475a', '#6b3a22'], ['Burger Gà', 'Chicken Burger', '#ffad42', '#d9a066'], ['Burger Tôm', 'Shrimp Burger', '#ff9b7a', '#ff8a6a'], ['Burger Bò Kép', 'Double Beef', '#8b5a3c', '#4a2a18'], ['Burger Rau', 'Veggie Burger', '#7ed08a', '#4fae66'], ['Burger Cầu Vồng', 'Rainbow Burger', '#ff9bb8', 'rainbow']] },
        { k: 'ice', vi: 'Kem', en: 'Ice Cream', sign: '🍦 CAPY KEM', aw: ['#8fd0ff', '#ffffff'], wall: '#e6f6ff', trim: '#5fb8e8', tile: '#c4e6f7', gate: ['Cổng Cherry x2', 'Cherry Gate x2', 'x2 Cherry'],
          m: [['Kem Vani', 'Vanilla', '#fff3c4', '#fff6dc'], ['Kem Dâu', 'Strawberry', '#ff9bb8', '#ff9bb8'], ['Kem Socola', 'Chocolate', '#8b5a3c', '#7a4a2a'], ['Kem Matcha', 'Matcha', '#9ad27a', '#a8dc8a'], ['Kem Khoai Môn', 'Taro', '#c9a2ff', '#c9a2ff'], ['Kem Cầu Vồng', 'Rainbow', '#8fd0ff', 'rainbow']] },
        { k: 'donut', vi: 'Donut', en: 'Donut', sign: '🍩 CAPY DONUT', aw: ['#ff9bb8', '#c08050'], wall: '#fbe9dc', trim: '#c08050', tile: '#f5c6d4', gate: ['Cổng Cốm Màu x2', 'Sprinkle Gate x2', 'x2 Cốm Màu'],
          m: [['Donut Đường', 'Glazed Donut', '#fff3c4', '#fff6dc'], ['Donut Dâu', 'Strawberry Donut', '#ff9bb8', '#ff9bb8'], ['Donut Socola', 'Choco Donut', '#8b5a3c', '#6b3a22'], ['Donut Việt Quất', 'Blueberry Donut', '#8fa8ff', '#7d8ff0'], ['Donut Matcha', 'Matcha Donut', '#9ad27a', '#a8dc8a'], ['Donut Cầu Vồng', 'Rainbow Donut', '#b48cff', 'rainbow']] },
        { k: 'pizza', vi: 'Pizza', en: 'Pizza', sign: '🍕 CAPY PIZZA', aw: ['#4fae66', '#ffffff'], wall: '#fff3e0', trim: '#e8475a', tile: '#e8cfa6', gate: ['Cổng Xúc Xích x2', 'Pepperoni Gate x2', 'x2 Xúc Xích'],
          m: [['Pizza Phô Mai', 'Cheese Pizza', '#ffd36e', '#ffd36e'], ['Pizza Cà Chua', 'Tomato Pizza', '#e8475a', '#e8475a'], ['Pizza Rau Củ', 'Veggie Pizza', '#7ed08a', '#7ed08a'], ['Pizza Hải Sản', 'Seafood Pizza', '#ff9b7a', '#ff9b7a'], ['Pizza Nấm', 'Mushroom Pizza', '#c8a27a', '#c8a27a'], ['Pizza Cầu Vồng', 'Rainbow Pizza', '#ff9bb8', 'rainbow']] },
        { k: 'sushi', vi: 'Sushi', en: 'Sushi', sign: '🍣 CAPY SUSHI', aw: ['#e8475a', '#fff8ec'], wall: '#f3efe6', trim: '#3b2a52', tile: '#d6e6c4', gate: ['Cổng Trứng Cá x2', 'Roe Gate x2', 'x2 Trứng Cá'],
          m: [['Sushi Trứng', 'Egg Sushi', '#ffe14a', '#ffe14a'], ['Sushi Cá Hồi', 'Salmon Sushi', '#ff9b7a', '#ff9b7a'], ['Sushi Tôm', 'Shrimp Sushi', '#ffb3a0', '#ffb3a0'], ['Sushi Cá Ngừ', 'Tuna Sushi', '#e8475a', '#d93a50'], ['Sushi Lươn', 'Eel Sushi', '#8b5a3c', '#7a4a2a'], ['Sushi Cầu Vồng', 'Rainbow Sushi', '#5fb8e8', 'rainbow']] }
      ];
      const TH = THEMES[(sv.reb || 0) % THEMES.length], NEXT = THEMES[((sv.reb || 0) + 1) % THEMES.length];
      ['m1', 'm2', 'm3', 'm4', 'm5', 'm6'].forEach((id, k) => { const it = ITEMS.find((x) => x.id === id); const m = TH.m[k]; it.vi = m[0]; it.en = m[1]; it.col = m[2]; it.tea = m[3]; });
      { const gi = ITEMS.find((x) => x.id === 'gate'); gi.vi = TH.gate[0]; gi.en = TH.gate[1]; }
      const save = () => { try { window.localStorage.setItem(SKEY, JSON.stringify(own)); } catch (e) {} };
      const fmt = (n) => Math.floor(n).toLocaleString('vi-VN');
      const owns = (id) => sv.owned.indexOf(id) >= 0;
      const mult = () => { let b = 1; ITEMS.forEach((it) => { if (it.bonus && owns(it.id)) b += it.bonus; }); const sh = SHIRTS.find((x) => x.id === sv.wear && sv.shirts.indexOf(x.id) >= 0); return b * (1 + sv.reb) * (sh ? sh.x : 1); };

      const ov = document.createElement('div'); ov.id = 'capy-ty';
      ov.style.cssText = 'position:fixed;inset:0;z-index:99999;background:#bfe6ff;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none;font-family:"Trebuchet MS",sans-serif';
      const css = document.createElement('style');
      css.textContent = '#capy-ty .ty-c{background:#fff;border:3px solid #3b2a52;border-radius:12px;padding:3px 10px;font-weight:700;color:#3b2a52;font-size:18px;box-shadow:0 3px 0 #3b2a52;white-space:nowrap}' +
        '#capy-ty button.ty-c{cursor:pointer;font-family:inherit}#capy-ty .ty-hud{position:absolute;left:10px;top:10px;right:10px;display:flex;gap:8px;flex-wrap:wrap;align-items:center;pointer-events:none}#capy-ty .ty-hud button{pointer-events:auto}' +
        '#capy-ty .ty-joy{position:absolute;left:22px;bottom:22px;width:120px;height:120px;border-radius:50%;background:rgba(255,255,255,.45);border:3px solid rgba(59,42,82,.5);touch-action:none}' +
        '#capy-ty .ty-joy i{position:absolute;left:38px;top:38px;width:44px;height:44px;border-radius:50%;background:#fff;border:3px solid #3b2a52;pointer-events:none}' +
        '#capy-ty .ty-jump{position:absolute;right:24px;bottom:30px;width:92px;height:92px;border-radius:50%;background:#ffad42;border:4px solid #3b2a52;color:#3b2a52;font-weight:800;font-size:19px;box-shadow:0 5px 0 #3b2a52;touch-action:none;font-family:inherit}' +
        '#capy-ty .ty-toast{position:absolute;left:50%;bottom:26px;transform:translateX(-50%);background:#7ed08a;color:#fff;border-color:#2f6b3a;font-size:18px;transition:opacity .3s;pointer-events:none}' +
        '#capy-ty .ty-load{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:24px;font-weight:700;color:#3b2a52}' +
        '#capy-ty .ty-help{position:absolute;left:50%;top:58px;transform:translateX(-50%);font-size:15px;white-space:normal;text-align:center;max-width:86%;background:rgba(255,255,255,.85);pointer-events:none}';
      ov.appendChild(css);
      const hud = document.createElement('div'); hud.className = 'ty-hud';
      hud.innerHTML = '<button class="ty-c ty-back" type="button" style="background:#e8deff">' + L('← Quay lại', '← Back') + '</button>' +
        '<span class="ty-c ty-cash" style="font-size:22px;background:#fff6c9"></span><span class="ty-c ty-rate" style="background:#d9ffe0;color:#1f7a3a"></span>' +
        '<span class="ty-c ty-reb" style="background:#ffd1e6"></span><span class="ty-c ty-shx" style="background:#e0f2ff"></span><span style="flex:1"></span>' +
        '<span class="ty-c ty-ppl" style="background:#e8deff;display:none"></span><span class="ty-c ty-vis" style="background:#fff0c4;display:none"></span>' +
        '<button class="ty-c ty-home" type="button" style="background:#ffd36e;display:none">↩ ' + L('Về tiệm mình', 'My shop') + '</button>' +
        '<button class="ty-c ty-net" type="button" style="background:#d9ffe0">🌐 Online</button>' +
        '<button class="ty-c ty-wd" type="button" style="background:#c9f0ff">👕 ' + L('Tủ đồ', 'Wardrobe') + '</button>' +
        '<button class="ty-c ty-rbb" type="button" style="background:#ff7aa8;color:#fff;display:none">🌸 Rebirth</button>';
      ov.appendChild(hud);
      const help = document.createElement('div'); help.className = 'ty-c ty-help';
      help.textContent = L('Đi lên nút tròn để mua · Đứng lên ô vàng để thu tiền · Kéo màn hình để xoay nhìn', 'Step on round pads to buy · Stand on the gold pad to collect · Drag the screen to look around');
      ov.appendChild(help);
      const joy = document.createElement('div'); joy.className = 'ty-joy'; joy.innerHTML = '<i></i>'; ov.appendChild(joy);
      const jb = document.createElement('button'); jb.type = 'button'; jb.className = 'ty-jump'; jb.textContent = L('NHẢY', 'JUMP'); ov.appendChild(jb);
      const toast = document.createElement('div'); toast.className = 'ty-c ty-toast'; toast.style.opacity = '0'; ov.appendChild(toast);
      const load = document.createElement('div'); load.className = 'ty-load'; load.textContent = L('Đang mở tiệm trà sữa…', 'Opening the tea shop…'); ov.appendChild(load);
      document.body.appendChild(ov);
      const $ = (s) => ov.querySelector(s);
      let toastT = 0;
      const say = (t, bad) => { toast.textContent = t; toast.style.background = bad ? '#ff8fae' : '#7ed08a'; toast.style.borderColor = bad ? '#b03a5e' : '#2f6b3a'; toast.style.opacity = '1'; toastT = 2.2; };

      let alive = true, raf = 0, ren = null;
      const keys = {};
      const kd = (e) => { keys[e.key.toLowerCase()] = true; if (e.key === ' ' || e.key.indexOf('Arrow') === 0) e.preventDefault(); };
      const ku = (e) => { keys[e.key.toLowerCase()] = false; };
      window.addEventListener('keydown', kd); window.addEventListener('keyup', ku);
      let netClose = () => {};
      const close = (silent) => {
        if (!alive) return; try { netClose(); } catch (e) {} alive = false; save(); cancelAnimationFrame(raf);
        window.removeEventListener('keydown', kd); window.removeEventListener('keyup', ku); window.removeEventListener('resize', onRes);
        try { if (ren) { ren.dispose(); ren.forceContextLoss && ren.forceContextLoss(); } } catch (e) {}
        ov.remove(); if (silent !== true) { try { app.sfx('uiBack'); } catch (e) {} }
      };
      $('.ty-back').onclick = () => close();
      let onRes = () => {};
      const start = () => { if (!alive) return; try { build(); } catch (e) { load.textContent = L('Không mở được game 3D 😢', 'Could not start the 3D game 😢'); console.error(e); } };
      if (window.THREE) start();
      else {
        const sc = document.createElement('script'); sc.src = threeUrl;
        sc.onload = start; sc.onerror = () => { load.textContent = L('Không tải được 3D, kiểm tra mạng nhé', 'Could not load 3D, check your connection'); };
        document.head.appendChild(sc);
      }

      function build() {
        const T = window.THREE;
        const W = () => ov.clientWidth || window.innerWidth, H = () => ov.clientHeight || window.innerHeight;
        ren = new T.WebGLRenderer({ antialias: true });
        ren.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2)); ren.setSize(W(), H(), false); ren.shadowMap.enabled = true;
        const NEWCM = parseInt(T.REVISION, 10) >= 152;
        ren.domElement.style.cssText = 'position:absolute;left:0;top:0;width:100%;height:100%;display:block';
        ov.insertBefore(ren.domElement, css.nextSibling); load.remove();
        const s = new T.Scene(); s.background = new T.Color('#bfe6ff'); s.fog = new T.Fog('#d8f0ff', 60, 140);
        const cam = new T.PerspectiveCamera(50, W() / H(), 0.1, 300);
        let sw = 0, sh = 0; onRes = () => { const w = W(), h = H(); if (!w || !h) return; sw = w; sh = h; ren.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); if (typeof fitCam === 'function') fitCam(); };
        window.addEventListener('resize', onRes);
        s.add(new T.HemisphereLight('#ffffff', '#d9c4cf', NEWCM ? 0.75 : 0.6));
        const sun = new T.DirectionalLight('#fff4e0', NEWCM ? 0.8 : 0.55); sun.position.set(-15, 30, 20); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
        Object.assign(sun.shadow.camera, { left: -22, right: 22, top: 22, bottom: -22 }); s.add(sun);
        const mats = {};
        const M = (c) => mats[c] || (mats[c] = new T.MeshLambertMaterial({ color: c }));
        const box = (w, h, d, c, x, y, z, p) => { const m = new T.Mesh(new T.BoxGeometry(w, h, d), M(c)); m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; (p || s).add(m); return m; };
        const cyl = (rt, rb, h, c, x, y, z, p) => { const m = new T.Mesh(new T.CylinderGeometry(rt, rb, h, 18), M(c)); m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; (p || s).add(m); return m; };
        const tex = (cv) => { const t = new T.CanvasTexture(cv); if (NEWCM && T.SRGBColorSpace) t.colorSpace = T.SRGBColorSpace; return t; };
        const label = (txt, x, y, z, bg, fg, sc, p) => {
          const c = document.createElement('canvas'); c.width = 1024; c.height = 256; const g = c.getContext('2d'); g.scale(2, 2);
          const sp = new T.Sprite(new T.SpriteMaterial({ map: tex(c), depthTest: false, transparent: true }));
          const LS = W() / H() < 1 ? 1.35 : 1; sp.renderOrder = 9; sp.position.set(x, y, z); sp.scale.set(5 * (sc || 1) * LS, 1.25 * (sc || 1) * LS, 1); (p || s).add(sp);
          sp.userData.set = (t2, b2, f2) => { g.clearRect(0, 0, 512, 128); g.fillStyle = b2 || bg; g.strokeStyle = '#3b2a52'; g.lineWidth = 10; g.beginPath();
            if (g.roundRect) g.roundRect(6, 6, 500, 116, 30); else g.rect(6, 6, 500, 116); g.fill(); g.stroke();
            g.fillStyle = f2 || fg; g.font = 'bold 50px Trebuchet MS, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t2, 256, 66); sp.material.map.needsUpdate = true; };
          sp.userData.set(txt); return sp;
        };
        // world
        const gr = new T.Mesh(new T.PlaneGeometry(400, 400), M('#9fe0a8')); gr.rotation.x = -Math.PI / 2; gr.receiveShadow = true; s.add(gr);
        box(30, 0.3, 26, '#ead6c2', 0, 0.15, 0);
        for (let i = 0; i < 15; i++) for (let j = 0; j < 13; j++) if ((i + j) % 2) box(2, 0.04, 2, TH.tile, -14 + i * 2, 0.34, -12 + j * 2);
        for (let i = -15; i <= 15; i += 1.5) { box(0.4, 1, 0.4, '#ffffff', i, 0.8, -13); if (i < 10 || i > 14.9) box(0.4, 1, 0.4, '#ffffff', i, 0.8, 13); }
        box(0.6, 3.2, 0.6, '#ff9bb8', 9.9, 1.6, 13); box(0.6, 3.2, 0.6, '#ff9bb8', 15, 1.6, 13); box(5.7, 0.6, 0.7, '#ff7aa8', 12.45, 3.3, 13);
        label(L('🧋 Lối vào', '🧋 Entrance'), 12.45, 4.4, 13, '#ffffff', '#d9467a', 0.6);
        for (let j = -13; j <= 13; j += 1.5) { box(0.4, 1, 0.4, '#ffffff', -15, 0.8, j); box(0.4, 1, 0.4, '#ffffff', 15, 0.8, j); }
        box(30, 0.2, 0.2, '#ff9bb8', 0, 1.2, -13); box(25, 0.2, 0.2, '#ff9bb8', -2.5, 1.2, 13); box(0.2, 0.2, 26, '#ff9bb8', -15, 1.2, 0); box(0.2, 0.2, 26, '#ff9bb8', 15, 1.2, 0);
        box(24, 6, 0.6, TH.wall, -1, 3, -11); box(24, 0.6, 0.8, TH.trim, -1, 6.2, -11);
        for (let i = 0; i < 12; i++) box(2, 0.8, 1.6, i % 2 ? TH.aw[1] : TH.aw[0], -12 + i * 2 + 1, 6.8, -10.4).rotation.x = 0.35;
        label(TH.sign, -1, 8.6, -10.6, '#fff6c9', '#d9467a', 1.6);
        const CY = 1.2, X0 = -12, X1 = 10, GX = 1.5;
        box(X1 - X0, 0.6, 2, '#5a5f73', (X0 + X1) / 2, CY - 0.3, -5.5);
        const slats = []; for (let i = 0; i < 22; i++) slats.push(box(0.9, 0.08, 2.05, i % 2 ? '#3d4150' : '#6c7186', X0 + 0.5 + i, CY + 0.02, -5.5));
        box(X1 - X0, 0.3, 0.2, '#ffd36e', (X0 + X1) / 2, CY + 0.2, -6.55); box(X1 - X0, 0.3, 0.2, '#ffd36e', (X0 + X1) / 2, CY + 0.2, -4.45);
        for (let i = X0 + 1; i <= X1; i += 3) { box(0.3, CY - 0.6, 0.3, '#5a5f73', i, (CY - 0.6) / 2, -6.3); box(0.3, CY - 0.6, 0.3, '#5a5f73', i, (CY - 0.6) / 2, -4.7); }
        // counter
        box(4, 2, 4.5, '#ff9bb8', 12, 1, -5.5); box(4.4, 0.3, 4.9, '#ffffff', 12, 2.1, -5.5); box(2, 0.4, 1.2, '#3b2a52', 12, 2.45, -4.6);
        label(L('QUẦY BÁN', 'COUNTER'), 12, 4.3, -5.5, '#fff6c9', '#d9467a', 0.8);
        // collect pad
        const CP = { x: 7, z: 0.5 };
        cyl(1.4, 1.4, 0.25, '#ffd23f', CP.x, 0.45, CP.z); cyl(1.1, 1.1, 0.1, '#fff3b0', CP.x, 0.6, CP.z);
        const vaultLbl = label('', CP.x, 2.7, CP.z, '#fff6c9', '#b07800', 1);
        // capy builder
        const shirtMats = {};
        const shirtMat = (k) => shirtMats[k] || (shirtMats[k] = (() => { const tx = tex(drawPat(k)); tx.magFilter = T.NearestFilter; return new T.MeshLambertMaterial({ map: tx }); })());
        const addShirt = (g, k) => { const m = new T.Mesh(new T.BoxGeometry(1.72, 1.0, 1.7), shirtMat(k)); m.position.set(0, 1.0, 0.12); m.castShadow = true; g.add(m); return m; };
        const capy = (body, hat, apron, shirt) => {
          const g = new T.Group(); const add = (w, h, d, c, X, Y, Z) => { const m = new T.Mesh(new T.BoxGeometry(w, h, d), M(c)); m.position.set(X, Y, Z); m.castShadow = true; g.add(m); };
          add(1.6, 1.1, 2, body, 0, 0.95, 0); add(1.3, 1.1, 1.2, body, 0, 1.6, 1.1); add(0.9, 0.6, 0.5, '#e8b48a', 0, 1.4, 1.75);
          add(0.18, 0.18, 0.05, '#2b2340', -0.35, 1.85, 1.71); add(0.18, 0.18, 0.05, '#2b2340', 0.35, 1.85, 1.71);
          add(0.25, 0.25, 0.25, '#7a4a2a', -0.45, 2.25, 0.9); add(0.25, 0.25, 0.25, '#7a4a2a', 0.45, 2.25, 0.9);
          add(0.2, 0.1, 0.05, '#ff8fae', -0.5, 1.6, 1.73); add(0.2, 0.1, 0.05, '#ff8fae', 0.5, 1.6, 1.73);
          [[-0.5, 0.2, 0.6], [0.5, 0.2, 0.6], [-0.5, 0.2, -0.6], [0.5, 0.2, -0.6]].forEach((l) => add(0.4, 0.5, 0.4, '#7a4a2a', l[0], l[1], l[2]));
          if (apron) { add(1.62, 0.8, 0.3, apron, 0, 0.95, 1.0); g.userData.apron = g.children[g.children.length - 1]; }
          if (shirt) g.userData.shirt = addShirt(g, shirt);
          if (hat) { add(1.35, 0.35, 1.25, hat, 0, 2.3, 1.05); add(1.35, 0.12, 0.5, hat, 0, 2.15, 1.8); }
          s.add(g); return g;
        };
        const pl = capy('#c98a5a', '#ff5a7a', '#ffffff'); pl.position.set(-4, 0.3, 4); pl.rotation.y = 0;
        const wearShirt = () => { if (pl.userData.shirt) { pl.remove(pl.userData.shirt); pl.userData.shirt = null; } const k = own.shirts.indexOf(own.wear) >= 0 ? own.wear : ''; if (pl.userData.apron) pl.userData.apron.visible = !k; if (k) pl.userData.shirt = addShirt(pl, k); };
        wearShirt();
        let vy = 0, onG = true;
        // customers: walk in through the entrance, queue, buy, walk out
        const QS = [[12.5, -1.4], [12.5, 1.4], [12.5, 4.2]];
        const BODY = ['#d9a066', '#c08050', '#a8744a', '#c98a5a', '#b88a5c', '#e0b080'], HATS = ['#5fb8e8', '#ffd36e', '#b48cff', '#7ed08a', '#ff9bb8', '#ffad42', null];
        const queue = [], walkers = []; let spawnT = 0;
        const newCust = (instant) => {
          const pick = (a) => a[Math.floor(Math.random() * a.length)]; const r = Math.random();
          const SK = ['plain', 'pink', 'dots', 'flower', 'stripe', 'rainbow', 'star'];
          const hat = r < 0.25 ? null : r < 0.45 ? pick(HATS.filter(Boolean)) : r < 0.7 ? null : pick(HATS);
          const shirt = r < 0.45 ? null : pick(SK);
          const g = capy(pick(BODY), hat, null, shirt);
          const c = { g, path: [], hop: 0, ph: Math.random() * 6 };
          const slot = QS[queue.length];
          if (instant) { g.position.set(slot[0], 0.3, slot[1]); g.rotation.y = Math.PI; }
          else { g.position.set(10.8, 0.3, 22); c.path = [[10.8, 11.5], [10.8, slot[1]], [slot[0], slot[1]]]; }
          queue.push(c); return c;
        };
        for (let i = 0; i < 3; i++) newCust(true);
        const reQueue = () => queue.forEach((c, i) => { const sl = QS[i]; const lp = c.path.length ? c.path[c.path.length - 1] : [c.g.position.x, c.g.position.z]; if (lp[0] !== sl[0] || lp[1] !== sl[1]) { if (c.path.length > 1) c.path[c.path.length - 1] = sl; else c.path = [sl]; } });
        const serve = () => {
          const c = queue[0]; if (!c || c.path.length) return;
          queue.shift();
          const cupG = new T.Group(); food(ITEMS.find((x) => x.kind === 'mac' && owns(x.id) && x.tea !== 'rainbow') || ITEMS[0], cupG); cupG.scale.set(0.65, 0.65, 0.65);
          cupG.position.set(0, 1.0, 2.15); c.g.add(cupG);
          const h = emoSprite('❤️', c.g); h.position.set(0, 3.3, 0.8); h.scale.set(1.1, 1.1, 1); c.heart = h; c.hop = 0.35; c.wait = 0.6;
          c.path = [[14.3, -1.4], [14.3, 11.5], [12.5, 14], [12.5, 24]]; c.leaving = true; walkers.push(c);
          reQueue();
        };
        const stepCust = (c, dt, now) => {
          if (c.wait > 0) { c.wait -= dt; } else if (c.path.length) {
            const tg = c.path[0], dx = tg[0] - c.g.position.x, dz = tg[1] - c.g.position.z, d = Math.hypot(dx, dz), sp = 3.6 * dt;
            if (d <= sp) { c.g.position.x = tg[0]; c.g.position.z = tg[1]; c.path.shift(); if (!c.path.length && !c.leaving) c.g.rotation.y = Math.PI; }
            else { c.g.position.x += dx / d * sp; c.g.position.z += dz / d * sp; c.g.rotation.y = Math.atan2(dx, dz); }
          }
          if (c.hop > 0) { c.hop -= dt; c.g.position.y = 0.3 + Math.sin((0.35 - Math.max(0, c.hop)) / 0.35 * Math.PI) * 0.8; }
          else c.g.position.y = 0.3 + (c.path.length && !(c.wait > 0) ? Math.abs(Math.sin(now / 110 + c.ph)) * 0.18 : Math.abs(Math.sin(now / 400 + c.ph)) * 0.05);
          if (c.heart) c.heart.position.y = 3.3 + Math.sin(now / 200) * 0.15;
        };
        // trees & clouds
        [[-20, -6], [20, -14], [-22, 10], [22, 8], [18, -22], [-18, 20]].forEach((p) => { cyl(0.4, 0.5, 2.5, '#8b5a3c', p[0], 1.25, p[1]); box(3, 3, 3, '#7ed08a', p[0], 3.8, p[1]); box(2, 2, 2, '#ffb3cf', p[0] + 0.5, 5.5, p[1]); });
        [[-10, 20, -30], [12, 22, -35], [30, 18, -20], [-30, 19, -15]].forEach((c) => { box(6, 1.6, 3, '#ffffff', c[0], c[1], c[2]); box(3, 1.4, 2.6, '#ffffff', c[0] + 2.5, c[1] + 1, c[2]); });

        // owned objects
        const built = {}; const macs = [];
        let cashier = null;
        const buildItem = (it, fresh) => {
          const g = new T.Group(); s.add(g); built[it.id] = g;
          if (it.kind === 'mac') {
            const x = it.x;
            box(2.4, 3, 2.2, it.col === 'rainbow' ? '#ff9bb8' : it.col, x, CY + 2.5, -8.2, g); box(2.4, 0.4, 2.6, '#ffffff', x, CY + 4.1, -8.1, g);
            cyl(0.7, 0.7, 1.2, '#ffffff', x, CY + 4.9, -8.2, g); cyl(0.55, 0.55, 0.9, it.tea === 'rainbow' ? '#ffd36e' : it.col, x, CY + 4.95, -8.2, g);
            box(0.6, 0.7, 1.4, '#3b2a52', x, CY + 1.3, -7, g); box(1.4, 0.5, 0.1, '#ffffff', x, CY + 2.9, -7.05, g);
            if (it.tea === 'rainbow') ['#ff6b8a', '#ffad42', '#ffe14a', '#7ed08a', '#5fb8e8', '#b48cff'].forEach((c, k) => box(2.42, 0.3, 0.1, c, x, CY + 1.4 + k * 0.32, -7.08, g));
            label(L(it.vi, it.en), x, CY + 6.3, -8.2, '#ffffff', '#3b2a52', 0.6, g);
            macs.push({ it, t: Math.random() * it.sec });
          } else if (it.kind === 'gate') {
            box(0.5, 3.4, 0.5, '#7ed08a', GX, CY + 1.6, -7, g); box(0.5, 3.4, 0.5, '#7ed08a', GX, CY + 1.6, -4, g); box(0.6, 0.5, 3.6, '#7ed08a', GX, CY + 3.3, -5.5, g);
            const gl = new T.Mesh(new T.BoxGeometry(0.15, 2.8, 2.6), new T.MeshBasicMaterial({ color: '#b7ffcb', transparent: true, opacity: 0.45 })); gl.position.set(GX, CY + 1.5, -5.5); g.add(gl);
            label(TH.gate[2], GX, CY + 4.4, -5.5, '#d9ffe0', '#1f7a3a', 0.7, g);
          } else if (it.kind === 'cashier') {
            cashier = capy('#b07a4a', '#7ed08a', '#ff9bb8'); cashier.position.set(12, 0.3, -9); cashier.rotation.y = 0; g.add(cashier);
          } else if (it.kind === 'tables') {
            [[4, 9.5], [8, 9.5]].forEach((p) => {
              cyl(1, 1, 0.15, '#ffffff', p[0], 1.4, p[1], g); cyl(0.15, 0.15, 1.2, '#ffffff', p[0], 0.8, p[1], g); cyl(0.1, 0.1, 2.2, '#ffffff', p[0], 2.4, p[1], g);
              const u = new T.Mesh(new T.ConeGeometry(1.3, 0.6, 8), M('#ff9bb8')); u.position.set(p[0], 3.6, p[1]); u.castShadow = true; g.add(u);
              box(0.7, 0.6, 0.7, '#ffd36e', p[0] + 1.4, 0.65, p[1], g); box(0.7, 0.6, 0.7, '#ffd36e', p[0] - 1.4, 0.65, p[1], g);
            });
          } else if (it.kind === 'fast') {
            box(X1 - X0, 0.12, 0.25, '#ff5a7a', (X0 + X1) / 2, CY + 0.42, -6.55, g); box(X1 - X0, 0.12, 0.25, '#ff5a7a', (X0 + X1) / 2, CY + 0.42, -4.45, g);
            label('⚡ x1.5', -12.5, CY + 2.4, -5.5, '#fff6c9', '#e8a000', 0.5, g);
          } else if (it.kind === 'deco') {
            const fc = ['#ff6b8a', '#ffd36e', '#b48cff', '#ffffff', '#5fb8e8'];
            for (let i = 0; i < 22; i++) { const x = -14 + i * 1.1; box(0.5, 0.5, 0.5, fc[i % 5], x, 0.7, 12.2, g); box(0.15, 0.4, 0.15, '#4fae66', x, 0.35, 12.2, g); }
            for (let j = 0; j < 9; j++) { const z = -2 + j * 1.6; box(0.5, 0.5, 0.5, fc[j % 5], -14.2, 0.7, z, g); box(0.5, 0.5, 0.5, fc[(j + 2) % 5], 14.2, 0.7, z, g); }
            [[-14, 12], [14, 12], [-14, -3], [14, -3]].forEach((p) => { cyl(0.12, 0.12, 3.5, '#ffffff', p[0], 1.9, p[1], g); const b = new T.Mesh(new T.SphereGeometry(0.45, 12, 12), new T.MeshBasicMaterial({ color: '#fff3b0' })); b.position.set(p[0], 3.8, p[1]); g.add(b); });
          } else if (it.kind === 'sign') {
            const st = new T.Group(); g.add(st); st.position.set(-1, 11, -10.8);
            for (let k = 0; k < 5; k++) { const a = k * Math.PI * 2 / 5 + Math.PI / 2; box(0.9, 0.9, 0.4, '#ffe14a', Math.cos(a) * 1.4, Math.sin(a) * 1.4, 0, st); }
            box(1.6, 1.6, 0.5, '#ffd23f', 0, 0, 0, st); g.userData.spin = st;
          }
          if (fresh) { g.scale.set(0.01, 0.01, 0.01); g.userData.grow = 0; }
        };
        ITEMS.forEach((it) => { if (owns(it.id)) buildItem(it, false); });

        // pads
        let pads = [];
        const clearPads = () => { pads.forEach((p) => { s.remove(p.g); }); pads = []; };
        const makePads = () => {
          clearPads(); if (VIS && VBOT < 0) return;
          const next = ITEMS.filter((it) => !owns(it.id)).slice(0, 3);
          next.forEach((it) => {
            const idx = ITEMS.indexOf(it), sp = SPOTS[idx % SPOTS.length];
            const g = new T.Group(); g.position.set(sp[0], 0, sp[1]); s.add(g);
            const ok = sv.cash >= it.price;
            const ring = cyl(1.2, 1.2, 0.25, ok ? '#7ed08a' : '#ffad42', 0, 0.45, 0, g); cyl(0.95, 0.95, 0.1, '#ffffff', 0, 0.6, 0, g);
            const glow = new T.Mesh(new T.CylinderGeometry(1.25, 1.25, 2.6, 18, 1, true), new T.MeshBasicMaterial({ color: ok ? '#7ed08a' : '#ffad42', transparent: true, opacity: 0.18, side: T.DoubleSide, depthWrite: false })); glow.position.y = 1.6; g.add(glow);
            label(L(it.vi, it.en), 0, 2.9, 0, '#ffffff', '#3b2a52', 0.75, g);
            const pl2 = label(it.price ? '🪙 ' + fmt(it.price) : L('MIỄN PHÍ', 'FREE'), 0, 2.05, 0, ok ? '#d9ffe0' : '#fff0dc', ok ? '#1f7a3a' : '#b06000', 0.55, g);
            pads.push({ it, g, ring, glow, pl2, ok, x: sp[0], z: sp[1], cool: 0 });
          });
        };
        const refreshPads = () => { pads.forEach((p) => { const ok = sv.cash >= p.it.price; if (ok !== p.ok) { p.ok = ok; p.ring.material = M(ok ? '#7ed08a' : '#ffad42'); p.glow.material.color.set(ok ? '#7ed08a' : '#ffad42'); p.pl2.userData.set(p.it.price ? '🪙 ' + fmt(p.it.price) : L('MIỄN PHÍ', 'FREE'), ok ? '#d9ffe0' : '#fff0dc', ok ? '#1f7a3a' : '#b06000'); } }); };
        makePads();

        const rate = () => { let r = 0; macs.forEach((m) => { r += m.it.val * (owns('gate') && m.it.x < GX ? 2 : 1) / m.it.sec; }); return r * mult(); };
        const hudUp = () => {
          $('.ty-cash').textContent = '🪙 ' + fmt(own.cash);
          $('.ty-rate').textContent = '+' + fmt(rate()) + L(' xu/giây', ' coins/s');
          const shx = $('.ty-shx'); const shw = SHIRTS.find((x) => x.id === sv.wear && sv.shirts.indexOf(x.id) >= 0); shx.textContent = shw ? '👕 x' + shw.x : ''; shx.style.display = shw ? '' : 'none';
          const rb = $('.ty-reb'); rb.textContent = '🌸 x' + (1 + sv.reb); rb.style.display = sv.reb ? '' : 'none';
          const all = ITEMS.every((it) => owns(it.id)); const rbb = $('.ty-rbb');
          rbb.style.display = all && !VIS ? '' : 'none'; rbb.textContent = '🌸 Rebirth → ' + NEXT.sign.split(' ')[0] + ' ' + L(NEXT.vi, NEXT.en) + ' (🪙 ' + fmt(rebCost()) + ')';
          vaultLbl.visible = !VIS || VBOT >= 0; const vtxt = L('Két: ', 'Safe: ') + fmt(sv.vault) + ' 🪙'; if (vaultLbl.userData.txt !== vtxt) { vaultLbl.userData.txt = vtxt; vaultLbl.userData.set(vtxt); }
        };
        // wardrobe
        const wdp = document.createElement('div');
        wdp.style.cssText = 'position:absolute;inset:0;display:none;align-items:center;justify-content:center;background:rgba(59,42,82,.35);z-index:5;touch-action:auto';
        ov.appendChild(wdp);
        const wdRender = () => {
          const rows = SHIRTS.map((sh) => {
            const has = sv.shirts.indexOf(sh.id) >= 0, on = sv.wear === sh.id && has;
            const btn = on ? '<button type="button" data-off="1" style="background:#ffd1e6">' + L('Cởi ra', 'Take off') + '</button>'
              : has ? '<button type="button" data-wear="' + sh.id + '" style="background:#a6e8b0">' + L('Mặc', 'Wear') + '</button>'
              : '<button type="button" data-buy="' + sh.id + '" style="background:' + (sv.cash >= sh.price ? '#ffd36e' : '#e6e0ee') + '">🪙 ' + fmt(sh.price) + '</button>';
            return '<div style="display:flex;align-items:center;gap:10px;padding:6px 8px;border:3px solid #3b2a52;border-radius:12px;background:' + (on ? '#e9fff0' : '#fff') + '">' +
              '<span style="width:44px;height:44px;flex:none;border:3px solid #3b2a52;border-radius:8px;background:url(' + drawPat(sh.id).toDataURL() + ') center/cover;image-rendering:pixelated"></span>' +
              '<span style="flex:1;display:flex;flex-direction:column"><b style="font-size:17px">' + L(sh.vi, sh.en) + (on ? ' ✓' : '') + '</b><span style="color:#1f7a3a;font-weight:700">' + L('Xu x', 'Coins x') + sh.x + '</span></span>' + btn + '</div>';
          }).join('');
          wdp.innerHTML = '<div style="width:min(420px,92%);max-height:86%;overflow:auto;background:#fff8ec;border:4px solid #3b2a52;border-radius:16px;padding:12px;display:flex;flex-direction:column;gap:8px;color:#3b2a52;box-shadow:0 6px 0 #3b2a52">' +
            '<div style="display:flex;align-items:center;gap:8px"><b style="font-size:22px;flex:1">👕 ' + L('Tủ đồ của Capy', 'Capy Wardrobe') + '</b><span style="font-weight:700">🪙 ' + fmt(sv.cash) + '</span></div>' +
            '<div style="font-size:14px">' + L('Mặc áo để nhân xu khi bán trà sữa. Chỉ mặc được 1 áo.', 'Wear a shirt to multiply coins from sales. One shirt at a time.') + '</div>' + rows +
            '<button type="button" data-close="1" style="background:#e8deff;align-self:center;padding:6px 22px">' + L('Đóng', 'Close') + '</button></div>';
          wdp.querySelectorAll('button').forEach((b) => { b.style.cssText += ';border:3px solid #3b2a52;border-radius:10px;font-weight:700;font-size:15px;font-family:inherit;color:#3b2a52;padding:6px 10px;cursor:pointer;min-height:40px'; });
        };
        wdp.addEventListener('click', (e) => {
          const b = e.target.closest('button'); if (!b) { if (e.target === wdp) wdp.style.display = 'none'; return; }
          if (b.dataset.close) { wdp.style.display = 'none'; return; }
          if (b.dataset.off) { sv.wear = ''; }
          else if (b.dataset.wear) { sv.wear = b.dataset.wear; try { app.sfx('ui'); } catch (er) {} }
          else if (b.dataset.buy) { const sh = SHIRTS.find((x) => x.id === b.dataset.buy); if (sv.cash < sh.price) { say(L('Thiếu ', 'Need ') + fmt(sh.price - sv.cash) + L(' xu nữa', ' more coins'), true); try { app.sfx('bump'); } catch (er) {} return; }
            sv.cash -= sh.price; sv.shirts.push(sh.id); sv.wear = sh.id; say(L('Đã mua ', 'Bought ') + L(sh.vi, sh.en) + '! ' + L('Xu x', 'Coins x') + sh.x); try { app.sfx('coin'); } catch (er) {} refreshPads(); }
          save(); wearShirt(); hudUp(); wdRender();
        });
        $('.ty-wd').onclick = () => { wdRender(); wdp.style.display = 'flex'; try { app.sfx('uiOpen'); } catch (er) {} };
        const rebCost = () => 20000 * (1 + sv.reb);
        $('.ty-rbb').onclick = () => {
          if (sv.cash < rebCost()) { say(L('Cần ', 'Need ') + fmt(rebCost()) + L(' xu để Rebirth', ' coins to Rebirth'), true); return; }
          sv.reb += 1; sv.cash = 0; sv.vault = 0; sv.owned = []; sv.welcome = 1; save();
          try { app.sfx('win'); } catch (e) {}
          close(true); setTimeout(() => app.openTycoon(), 60);
        };
        const buy = (p) => {
          if (owns(p.it.id)) return;
          if (sv.cash < p.it.price) { if (p.cool <= 0) { say(L('Thiếu ', 'Need ') + fmt(p.it.price - sv.cash) + L(' xu nữa', ' more coins'), true); try { app.sfx('bump'); } catch (e) {} } p.cool = 1.5; return; }
          sv.cash -= p.it.price; sv.owned.push(p.it.id); save(); buildItem(p.it, true); makePads(); hudUp();
          say(L('Đã mua: ', 'Bought: ') + L(p.it.vi, p.it.en) + '!'); try { app.sfx('coin'); } catch (e) {}
        };

        // cups
        const cups = []; const RB = ['#ff6b8a', '#ffad42', '#ffe14a', '#7ed08a', '#5fb8e8', '#b48cff'];
        const pearlG = new T.SphereGeometry(0.07, 6, 6);
        const sph = (r, c, x, y, z, g) => { const m = new T.Mesh(new T.SphereGeometry(r, 12, 10), M(c)); m.position.set(x, y, z); m.castShadow = true; g.add(m); return m; };
        const food = (it, g) => {
          const rb = it.tea === 'rainbow', col = rb ? RB[0] : it.tea;
          if (TH.k === 'tea') {
            cyl(0.32, 0.24, 0.8, '#e9f6ff', 0, 0.4, 0, g);
            if (rb) RB.forEach((c, k) => cyl(0.3 - k * 0.008, 0.29 - k * 0.008, 0.1, c, 0, 0.1 + k * 0.1, 0, g)); else cyl(0.3, 0.24, 0.62, col, 0, 0.33, 0, g);
            for (let k = 0; k < 5; k++) { const b = new T.Mesh(pearlG, M('#2b1d14')); b.position.set(Math.cos(k * 1.3) * 0.15, 0.1, Math.sin(k * 1.3) * 0.15); g.add(b); }
            cyl(0.34, 0.34, 0.06, '#ffffff', 0, 0.83, 0, g); const st = cyl(0.05, 0.05, 1, '#ff5a7a', 0.1, 1.2, 0, g); st.rotation.z = 0.2;
          } else if (TH.k === 'burger') {
            cyl(0.4, 0.36, 0.16, '#e8a858', 0, 0.08, 0, g);
            if (rb) RB.forEach((c, k) => cyl(0.42, 0.42, 0.07, c, 0, 0.2 + k * 0.07, 0, g));
            else { cyl(0.42, 0.42, 0.16, col, 0, 0.24, 0, g); cyl(0.45, 0.45, 0.05, '#7ed08a', 0, 0.35, 0, g); cyl(0.38, 0.38, 0.05, '#e8475a', 0, 0.4, 0, g); }
            const top = rb ? 0.62 : 0.43; cyl(0.28, 0.4, 0.28, '#f0b060', 0, top + 0.14, 0, g);
            for (let k = 0; k < 6; k++) box(0.06, 0.03, 0.1, '#fff8ec', Math.cos(k) * 0.2, top + 0.29, Math.sin(k) * 0.2, g);
          } else if (TH.k === 'ice') {
            const cone = new T.Mesh(new T.ConeGeometry(0.26, 0.7, 12), M('#e0a050')); cone.rotation.x = Math.PI; cone.position.y = 0.35; cone.castShadow = true; g.add(cone);
            if (rb) { sph(0.27, RB[0], 0, 0.78, 0, g); sph(0.24, RB[3], 0, 1.05, 0, g); sph(0.2, RB[4], 0, 1.28, 0, g); } else { sph(0.3, col, 0, 0.8, 0, g); sph(0.24, col, 0, 1.08, 0, g); }
          } else if (TH.k === 'donut') {
            const d = new T.Mesh(new T.TorusGeometry(0.28, 0.14, 8, 16), M('#e0a050')); d.rotation.x = Math.PI / 2; d.position.y = 0.16; d.castShadow = true; g.add(d);
            const ic = new T.Mesh(new T.TorusGeometry(0.28, 0.11, 8, 16), M(col)); ic.rotation.x = Math.PI / 2; ic.position.y = 0.23; g.add(ic);
            if (rb) for (let k = 0; k < 10; k++) box(0.09, 0.04, 0.04, RB[k % 6], Math.cos(k * 0.63) * 0.3, 0.33, Math.sin(k * 0.63) * 0.3, g);
          } else if (TH.k === 'pizza') {
            cyl(0.46, 0.46, 0.1, '#e8b060', 0, 0.05, 0, g); cyl(0.4, 0.4, 0.04, '#ffe08a', 0, 0.11, 0, g);
            for (let k = 0; k < 6; k++) cyl(0.08, 0.08, 0.03, rb ? RB[k] : col, Math.cos(k * 1.05) * 0.24, 0.14, Math.sin(k * 1.05) * 0.24, g);
          } else {
            box(0.62, 0.24, 0.36, '#ffffff', 0, 0.12, 0, g);
            if (rb) RB.forEach((c, k) => box(0.11, 0.08, 0.4, c, -0.28 + k * 0.11, 0.28, 0, g)); else box(0.66, 0.09, 0.4, col, 0, 0.28, 0, g);
            box(0.14, 0.34, 0.42, '#2b3b2a', 0, 0.17, 0, g);
          }
        };
        const topper = (g) => {
          if (TH.k === 'tea') { cyl(0.3, 0.3, 0.14, '#ffffff', 0, 0.76, 0, g); cyl(0.12, 0.2, 0.18, '#ffffff', 0, 0.9, 0, g); }
          else if (TH.k === 'burger') box(0.62, 0.04, 0.62, '#ffd23f', 0, 0.47, 0, g).rotation.y = 0.78;
          else if (TH.k === 'ice') sph(0.1, '#e8213a', 0, 1.38, 0, g);
          else if (TH.k === 'donut') for (let k = 0; k < 10; k++) box(0.09, 0.04, 0.04, RB[k % 6], Math.cos(k * 0.63 + 0.3) * 0.26, 0.35, Math.sin(k * 0.63 + 0.3) * 0.26, g);
          else if (TH.k === 'pizza') for (let k = 0; k < 5; k++) cyl(0.07, 0.07, 0.03, '#c0392b', Math.cos(k * 1.26 + 0.5) * 0.14, 0.17, Math.sin(k * 1.26 + 0.5) * 0.14, g);
          else for (let k = 0; k < 6; k++) sph(0.05, '#ff7a1a', -0.2 + k * 0.08, 0.36, 0, g);
        };
        const mkCup = (it) => {
          const g = new T.Group(); food(it, g);
          g.position.set(it.x, CY + 1.6, -5.5); s.add(g);
          cups.push({ g, val: it.val, x: it.x, y: CY + 1.6, top: false });
        };
        // floating texts
        const floats = [];
        const floatTxt = (t, x, y, z) => { const sp = label(t, x, y, z, '#fff6c9', '#e8a000', 0.5); floats.push({ sp, t: 0 }); };

        // input: joystick
        let jx = 0, jz = 0, jid = null; const knob = joy.querySelector('i');
        const jmove = (e) => { const r = joy.getBoundingClientRect(); let dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2); const d = Math.hypot(dx, dy), mx = 44; if (d > mx) { dx *= mx / d; dy *= mx / d; } jx = dx / mx; jz = dy / mx; knob.style.transform = 'translate(' + dx + 'px,' + dy + 'px)'; };
        joy.addEventListener('pointerdown', (e) => { jid = e.pointerId; try { joy.setPointerCapture(e.pointerId); } catch (er) {} jmove(e); e.preventDefault(); });
        joy.addEventListener('pointermove', (e) => { if (e.pointerId === jid) jmove(e); });
        const jend = (e) => { if (e.pointerId === jid) { jid = null; jx = jz = 0; knob.style.transform = ''; } };
        joy.addEventListener('pointerup', jend); joy.addEventListener('pointercancel', jend);
        let jumpReq = false; jb.addEventListener('pointerdown', (e) => { jumpReq = true; e.preventDefault(); });
        // drag screen to look around (orbit camera), pinch / wheel to zoom
        let yaw = -0.37, pitch = 0.66; const D0 = 24.4; let zoom = 1; const ptrs = {}; let pinch0 = 0, zoom0 = 1;
        const cv = ren.domElement; cv.style.touchAction = 'none';
        cv.addEventListener('pointerdown', (e) => { ptrs[e.pointerId] = { x: e.clientX, y: e.clientY }; try { cv.setPointerCapture(e.pointerId); } catch (er) {} const k = Object.keys(ptrs); if (k.length === 2) { const a = ptrs[k[0]], b = ptrs[k[1]]; pinch0 = Math.hypot(a.x - b.x, a.y - b.y) || 1; zoom0 = zoom; } e.preventDefault(); });
        cv.addEventListener('pointermove', (e) => {
          const p = ptrs[e.pointerId]; if (!p) return; const k = Object.keys(ptrs);
          if (k.length >= 2) { p.x = e.clientX; p.y = e.clientY; const a = ptrs[k[0]], b = ptrs[k[1]]; const d = Math.hypot(a.x - b.x, a.y - b.y) || 1; zoom = Math.max(0.45, Math.min(1.8, zoom0 * pinch0 / d)); return; }
          const dx = e.clientX - p.x, dy = e.clientY - p.y; p.x = e.clientX; p.y = e.clientY;
          yaw -= dx * 0.008; pitch = Math.max(0.2, Math.min(1.35, pitch + dy * 0.005));
        });
        const pend = (e) => { delete ptrs[e.pointerId]; };
        cv.addEventListener('pointerup', pend); cv.addEventListener('pointercancel', pend);
        cv.addEventListener('wheel', (e) => { zoom = Math.max(0.45, Math.min(1.8, zoom * (e.deltaY > 0 ? 1.1 : 0.9))); e.preventDefault(); }, { passive: false });
        const camOff = new T.Vector3(); const camLook = new T.Vector3();
        let fitK = 1; const fitCam = () => { const a = W() / H(); fitK = a < 1 ? Math.min(1.7, 1.05 / a) : 1; }; fitCam();
        const setOff = () => { const d = D0 * fitK * zoom; camOff.set(Math.sin(yaw) * Math.cos(pitch) * d, Math.sin(pitch) * d, Math.cos(yaw) * Math.cos(pitch) * d); };
        setOff(); cam.position.copy(pl.position).add(camOff);
        let last = performance.now(), saveT = 0, beltOff = 0, age = 0; onRes();
        // ---------- online: friends in the shop (room), visits + leaderboard + gifts (db)
        const NET = { db: null, r: null, unsubG: null, ghosts: {}, sentAt: 0, lastP: '', pubAt: -99, pubKey: '', pubBusy: false };
        let myId = ''; try { myId = window.localStorage.getItem('capyDuKy.tyId') || ''; } catch (e) {}
        if (!/^[a-z0-9]{10}$/.test(myId)) { myId = ''; for (let i = 0; i < 10; i++) myId += 'abcdefghijklmnopqrstuvwxyz0123456789'[Math.floor(Math.random() * 36)]; try { window.localStorage.setItem('capyDuKy.tyId', myId); } catch (e) {} }
        let myName = ''; try { myName = (window.localStorage.getItem('capyDuKy.name') || '').slice(0, 16); } catch (e) {}
        if (!myName) myName = String(app.playerName || '').slice(0, 16) || ('Capy ' + myId.slice(0, 3).toUpperCase());
        const useCap = (n) => { try { return window.claude && typeof window.claude.use === 'function' ? window.claude.use(n).catch(() => null) : Promise.resolve(null); } catch (e) { return Promise.resolve(null); } };
        let gotIds = []; try { gotIds = JSON.parse(window.localStorage.getItem('capyDuKy.tyGot') || '[]') || []; } catch (e) {}
        const SHIRT_IDS = SHIRTS.map((x) => x.id);
        const pubShop = (force) => {
          if (VIS || !NET.db || NET.pubBusy) return;
          const doc = { n: myName, reb: sv.reb, owned: sv.owned.slice(), total: Math.round(sv.total || 0), t: Date.now() };
          const key = JSON.stringify([doc.n, doc.reb, doc.owned, Math.floor(doc.total / 50)]);
          if (!force && key === NET.pubKey) return; NET.pubKey = key; NET.pubBusy = true;
          NET.db.doc('tyShops/' + myId).set(doc).catch(() => {}).then(() => { NET.pubBusy = false; });
        };
        useCap('db').then((db) => {
          if (!db || !alive) return; NET.db = db; pubShop(true);
          try {
            NET.unsubG = db.collection('tyGifts').where('to', '==', myId).onSnapshot((snap) => {
              snap.docs.forEach((d) => {
                if (gotIds.indexOf(d.id) < 0) {
                  gotIds.push(d.id); gotIds = gotIds.slice(-100); try { window.localStorage.setItem('capyDuKy.tyGot', JSON.stringify(gotIds)); } catch (e) {}
                  const x = d.data() || {}; const amt = [100, 1000, 2000].indexOf(x.amt) >= 0 ? x.amt : 0;
                  if (amt && alive) { own.cash += amt; save(); hudUp(); refreshPads(); say('🎁 ' + String(x.fn || 'Capy').slice(0, 16) + L(' tặng bạn ', ' gave you ') + fmt(amt) + ' 🪙!'); try { app.sfx('win'); } catch (e) {} }
                }
                db.collection('tyGifts').doc(d.id).delete().catch(() => {});
              });
            }, () => {});
          } catch (e) {}
        });
        useCap('room').then(async (room) => {
          if (!room || !alive || VBOT >= 0) return;
          try {
            const r = await room.join('ty-' + (VIS ? VIS.id : myId)); if (!alive) { r.leave().catch(() => {}); return; }
            NET.r = r; NET.lastP = '';
            r.onPeers((ch) => syncGhosts(ch.peers), () => { NET.r = null; syncGhosts([]); });
          } catch (e) {}
        });
        // ---------- emoji + computer players (2 bots join while fewer than 5 real players are here)
        const emoSprite = (em, g) => {
          const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d');
          x.fillStyle = '#ffffff'; x.strokeStyle = '#3b2a52'; x.lineWidth = 7; x.beginPath(); x.arc(64, 60, 52, 0, Math.PI * 2); x.fill(); x.stroke();
          x.beginPath(); x.moveTo(52, 108); x.lineTo(64, 126); x.lineTo(76, 108); x.fill();
          x.font = '64px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(em, 64, 64);
          const sp = new T.Sprite(new T.SpriteMaterial({ map: tex(c), depthTest: false, transparent: true })); sp.renderOrder = 10; sp.scale.set(1.5, 1.5, 1); g.add(sp); return sp;
        };
        const EMOS = ['😀', '😂', '😍', '👍', '🎉', '❤️', '😮', '😢'];
        const myEmo = { em: '', et: 0 }; const bubbles = [];
        const emoBubble = (g, em) => {
          const old = g.userData.emoSp; if (old) { g.remove(old); const i = bubbles.indexOf(old); if (i >= 0) bubbles.splice(i, 1); }
          const sp = emoSprite(em, g); sp.position.set(0, 4.7, 0); sp.userData.until = performance.now() + 2600; sp.userData.g = g; g.userData.emoSp = sp; bubbles.push(sp);
        };
        const emoTick = (now) => { for (let i = bubbles.length - 1; i >= 0; i--) { const sp = bubbles[i]; sp.position.y = (sp.userData.y || 4.7) + Math.sin(now / 150) * 0.12; if (now > sp.userData.until) { sp.userData.g.remove(sp); if (sp.userData.g.userData.emoSp === sp) sp.userData.g.userData.emoSp = null; if (sp.userData.g.userData.chatSp === sp) sp.userData.g.userData.chatSp = null; sp.material.map.dispose(); sp.material.dispose(); bubbles.splice(i, 1); } } };
        const BOTN = ['Bông', 'Mochi', 'Đậu Đỏ', 'Sữa Chua', 'Bánh Bao', 'Kẹo Dẻo', 'Trà Đá', 'Xíu Mại', 'Su Kem', 'Bơ Sữa'];
        const bots = botRecs.map((r, i) => ({ rec: r, n: r.n, owner: i === VBOT, g: null, lb: null, tx: 0, tz: 0, path: [], wait: 0, emoAt: performance.now() + 8000 + Math.random() * 15000, leaveAt: performance.now() + 25000 + Math.random() * 40000, awayUntil: 0, back: false, lbTxt: '', simT: 0 }));
        const botLabel = (b) => '🤖 ' + b.n + ' · 🪙' + fmt(b.rec.cash);
        const botBuy = (b, p) => {
          if (sv.owned.indexOf(p.it.id) >= 0 || sv.cash < p.it.price) return;
          sv.cash -= p.it.price; sv.owned.push(p.it.id); buildItem(p.it, true); makePads(); hudUp(); saveBots();
          say('🤖 ' + b.n + L(' đã mua ', ' bought ') + L(p.it.vi, p.it.en) + '!'); try { app.sfx('coin'); } catch (e) {}
        };
        const botReact = () => { bots.forEach((b, i) => { if (!b.g || Math.random() < 0.25) return; setTimeout(() => { if (alive && b.g) emoBubble(b.g, EMOS[Math.floor(Math.random() * EMOS.length)]); }, 700 + i * 600 + Math.random() * 900); }); };
        const botsTick = (dt, now) => {
          const want = (NET.real || 1) < 5;
          bots.forEach((b, i) => {
            // shops of bots that are not playing in front of you keep growing in the background
            if (!b.owner) { b.simT += dt; if (b.simT > 4) { simBot(b.rec, (Date.now() - b.rec.t) / 1000); b.rec.t = Date.now(); b.simT = 0; saveBots(); } } else b.rec.t = Date.now();
            if (!b.owner && (!want || now < b.awayUntil)) { if (b.g && !b.path.length) { s.remove(b.g); b.g = null; } if (!want) return; if (!b.g) return; }
            if (!b.g) {
              b.g = capy(['#d9a066', '#a8744a'][i], ['#ffd36e', '#b48cff'][i], null, b.rec.sk || 'plain');
              b.lb = label(botLabel(b), 0, 3.6, 0, '#d9f2ff', '#24527a', 0.6, b.g); b.lbTxt = botLabel(b);
              if (b.owner) { b.g.position.set(CP.x - 2, 0.3, CP.z + 1.5); b.hiAt = now + 2000; b.chatAt = now + 7000; }
              else if (b.back) { b.g.position.set(12.5, 0.3, 24); b.path = [[12.5, 14], [10.8, 11.5], [6 - i * 4, 8]]; b.back = false; b.hiAt = now + 4500; }
              else b.g.position.set(-8 + i * 6, 0.3, 9);
              b.tx = b.g.position.x; b.tz = b.g.position.z; b.leaveAt = now + 30000 + Math.random() * 40000;
            }
            const g = b.g; b.wait -= dt;
            const tg = b.path.length ? b.path[0] : [b.tx, b.tz];
            const dx = tg[0] - g.position.x, dz = tg[1] - g.position.z, d = Math.hypot(dx, dz);
            if (d > 0.2) { const sp = Math.min(d, 4 * dt); g.position.x += dx / d * sp; g.position.z += dz / d * sp; g.rotation.y = Math.atan2(dx, dz); g.position.y = 0.3 + Math.abs(Math.sin(now / 110 + i)) * 0.15; }
            else if (b.path.length) { b.path.shift(); if (!b.path.length) { if (b.leaving) { b.leaving = false; s.remove(g); b.g = null; b.awayUntil = now + 20000 + Math.random() * 25000; b.back = true; return; } b.tx = g.position.x; b.tz = g.position.z; } }
            else if (b.owner) {
              g.position.y = 0.3;
              // playing its own shop: collect the safe, buy the next pad when it has enough coins
              if (Math.hypot(g.position.x - CP.x, g.position.z - CP.z) < 1.3 && sv.vault > 0) { const v = Math.round(sv.vault); sv.cash += v; sv.vault = 0; floatTxt('+' + fmt(v) + ' 🪙', CP.x, 3.2, CP.z); hudUp(); refreshPads(); saveBots(); }
              const pd = pads.find((p) => Math.hypot(g.position.x - p.x, g.position.z - p.z) < 1.2); if (pd) botBuy(b, pd);
              if (b.wait <= 0) {
                const can = pads.find((p) => sv.cash >= p.it.price);
                if (can) { b.tx = can.x; b.tz = can.z; }
                else if (sv.vault >= 20) { b.tx = CP.x; b.tz = CP.z; }
                else { b.tx = -12 + Math.random() * 18; b.tz = -2.5 + Math.random() * 8; }
                b.wait = 0.8 + Math.random() * 2;
              }
            }
            else { g.position.y = 0.3;
              if (now > b.leaveAt && b.wait <= 0) { b.leaving = true; b.path = [[10.8, Math.max(g.position.z, 2)], [10.8, 11.5], [12.5, 14], [12.5, 24]]; botSay(b, 4); }
              else if (b.wait <= 0) {
              const r = Math.random();
              if (r < 0.3) { b.tx = CP.x + (Math.random() - 0.5); b.tz = CP.z + (Math.random() - 0.5); }
              else if (r < 0.45) { b.tx = pl.position.x + (Math.random() - 0.5) * 4; b.tz = pl.position.z + 2 + Math.random() * 2; }
              else { b.tx = -13 + Math.random() * 21; b.tz = -3 + Math.random() * 14; }
              b.tx = Math.max(-14, Math.min(9, b.tx)); b.tz = Math.max(-3.4, Math.min(11.5, b.tz)); b.wait = 1 + Math.random() * 3;
            } }
            if (b.hiAt && now > b.hiAt) { b.hiAt = 0; botSay(b, 0); }
            if (!b.chatAt) b.chatAt = now + 10000 + Math.random() * 20000;
            if (now > b.chatAt) { b.chatAt = now + 25000 + Math.random() * 35000; const pool = b.owner ? [0, 6, 2] : [0, 1, 2, 5, 8, 9, 9, 3]; botSay(b, pool[Math.floor(Math.random() * pool.length)]); }
            if (now > b.emoAt) { b.emoAt = now + 12000 + Math.random() * 20000; emoBubble(g, EMOS[Math.floor(Math.random() * EMOS.length)]); }
            const tx = botLabel(b); if (tx !== b.lbTxt) { b.lbTxt = tx; b.lb.userData.set(tx); }
          });
        };
        // ---------- quick chat: 10 ready-made lines, for players and computer players
        const CHATS = [
          ['Chào!', 'Hi!'], ['Bạn giàu thế!', "You're so rich!"], ['Nhiều máy quá!', 'So many machines!'], ['Chào, mình cho bạn 100 xu nhé!', 'Hi, here are 100 coins for you!'],
          ['Tạm biệt, mình về đây!', "Bye, I'm heading home!"], ['Ồ, đồ bạn mặc thật sặc sỡ!', 'Wow, your outfit is so colourful!'], ['Mình tên là {n}, rất vui được gặp bạn!', "I'm {n}, nice to meet you!"],
          ['Ồ, mình cũng muốn được giống bạn đấy!', 'Oh, I want to be like you!'], ['Đẹp quá, làm sao bạn được như vậy?', 'So pretty, how did you do that?'], ['Nhìn các bạn capy đi lại kìa, quán bạn nhiều người ghê!', 'Look at all the capys walking around, your shop is so busy!']
        ];
        const chatText = (i, n) => L(CHATS[i][0], CHATS[i][1]).replace('{n}', n);
        const chatSprite = (txt, g) => {
          const c = document.createElement('canvas'), x = c.getContext('2d'), F = 'bold 44px "Trebuchet MS",sans-serif'; x.font = F;
          const words = txt.split(' '), lines = []; let cur = '';
          words.forEach((w) => { const tr = cur ? cur + ' ' + w : w; if (x.measureText(tr).width > 640 && cur) { lines.push(cur); cur = w; } else cur = tr; }); if (cur) lines.push(cur);
          const tw = Math.max.apply(null, lines.map((l) => x.measureText(l).width)); c.width = Math.ceil(tw + 64); c.height = lines.length * 54 + 56;
          x.fillStyle = '#ffffff'; x.strokeStyle = '#3b2a52'; x.lineWidth = 6; x.beginPath(); const H = c.height - 18;
          if (x.roundRect) x.roundRect(4, 4, c.width - 8, H - 4, 22); else x.rect(4, 4, c.width - 8, H - 4); x.fill(); x.stroke();
          x.beginPath(); x.moveTo(c.width / 2 - 14, H - 2); x.lineTo(c.width / 2, c.height - 2); x.lineTo(c.width / 2 + 14, H - 2); x.fill();
          x.font = F; x.fillStyle = '#3b2a52'; x.textAlign = 'center'; x.textBaseline = 'middle'; lines.forEach((l, k) => x.fillText(l, c.width / 2, 34 + k * 54));
          const sp = new T.Sprite(new T.SpriteMaterial({ map: tex(c), depthTest: false, transparent: true })); sp.renderOrder = 11; const k = 0.011; sp.scale.set(c.width * k, c.height * k, 1); g.add(sp); return sp;
        };
        const clog = document.createElement('div');
        clog.style.cssText = 'position:absolute;left:10px;top:104px;width:min(300px,60%);display:flex;flex-direction:column;gap:4px;pointer-events:none;z-index:2';
        ov.appendChild(clog);
        const logLine = (who, txt, mine) => {
          const d = document.createElement('div'); d.style.cssText = 'background:' + (mine ? 'rgba(217,255,224,.92)' : 'rgba(255,255,255,.9)') + ';border:2px solid #3b2a52;border-radius:10px;padding:3px 8px;font-size:14px;color:#3b2a52;transition:opacity .6s';
          const b = document.createElement('b'); b.textContent = who + ': '; d.appendChild(b); d.appendChild(document.createTextNode(txt)); clog.appendChild(d);
          while (clog.children.length > 5) clog.removeChild(clog.firstChild);
          setTimeout(() => { d.style.opacity = '0'; setTimeout(() => d.remove(), 700); }, 12000);
        };
        const showChat = (g, who, i, mine) => {
          const txt = chatText(i, who.replace(/^🤖 /, ''));
          const old = g.userData.chatSp; if (old) { g.remove(old); const j = bubbles.indexOf(old); if (j >= 0) bubbles.splice(j, 1); }
          const sp = chatSprite(txt, g); sp.userData.y = 6.1; sp.position.y = 6.1; sp.userData.until = performance.now() + 4500; sp.userData.g = g; g.userData.chatSp = sp; bubbles.push(sp);
          logLine(who, txt, mine);
        };
        const myChat = { ch: -1, ct: 0 };
        const REPLY = { 0: [0, 6], 1: [7, 8], 2: [1, 9], 3: [7, 0], 4: [4, 0], 5: [7, 8], 6: [6, 0], 7: [1, 5], 8: [7, 5], 9: [2, 1] };
        const botSay = (b, i) => { if (!alive || !b.g) return; showChat(b.g, '🤖 ' + b.n, i, false);
          if (i === 3 && !b.owner && performance.now() > (botGiftAt || 0)) { botGiftAt = performance.now() + 120000; if (b.rec.cash >= 100) b.rec.cash -= 100; own.cash += 100; save(); hudUp(); refreshPads(); say('🎁 🤖 ' + b.n + L(' tặng bạn 100 xu!', ' gave you 100 coins!')); try { app.sfx('coin'); } catch (e) {} } };
        let botGiftAt = 0;
        const botsReplyChat = (i) => { const opts = REPLY[i] || [0]; bots.forEach((b, k) => { if (!b.g || Math.random() < 0.3) return; setTimeout(() => botSay(b, opts[Math.floor(Math.random() * opts.length)]), 1200 + k * 1500 + Math.random() * 1200); }); };
        const nearestOther = () => { let best = null, bd = 1e9; const chk = (g, o) => { const d = Math.hypot(g.position.x - pl.position.x, g.position.z - pl.position.z); if (d < bd) { bd = d; best = o; } };
          Object.keys(NET.ghosts).forEach((k) => chk(NET.ghosts[k].g, { ghost: NET.ghosts[k] })); bots.forEach((b) => { if (b.g) chk(b.g, { bot: b }); }); return best; };
        const sendChat = (i) => {
          cpanel.style.display = 'none';
          if (i === 3) {
            const tg = nearestOther();
            if (!tg) { say(L('Không có ai ở đây để tặng xu', 'Nobody here to give coins to'), true); return; }
            if (own.cash < 100) { say(L('Bạn cần 100 xu để tặng', 'You need 100 coins to give'), true); try { app.sfx('bump'); } catch (e) {} return; }
            if (tg.bot) { own.cash -= 100; tg.bot.rec.cash += 100; save(); saveBots(); hudUp(); refreshPads(); say('🎁 ' + L('Đã tặng ', 'Gave ') + '🤖 ' + tg.bot.n + ' 100 🪙'); }
            else if (tg.ghost && /^[a-z0-9]{10}$/.test(tg.ghost.id || '') && NET.db) { own.cash -= 100; save(); hudUp(); refreshPads();
              NET.db.collection('tyGifts').add({ to: tg.ghost.id, from: myId, fn: myName, amt: 100, t: Date.now() }).then(() => say('🎁 ' + L('Đã tặng ', 'Gave ') + tg.ghost.nm + ' 100 🪙')).catch(() => { own.cash += 100; save(); hudUp(); refreshPads(); say(L('Chưa tặng được xu', 'Could not send coins'), true); }); }
            else say(L('Chưa gửi được xu cho bạn này', 'Could not send coins to this player'), true);
          }
          myChat.ch = i; myChat.ct = Date.now(); showChat(pl, myName, i, true); botsReplyChat(i); try { app.sfx('ui'); } catch (e) {}
        };
        const cpanel = document.createElement('div');
        cpanel.style.cssText = 'position:absolute;left:50%;bottom:204px;transform:translateX(-50%);width:min(400px,92%);max-height:46%;overflow:auto;display:none;flex-direction:column;gap:4px;background:#fff8ec;border:3px solid #3b2a52;border-radius:14px;padding:6px;z-index:4;box-shadow:0 4px 0 #3b2a52;touch-action:auto';
        CHATS.forEach((c, i) => { const b = document.createElement('button'); b.type = 'button'; b.tabIndex = -1; b.textContent = chatText(i, myName); b.style.cssText = 'text-align:left;font:inherit;font-size:15px;font-weight:700;color:#3b2a52;background:#fff;border:2px solid #3b2a52;border-radius:10px;padding:7px 10px;cursor:pointer'; b.addEventListener('click', (e) => { e.stopPropagation(); sendChat(i); }); cpanel.appendChild(b); });
        ov.appendChild(cpanel);
        const sendEmo = (em) => { myEmo.em = em; myEmo.et = Date.now(); emoBubble(pl, em); botReact(); try { app.sfx('ui'); } catch (e) {} };
        const ebar = document.createElement('div');
        ebar.style.cssText = 'position:absolute;left:50%;bottom:152px;transform:translateX(-50%);display:flex;gap:2px;background:rgba(255,248,236,.9);border:3px solid #3b2a52;border-radius:14px;padding:3px 6px;z-index:3;box-shadow:0 3px 0 #3b2a52';
        EMOS.forEach((em) => { const b = document.createElement('button'); b.type = 'button'; b.tabIndex = -1; b.textContent = em; b.style.cssText = 'font-size:22px;line-height:1;background:none;border:0;cursor:pointer;padding:3px 4px;font-family:inherit'; b.addEventListener('pointerdown', (e) => { e.preventDefault(); e.stopPropagation(); sendEmo(em); }); ebar.appendChild(b); });
        { const cb = document.createElement('button'); cb.type = 'button'; cb.tabIndex = -1; cb.textContent = '💬'; cb.setAttribute('aria-label', L('Chat', 'Chat')); cb.style.cssText = 'font-size:22px;line-height:1;background:#d9f2ff;border:2px solid #3b2a52;border-radius:10px;cursor:pointer;padding:2px 6px;margin-left:4px';
          cb.addEventListener('pointerdown', (e) => { e.preventDefault(); e.stopPropagation(); Array.from(cpanel.children).forEach((x, i) => { x.textContent = chatText(i, myName); }); cpanel.style.display = cpanel.style.display === 'none' ? 'flex' : 'none'; }); ebar.appendChild(cb); }
        ov.appendChild(ebar);
        const pplChip = $('.ty-ppl');
        const syncGhosts = (peers) => {
          const seen = {}; let n = 1;
          (peers || []).forEach((p) => {
            if (!p || p.kind !== 'viewer' || p.sameTab) return;
            const pr = p.presence || {}; if (typeof pr.x !== 'number' || typeof pr.z !== 'number') return;
            n++; seen[p.peer] = 1;
            let gh = NET.ghosts[p.peer];
            const nm = String(pr.n || 'Capy').slice(0, 16), w = SHIRT_IDS.indexOf(pr.w) >= 0 ? pr.w : '';
            if (!gh) { const g = capy('#b88a5c', '#5fb8e8'); g.position.set(pr.x, 0.3, pr.z); const lb = label(nm, 0, 3.6, 0, '#e8deff', '#3b2a52', 0.55, g); gh = NET.ghosts[p.peer] = { g, lb, nm, w: '', sh: null }; }
            if (gh.nm !== nm) { gh.nm = nm; gh.lb.userData.set(nm); }
            if (gh.w !== w) { if (gh.sh) gh.g.remove(gh.sh); gh.sh = w ? addShirt(gh.g, w) : null; gh.w = w; }
            gh.id = typeof pr.id === 'string' ? pr.id : '';
            { const ck = Number.isInteger(pr.ch) && pr.ch >= 0 && pr.ch < CHATS.length ? pr.ch + '|' + pr.ct : ''; if (ck && ck !== gh.chK) { const first = gh.chK === undefined; gh.chK = ck; if (!first) { showChat(gh.g, nm, pr.ch, false); botsReplyChat(pr.ch); } } else if (!ck) gh.chK = ''; }
            { const ek = typeof pr.em === 'string' && EMOS.indexOf(pr.em) >= 0 ? pr.em + '|' + pr.et : ''; if (ek && ek !== gh.emK) { const first = gh.emK === undefined; gh.emK = ek; if (!first) { emoBubble(gh.g, pr.em); botReact(); } } else if (!ek) gh.emK = ''; }
            gh.tx = Math.max(-16, Math.min(16, pr.x)); gh.tz = Math.max(-14, Math.min(26, pr.z)); gh.ty = Math.max(0.3, Math.min(6, +pr.y || 0.3)); gh.ry = +pr.ry || 0;
          });
          Object.keys(NET.ghosts).forEach((k) => { if (!seen[k]) { s.remove(NET.ghosts[k].g); delete NET.ghosts[k]; } });
          NET.real = n; pplChip.textContent = '👥 ' + n; pplChip.style.display = n > 1 ? '' : 'none';
        };
        let netT = 0;
        const netTick = (dt) => {
          Object.keys(NET.ghosts).forEach((k) => { const gh = NET.ghosts[k], g = gh.g, a = Math.min(1, dt * 8); g.position.x += (gh.tx - g.position.x) * a; g.position.z += (gh.tz - g.position.z) * a; g.position.y += (gh.ty - g.position.y) * a; g.rotation.y = gh.ry; });
          const now = performance.now();
          if (NET.r && now - NET.sentAt > 100) {
            const pres = { n: myName, x: Math.round(pl.position.x * 10) / 10, z: Math.round(pl.position.z * 10) / 10, y: Math.round(pl.position.y * 10) / 10, ry: Math.round(pl.rotation.y * 100) / 100, w: own.shirts.indexOf(own.wear) >= 0 ? own.wear : '', em: myEmo.em, et: myEmo.et, ch: myChat.ch, ct: myChat.ct, id: VIS ? '' : myId };
            const key = JSON.stringify(pres);
            if (key !== NET.lastP || now - NET.sentAt > 3000) { NET.lastP = key; NET.sentAt = now; NET.r.presence(pres).catch(() => {}); }
          }
          netT += dt; if (netT > 10) { netT = 0; pubShop(false); }
          botsTick(dt, now); emoTick(now);
        };
        netClose = () => { saveBots(); pubShop(true); try { NET.unsubG && NET.unsubG(); } catch (e) {} try { NET.r && NET.r.leave().catch(() => {}); } catch (e) {} NET.r = null; };
        // visit mode HUD
        if (VIS) {
          const vc = $('.ty-vis'); vc.textContent = '🏠 ' + L('Tiệm của ', '') + String(VIS.n || 'Capy').slice(0, 16) + L('', "'s shop"); vc.style.display = '';
          const hb = $('.ty-home'); hb.style.display = ''; hb.onclick = () => { close(true); setTimeout(() => app.openTycoon(), 60); };
          $('.ty-wd').style.display = 'none'; help.style.display = 'none';
        }
        // online panel
        const onp = document.createElement('div');
        onp.style.cssText = 'position:absolute;inset:0;display:none;align-items:center;justify-content:center;background:rgba(59,42,82,.35);z-index:6;touch-action:auto';
        ov.appendChild(onp);
        const el = (tag, css, txt) => { const e = document.createElement(tag); if (css) e.style.cssText = css; if (txt != null) e.textContent = txt; return e; };
        const BC = 'border:3px solid #3b2a52;border-radius:10px;font-weight:700;font-size:14px;font-family:inherit;color:#3b2a52;padding:5px 9px;cursor:pointer;min-height:36px;';
        const btn = (txt, bg, fn) => { const b = el('button', BC + 'background:' + bg, txt); b.type = 'button'; b.onclick = fn; return b; };
        let board = null, boardMsg = '', giftOpen = '';
        const onRender = () => {
          onp.textContent = '';
          const box = el('div', 'width:min(460px,94%);max-height:88%;overflow:auto;background:#fff8ec;border:4px solid #3b2a52;border-radius:16px;padding:12px;display:flex;flex-direction:column;gap:8px;color:#3b2a52;box-shadow:0 6px 0 #3b2a52');
          const hd = el('div', 'display:flex;align-items:center;gap:8px'); hd.appendChild(el('b', 'font-size:22px;flex:1', '🌐 Online')); hd.appendChild(el('span', 'font-weight:700', '🪙 ' + fmt(own.cash))); box.appendChild(hd);
          if (!NET.db) {
            box.appendChild(el('div', 'font-size:13px;color:#6b4f8a', L('Online chỉ có khi mở game bằng link Claude và đã đăng nhập. Bạn bè cần được bạn chia sẻ link (quyền Contributor/Người đóng góp trở lên để tặng xu và hiện trên bảng xếp hạng).', 'Online only works on the Claude link while signed in. Friends need the shared link (Contributor or higher to send gifts and appear on the leaderboard).')));
          }
          if (NET.db) {
            const nr = el('div', 'display:flex;gap:6px;align-items:center'); nr.appendChild(el('span', 'font-weight:700', L('Tên:', 'Name:')));
            const inp = el('input', 'flex:1;min-width:0;border:3px solid #3b2a52;border-radius:10px;padding:6px 8px;font:inherit;font-size:16px'); inp.maxLength = 16; inp.value = myName; nr.appendChild(inp);
            nr.appendChild(btn(L('Lưu', 'Save'), '#a6e8b0', () => { const v = String(inp.value || '').replace(/\s+/g, ' ').trim().slice(0, 16); if (!v) return; myName = v; try { window.localStorage.setItem('capyDuKy.name', v); } catch (e) {} pubShop(true); NET.lastP = ''; say(L('Đã lưu tên: ', 'Name saved: ') + v); setTimeout(loadBoard, 600); }));
            box.appendChild(nr);
          }
          {
            const tr = el('div', 'display:flex;align-items:center;gap:8px'); tr.appendChild(el('b', 'font-size:18px;flex:1', '🏆 ' + L('Bảng xếp hạng', 'Leaderboard'))); tr.appendChild(btn('🔄', '#e8deff', loadBoard)); box.appendChild(tr);
            box.appendChild(el('div', 'font-size:13px;color:#6b4f8a', L('Xếp theo số lần Rebirth, rồi tổng xu kiếm được.', 'Ranked by rebirths, then total coins earned.')));
            if (boardMsg) box.appendChild(el('div', 'font-size:15px', boardMsg));
            (board || []).forEach((row, i) => {
              const isMe = row.id === myId; const th = THEMES[row.reb % THEMES.length];
              const rw = el('div', 'display:flex;flex-direction:column;gap:6px;padding:6px 8px;border:3px solid #3b2a52;border-radius:12px;background:' + (isMe ? '#e9fff0' : '#fff'));
              const top = el('div', 'display:flex;align-items:center;gap:8px');
              top.appendChild(el('b', 'width:30px;font-size:17px', (i < 3 ? ['🥇', '🥈', '🥉'][i] : '#' + (i + 1))));
              const inf = el('div', 'flex:1;min-width:0;display:flex;flex-direction:column');
              inf.appendChild(el('b', 'font-size:16px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap', row.n + (isMe ? L(' (bạn)', ' (you)') : '')));
              inf.appendChild(el('span', 'font-size:13px', th.sign.split(' ')[0] + ' ' + L(th.vi, th.en) + ' · 🌸 ' + row.reb + ' · 🪙 ' + fmt(row.total)));
              top.appendChild(inf);
              if (!isMe && row.bot) top.appendChild(btn(L('Thăm', 'Visit'), '#8fd0ff', () => { close(true); setTimeout(() => app.openTycoon({ visit: { id: row.id, n: row.n } }), 60); }));
              if (!isMe && !row.bot) {
                top.appendChild(btn(L('Thăm', 'Visit'), '#8fd0ff', () => visit(row)));
                top.appendChild(btn('🎁', giftOpen === row.id ? '#ffd36e' : '#ffe6f0', () => { giftOpen = giftOpen === row.id ? '' : row.id; onRender(); }));
              }
              rw.appendChild(top);
              if (giftOpen === row.id && !isMe) {
                const gr = el('div', 'display:flex;gap:6px;flex-wrap:wrap;align-items:center'); gr.appendChild(el('span', 'font-size:14px', L('Tặng:', 'Gift:')));
                [100, 1000, 2000].forEach((amt) => gr.appendChild(btn('🪙 ' + fmt(amt), own.cash >= amt ? '#ffd36e' : '#e6e0ee', () => gift(row, amt))));
                rw.appendChild(gr);
              }
              box.appendChild(rw);
            });
          }
          const cb = btn(L('Đóng', 'Close'), '#e8deff', () => { onp.style.display = 'none'; }); cb.style.alignSelf = 'center'; box.appendChild(cb);
          onp.appendChild(box);
        };
        const botRows = () => botRecs.map((r, i) => ({ id: 'bot' + i, n: '🤖 ' + r.n, reb: r.reb, total: Math.round(r.total), bot: true }));
        const loadBoard = () => {
          if (!NET.db) { board = [{ id: myId, n: myName, reb: own.reb, total: Math.round(own.total || 0) }].concat(botRows()).sort((a, b) => b.reb - a.reb || b.total - a.total); boardMsg = ''; onRender(); return; }
          boardMsg = L('Đang tải…', 'Loading…'); onRender();
          NET.db.collection('tyShops').orderBy('t', 'desc').limit(300).get().then((snap) => {
            board = snap.docs.map((d) => { const x = d.data() || {}; return { id: d.id, n: String(x.n || 'Capy').slice(0, 16), reb: Math.max(0, Math.min(999, parseInt(x.reb, 10) || 0)), total: Math.max(0, +x.total || 0), owned: Array.isArray(x.owned) ? x.owned : [] }; })
              .filter((r) => /^[a-z0-9]{10}$/.test(r.id)).concat(botRows()).sort((a, b) => b.reb - a.reb || b.total - a.total).slice(0, 30);
            boardMsg = board.length ? '' : L('Chưa có ai. Mời bạn bè mở link Claude của game nhé!', 'Nobody yet. Invite friends to open the Claude link!'); onRender();
          }).catch(() => { boardMsg = L('Không tải được bảng xếp hạng.', 'Could not load the leaderboard.'); onRender(); });
        };
        const visit = (row) => {
          if (!NET.db) return; say(L('Đang tới tiệm của ', 'Visiting ') + row.n + '…');
          NET.db.doc('tyShops/' + row.id).get().then((snap) => {
            if (!snap.exists) { say(L('Không tìm thấy tiệm này', 'Shop not found'), true); return; }
            const data = snap.data(); close(true); setTimeout(() => app.openTycoon({ visit: { id: row.id, n: row.n, data } }), 60);
          }).catch(() => say(L('Không tới được tiệm này', 'Could not visit'), true));
        };
        const gift = (row, amt) => {
          if (!NET.db) return;
          if (own.cash < amt) { say(L('Thiếu ', 'Need ') + fmt(amt - own.cash) + L(' xu nữa', ' more coins'), true); try { app.sfx('bump'); } catch (e) {} return; }
          own.cash -= amt; save(); hudUp(); refreshPads(); onRender();
          NET.db.collection('tyGifts').add({ to: row.id, from: myId, fn: myName, amt, t: Date.now() })
            .then(() => { say('🎁 ' + L('Đã tặng ', 'Sent ') + row.n + ' ' + fmt(amt) + ' 🪙'); try { app.sfx('coin'); } catch (e) {} })
            .catch(() => { own.cash += amt; save(); hudUp(); refreshPads(); onRender(); say(L('Chưa tặng được: bạn cần quyền Người đóng góp trên link này', 'Could not send: you need Contributor access on this link'), true); });
        };
        $('.ty-net').onclick = () => { giftOpen = ''; onp.style.display = 'flex'; pubShop(true); loadBoard(); try { app.sfx('uiOpen'); } catch (e) {} };
        hudUp();
        if (sv.welcome) { sv.welcome = 0; save(); say('🌸 ' + L('Quán mới: ', 'New shop: ') + TH.sign + ' · ' + L('Tiền x', 'Money x') + (1 + sv.reb)); }
        const loop = (now) => {
          if (!alive) return; raf = requestAnimationFrame(loop);
          if (W() !== sw || H() !== sh) onRes(); age += (now - last) / 1000;
          const dt = Math.min(0.1, (now - last) / 1000); last = now;
          // move
          let mx = jx, mz = jz;
          if (keys['arrowleft'] || keys['a']) mx -= 1; if (keys['arrowright'] || keys['d']) mx += 1; if (keys['arrowup'] || keys['w']) mz -= 1; if (keys['arrowdown'] || keys['s']) mz += 1;
          { const fx = -Math.sin(yaw), fz = -Math.cos(yaw), rx = Math.cos(yaw), rz = -Math.sin(yaw); const wx = rx * mx - fx * mz, wz = rz * mx - fz * mz; mx = wx; mz = wz; }
          const ml = Math.hypot(mx, mz);
          if (ml > 0.05) { const k = Math.min(1, ml); mx = mx / ml * k; mz = mz / ml * k; pl.position.x += mx * 6 * dt; pl.position.z += mz * 6 * dt; pl.rotation.y = Math.atan2(mx, mz); pl.children[0].position.y = 0.95 + Math.abs(Math.sin(now / 90)) * 0.08; }
          pl.position.x = Math.max(-14, Math.min(14, pl.position.x)); pl.position.z = Math.max(-3.6, Math.min(12, pl.position.z));
          if (pl.position.x > 9.6 && pl.position.z < 6.5) { pl.position.x = Math.min(pl.position.x, 9.6); }
          if ((keys[' '] || jumpReq) && onG) { vy = 9; onG = false; } jumpReq = false;
          if (!onG) { vy -= 25 * dt; pl.position.y += vy * dt; if (pl.position.y <= 0.3) { pl.position.y = 0.3; vy = 0; onG = true; } }
          // camera
          setOff(); camLook.set(pl.position.x, pl.position.y + 1.2, pl.position.z); const want = camLook.clone().add(camOff);
          if (age < 1) cam.position.copy(want); else cam.position.lerp(want, Math.min(1, dt * 10)); cam.lookAt(camLook);
          // belt
          const spd = 2.4 * (owns('fast') ? 1.5 : 1); beltOff = (beltOff + spd * dt) % 2;
          slats.forEach((sl, i) => { sl.position.x = X0 + 0.5 + ((i + beltOff) % 22); });
          macs.forEach((m) => { m.t += dt; if (m.t >= m.it.sec) { m.t -= m.it.sec; mkCup(m.it); } });
          for (let i = cups.length - 1; i >= 0; i--) {
            const c = cups[i];
            if (c.y > CY + 0.05) { c.y = Math.max(CY + 0.05, c.y - 6 * dt); c.g.position.y = c.y; continue; }
            const px = c.x; c.x += spd * dt; c.g.position.x = c.x;
            if (owns('gate') && px < GX && c.x >= GX && !c.top) { c.top = true; c.val *= 2; topper(c.g); }
            if (c.x >= X1 + 0.3) {
              const v = Math.round(c.val * mult()); s.remove(c.g); cups.splice(i, 1);
              sv.vault += v; if (!VIS || VBOT >= 0) sv.total = Math.round((sv.total || 0) + v);
              floatTxt('+' + fmt(v) + ' 🪙', X1 + 1, CY + 2.5, -5.5);
              serve(); hudUp(); refreshPads();
            }
          }
          queue.forEach((c) => stepCust(c, dt, now));
          for (let i = walkers.length - 1; i >= 0; i--) { const c = walkers[i]; stepCust(c, dt, now); if (!c.path.length) { s.remove(c.g); walkers.splice(i, 1); } }
          if (queue.length < 3) { spawnT += dt; if (spawnT > 1.2) { spawnT = 0; newCust(false); } } else spawnT = 0;
          if (cashier) cashier.position.y = 0.3 + Math.abs(Math.sin(now / 300)) * 0.06;
          floats.forEach((f) => { f.t += dt; f.sp.position.y += dt * 1.5; f.sp.material.opacity = Math.max(0, 1 - f.t); });
          for (let i = floats.length - 1; i >= 0; i--) if (floats[i].t > 1) { s.remove(floats[i].sp); floats[i].sp.material.map.dispose(); floats[i].sp.material.dispose(); floats.splice(i, 1); }
          Object.keys(built).forEach((k) => { const g = built[k]; if (g.userData.grow !== undefined) { g.userData.grow += dt * 2.5; const sc = Math.min(1, g.userData.grow) * (1 + Math.sin(Math.min(1, g.userData.grow) * Math.PI) * 0.15); g.scale.set(sc, sc, sc); if (g.userData.grow >= 1) { g.scale.set(1, 1, 1); delete g.userData.grow; } } if (g.userData.spin) g.userData.spin.rotation.z += dt * 0.8; });
          // pads
          pads.slice().forEach((p) => { p.cool -= dt; p.glow.rotation.y += dt; if (!VIS && Math.hypot(pl.position.x - p.x, pl.position.z - p.z) < 1.2 && onG) buy(p); });
          // collect
          if (!VIS && sv.vault > 0 && (sv.vault = Math.round(sv.vault)) >= 0 && Math.hypot(pl.position.x - CP.x, pl.position.z - CP.z) < 1.4) { floatTxt('+' + fmt(sv.vault) + ' 🪙', CP.x, 3.2, CP.z); sv.cash += sv.vault; sv.vault = 0; hudUp(); refreshPads(); try { app.sfx('coin'); } catch (e) {} }
          if (toastT > 0) { toastT -= dt; if (toastT <= 0) toast.style.opacity = '0'; }
          if (help.style.display !== 'none' && sv.owned.length >= 3) help.style.display = 'none';
          saveT += dt; if (saveT > 3) { saveT = 0; save(); }
          netTick(dt);
          ren.render(s, cam);
        };
        raf = requestAnimationFrame(loop);
        app.__ty = { bots, sendEmo, sendChat, clog: () => clog, syncG: (p) => syncGhosts(p), net: () => NET, myId: () => myId, own, onp: () => onp, th: TH, sv, pl, wd: () => wdp, buy, pads: () => pads, close, cam: () => [yaw, pitch, zoom], cust: () => [queue.length, walkers.length, queue.map((c) => c.path.length)], serve };
      }
    };
    this.openStudio = () => {
      const app = this; try { app.ensureAudio(); app.sfx('uiOpen'); } catch (e) {}
      if (document.getElementById('capy-st')) return;
      const L = (vi, en) => app.L(vi, en);
      const sfx = (n) => { try { app.sfx(n); } catch (e) {} };
      const LS = { get: (k, d) => { try { const v = JSON.parse(window.localStorage.getItem(k) || 'null'); return v == null ? d : v; } catch (e) { return d; } }, set: (k, v) => { try { window.localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} } };
      const rid = () => { let s = ''; for (let i = 0; i < 10; i++) s += 'abcdefghijklmnopqrstuvwxyz0123456789'[Math.floor(Math.random() * 36)]; return s; };
      let myId = ''; try { myId = window.localStorage.getItem('capyDuKy.tyId') || ''; } catch (e) {}
      if (!/^[a-z0-9]{10}$/.test(myId)) { myId = rid(); try { window.localStorage.setItem('capyDuKy.tyId', myId); } catch (e) {} }
      let myName = ''; try { myName = (window.localStorage.getItem('capyDuKy.name') || '').slice(0, 16); } catch (e) {}
      if (!myName) myName = String(app.playerName || '').slice(0, 16) || ('Capy ' + myId.slice(0, 3).toUpperCase());
      const BADCH = new RegExp('[' + String.fromCharCode(0) + '-' + String.fromCharCode(31) + String.fromCharCode(127) + '-' + String.fromCharCode(159) + String.fromCharCode(0x200b) + '-' + String.fromCharCode(0x200f) + String.fromCharCode(0x2028) + '-' + String.fromCharCode(0x202e) + String.fromCharCode(0x2060) + '-' + String.fromCharCode(0x206f) + String.fromCharCode(0xfeff) + ']', 'g');
      const clean = (s, n) => String(s == null ? '' : s).replace(BADCH, '').replace(/\s+/g, ' ').trim().slice(0, n);
      const useCap = (n) => { try { return window.claude && typeof window.claude.use === 'function' ? window.claude.use(n).catch(() => null) : Promise.resolve(null); } catch (e) { return Promise.resolve(null); } };
      const NET = { db: null, room: null };
      const dbP = useCap('db').then((d) => { NET.db = d; return d; });
      const roomP = useCap('room').then((r) => { NET.room = r; return r; });

      // ---------- palette
      const COLORS = ['#ff9bb8', '#ffd36e', '#a6e8b0', '#8fd0ff', '#c9a2ff', '#ffffff', '#b07a4a', '#6b7a8f'];
      const TOOLS = [
        { k: 'b', vi: 'Khối', en: 'Block', ic: '🧱' }, { k: 'h', vi: 'Gai (mất tim)', en: 'Spikes (lose a heart)', ic: '⚠️' }, { k: 'p', vi: 'Lò xo', en: 'Spring', ic: '🟨' },
        { k: 'c', vi: 'Xu', en: 'Coin', ic: '🪙' }, { k: 'd0', vi: 'Hoa', en: 'Flower', ic: '🌸' }, { k: 'd1', vi: 'Cây', en: 'Tree', ic: '🌳' }, { k: 'd2', vi: 'Nấm', en: 'Mushroom', ic: '🍄' },
        { k: 'd3', vi: 'Sao', en: 'Star', ic: '⭐' }, { k: 'g', vi: 'Đích', en: 'Goal', ic: '🚩' }, { k: 's', vi: 'Xuất phát', en: 'Start', ic: '🏁' }, { k: 'x', vi: 'Tẩy', en: 'Eraser', ic: '🧽' }
      ];
      const DECO = { d0: '🌸', d1: '🌳', d2: '🍄', d3: '⭐', g: '🚩', s: '🏁' };
      const isSolid = (c) => !!c && (c[0] === 'b' || c === 'p');
      const validCode = (c) => typeof c === 'string' && (/^b[0-7]$/.test(c) || /^(h|p|c|g|s|d[0-3])$/.test(c));
      const W2 = 80, H2 = 20, N3 = 24, H3 = 16;
      const toCells = (arr, mode) => { const m = new Map(); (Array.isArray(arr) ? arr : []).slice(0, 4000).forEach((a) => { if (!Array.isArray(a)) return; const c = a[a.length - 1]; if (!validCode(c)) return;
        if (mode === '3d') { const [x, y, z] = a.map((v) => v | 0); if (x >= 0 && x < N3 && z >= 0 && z < N3 && y >= 0 && y < H3) m.set(x + ',' + y + ',' + z, c); }
        else { const [x, y] = a.map((v) => v | 0); if (x >= 0 && x < W2 && y >= 0 && y < H2) m.set(x + ',' + y, c); } }); return m; };
      const fromCells = (m) => Array.from(m.entries()).map(([k, c]) => k.split(',').map(Number).concat([c]));
      const newCells = (mode) => {
        const m = new Map();
        if (mode === '3d') { for (let x = 9; x < 15; x++) for (let z = 9; z < 15; z++) if ((x + z) % 2) m.set(x + ',0,' + z, 'b0'); m.set('3,0,3', 's'); m.set('20,0,20', 'g'); m.set('6,0,6', 'd1'); m.set('12,1,12', 'c'); }
        else { for (let x = 0; x < 24; x++) { m.set(x + ',0', 'b6'); m.set(x + ',1', 'b2'); } m.set('2,2', 's'); m.set('21,2', 'g'); m.set('8,2', 'd0'); m.set('12,4', 'c'); m.set('16,2', 'h'); }
        return m;
      };
      // built-in sample games made by the computer players
      const SAMPLES = (() => {
        const a = new Map(); for (let x = 0; x < 70; x++) { if (x % 11 === 7 || x % 11 === 8) continue; a.set(x + ',0', 'b6'); a.set(x + ',1', 'b0'); }
        [[5, 4], [14, 5], [26, 6], [38, 4], [50, 5], [60, 7]].forEach(([x, y]) => { for (let i = 0; i < 3; i++) a.set((x + i) + ',' + y, 'b4'); a.set((x + 1) + ',' + (y + 1), 'c'); });
        [12, 23, 34, 45, 56].forEach((x) => a.set(x + ',2', 'h')); a.set('30,2', 'p'); a.set('2,2', 's'); a.set('67,2', 'g'); [3, 10, 20, 33, 47, 62].forEach((x, i) => a.set(x + ',2', 'd' + (i % 4)));
        const b = new Map(); for (let i = 0; i < 10; i++) { const x = 3 + i * 2, z = 3 + (i % 2) * 3, y = Math.min(i, 6); b.set(x + ',' + y + ',' + z, 'b' + (i % 5)); if (i % 3 === 2) b.set(x + ',' + (y + 1) + ',' + z, 'c'); }
        b.set('2,0,3', 's'); b.set('22,6,6', 'b1'); b.set('22,7,6', 'g'); for (let x = 5; x < 20; x += 4) b.set(x + ',0,12', 'h'); b.set('10,0,16', 'p'); b.set('15,0,18', 'd1'); b.set('4,0,18', 'd0'); b.set('18,0,4', 'd2');
        return [{ gid: 'sample0001', name: 'Capy Hồng', mode: '2d', an: '🤖 Bánh Bao', aid: 'bot', cells: fromCells(a), plays: 128, likes: 31, sample: true },
          { gid: 'sample0002', name: 'Đảo Kẹo 3D', mode: '3d', an: '🤖 Mochi', aid: 'bot', cells: fromCells(b), plays: 96, likes: 24, sample: true }];
      })();


      // ---------- computer players publish a new game every 5 minutes (sometimes 10 or 15 when they are "out of ideas")
      const rng = (seed) => () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let x = Math.imul(seed ^ (seed >>> 15), 1 | seed); x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x; return ((x ^ (x >>> 14)) >>> 0) / 4294967296; };
      const BOT_EPOCH = Date.UTC(2026, 11, 16, 0, 0, 0), MIN = 60000;
      const botSchedule = (now) => {
        // deterministic for everyone: the same games appear at the same times on every device
        const out = []; let tt = BOT_EPOCH, i = 0;
        while (true) { const r = rng(9001 + i)(); const gap = r < 0.6 ? 5 : r < 0.85 ? 10 : 15; const nt = tt + gap * MIN; if (nt > now) return { list: out, next: nt }; tt = nt; out.push({ i, t: tt }); if (out.length > 30) out.shift(); i++; }
      };
      const BOT_AUTHORS = ['Bánh Bao', 'Mochi', 'Đậu Đỏ', 'Sữa Chua', 'Kẹo Dẻo', 'Trà Đá', 'Xíu Mại', 'Su Kem', 'Bơ Sữa', 'Bông'];
      const NAME_A = ['Đảo', 'Rừng', 'Lâu Đài', 'Núi', 'Thành Phố', 'Hang', 'Cầu', 'Vườn', 'Biển', 'Tháp'], NAME_B = ['Kẹo', 'Mây', 'Bánh Bao', 'Dâu', 'Sao', 'Capy', 'Trà Sữa', 'Cầu Vồng', 'Kem', 'Nấm'];
      const genBotGame = (i, t) => {
        const R = rng(777 + i * 31), ri = (a, b) => a + Math.floor(R() * (b - a + 1)), pick = (a) => a[Math.floor(R() * a.length)];
        const mode = R() < 0.5 ? '2d' : '3d', m = new Map();
        if (mode === '2d') {
          const len = ri(45, 75); let h = 2, x = 0; const col = 'b' + ri(0, 7), top = 'b' + pick([2, 0, 3, 4, 1]);
          m.set('2,' + h, 's');
          while (x < len) {
            const seg = ri(4, 9);
            for (let k = 0; k < seg && x < len; k++, x++) { for (let y = 0; y < h - 1; y++) m.set(x + ',' + y, col); m.set(x + ',' + (h - 1), top);
              if (x > 5 && k > 0 && k < seg - 1 && R() < 0.12) m.set(x + ',' + h, 'h'); else if (R() < 0.12) m.set(x + ',' + h, 'd' + ri(0, 3));
              if (R() < 0.1) m.set(x + ',' + (h + 2), 'c'); }
            let gapped = false; if (x > 6 && x < len - 6 && R() < 0.55) { x += ri(1, 3); gapped = true; }
            h = Math.max(2, Math.min(7, h + ri(-2, gapped ? 1 : 2)));
            if (R() < 0.35 && x < len - 8) { const py = h + ri(3, 4), px = x + ri(0, 2); for (let k = 0; k < 3; k++) m.set((px + k) + ',' + py, 'b' + ri(0, 7)); m.set((px + 1) + ',' + (py + 1), 'c'); m.set((px - 1) + ',' + h, 'p'); }
          }
          for (let y = 0; y < h; y++) for (let k = 0; k < 3; k++) m.set((x + k) + ',' + y, y === h - 1 ? top : col);
          m.set((x + 1) + ',' + h, 'g'); Array.from(m.keys()).forEach((k) => { if (m.get(k) === 's' && k !== '2,2') m.delete(k); });
          // make sure the start stands on ground
          m.set('2,2', 's'); m.set('2,1', top); m.set('2,0', col);
        } else {
          let x = ri(2, 4), z = ri(2, 4), y = 0, dir = R() < 0.5 ? [1, 0] : [0, 1];
          m.set(x + ',0,' + z, 's'); const cols = [ri(0, 7), ri(0, 7)];
          for (let s = 0; s < ri(14, 22); s++) {
            if (R() < 0.3) dir = R() < 0.5 ? [dir[1], dir[0]] : [-dir[1], -dir[0]];
            let nx = x + dir[0] * 2, nz = z + dir[1] * 2; if (nx < 1 || nx > N3 - 2 || nz < 1 || nz > N3 - 2) { dir = [-dir[0], -dir[1]]; nx = x + dir[0] * 2; nz = z + dir[1] * 2; }
            if (nx < 1 || nx > N3 - 2 || nz < 1 || nz > N3 - 2) { nx = x; nz = z; }
            const ny = Math.min(H3 - 3, Math.max(0, y + (R() < 0.55 ? 1 : 0)));
            x = nx; z = nz; y = ny; m.set(x + ',' + y + ',' + z, 'b' + cols[s % 2]);
            if (R() < 0.3) m.set(x + ',' + (y + 1) + ',' + z, 'c'); else if (R() < 0.15 && y > 0) m.set(x + ',' + (y + 1) + ',' + z, 'd3');
          }
          m.set(x + ',' + (y + 1) + ',' + z, 'g');
          for (let k = 0; k < ri(10, 22); k++) { const hx = ri(0, N3 - 1), hz = ri(0, N3 - 1), key = hx + ',0,' + hz; if (!m.has(key) && !m.has(hx + ',1,' + hz) && Math.hypot(hx - 3, hz - 3) > 3) m.set(key, R() < 0.6 ? 'h' : 'd' + ri(0, 2)); }
          if (R() < 0.5) { const px = ri(4, 20), pz = ri(4, 20); if (!m.has(px + ',0,' + pz)) m.set(px + ',0,' + pz, 'p'); }
        }
        const age = Math.max(0, (Date.now() - t) / MIN);
        return { gid: 'botg' + i.toString(36).padStart(6, '0'), name: pick(NAME_A) + ' ' + pick(NAME_B) + (mode === '3d' ? ' 3D' : ''), mode, an: '🤖 ' + pick(BOT_AUTHORS), aid: 'bot', cells: fromCells(m), plays: Math.floor(age * (0.4 + R())) + ri(0, 3), likes: Math.floor(age * R() * 0.3), t, sample: true, bot: true };
      };
      // ---------- overlay + screens
      const ov = document.createElement('div'); ov.id = 'capy-st';
      ov.style.cssText = 'position:fixed;inset:0;z-index:99999;background:#fdf3ff;overflow:hidden;font-family:"Trebuchet MS",sans-serif;color:#3b2a52;user-select:none;-webkit-user-select:none';
      const css = document.createElement('style');
      css.textContent = '#capy-st .sb{border:3px solid #3b2a52;border-radius:12px;font:inherit;font-weight:700;font-size:16px;color:#3b2a52;padding:7px 12px;cursor:pointer;box-shadow:0 3px 0 #3b2a52;background:#fff}' +
        '#capy-st .sb:active{transform:translateY(2px);box-shadow:0 1px 0 #3b2a52}#capy-st .card{border:3px solid #3b2a52;border-radius:14px;background:#fff;padding:10px;box-shadow:0 4px 0 #3b2a52}' +
        '#capy-st input,#capy-st textarea{border:3px solid #3b2a52;border-radius:10px;padding:7px 9px;font:inherit;font-size:16px;color:#3b2a52;min-width:0;user-select:text;-webkit-user-select:text}' +
        '#capy-st .chip{display:inline-block;border:2px solid #3b2a52;border-radius:9px;padding:1px 7px;font-size:13px;font-weight:700;background:#fff8ec}' +
        '#capy-st .toast{position:absolute;left:50%;top:14px;transform:translateX(-50%);z-index:30;background:#7ed08a;color:#fff;border:3px solid #2f6b3a;border-radius:12px;padding:5px 14px;font-weight:700;transition:opacity .3s;pointer-events:none;max-width:90%;text-align:center}';
      ov.appendChild(css);
      const body = document.createElement('div'); body.style.cssText = 'position:absolute;inset:0'; ov.appendChild(body);
      const toast = document.createElement('div'); toast.className = 'toast'; toast.style.opacity = '0'; ov.appendChild(toast);
      let toastT = 0; const say = (t, bad) => { toast.textContent = t; toast.style.background = bad ? '#ff8fae' : '#7ed08a'; toast.style.borderColor = bad ? '#b03a5e' : '#2f6b3a'; toast.style.opacity = '1'; clearTimeout(toastT); toastT = setTimeout(() => { toast.style.opacity = '0'; }, 2400); };
      document.body.appendChild(ov);
      const el = (tag, cssText, txt, parent) => { const e = document.createElement(tag); if (cssText) e.style.cssText = cssText; if (txt != null) e.textContent = txt; if (parent) parent.appendChild(e); return e; };
      const btn = (txt, bg, fn, parent, extra) => { const b = el('button', 'background:' + (bg || '#fff') + ';' + (extra || ''), txt, parent); b.type = 'button'; b.className = 'sb'; b.onclick = (e) => { e.stopPropagation(); sfx('ui'); fn(e); }; return b; };
      let cur = null; let alive = true;
      const show = (fn, ...a) => { if (cur && cur.dispose) { try { cur.dispose(); } catch (e) {} } body.textContent = ''; cur = fn(...a) || null; };
      const close = () => { if (!alive) return; alive = false; if (cur && cur.dispose) { try { cur.dispose(); } catch (e) {} } ov.remove(); sfx('uiBack'); };
      const page = (title, back) => {
        const wrap = el('div', 'position:absolute;inset:0;overflow:auto;padding:14px 12px 30px;box-sizing:border-box;display:flex;flex-direction:column;align-items:center;gap:12px', null, body);
        const top = el('div', 'width:100%;max-width:620px;display:flex;align-items:center;gap:8px', null, wrap);
        btn(L('← Quay lại', '← Back'), '#e8deff', back, top);
        el('h2', 'margin:0;flex:1;font-size:24px;text-align:center', title, top); el('span', 'width:90px', '', top);
        const col = el('div', 'width:100%;max-width:620px;display:flex;flex-direction:column;gap:10px', null, wrap);
        return col;
      };
      const drafts = () => { const d = LS.get('capyDuKy.stDrafts', []); return Array.isArray(d) ? d.filter((x) => x && /^[a-z0-9]{10}$/.test(x.id)) : []; };
      const saveDraft = (dr) => { const all = drafts().filter((x) => x.id !== dr.id); all.unshift({ id: dr.id, gid: dr.gid || '', name: clean(dr.name, 30) || 'Capy game', mode: dr.mode, cells: fromCells(dr.cells), t: Date.now() }); LS.set('capyDuKy.stDrafts', all.slice(0, 12)); };

      // ---------- HOME
      const home = () => {
        const col = page('🎬 Capies Studio', close);
        el('div', 'text-align:center;font-size:16px', L('Tự làm trò chơi 2D hoặc 3D, đăng lên cho bạn bè chơi và bình luận!', 'Build your own 2D or 3D game, publish it and let friends play and comment!'), col);
        btn('🎮 ' + L('Chơi trò của người khác', "Play others' games"), '#8fd0ff', () => show(browse), col, 'font-size:22px;padding:18px');
        btn('🛠️ ' + L('Tạo trò chơi', 'Create a game'), '#a6e8b0', () => show(create), col, 'font-size:22px;padding:18px');
        const nr = el('div', 'display:flex;gap:6px;align-items:center', null, col); el('b', '', L('Tên của bạn:', 'Your name:'), nr);
        const inp = el('input', 'flex:1', null, nr); inp.maxLength = 16; inp.value = myName;
        btn(L('Lưu', 'Save'), '#ffd36e', () => { const v = clean(inp.value, 16); if (!v) return; myName = v; try { window.localStorage.setItem('capyDuKy.name', v); } catch (e) {} say(L('Đã lưu tên', 'Name saved')); }, nr);
      };

      // ---------- CREATE
      const create = () => {
        const col = page('🛠️ ' + L('Tạo trò chơi', 'Create a game'), () => show(home));
        el('b', 'font-size:18px', L('Chọn kiểu trò chơi mới:', 'Pick a new game type:'), col);
        const row = el('div', 'display:flex;gap:10px', null, col);
        const nw = (mode) => show(editor, { id: rid(), gid: '', name: L('Trò của ', 'Game by ') + myName, mode, cells: newCells(mode) });
        btn('🟦 2D\n' + L('Nhảy qua màn', 'Side-scroller'), '#ffd36e', () => nw('2d'), row, 'flex:1;font-size:20px;padding:18px;white-space:pre-line');
        btn('🧊 3D\n' + L('Giống Roblox', 'Like Roblox'), '#c9a2ff', () => nw('3d'), row, 'flex:1;font-size:20px;padding:18px;white-space:pre-line');
        const ds = drafts();
        el('b', 'font-size:18px;margin-top:8px', '📂 ' + L('Trò của mình', 'My games') + ' (' + ds.length + ')', col);
        if (!ds.length) el('div', 'font-size:15px;color:#6b4f8a', L('Chưa có trò nào. Bấm 2D hoặc 3D để bắt đầu!', 'No games yet. Tap 2D or 3D to start!'), col);
        ds.forEach((d) => {
          const c = el('div', 'display:flex;align-items:center;gap:8px', null, el('div', '', null, col)); c.parentNode.className = 'card';
          const inf = el('div', 'flex:1;min-width:0', null, c); el('b', 'display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap', d.name, inf);
          el('span', '', (d.mode === '3d' ? '🧊 3D' : '🟦 2D') + (d.gid ? ' · 🚀 ' + L('đã đăng', 'published') : ''), inf).className = 'chip';
          btn('✏️ ' + L('Sửa', 'Edit'), '#a6e8b0', () => show(editor, { id: d.id, gid: d.gid, name: d.name, mode: d.mode === '3d' ? '3d' : '2d', cells: toCells(d.cells, d.mode) }), c);
          btn('🗑️', '#ffd1e6', () => { if (!confirm(L('Xoá trò này khỏi máy?', 'Delete this game from this device?'))) return; LS.set('capyDuKy.stDrafts', drafts().filter((x) => x.id !== d.id)); show(create); }, c);
        });
      };

      // ---------- BROWSE
      const browse = () => {
        const col = page('🎮 ' + L('Trò của mọi người', "Everyone's games"), () => show(home));
        const st = el('div', 'font-size:15px;color:#6b4f8a', L('Đang tải…', 'Loading…'), col);
        const nextC = el('div', 'align-self:center;font-weight:700', '', col); nextC.className = 'chip';
        const list = el('div', 'display:flex;flex-direction:column;gap:10px', null, col);
        const ago = (tt) => { const m2 = Math.max(0, Math.floor((Date.now() - tt) / MIN)); return m2 < 1 ? L('vừa xong', 'just now') : m2 < 60 ? m2 + L(' phút trước', ' min ago') : Math.floor(m2 / 60) + L(' giờ trước', ' h ago'); };
        const sch = botSchedule(Date.now()); const botGames = sch.list.slice().reverse().slice(0, 20).map((s) => genBotGame(s.i, s.t));
        const tick = () => { const left = Math.max(0, sch.next - Date.now()); if (left <= 0) { show(browse); return; } nextC.textContent = '🆕 ' + L('Trò mới của người máy sau ', 'Next computer-made game in ') + Math.floor(left / 60000) + ':' + String(Math.floor(left / 1000) % 60).padStart(2, '0'); };
        const iv = setInterval(tick, 1000); tick();
        const card = (g) => {
          const c = el('div', 'display:flex;align-items:center;gap:10px;cursor:pointer', null, list); c.className = 'card';
          el('div', 'font-size:34px', g.mode === '3d' ? '🧊' : '🟦', c);
          const inf = el('div', 'flex:1;min-width:0', null, c); el('b', 'display:block;font-size:18px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap', g.name, inf);
          el('div', 'font-size:14px', L('của ', 'by ') + g.an + (g.aid === myId ? ' (' + L('bạn', 'you') + ')' : ''), inf);
          const isNew = g.t && Date.now() - g.t < 5 * MIN;
          el('div', 'font-size:13px;color:#6b4f8a', (isNew ? '🆕 ' + L('Mới', 'New') + '  ·  ' : '') + '▶ ' + (g.plays || 0) + '  ·  ❤️ ' + (g.likes || 0) + (g.bot ? '  ·  ' + ago(g.t) : g.sample ? '  ·  ' + L('trò mẫu', 'sample') : ''), inf);
          if (isNew) c.style.background = '#fffbe0';
          btn('▶', '#a6e8b0', () => show(gamePage, g), c);
          c.onclick = () => show(gamePage, g);
        };
        dbP.then((db) => {
          if (!alive) return;
          if (!db) { st.textContent = L('Trò của bạn bè chỉ hiện khi mở game bằng link Claude và đã đăng nhập. Đây là trò của người máy:', "Friends' games only show on the Claude link while signed in. Here are the computer players' games:"); botGames.concat(SAMPLES).forEach(card); return; }
          db.collection('stGames').orderBy('t', 'desc').limit(60).get().then((snap) => {
            if (!alive) return;
            const gs = snap.docs.map((d) => { const x = d.data() || {}; return { gid: d.id, name: clean(x.name, 30) || 'Capy game', mode: x.mode === '3d' ? '3d' : '2d', an: clean(x.an, 16) || 'Capy', aid: typeof x.aid === 'string' ? x.aid : '', cells: x.cells, plays: Math.max(0, x.plays | 0), likes: Math.max(0, x.likes | 0), t: +x.t || 0 }; }).filter((g) => /^[a-z0-9]{10}$/.test(g.gid));
            st.textContent = '';
            gs.concat(botGames).sort((a, b) => (b.t || 0) - (a.t || 0)).concat(SAMPLES).forEach(card);
          }).catch(() => { st.textContent = L('Không tải được danh sách bạn bè. Trò của người máy:', "Could not load friends' games. Computer players' games:"); botGames.concat(SAMPLES).forEach(card); });
        });
        return { dispose: () => clearInterval(iv) };
      };

      // ---------- GAME PAGE: play, like, comments
      const gamePage = (g) => {
        const col = page(g.mode === '3d' ? '🧊 3D' : '🟦 2D', () => show(browse));
        const c = el('div', 'display:flex;flex-direction:column;gap:8px', null, col); c.className = 'card';
        el('b', 'font-size:24px', g.name, c);
        el('div', 'font-size:15px', L('Người làm: ', 'Made by: ') + g.an + (g.aid === myId ? ' 👑 ' + L('(bạn là Admin)', '(you are Admin)') : ''), c);
        const stats = el('div', 'font-size:14px;color:#6b4f8a', '▶ ' + (g.plays || 0) + L(' lượt chơi', ' plays') + '  ·  ❤️ ' + (g.likes || 0), c);
        const row = el('div', 'display:flex;gap:8px', null, c);
        btn('▶ ' + L('Chơi', 'Play'), '#a6e8b0', () => show(play, g, { back: () => show(gamePage, g) }), row, 'flex:1;font-size:20px');
        const liked = LS.get('capyDuKy.stLiked', []);
        const lb = btn((liked.indexOf(g.gid) >= 0 ? '💖 ' : '🤍 ') + L('Thích', 'Like'), '#ffd1e6', () => {
          const lk = LS.get('capyDuKy.stLiked', []); if (lk.indexOf(g.gid) >= 0) return;
          lk.push(g.gid); LS.set('capyDuKy.stLiked', lk.slice(-300)); g.likes = (g.likes || 0) + 1; lb.textContent = '💖 ' + L('Thích', 'Like'); stats.textContent = '▶ ' + (g.plays || 0) + L(' lượt chơi', ' plays') + '  ·  ❤️ ' + g.likes;
          if (NET.db && !g.sample) NET.db.doc('stGames/' + g.gid).update({ likes: g.likes }).catch(() => {});
        }, row);
        // comments
        const cc = el('div', 'display:flex;flex-direction:column;gap:8px', null, col); cc.className = 'card';
        el('b', 'font-size:18px', '💬 ' + L('Bình luận', 'Comments'), cc);
        const lst = el('div', 'display:flex;flex-direction:column;gap:6px', null, cc);
        const addC = (cm) => { const d = el('div', 'border:2px solid #3b2a52;border-radius:10px;padding:5px 8px;background:#fff8ec', null, lst); el('b', '', (cm.id === g.aid ? '👑 Admin · ' : '') + cm.n + ': ', d); el('span', '', cm.text, d); };
        const form = el('div', 'display:flex;gap:6px', null, cc);
        const inp = el('input', 'flex:1', null, form); inp.maxLength = 120; inp.placeholder = L('Viết bình luận…', 'Write a comment…');
        const send = () => {
          const tx = clean(inp.value, 120); if (!tx) return;
          if (!NET.db || g.sample) { addC({ n: myName, id: myId, text: tx }); inp.value = ''; if (!NET.db) say(L('Bình luận chỉ lưu online trên link Claude', 'Comments are saved only on the Claude link'), true); return; }
          NET.db.collection('stComments').add({ gid: g.gid, n: myName, id: myId, text: tx, t: Date.now() }).then(() => { inp.value = ''; load(); }).catch(() => say(L('Chưa gửi được (cần quyền Người đóng góp)', 'Could not post (Contributor access needed)'), true));
        };
        btn(L('Gửi', 'Send'), '#8fd0ff', send, form); inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') send(); });
        const load = () => {
          lst.textContent = '';
          if (g.sample) { const R = rng(g.gid.length + (g.t | 0) % 9973), CM = [L('Trò này vui quá!', 'This is so fun!'), L('Khó ghê, mình rơi hoài 😂', 'So hard, I keep falling 😂'), L('Đẹp quá!', 'So pretty!'), L('Mình về đích rồi nè!', 'I made it to the goal!'), L('Làm thêm màn nữa đi!', 'Make another level!')], NM = ['🤖 Đậu Đỏ', '🤖 Kẹo Dẻo', '🤖 Su Kem', '🤖 Trà Đá'];
            const n = 1 + Math.floor(R() * 3); for (let k = 0; k < n; k++) addC({ n: NM[Math.floor(R() * NM.length)], id: '', text: CM[Math.floor(R() * CM.length)] }); addC({ n: g.an, id: g.aid, text: L('Cảm ơn bạn đã chơi nha!', 'Thanks for playing!') }); return; }
          if (!NET.db) { el('div', 'font-size:14px;color:#6b4f8a', L('Mở bằng link Claude để xem bình luận.', 'Open on the Claude link to see comments.'), lst); return; }
          NET.db.collection('stComments').where('gid', '==', g.gid).limit(200).get().then((snap) => {
            const cs = snap.docs.map((d) => { const x = d.data() || {}; return { n: clean(x.n, 16) || 'Capy', id: typeof x.id === 'string' ? x.id : '', text: clean(x.text, 120), t: +x.t || 0 }; }).filter((x) => x.text).sort((a, b) => b.t - a.t);
            lst.textContent = ''; if (!cs.length) el('div', 'font-size:14px;color:#6b4f8a', L('Chưa có bình luận nào.', 'No comments yet.'), lst); cs.forEach(addC);
          }).catch(() => {});
        };
        dbP.then(() => { if (alive) load(); });
      };

      // ---------- three.js loader
      const needThree = (cb) => { if (window.THREE) { cb(); return; } const sc = document.createElement('script'); sc.src = threeUrl; sc.onload = cb; sc.onerror = () => say(L('Không tải được 3D, kiểm tra mạng nhé', 'Could not load 3D, check your connection'), true); document.head.appendChild(sc); };

      // ---------- shared 2D drawing
      const drawCapy2 = (x, ctx, px, py, s, face, tint) => {
        // px,py: bottom-centre in screen px; s: cell size
        const w = s * 0.9, h = s * 0.62, bx = px - w / 2, by = py - h;
        x.fillStyle = tint || '#c98a5a'; x.fillRect(bx, by, w, h);
        const hx = face > 0 ? bx + w * 0.62 : bx - w * 0.12; x.fillRect(hx, by - h * 0.35, w * 0.5, h * 0.75);
        x.fillStyle = '#7a4a2a'; x.fillRect(hx + w * (face > 0 ? 0.08 : 0.32), by - h * 0.5, w * 0.1, h * 0.18);
        x.fillStyle = '#2b2340'; x.fillRect(hx + w * (face > 0 ? 0.3 : 0.1), by - h * 0.15, w * 0.08, w * 0.08);
        x.fillStyle = '#e8b48a'; x.fillRect(face > 0 ? hx + w * 0.36 : hx, by + h * 0.05, w * 0.14, h * 0.25);
        x.fillStyle = '#7a4a2a'; x.fillRect(bx + w * 0.1, py - h * 0.12, w * 0.16, h * 0.12); x.fillRect(bx + w * 0.7, py - h * 0.12, w * 0.16, h * 0.12);
      };
      const drawCell2 = (x, c, sx, sy, s, t) => {
        if (c[0] === 'b') { const col = COLORS[+c[1]] || COLORS[0]; x.fillStyle = col; x.fillRect(sx, sy, s, s); x.fillStyle = 'rgba(0,0,0,.14)'; x.fillRect(sx, sy + s * 0.8, s, s * 0.2); x.fillStyle = 'rgba(255,255,255,.35)'; x.fillRect(sx, sy, s, s * 0.14); x.strokeStyle = 'rgba(59,42,82,.35)'; x.lineWidth = 1; x.strokeRect(sx + 0.5, sy + 0.5, s - 1, s - 1); }
        else if (c === 'h') { x.fillStyle = '#e8475a'; for (let i = 0; i < 3; i++) { x.beginPath(); x.moveTo(sx + i * s / 3, sy + s); x.lineTo(sx + (i + 0.5) * s / 3, sy + s * 0.25); x.lineTo(sx + (i + 1) * s / 3, sy + s); x.fill(); } }
        else if (c === 'p') { x.fillStyle = '#ffd23f'; x.fillRect(sx, sy + s * 0.55, s, s * 0.45); x.fillStyle = '#ff7a1a'; x.fillRect(sx + s * 0.1, sy + s * 0.4, s * 0.8, s * 0.16); }
        else if (c === 'c') { const r = s * 0.3 * (0.7 + 0.3 * Math.abs(Math.cos(t / 300))); x.fillStyle = '#ffd23f'; x.beginPath(); x.ellipse(sx + s / 2, sy + s / 2, r, s * 0.3, 0, 0, Math.PI * 2); x.fill(); x.strokeStyle = '#b07800'; x.lineWidth = 2; x.stroke(); }
        else if (DECO[c]) { x.font = Math.round(s * 0.85) + 'px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = '#3b2a52'; x.fillText(DECO[c], sx + s / 2, sy + s / 2 + 1); }
      };
      const nameTag = (x, txt, cx, y, admin) => { x.font = 'bold 13px "Trebuchet MS",sans-serif'; const w = x.measureText(txt).width + 12; x.fillStyle = admin ? '#ffe08a' : 'rgba(255,255,255,.92)'; x.strokeStyle = '#3b2a52'; x.lineWidth = 2; x.beginPath(); if (x.roundRect) x.roundRect(cx - w / 2, y - 18, w, 18, 6); else x.rect(cx - w / 2, y - 18, w, 18); x.fill(); x.stroke(); x.fillStyle = '#3b2a52'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(txt, cx, y - 9); };
      const bubble2 = (x, txt, cx, y) => { x.font = '14px "Trebuchet MS",sans-serif'; const w = Math.min(240, x.measureText(txt).width + 16); x.fillStyle = '#fff'; x.strokeStyle = '#3b2a52'; x.lineWidth = 2; x.beginPath(); if (x.roundRect) x.roundRect(cx - w / 2, y - 26, w, 24, 8); else x.rect(cx - w / 2, y - 26, w, 24); x.fill(); x.stroke(); x.fillStyle = '#3b2a52'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(txt.length > 32 ? txt.slice(0, 31) + '…' : txt, cx, y - 14); };

      // ---------- EDITOR
      const editor = (dr) => {
        const disp = [];
        const wrap = el('div', 'position:absolute;inset:0;display:flex;flex-direction:column', null, body);
        const top = el('div', 'display:flex;gap:6px;align-items:center;padding:8px;flex-wrap:wrap;background:#fff8ec;border-bottom:3px solid #3b2a52;z-index:2', null, wrap);
        btn('←', '#e8deff', () => { saveDraft(dr); show(create); }, top);
        const nameIn = el('input', 'flex:1;min-width:110px', null, top); nameIn.maxLength = 30; nameIn.value = dr.name; nameIn.oninput = () => { dr.name = nameIn.value; };
        el('span', '', dr.mode === '3d' ? '🧊 3D' : '🟦 2D', top).className = 'chip';
        btn('💾 ' + L('Lưu', 'Save'), '#ffd36e', () => { saveDraft(dr); say(L('Đã lưu vào máy', 'Saved on this device')); }, top);
        btn('▶ ' + L('Thử', 'Test'), '#a6e8b0', () => { saveDraft(dr); show(play, { gid: dr.gid || 'test', name: clean(dr.name, 30) || 'Capy game', mode: dr.mode, cells: fromCells(dr.cells), an: myName, aid: myId }, { test: true, back: () => show(editor, dr) }); }, top);
        btn('🚀 ' + L('Đăng', 'Publish'), '#8fd0ff', () => {
          const arr = fromCells(dr.cells); if (!arr.some((a) => a[a.length - 1] === 's')) { say(L('Cần đặt 🏁 Xuất phát trước', 'Place a 🏁 Start first'), true); return; }
          if (!NET.db) { say(L('Đăng trò chỉ có khi mở bằng link Claude và đã đăng nhập', 'Publishing only works on the Claude link while signed in'), true); return; }
          if (!dr.gid) dr.gid = rid(); const nm = clean(dr.name, 30) || 'Capy game';
          const ref = NET.db.doc('stGames/' + dr.gid);
          ref.get().then((s0) => { const old = s0.exists ? s0.data() || {} : {}; return ref.set({ name: nm, mode: dr.mode, cells: arr, an: myName, aid: myId, plays: old.plays | 0, likes: old.likes | 0, t: Date.now() }); })
            .then(() => { saveDraft(dr); say('🚀 ' + L('Đã đăng! Mọi người có thể chơi rồi', 'Published! Everyone can play it now')); sfx('win'); })
            .catch(() => say(L('Chưa đăng được (cần quyền Người đóng góp)', 'Could not publish (Contributor access needed)'), true));
        }, top);
        const stage = el('div', 'position:relative;flex:1;overflow:hidden;touch-action:none;background:#bfe6ff', null, wrap);
        const pal = el('div', 'display:flex;gap:5px;padding:6px;overflow-x:auto;background:#fff8ec;border-top:3px solid #3b2a52;z-index:2;align-items:center', null, wrap);
        let tool = 'b', color = 0;
        const tb = {};
        TOOLS.forEach((t) => { const b = btn(t.ic, '#fff', () => { tool = t.k; mark(); hint.textContent = L(t.vi, t.en); }, pal, 'font-size:22px;padding:4px 8px;flex:none'); b.title = L(t.vi, t.en); tb[t.k] = b; });
        const sw = el('div', 'display:flex;gap:3px;flex:none;margin-left:4px', null, pal);
        const cs = COLORS.map((c, i) => { const b = el('button', 'width:28px;height:28px;border:3px solid #3b2a52;border-radius:8px;background:' + c + ';cursor:pointer;flex:none', null, sw); b.type = 'button'; b.onclick = () => { color = i; tool = 'b'; mark(); }; return b; });
        const mark = () => { Object.keys(tb).forEach((k) => { tb[k].style.background = k === tool ? '#ffd36e' : '#fff'; }); cs.forEach((b, i) => { b.style.outline = tool === 'b' && i === color ? '3px solid #ff5a7a' : 'none'; }); };
        mark();
        const hint = el('div', 'position:absolute;left:8px;bottom:8px;background:rgba(255,255,255,.9);border:2px solid #3b2a52;border-radius:9px;padding:2px 8px;font-size:13px;font-weight:700;z-index:2;pointer-events:none', L('Khối', 'Block'), stage);
        el('div', 'position:absolute;right:8px;bottom:8px;background:rgba(255,255,255,.9);border:2px solid #3b2a52;border-radius:9px;padding:2px 8px;font-size:12px;z-index:2;pointer-events:none;max-width:55%', dr.mode === '3d' ? L('Chạm để đặt · kéo để xoay · 2 ngón/lăn chuột để phóng to', 'Tap to place · drag to rotate · pinch/wheel to zoom') : L('Chạm để đặt · kéo để cuộn màn', 'Tap to place · drag to scroll'), stage);
        const codeNow = () => (tool === 'b' ? 'b' + color : tool);
        const putCell = (key, code) => {
          if (code === 'x') { dr.cells.delete(key); return true; }
          if (dr.cells.size >= 3000 && !dr.cells.has(key)) { say(L('Đã đủ 3000 ô rồi', 'Reached 3000 cells'), true); return false; }
          if (code === 's') Array.from(dr.cells.entries()).forEach(([k, c]) => { if (c === 's') dr.cells.delete(k); });
          dr.cells.set(key, code); return true;
        };
        if (dr.mode === '3d') edit3d(dr, stage, codeNow, putCell, disp); else edit2d(dr, stage, codeNow, putCell, disp);
        return { dispose: () => { saveDraft(dr); disp.forEach((f) => { try { f(); } catch (e) {} }); } };
      };

      const edit2d = (dr, stage, codeNow, putCell, disp) => {
        const cv = el('canvas', 'position:absolute;inset:0;width:100%;height:100%;display:block', null, stage); const x = cv.getContext('2d');
        let S = 32, camX = 0, raf = 0, run = true;
        const fit = () => { const r = stage.getBoundingClientRect(), dpr = Math.min(2, window.devicePixelRatio || 1); cv.width = Math.max(10, r.width * dpr); cv.height = Math.max(10, r.height * dpr); x.setTransform(dpr, 0, 0, dpr, 0, 0); S = Math.max(22, Math.min(44, r.height / 13)); };
        fit();
        const draw = (t) => {
          if (!run) return; raf = requestAnimationFrame(draw);
          const r = stage.getBoundingClientRect(); if (Math.abs(r.width * Math.min(2, window.devicePixelRatio || 1) - cv.width) > 2) fit();
          const Wp = r.width, Hp = r.height; const gy = Hp - 8;
          x.fillStyle = '#bfe6ff'; x.fillRect(0, 0, Wp, Hp);
          x.strokeStyle = 'rgba(59,42,82,.12)'; x.lineWidth = 1;
          for (let i = Math.floor(camX); i <= camX + Wp / S + 1; i++) { const sx = (i - camX) * S; x.beginPath(); x.moveTo(sx, gy - H2 * S); x.lineTo(sx, gy); x.stroke(); }
          for (let j = 0; j <= H2; j++) { const sy = gy - j * S; x.beginPath(); x.moveTo(0, sy); x.lineTo(Wp, sy); x.stroke(); }
          x.fillStyle = 'rgba(232,71,90,.25)'; x.fillRect((W2 - camX) * S, 0, 4, Hp);
          dr.cells.forEach((c, k) => { const [cx, cy] = k.split(',').map(Number); const sx = (cx - camX) * S, sy = gy - (cy + 1) * S; if (sx < -S || sx > Wp) return; drawCell2(x, c, sx, sy, S, t); });
        };
        raf = requestAnimationFrame(draw);
        let down = null;
        const cellAt = (e) => { const r = cv.getBoundingClientRect(); const gy = r.height - 8; return [Math.floor((e.clientX - r.left) / S + camX), Math.floor((gy - (e.clientY - r.top)) / S)]; };
        cv.addEventListener('pointerdown', (e) => { down = { x: e.clientX, y: e.clientY, cam: camX, moved: false }; try { cv.setPointerCapture(e.pointerId); } catch (er) {} });
        cv.addEventListener('pointermove', (e) => { if (!down) return; const dx = e.clientX - down.x; if (Math.abs(dx) > 8) down.moved = true; if (down.moved) camX = Math.max(0, Math.min(W2 - 4, down.cam - dx / S)); });
        cv.addEventListener('pointerup', (e) => { if (down && !down.moved) { const [cx, cy] = cellAt(e); if (cx >= 0 && cx < W2 && cy >= 0 && cy < H2) { if (putCell(cx + ',' + cy, codeNow())) sfx('bump'); } } down = null; });
        cv.addEventListener('wheel', (e) => { camX = Math.max(0, Math.min(W2 - 4, camX + (e.deltaY + e.deltaX) / S)); e.preventDefault(); }, { passive: false });
        disp.push(() => { run = false; cancelAnimationFrame(raf); });
      };

      // ---------- 3D helpers (scene, meshes for a cell)
      const make3d = (stage, disp) => {
        const T = window.THREE;
        const ren = new T.WebGLRenderer({ antialias: true }); ren.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2)); ren.shadowMap.enabled = true;
        const NEWCM = parseInt(T.REVISION, 10) >= 152;
        ren.domElement.style.cssText = 'position:absolute;left:0;top:0;width:100%;height:100%;display:block;touch-action:none'; stage.appendChild(ren.domElement);
        const s = new T.Scene(); s.background = new T.Color('#bfe6ff'); s.fog = new T.Fog('#d8f0ff', 60, 140);
        const cam = new T.PerspectiveCamera(55, 1, 0.1, 300);
        s.add(new T.HemisphereLight('#ffffff', '#d9c4cf', NEWCM ? 0.75 : 0.6)); const sun = new T.DirectionalLight('#fff4e0', NEWCM ? 0.8 : 0.55); sun.position.set(-10, 30, 20); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -20, right: 20, top: 20, bottom: -20 }); sun.target.position.set(12, 0, 12); s.add(sun); s.add(sun.target);
        const mats = {}; const M = (c) => mats[c] || (mats[c] = new T.MeshLambertMaterial({ color: c }));
        const geo = { box: new T.BoxGeometry(1, 1, 1) };
        const tex = (cv) => { const t = new T.CanvasTexture(cv); if (NEWCM && T.SRGBColorSpace) t.colorSpace = T.SRGBColorSpace; return t; };
        const base = new T.Mesh(new T.BoxGeometry(N3, 1, N3), M('#9fe0a8')); base.position.set(N3 / 2, -0.5, N3 / 2); base.receiveShadow = true; s.add(base);
        const grass = new T.Mesh(new T.PlaneGeometry(300, 300), M('#bfe8c4')); grass.rotation.x = -Math.PI / 2; grass.position.y = -3; s.add(grass);
        const part = (g, w, h, d, c, X, Y, Z) => { const m = new T.Mesh(new T.BoxGeometry(w, h, d), M(c)); m.position.set(X, Y, Z); m.castShadow = true; m.receiveShadow = true; g.add(m); return m; };
        const cellMesh = (code, X, Y, Z) => {
          const g = new T.Group(); g.position.set(X + 0.5, Y, Z + 0.5);
          if (code[0] === 'b') { const m = new T.Mesh(geo.box, M(COLORS[+code[1]] || COLORS[0])); m.position.y = 0.5; m.castShadow = true; m.receiveShadow = true; g.add(m); }
          else if (code === 'h') { part(g, 1, 0.3, 1, '#c0392b', 0, 0.15, 0); for (let i = 0; i < 4; i++) { const cn = new T.Mesh(new T.ConeGeometry(0.18, 0.5, 6), M('#e8475a')); cn.position.set((i % 2 ? 0.22 : -0.22), 0.55, (i < 2 ? 0.22 : -0.22)); g.add(cn); } }
          else if (code === 'p') { part(g, 1, 0.5, 1, '#ffd23f', 0, 0.25, 0); part(g, 0.8, 0.12, 0.8, '#ff7a1a', 0, 0.56, 0); }
          else if (code === 'c') { const m = new T.Mesh(new T.CylinderGeometry(0.3, 0.3, 0.08, 16), M('#ffd23f')); m.rotation.x = Math.PI / 2; m.position.y = 0.5; g.add(m); g.userData.spin = m; }
          else if (code === 'd0') { part(g, 0.08, 0.5, 0.08, '#4fae66', 0, 0.25, 0); const f = new T.Mesh(new T.SphereGeometry(0.2, 8, 8), M('#ff9bb8')); f.position.y = 0.55; g.add(f); }
          else if (code === 'd1') { part(g, 0.25, 0.8, 0.25, '#8b5a3c', 0, 0.4, 0); part(g, 0.9, 0.8, 0.9, '#7ed08a', 0, 1.1, 0); }
          else if (code === 'd2') { part(g, 0.2, 0.4, 0.2, '#fff3e0', 0, 0.2, 0); const c = new T.Mesh(new T.SphereGeometry(0.35, 10, 8, 0, Math.PI * 2, 0, Math.PI / 2), M('#e8475a')); c.position.y = 0.4; g.add(c); }
          else if (code === 'd3') { const st = new T.Mesh(new T.OctahedronGeometry(0.35), M('#ffe14a')); st.position.y = 0.55; g.add(st); g.userData.spin = st; }
          else if (code === 'g') { part(g, 0.1, 1.8, 0.1, '#ffffff', 0, 0.9, 0); part(g, 0.6, 0.4, 0.05, '#e8475a', 0.32, 1.55, 0); part(g, 0.9, 0.1, 0.9, '#ffd36e', 0, 0.05, 0); }
          else if (code === 's') { part(g, 0.9, 0.1, 0.9, '#7ed08a', 0, 0.05, 0); part(g, 0.5, 0.12, 0.5, '#ffffff', 0, 0.12, 0); }
          return g;
        };
        const capyModel = (body, hat) => {
          const g = new T.Group(); const add = (w, h, d, c, X, Y, Z) => part(g, w, h, d, c, X, Y, Z);
          add(1.6, 1.1, 2, body, 0, 0.95, 0); add(1.3, 1.1, 1.2, body, 0, 1.6, 1.1); add(0.9, 0.6, 0.5, '#e8b48a', 0, 1.4, 1.75);
          add(0.18, 0.18, 0.05, '#2b2340', -0.35, 1.85, 1.71); add(0.18, 0.18, 0.05, '#2b2340', 0.35, 1.85, 1.71); add(0.25, 0.25, 0.25, '#7a4a2a', -0.45, 2.25, 0.9); add(0.25, 0.25, 0.25, '#7a4a2a', 0.45, 2.25, 0.9);
          [[-0.5, 0.2, 0.6], [0.5, 0.2, 0.6], [-0.5, 0.2, -0.6], [0.5, 0.2, -0.6]].forEach((l) => add(0.4, 0.5, 0.4, '#7a4a2a', l[0], l[1], l[2]));
          if (hat) { add(1.35, 0.35, 1.25, hat, 0, 2.3, 1.05); add(1.35, 0.12, 0.5, hat, 0, 2.15, 1.8); }
          const outer = new T.Group(); g.scale.set(0.42, 0.42, 0.42); g.position.y = -0.08; outer.add(g); return outer;
        };
        const label = (txt, bg, fg) => {
          const c = document.createElement('canvas'), x = c.getContext('2d'); x.font = 'bold 40px "Trebuchet MS",sans-serif'; const w = Math.ceil(x.measureText(txt).width + 40); c.width = Math.min(1024, w); c.height = 64;
          x.fillStyle = bg; x.strokeStyle = '#3b2a52'; x.lineWidth = 6; x.beginPath(); if (x.roundRect) x.roundRect(3, 3, c.width - 6, 58, 18); else x.rect(3, 3, c.width - 6, 58); x.fill(); x.stroke();
          x.font = 'bold 40px "Trebuchet MS",sans-serif'; x.fillStyle = fg; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(txt, c.width / 2, 34);
          const sp = new T.Sprite(new T.SpriteMaterial({ map: tex(c), depthTest: false, transparent: true })); sp.renderOrder = 9; sp.scale.set(c.width / 140, 64 / 140, 1); return sp;
        };
        let sw = 0, sh = 0;
        const fit = () => { const w = stage.clientWidth, h = stage.clientHeight; if (!w || !h || (w === sw && h === sh)) return; sw = w; sh = h; ren.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); };
        disp.push(() => { try { ren.dispose(); ren.forceContextLoss && ren.forceContextLoss(); } catch (e) {} });
        return { T, ren, s, cam, M, cellMesh, capyModel, label, base, fit };
      };
      const orbit = (dom, o) => {
        // o: {yaw, pitch, dist, onTap(e)} ; drag rotates, pinch/wheel zooms, short tap calls onTap
        const ptrs = {}; let p0 = 0, d0 = 0, down = null;
        dom.addEventListener('pointerdown', (e) => { ptrs[e.pointerId] = { x: e.clientX, y: e.clientY }; try { dom.setPointerCapture(e.pointerId); } catch (er) {} const k = Object.keys(ptrs); if (k.length === 1) down = { x: e.clientX, y: e.clientY, moved: false }; if (k.length === 2) { const a = ptrs[k[0]], b = ptrs[k[1]]; p0 = Math.hypot(a.x - b.x, a.y - b.y) || 1; d0 = o.dist; if (down) down.moved = true; } e.preventDefault(); });
        dom.addEventListener('pointermove', (e) => { const p = ptrs[e.pointerId]; if (!p) return; const k = Object.keys(ptrs);
          if (k.length >= 2) { p.x = e.clientX; p.y = e.clientY; const a = ptrs[k[0]], b = ptrs[k[1]]; o.dist = Math.max(o.min || 6, Math.min(o.max || 60, d0 * p0 / (Math.hypot(a.x - b.x, a.y - b.y) || 1))); return; }
          const dx = e.clientX - p.x, dy = e.clientY - p.y; p.x = e.clientX; p.y = e.clientY; if (down && Math.hypot(e.clientX - down.x, e.clientY - down.y) > 8) down.moved = true;
          if (down && down.moved) { o.yaw -= dx * 0.008; o.pitch = Math.max(0.12, Math.min(1.45, o.pitch + dy * 0.005)); } });
        const up = (e) => { const was = ptrs[e.pointerId]; delete ptrs[e.pointerId]; if (was && down && !down.moved && !Object.keys(ptrs).length && o.onTap) o.onTap(e); if (!Object.keys(ptrs).length) down = null; };
        dom.addEventListener('pointerup', up); dom.addEventListener('pointercancel', (e) => { delete ptrs[e.pointerId]; down = null; });
        dom.addEventListener('wheel', (e) => { o.dist = Math.max(o.min || 6, Math.min(o.max || 60, o.dist * (e.deltaY > 0 ? 1.1 : 0.9))); e.preventDefault(); }, { passive: false });
      };

      const edit3d = (dr, stage, codeNow, putCell, disp) => {
        const loading = el('div', 'position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:20px;font-weight:700', L('Đang mở 3D…', 'Loading 3D…'), stage);
        let run = true; disp.push(() => { run = false; });
        needThree(() => {
          if (!run || !alive) return; loading.remove();
          const W = make3d(stage, disp), T = W.T;
          const grid = new T.GridHelper(N3, N3, '#3b2a52', '#6b8a70'); grid.position.set(N3 / 2, 0.01, N3 / 2); grid.material.opacity = 0.35; grid.material.transparent = true; W.s.add(grid);
          const meshes = new Map();
          const add = (k, c) => { const [X, Y, Z] = k.split(',').map(Number); const g = W.cellMesh(c, X, Y, Z); g.userData.key = k; W.s.add(g); meshes.set(k, g); };
          dr.cells.forEach((c, k) => add(k, c));
          const ghost = new T.Mesh(new T.BoxGeometry(1.02, 1.02, 1.02), new T.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.35, depthWrite: false })); ghost.visible = false; W.s.add(ghost);
          const o = { yaw: -0.6, pitch: 0.75, dist: 30, min: 6, max: 60 };
          const ray = new T.Raycaster(), v2 = new T.Vector2();
          const pick = (e) => {
            const r = W.ren.domElement.getBoundingClientRect(); v2.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1); ray.setFromCamera(v2, W.cam);
            const objs = Array.from(meshes.values()).concat([W.base]); const hits = ray.intersectObjects(objs, true); if (!hits.length) return null;
            const h = hits[0]; let obj = h.object; while (obj && !obj.userData.key && obj !== W.base) obj = obj.parent;
            if (obj === W.base || !obj) { const X = Math.floor(h.point.x), Z = Math.floor(h.point.z); return { place: [X, 0, Z], erase: null }; }
            const [X, Y, Z] = obj.userData.key.split(',').map(Number);
            const n = h.face ? h.face.normal.clone().transformDirection(h.object.matrixWorld) : new T.Vector3(0, 1, 0);
            const ax = Math.abs(n.x), ay = Math.abs(n.y), az = Math.abs(n.z);
            const d = ay >= ax && ay >= az ? [0, Math.sign(n.y), 0] : ax >= az ? [Math.sign(n.x), 0, 0] : [0, 0, Math.sign(n.z)];
            return { place: [X + d[0], Y + d[1], Z + d[2]], erase: obj.userData.key };
          };
          o.onTap = (e) => {
            const p = pick(e); if (!p) return; const code = codeNow();
            if (code === 'x') { if (p.erase) { putCell(p.erase, 'x'); const m = meshes.get(p.erase); if (m) { W.s.remove(m); meshes.delete(p.erase); } sfx('bump'); } return; }
            const [X, Y, Z] = p.place; if (X < 0 || X >= N3 || Z < 0 || Z >= N3 || Y < 0 || Y >= H3) return;
            const k = X + ',' + Y + ',' + Z;
            if (code === 's') meshes.forEach((m, kk) => { if (dr.cells.get(kk) === 's') { W.s.remove(m); meshes.delete(kk); } });
            if (!putCell(k, code)) return; const old = meshes.get(k); if (old) { W.s.remove(old); meshes.delete(k); } add(k, code); sfx('bump');
            ghost.position.set(X + 0.5, Y + 0.5, Z + 0.5); ghost.visible = true; ghostT = 0.4;
          };
          orbit(W.ren.domElement, o);
          let ghostT = 0, last = performance.now(), raf = 0;
          const loop = (now) => { if (!run) return; raf = requestAnimationFrame(loop); const dt = Math.min(0.1, (now - last) / 1000); last = now; W.fit();
            const c = new T.Vector3(N3 / 2, 0, N3 / 2); W.cam.position.set(c.x + Math.sin(o.yaw) * Math.cos(o.pitch) * o.dist, Math.sin(o.pitch) * o.dist, c.z + Math.cos(o.yaw) * Math.cos(o.pitch) * o.dist); W.cam.lookAt(c);
            meshes.forEach((m) => { if (m.userData.spin) m.userData.spin.rotation.y += dt * 2; });
            if (ghostT > 0) { ghostT -= dt; if (ghostT <= 0) ghost.visible = false; }
            W.ren.render(W.s, W.cam); };
          raf = requestAnimationFrame(loop); disp.push(() => cancelAnimationFrame(raf));
        });
      };

      // ---------- PLAY (2D and 3D), with online friends, admin tag and chat
      const play = (g, opt) => {
        opt = opt || {}; const disp = []; const mode = g.mode === '3d' ? '3d' : '2d';
        const cells = toCells(g.cells, mode);
        const wrap = el('div', 'position:absolute;inset:0', null, body);
        const stage = el('div', 'position:absolute;inset:0;touch-action:none;background:#bfe6ff', null, wrap);
        const hud = el('div', 'position:absolute;left:8px;right:8px;top:8px;display:flex;gap:6px;flex-wrap:wrap;align-items:center;z-index:3;pointer-events:none', null, wrap);
        const back = btn('←', '#e8deff', () => opt.back ? opt.back() : show(browse), hud, 'pointer-events:auto');
        const hearts = el('span', 'font-size:18px', '', hud); hearts.className = 'chip';
        const coinsC = el('span', 'font-size:18px', '', hud); coinsC.className = 'chip';
        const timeC = el('span', 'font-size:18px', '', hud); timeC.className = 'chip';
        const title = el('span', 'font-size:14px', g.name + (opt.test ? ' · ' + L('thử', 'test') : ''), hud); title.className = 'chip';
        const peopleC = el('span', 'font-size:14px;display:none', '', hud); peopleC.className = 'chip';
        void back;
        // controls
        const joy = el('div', 'position:absolute;left:18px;bottom:18px;width:112px;height:112px;border-radius:50%;background:rgba(255,255,255,.5);border:3px solid rgba(59,42,82,.5);z-index:3;touch-action:none', null, wrap);
        const knob = el('i', 'position:absolute;left:34px;top:34px;width:40px;height:40px;border-radius:50%;background:#fff;border:3px solid #3b2a52;pointer-events:none', null, joy);
        const jb = el('button', 'position:absolute;right:18px;bottom:24px;width:88px;height:88px;border-radius:50%;background:#ffad42;border:4px solid #3b2a52;color:#3b2a52;font:inherit;font-weight:800;font-size:18px;box-shadow:0 5px 0 #3b2a52;z-index:3;touch-action:none', L('NHẢY', 'JUMP'), wrap); jb.type = 'button';
        let jx = 0, jz = 0, jid = null, jumpReq = false; const keys = {};
        const jmove = (e) => { const r = joy.getBoundingClientRect(); let dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2); const d = Math.hypot(dx, dy), mx = 40; if (d > mx) { dx *= mx / d; dy *= mx / d; } jx = dx / mx; jz = dy / mx; knob.style.transform = 'translate(' + dx + 'px,' + dy + 'px)'; };
        joy.addEventListener('pointerdown', (e) => { jid = e.pointerId; try { joy.setPointerCapture(e.pointerId); } catch (er) {} jmove(e); e.preventDefault(); });
        joy.addEventListener('pointermove', (e) => { if (e.pointerId === jid) jmove(e); });
        const jend = (e) => { if (e.pointerId === jid) { jid = null; jx = jz = 0; knob.style.transform = ''; } }; joy.addEventListener('pointerup', jend); joy.addEventListener('pointercancel', jend);
        jb.addEventListener('pointerdown', (e) => { jumpReq = true; e.preventDefault(); });
        const kd = (e) => { if (e.target && e.target.tagName === 'INPUT') return; keys[e.key.toLowerCase()] = true; if (e.key === ' ' || e.key.indexOf('Arrow') === 0) e.preventDefault(); };
        const ku = (e) => { keys[e.key.toLowerCase()] = false; };
        window.addEventListener('keydown', kd); window.addEventListener('keyup', ku);
        disp.push(() => { window.removeEventListener('keydown', kd); window.removeEventListener('keyup', ku); });
        // chat
        const chatBox = el('div', 'position:absolute;left:8px;top:58px;width:min(300px,62%);display:flex;flex-direction:column;gap:3px;z-index:3;pointer-events:none', null, wrap);
        const cform = el('div', 'position:absolute;left:50%;bottom:12px;transform:translateX(-50%);display:flex;gap:4px;z-index:4;width:min(360px,calc(100% - 260px));min-width:150px', null, wrap);
        const cin = el('input', 'flex:1;font-size:14px;padding:5px 8px', null, cform); cin.maxLength = 80; cin.placeholder = L('Nhắn tin…', 'Message…');
        const logLine = (who, txt, admin) => { const d = el('div', 'background:' + (admin ? 'rgba(255,224,138,.95)' : 'rgba(255,255,255,.92)') + ';border:2px solid #3b2a52;border-radius:9px;padding:2px 7px;font-size:13px;transition:opacity .6s', null, chatBox); el('b', '', who + ': ', d); d.appendChild(document.createTextNode(txt)); while (chatBox.children.length > 5) chatBox.removeChild(chatBox.firstChild); setTimeout(() => { d.style.opacity = '0'; setTimeout(() => d.remove(), 700); }, 12000); };
        const me = { msg: '', mt: 0 };
        const iAmAdmin = g.aid === myId;
        const myTag = (iAmAdmin ? '👑 Admin · ' : '') + myName;
        const sendMsg = () => { const tx = clean(cin.value, 80); if (!tx) return; cin.value = ''; me.msg = tx; me.mt = Date.now(); logLine(myTag, tx, iAmAdmin); sfx('ui'); cin.blur(); };
        btn('💬', '#d9f2ff', sendMsg, cform, 'padding:4px 8px'); cin.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); sendMsg(); } e.stopPropagation(); });
        // online room
        const NETR = { r: null, peers: {}, sentAt: 0, last: '' };
        const online = !opt.test && !g.sample && /^[a-z0-9]{10}$/.test(g.gid);
        if (online) {
          roomP.then(async (room) => {
            if (!room || !alive) return;
            try { const r = await room.join('st-' + g.gid); if (!alive) { r.leave().catch(() => {}); return; } NETR.r = r;
              r.onPeers((ch) => { const seen = {}; let n = 1; ch.peers.forEach((p) => { if (!p || p.kind !== 'viewer' || p.sameTab) return; const pr = p.presence || {}; if (typeof pr.x !== 'number' || typeof pr.y !== 'number') return; n++; seen[p.peer] = 1;
                const q = NETR.peers[p.peer] || (NETR.peers[p.peer] = { x: pr.x, y: pr.y, z: +pr.z || 0, mk: undefined });
                q.tx = Math.max(-5, Math.min(100, pr.x)); q.ty = Math.max(-10, Math.min(40, pr.y)); q.tz = Math.max(-5, Math.min(40, +pr.z || 0)); q.f = pr.f === -1 ? -1 : 1; q.ry = +pr.ry || 0;
                q.name = clean(pr.n, 16) || 'Capy'; q.admin = pr.id === g.aid && !!g.aid; q.tag = (q.admin ? '👑 Admin · ' : '') + q.name;
                const mk = typeof pr.m === 'string' && pr.m ? pr.m + '|' + pr.mt : ''; if (mk && mk !== q.mk) { const first = q.mk === undefined; q.mk = mk; q.msg = clean(pr.m, 80); if (!first) { q.msgAt = performance.now(); logLine(q.tag, q.msg, q.admin); } } else if (!mk) q.mk = '';
              }); Object.keys(NETR.peers).forEach((k) => { if (!seen[k]) { if (NETR.peers[k].drop) NETR.peers[k].drop(); delete NETR.peers[k]; } }); peopleC.textContent = '👥 ' + n; peopleC.style.display = n > 1 ? '' : 'none'; }, () => {});
            } catch (e) {}
          });
          disp.push(() => { try { NETR.r && NETR.r.leave().catch(() => {}); } catch (e) {} NETR.r = null; });
          dbP.then((db) => { if (db) db.doc('stGames/' + g.gid).update({ plays: (g.plays | 0) + 1 }).then(() => { g.plays = (g.plays | 0) + 1; }).catch(() => {}); });
        }
        const sendPres = (pres) => { const r = NETR.r; if (!r) return; const now = performance.now(); if (now - NETR.sentAt < 100) return; const p = Object.assign(pres, { n: myName, id: myId, m: me.msg, mt: me.mt }); const k = JSON.stringify(p); if (k === NETR.last && now - NETR.sentAt < 3000) return; NETR.last = k; NETR.sentAt = now; r.presence(p).catch(() => {}); };
        // game state
        let hp = 3, coins = 0, t0 = performance.now(), done = false, inv = 0; const got = new Set();
        const totalCoins = Array.from(cells.values()).filter((c) => c === 'c').length;
        const hudUp = () => { hearts.textContent = '❤️'.repeat(Math.max(0, hp)) + '🤍'.repeat(Math.max(0, 3 - hp)); coinsC.textContent = '🪙 ' + coins + '/' + totalCoins; };
        hudUp();
        const endScreen = (win) => {
          done = true; sfx(win ? 'win' : 'hurt');
          const sc = el('div', 'position:absolute;inset:0;background:rgba(59,42,82,.45);display:flex;align-items:center;justify-content:center;z-index:10', null, wrap);
          const c = el('div', 'display:flex;flex-direction:column;gap:10px;align-items:center;min-width:240px', null, sc); c.className = 'card';
          el('b', 'font-size:26px', win ? '🎉 ' + L('Về đích!', 'You made it!') : '💔 ' + L('Hết tim rồi!', 'Out of hearts!'), c);
          el('div', 'font-size:16px', '⏱ ' + ((performance.now() - t0) / 1000).toFixed(1) + 's  ·  🪙 ' + coins + '/' + totalCoins, c);
          btn('🔁 ' + L('Chơi lại', 'Play again'), '#a6e8b0', () => show(play, g, opt), c);
          btn(L('Thoát', 'Exit'), '#e8deff', () => (opt.back ? opt.back() : show(browse)), c);
        };
        let spawn = null; cells.forEach((c, k) => { if (c === 's') spawn = k.split(',').map(Number); });
        const hurt = (respawn) => { if (inv > 0 || done) return; hp -= 1; inv = 1.2; hudUp(); sfx('hurt'); if (hp <= 0) { endScreen(false); return; } respawn(); };
        const tick = (now) => { timeC.textContent = '⏱ ' + ((now - t0) / 1000).toFixed(0) + 's'; };
        if (mode === '2d') play2d(); else play3d();

        function play2d() {
          const cv = el('canvas', 'position:absolute;inset:0;width:100%;height:100%;display:block', null, stage); const x = cv.getContext('2d');
          let S = 32, run = true, raf = 0, last = performance.now(), camX = 0;
          const sp0 = spawn ? [spawn[0] + 0.5, spawn[1]] : [2, 3];
          const P = { x: sp0[0], y: sp0[1], vx: 0, vy: 0, w: 0.8, h: 0.62, f: 1, on: false };
          const respawn = () => { P.x = sp0[0]; P.y = sp0[1]; P.vx = P.vy = 0; };
          const cellC = (cx, cy) => cells.get(cx + ',' + cy);
          const solid = (cx, cy) => isSolid(cellC(cx, cy));
          const fit = () => { const r = stage.getBoundingClientRect(), dpr = Math.min(2, window.devicePixelRatio || 1); cv.width = Math.max(10, r.width * dpr); cv.height = Math.max(10, r.height * dpr); x.setTransform(dpr, 0, 0, dpr, 0, 0); S = Math.max(24, Math.min(46, r.height / 12)); };
          fit();
          const loop = (now) => {
            if (!run) return; raf = requestAnimationFrame(loop);
            const r = stage.getBoundingClientRect(); if (Math.abs(r.width * Math.min(2, window.devicePixelRatio || 1) - cv.width) > 2) fit();
            const dt = Math.min(0.033, (now - last) / 1000); last = now; if (!done) tick(now); if (inv > 0) inv -= dt;
            if (!done) {
              let mx = jx; if (keys['arrowleft'] || keys['a']) mx -= 1; if (keys['arrowright'] || keys['d']) mx += 1; mx = Math.max(-1, Math.min(1, mx));
              P.vx = mx * 6.5; if (mx) P.f = mx > 0 ? 1 : -1;
              if ((jumpReq || keys[' '] || keys['arrowup'] || keys['w'] || jz < -0.6) && P.on) { P.vy = 11.5; P.on = false; sfx('ui'); } jumpReq = false;
              P.vy = Math.max(-20, P.vy - 30 * dt);
              // x
              P.x += P.vx * dt;
              { const y0 = Math.floor(P.y + 0.01), y1 = Math.floor(P.y + P.h - 0.01);
                if (P.vx > 0) { const cx = Math.floor(P.x + P.w / 2); for (let cy = y0; cy <= y1; cy++) if (solid(cx, cy)) { P.x = cx - P.w / 2 - 0.001; break; } }
                if (P.vx < 0) { const cx = Math.floor(P.x - P.w / 2); for (let cy = y0; cy <= y1; cy++) if (solid(cx, cy)) { P.x = cx + 1 + P.w / 2 + 0.001; break; } } }
              P.x = Math.max(P.w / 2, Math.min(W2 - P.w / 2, P.x));
              // y
              P.y += P.vy * dt; P.on = false;
              { const x0 = Math.floor(P.x - P.w / 2 + 0.01), x1 = Math.floor(P.x + P.w / 2 - 0.01);
                if (P.vy <= 0) { const cy = Math.floor(P.y); for (let cx = x0; cx <= x1; cx++) if (solid(cx, cy)) { P.y = cy + 1; if (cellC(cx, cy) === 'p') { P.vy = 17; sfx('grow'); } else { P.vy = 0; P.on = true; } break; } }
                else { const cy = Math.floor(P.y + P.h); for (let cx = x0; cx <= x1; cx++) if (solid(cx, cy)) { P.y = cy - P.h - 0.001; P.vy = 0; break; } } }
              if (P.y < -3) hurt(respawn);
              // touching cells
              const xa = Math.floor(P.x - P.w / 2 + 0.05), xb = Math.floor(P.x + P.w / 2 - 0.05), ya = Math.floor(P.y - 0.05), yb = Math.floor(P.y + P.h - 0.05);
              for (let cx = xa; cx <= xb; cx++) for (let cy = ya; cy <= yb; cy++) { const c = cellC(cx, cy), k = cx + ',' + cy; if (!c) continue;
                if (c === 'h') hurt(respawn); else if (c === 'c' && !got.has(k)) { got.add(k); coins++; hudUp(); sfx('coin'); } else if (c === 'g' && !done) endScreen(true); }
            }
            // draw
            const Wp = r.width, Hp = r.height, gy = Hp - Math.min(140, Hp * 0.24);
            camX += ((P.x - Wp / S / 2) - camX) * Math.min(1, dt * 6); camX = Math.max(0, Math.min(W2 - Wp / S, camX));
            const camY = Math.max(0, P.y - (gy / S) * 0.5);
            const sky = x.createLinearGradient(0, 0, 0, Hp); sky.addColorStop(0, '#bfe6ff'); sky.addColorStop(1, '#fde7f3'); x.fillStyle = sky; x.fillRect(0, 0, Wp, Hp);
            x.fillStyle = 'rgba(255,255,255,.7)'; for (let i = 0; i < 6; i++) { const cx = ((i * 230 - camX * S * 0.3) % (Wp + 300) + Wp + 300) % (Wp + 300) - 150; x.beginPath(); x.ellipse(cx, 60 + (i % 3) * 40, 60, 18, 0, 0, Math.PI * 2); x.fill(); }
            const toS = (wx, wy) => [(wx - camX) * S, gy - (wy - camY) * S];
            x.fillStyle = '#c8a27a'; x.fillRect(0, gy + camY * S, Wp, Hp); x.fillStyle = '#a6e8b0'; x.fillRect(0, gy + camY * S, Wp, 6);
            cells.forEach((c, k) => { if (c === 'c' && got.has(k)) return; const [cx, cy] = k.split(',').map(Number); const [sx, sy] = toS(cx, cy + 1); if (sx < -S || sx > Wp || sy < -S || sy > Hp) return; drawCell2(x, c, sx, sy, S, now); });
            Object.keys(NETR.peers).forEach((k) => { const q = NETR.peers[k]; q.x += (q.tx - q.x) * 0.3; q.y += (q.ty - q.y) * 0.3; const [sx, sy] = toS(q.x, q.y); x.globalAlpha = 0.85; drawCapy2(x, x, sx, sy, S, q.f, '#b88a5c'); x.globalAlpha = 1; nameTag(x, q.tag, sx, sy - S * 0.9, q.admin); if (q.msgAt && now - q.msgAt < 5000) bubble2(x, q.msg, sx, sy - S * 0.9 - 20); });
            const [px, py] = toS(P.x, P.y); if (!(inv > 0 && Math.floor(now / 90) % 2)) drawCapy2(x, x, px, py, S, P.f); nameTag(x, myTag, px, py - S * 0.9, iAmAdmin);
            if (me.mt && Date.now() - me.mt < 5000) bubble2(x, me.msg, px, py - S * 0.9 - 20);
            sendPres({ x: Math.round(P.x * 100) / 100, y: Math.round(P.y * 100) / 100, f: P.f });
          };
          raf = requestAnimationFrame(loop);
          disp.push(() => { run = false; cancelAnimationFrame(raf); });
        }

        function play3d() {
          const loading = el('div', 'position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:20px;font-weight:700', L('Đang mở 3D…', 'Loading 3D…'), stage);
          let run = true; disp.push(() => { run = false; });
          needThree(() => {
            if (!run || !alive) return; loading.remove();
            const W = make3d(stage, disp), T = W.T;
            const meshes = new Map(); cells.forEach((c, k) => { if (c === 's') return; const [X, Y, Z] = k.split(',').map(Number); const m = W.cellMesh(c, X, Y, Z); W.s.add(m); meshes.set(k, m); });
            const sp0 = spawn ? [spawn[0] + 0.5, spawn[1], spawn[2] + 0.5] : [2.5, 0, 2.5];
            const P = { x: sp0[0], y: sp0[1], z: sp0[2], vy: 0, on: false, ry: 0 };
            const pm = W.capyModel('#c98a5a', '#ff5a7a'); W.s.add(pm);
            const tag = W.label(myTag, iAmAdmin ? '#ffe08a' : '#ffffff', '#3b2a52'); tag.position.y = 1.35; pm.add(tag);
            let myBub = null, myBubK = '';
            const respawn = () => { P.x = sp0[0]; P.y = sp0[1]; P.z = sp0[2]; P.vy = 0; };
            const R = 0.33, HH = 0.85;
            const solid = (i, j, k) => { if (j < 0) return j === -1 && i >= 0 && i < N3 && k >= 0 && k < N3; return isSolid(cells.get(i + ',' + j + ',' + k)); };
            const hitBox = (x0, y0, z0) => { for (let i = Math.floor(x0 - R); i <= Math.floor(x0 + R - 1e-6); i++) for (let j = Math.floor(y0); j <= Math.floor(y0 + HH - 1e-6); j++) for (let k = Math.floor(z0 - R); k <= Math.floor(z0 + R - 1e-6); k++) if (solid(i, j, k)) return [i, j, k]; return null; };
            const o = { yaw: Math.atan2(-(N3 / 2 - P.x), -(N3 / 2 - P.z)) || 0.6, pitch: 0.55, dist: 9, min: 4, max: 24 }; P.ry = o.yaw + Math.PI; orbit(W.ren.domElement, o);
            let last = performance.now(), raf = 0;
            const loop = (now) => {
              if (!run) return; raf = requestAnimationFrame(loop); W.fit();
              const dt = Math.min(0.05, (now - last) / 1000); last = now; if (!done) tick(now); if (inv > 0) inv -= dt;
              if (!done) {
                let mx = jx, mz = jz; if (keys['arrowleft'] || keys['a']) mx -= 1; if (keys['arrowright'] || keys['d']) mx += 1; if (keys['arrowup'] || keys['w']) mz -= 1; if (keys['arrowdown'] || keys['s']) mz += 1;
                const fx = -Math.sin(o.yaw), fz = -Math.cos(o.yaw), rx = Math.cos(o.yaw), rz = -Math.sin(o.yaw);
                let wx = rx * mx - fx * mz, wz = rz * mx - fz * mz; const ml = Math.hypot(wx, wz); if (ml > 1) { wx /= ml; wz /= ml; }
                const sp = 5;
                if (ml > 0.05) P.ry = Math.atan2(wx, wz);
                let nx = P.x + wx * sp * dt; if (hitBox(nx, P.y + 0.01, P.z)) nx = P.x; P.x = nx;
                let nz = P.z + wz * sp * dt; if (hitBox(P.x, P.y + 0.01, nz)) nz = P.z; P.z = nz;
                if ((jumpReq || keys[' ']) && P.on) { P.vy = 8.5; P.on = false; sfx('ui'); } jumpReq = false;
                P.vy = Math.max(-25, P.vy - 24 * dt);
                const ny = P.y + P.vy * dt; const hb = hitBox(P.x, ny, P.z); P.on = false;
                if (hb) { if (P.vy <= 0) { P.y = hb[1] + 1; const c = cells.get(hb[0] + ',' + hb[1] + ',' + hb[2]); if (c === 'p') { P.vy = 13; sfx('grow'); } else { P.vy = 0; P.on = true; } } else { P.y = hb[1] - HH - 0.001; P.vy = 0; } } else P.y = ny;
                if (P.y < -8) hurt(respawn);
                for (let i = Math.floor(P.x - R); i <= Math.floor(P.x + R); i++) for (let j = Math.floor(P.y - 0.05); j <= Math.floor(P.y + HH); j++) for (let k = Math.floor(P.z - R); k <= Math.floor(P.z + R); k++) {
                  const key = i + ',' + j + ',' + k, c = cells.get(key); if (!c) continue;
                  if (c === 'h') hurt(respawn); else if (c === 'c' && !got.has(key)) { got.add(key); coins++; hudUp(); sfx('coin'); const m = meshes.get(key); if (m) m.visible = false; } else if (c === 'g' && !done) endScreen(true);
                }
              }
              pm.position.set(P.x, P.y, P.z); pm.rotation.y = P.ry; pm.visible = !(inv > 0 && Math.floor(now / 90) % 2);
              meshes.forEach((m) => { if (m.userData.spin) m.userData.spin.rotation.y += dt * 2.5; });
              // my chat bubble
              const bk = me.mt && Date.now() - me.mt < 5000 ? me.msg + me.mt : '';
              if (bk !== myBubK) { myBubK = bk; if (myBub) { pm.remove(myBub); myBub = null; } if (bk) { myBub = W.label('💬 ' + me.msg, '#ffffff', '#3b2a52'); myBub.position.y = 1.95; pm.add(myBub); } }
              // friends
              Object.keys(NETR.peers).forEach((k) => { const q = NETR.peers[k];
                if (!q.m) { q.m = W.capyModel('#b88a5c', '#5fb8e8'); W.s.add(q.m); q.lb = null; q.lbt = ''; q.drop = () => W.s.remove(q.m); }
                q.x += (q.tx - q.x) * 0.3; q.y += (q.ty - q.y) * 0.3; q.z += (q.tz - q.z) * 0.3; q.m.position.set(q.x, q.y, q.z); q.m.rotation.y = q.ry;
                if (q.lbt !== q.tag) { if (q.lb) q.m.remove(q.lb); q.lb = W.label(q.tag, q.admin ? '#ffe08a' : '#ffffff', '#3b2a52'); q.lb.position.y = 1.35; q.m.add(q.lb); q.lbt = q.tag; }
                const qb = q.msgAt && now - q.msgAt < 5000 ? q.mk : ''; if (qb !== q.bk) { q.bk = qb; if (q.bub) { q.m.remove(q.bub); q.bub = null; } if (qb) { q.bub = W.label('💬 ' + q.msg, '#ffffff', '#3b2a52'); q.bub.position.y = 1.95; q.m.add(q.bub); } }
              });
              const c = new T.Vector3(P.x, P.y + 0.8, P.z); W.cam.position.set(c.x + Math.sin(o.yaw) * Math.cos(o.pitch) * o.dist, c.y + Math.sin(o.pitch) * o.dist, c.z + Math.cos(o.yaw) * Math.cos(o.pitch) * o.dist); W.cam.lookAt(c);
              W.ren.render(W.s, W.cam);
              sendPres({ x: Math.round(P.x * 100) / 100, y: Math.round(P.y * 100) / 100, z: Math.round(P.z * 100) / 100, ry: Math.round(P.ry * 100) / 100 });
            };
            raf = requestAnimationFrame(loop); disp.push(() => cancelAnimationFrame(raf));
          });
        }
        return { dispose: () => disp.forEach((f) => { try { f(); } catch (e) {} }) };
      };

      app.__st = { botSchedule, genBotGame, show, home, browse, create, editor, play, gamePage, SAMPLES, cur: () => cur, toCells, newCells, myId: () => myId };
      show(home);
    };
    this.openMukbang = () => { this.ensureAudio(); this.sfx('uiOpen'); if (this.mk.view !== 'table' && !this.mk.jelly && !this.mk.tea && !this.mk.work) this.mk.view = 'table'; this.mk.msg = ''; this.setState({ screen: 'mukbang' }); };
    this.closeMukbang = () => { clearInterval(this.mkFridgeT); clearInterval(this.mkBoilT); if (this.mk.work && this.mk.work.boiling) { this.mk.work.boiling = false; } clearTimeout(this.mkShopT); if (this.mk.eat && this.mk.eat.live) { if (this.mk.eat.mart) { this.mk.eat.plates.forEach((x) => { if (x.id && x.done < x.bites) this.mk.pantry.unshift(x.id); }); this.mk.eat.mart = false; this.mkSave(); } this.mk.eat.plates = []; this.mk.eat.live = false; } if (this.mk.shop && this.mk.shop.thanks) this.mk.pantry = this.mk.shop.items.concat(this.mk.pantry); this.mk.shop = null; this.mk.cart = []; this.mk.cartTag = []; this.mkLiveStop(); this.mk.jelly = null; this.mk.view = 'table'; this.setState({ screen: 'games' }); };
    this.mkGo = (v) => () => { this.ensureAudio(); this.sfx('ui'); this.mk.view = v; this.mk.msg = ''; if (v === 'market') { this.mk.cart = []; this.mk.cartTag = []; this.mk.shop = this.mkShopNew(); } this.mkRender(); };
    this.mkToTable = this.mkGo('table'); this.mkToMarket = this.mkGo('market'); this.mkToSell = this.mkGo('sell');
    // ---- market
    this.mkAddFns = {}; this.MK.foods.forEach((f) => { this.mkAddFns[f[0]] = () => {
      this.ensureAudio();
      if (this.mk.cart.length >= 5) { this.sfx('bump'); mkSay('Giỏ hàng đầy rồi (tối đa 5 món)', 'Your basket is full (5 items max)'); }
      else { this.sfx('coin'); this.mk.cart.push(f[0]); this.mk.msg = ''; }
      this.mkRender();
    }; });
    this.mkCartDel = [0, 1, 2, 3, 4].map((i) => () => { this.sfx('uiBack'); const mk = this.mk, tg = (mk.cartTag || [])[i]; mk.cartTag = mk.cartTag || []; if (tg) { for (let k = mk.cart.length - 1; k >= 0; k--) if (mk.cartTag[k] === tg) { mk.cart.splice(k, 1); mk.cartTag.splice(k, 1); } } else { mk.cart.splice(i, 1); mk.cartTag.splice(i, 1); } mk.msg = ''; this.mkRender(); });
    this.mkCheckout = () => {
      this.ensureAudio();
      const total = this.mkCartTotal(this.mk.cart, this.mk.cartTag);
      if (this.mk.cart.length < 3) { this.sfx('bump'); mkSay('Hãy chọn ít nhất 3 món', 'Pick at least 3 items'); return this.mkRender(); }
      if (total > this.mk.money) { this.sfx('bump'); mkSay('Không đủ xu: cần ' + total + ', bạn có ' + this.mk.money + '. Hãy bán thạch hoặc trà sữa để kiếm thêm!', 'Not enough coins: need ' + total + ', you have ' + this.mk.money + '. Sell jelly or milk tea to earn more!'); return this.mkRender(); }
      const before = this.mk.money;
      this.mk.money -= total; this.mk.pantry = this.mk.pantry.concat(this.mk.cart); this.mk.cart = []; this.mk.cartTag = []; this.mkSave();
      this.sfx('win'); this.mk.view = 'table';
      mkSay('Đã tính tiền: ' + before + ' − ' + total + ' = ' + this.mk.money + ' xu. Chạm vào món ăn để ăn nhé!', 'Paid: ' + before + ' − ' + total + ' = ' + this.mk.money + ' coins. Tap a dish to eat!', true);
      this.mkRender();
    };
    // ---- eating
    this.mkServeFns = {};
    this.mkServe = (idx) => {
      const e = this.mk.eat; if (e.who !== 0 || e.plates.length) return;
      const id = this.mk.pantry[idx], f = this.mkFood(id); if (!f) return;
      this.ensureAudio(); this.sfx('ui');
      this.mk.pantry.splice(idx, 1); this.mkSave();
      e.plates = [{ icon: this.mkFoodUrl(id), name: this.L(f[1], f[2]), bites: f[6] === 'drink' ? 2 : 4, done: 0, sound: f[4], pay: Math.round(f[3] * 0.9), id, drink: f[6] === 'drink', dkey: 'food-' + id, drows: f[5], dpal: {}, wrapped: this.mkIsPack(id), pile: !!this.MKP.pile[id], noodle: id === 'ramen' }];
      this.mk.msg = ''; this.mkRender();
    };
    this.mkBiteFns = [0, 1, 2, 3, 4].map((i) => () => { if (Date.now() - (this._mkNoClick || 0) < 500) return; this.mkBite(i); });
    // drag the food up to the mouth: the mouth opens when it is close, letting go there takes a bite (or a sip)
    this.mkDragFns = [0, 1, 2, 3, 4].map((i) => (ev) => this.mkDrag(i, ev));
    this.mkNoodleEatUrl = (pl) => {
      const f = pl.done / pl.bites;
      if (pl.rw) { const rw = Object.assign({}, pl.rw, { eaten: f }); return this.pxUrl('ramenE-' + rw.a + (rw.finalTops || []).join(',') + '-' + pl.done + '/' + pl.bites, this.mkRamenRows(rw, true), this.mkRamenPal(rw, true)); }
      const F = this.mkFood(pl.id); if (!F) return pl.icon; const clear = Math.round(3 * f);
      return this.pxUrl('noodle-' + pl.id + '-' + clear, F[5].map((r, y) => (y >= 3 && y < 3 + clear ? r.replace(/[CYWK]/g, 'r') : r)));
    };
    this.mkChopUrl = () => this.pxUrl('chopsticks', ["............bD", "...........bD.", "..........bDbD", ".........bDbD.", "........bDbD..", ".......bDbD...", "......bDbD....", ".....bDbD.....", "....bDbD......", "...byYDY..y...", "...YbY..y.Y...", "...YD.y.YY....", "....y.YY.y....", "....YY.y..Y...", "...Y.y..Y.Y...", "...y..Y.YyS...", "....Y.Sy.Y...."]);
    this.mkDrag = (i, ev) => {
      if (!ev || (ev.button != null && ev.button > 0)) return;
      const btn = ev.currentTarget, img = btn && btn.querySelector('img'), person = document.querySelector('.mk-person');
      { const p0 = this.mk.eat.plates[i]; if (p0 && p0.wrapped) return; }
      if (!img || !person || this.mk.chew || this.mk.sipping != null) return;
      this.ensureAudio();
      try { ev.preventDefault(); } catch (e) {}
      const r0 = img.getBoundingClientRect(), ghost = img.cloneNode();
      ghost.className = 'mk-ghost ' + img.className;
      ghost.style.width = Math.round(r0.width * 1.25) + 'px'; ghost.style.height = Math.round(r0.height * 1.25) + 'px';
      { const pN = this.mk.eat.plates[i]; if (pN && pN.noodle) { ghost.src = this.mkChopUrl(); ghost.className = 'mk-ghost chop'; ghost.style.width = 'auto'; ghost.style.height = Math.round(Math.max(60, r0.height * 1.9)) + 'px'; ghost.dataset.keep = '1'; } }
      ghost.style.left = ev.clientX + 'px'; ghost.style.top = ev.clientY + 'px';
      document.body.appendChild(ghost); if (!ghost.dataset.keep) img.style.visibility = 'hidden';
      const sx = ev.clientX, sy = ev.clientY; let moved = false;
      const near = (x, y) => { const r = person.getBoundingClientRect(); return Math.hypot(x - (r.left + r.width * 0.5), y - (r.top + r.height * 0.48)) < Math.max(56, r.height * 0.3); };
      const move = (e) => {
        ghost.style.left = e.clientX + 'px'; ghost.style.top = e.clientY + 'px';
        if (Math.hypot(e.clientX - sx, e.clientY - sy) > 6) moved = true;
        person.classList.toggle('mouth', near(e.clientX, e.clientY));
      };
      const up = (e) => {
        window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up); window.removeEventListener('pointercancel', up);
        ghost.remove(); img.style.visibility = ''; person.classList.remove('mouth');
        if (!moved) return; // a plain tap is handled by the click
        this._mkNoClick = Date.now();
        if (e.type === 'pointerup' && near(e.clientX, e.clientY)) this.mkBite(i);
      };
      window.addEventListener('pointermove', move); window.addEventListener('pointerup', up); window.addEventListener('pointercancel', up);
    };
    // drinks: the cup stays at the mouth for a moment (slurp), then goes back to the plate with less inside
    this.mkSip = (i) => {
      const e = this.mk.eat, pl = e.plates[i]; if (!pl || pl.done >= pl.bites || this.mk.chew || this.mk.sipping != null) return;
      this.ensureAudio(); this.mkSound(pl.sound); clearTimeout(this.mkSipT2); this.mkSipT2 = setTimeout(() => this.mkSound(pl.sound), 900);
      this.mk.sipping = i; this.mkRender();
      clearTimeout(this.mkSipT); this.mkSipT = setTimeout(() => { this.mk.sipping = null; this.mkBite(i, true); }, 1900);
    };
    this.mkBite = (i, quiet) => {
      const e = this.mk.eat, pl = e.plates[i]; if (!pl || pl.done >= pl.bites || (this.mk.chew && !quiet)) return;
      if (pl.wrapped) { this.ensureAudio(); const dq = this.MKP2.drinks[pl.id] ? this.mkDrinkPack(pl.id, true) : null; this.mkSound(dq ? 'fizz' : 'bag'); pl.wrapped = false; pl.opening = true;
        if (dq) { pl.drows = dq.rows; pl.dpal = dq.pal; pl.dkey = 'dopen-' + pl.id; pl.icon = this.pxUrl(pl.dkey, dq.rows, dq.pal); } else pl.icon = this.mkFoodOpenUrl(pl.id, pl.bites - pl.done, pl.bites); this.mkRender(); setTimeout(() => { pl.opening = false; this.mkRender(); }, 460); return; }
      if (pl.drink && !quiet) return this.mkSip(i);
      this.ensureAudio(); if (!quiet) this.mkSound(pl.sound);
      pl.done += 1; this.mkEmote(pl);
      if (pl.pile) pl.icon = this.mkFoodOpenUrl(pl.id, pl.bites - pl.done, pl.bites);
      if (pl.noodle) pl.icon = this.mkNoodleEatUrl(pl);
      if (pl.drink && pl.drows) pl.icon = this.mkDrinkUrl(pl.dkey, pl.drows, pl.dpal, pl.done, pl.bites);
      if (!quiet) { this.mk.chew = true; clearTimeout(this.mkChewT); this.mkChewT = setTimeout(() => { this.mk.chew = false; this.mkRender(); }, 450); }
      this.mkRender();
      if (pl.done < pl.bites) return;
      if (e.live && e.mart) return this.mkMartPlateDone(pl);
      if (e.live) {
        if (this.mk.live && Math.random() < 0.7) { const c = this.MKJ.eat[Math.floor(Math.random() * this.MKJ.eat.length)]; this.mkChatPush(this.L(c[0], c[1])); }
        if (!e.plates.every((x) => x.done >= x.bites)) return;
        const r = e.reward; this.mk.money += r; this.mkSave(); this.mkEvGain(2);
        setTimeout(() => {
          this.sfx('win'); this.mk.float = '+' + r + ' xu';
          mkSay('Buổi live kết thúc! Người xem thưởng ' + r + ' xu cho ' + (e.what || 'món thạch') + '.', 'Stream over! Viewers paid ' + r + ' coins for ' + (e.whatEn || 'the jelly') + '.', true); e.what = ''; e.whatEn = '';
          e.plates = []; e.live = false; this.mkLiveStop(); this.mk.jelly = null; this.mkRender();
          clearTimeout(this.mkFloatT); this.mkFloatT = setTimeout(() => { this.mk.float = ''; this.mkRender(); }, 1600);
        }, 650);
        return;
      }
      if (e.who === 0) {
        // the player ate it: get back the price minus 10%
        this.mk.money += pl.pay; this.mkSave();
        setTimeout(() => { this.sfx('coin'); e.plates = []; this.mk.float = '+' + pl.pay + ' xu'; mkSay((pl.drink ? 'Uống hết ' : 'Ăn hết ') + pl.name + '! Nhận ' + pl.pay + ' xu (giá trừ 10%)', 'Finished the ' + pl.name + '! +' + pl.pay + ' coins (price minus 10%)', true); this.mkRender(); clearTimeout(this.mkFloatT); this.mkFloatT = setTimeout(() => { this.mk.float = ''; this.mkRender(); }, 1500); }, 600);
      } else if (e.plates.every((x) => x.done >= x.bites)) {
        const r = e.reward;
        this.mk.money += r; this.mkSave(); this.mkEvGain(1);
        setTimeout(() => { this.sfx('win'); this.mk.float = '+' + r + ' xu'; mkSay(e.note + ' Khách trả ' + r + ' xu!', e.noteEn + ' The customer paid ' + r + ' coins!', true); e.plates = []; e.who = 0; this.mk.jelly = null; this.mk.tea = null; this.mkRender(); clearTimeout(this.mkFloatT); this.mkFloatT = setTimeout(() => { this.mk.float = ''; this.mkRender(); }, 1600); }, 650);
      }
    };
    // ---- selling: jelly
    const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
    this.MKJ = {"tops": [["mam", "Dâu rừng", "Raspberry", ["....GG....", "...RRRR...", "...RrRR...", "....RR...."]], ["socola", "Tim sô-cô-la", "Chocolate heart", ["..DD..DD..", "..DDDDDD..", "...DDDD...", "....DD...."]], ["chuoi", "Chuối", "Banana", [".......y..", "...YYYYy..", "..YYYYy...", "..yy......"]], ["bacha", "Lá bạc hà", "Mint leaf", ["...G..G...", "..GgG.GgG.", "...GGGG...", "....G....."]]], "names": ["Mèo Mun", "Bé Bơ", "Thỏ Ngọc", "Gấu Mập", "Cún Con", "Su Kem", "Bánh Bao", "Cá Viên", "Kẹo Dẻo", "Bông Gòn"], "chat": [["Chào bạn!", "Hi!"], ["Hôm nay làm món gì vậy?", "What's cooking today?"], ["Góc quay đẹp quá!", "Nice camera angle!"], ["Làm bạn nhé!", "Let's be friends!"], ["Trông ngon quá đi!", "Looks so yummy!"], ["Bạn là nguồn cảm hứng của mình!", "You're my inspiration!"], ["Chia sẻ công thức được không?", "Can you share the recipe?"], ["Mình xem bạn mỗi ngày đó!", "I watch you every day!"], ["Thạch nhìn mát ghê!", "That jelly looks so cool!"], ["Cố lên nha!", "You got this!"]], "eat": [["Ăn ngon quá!", "So tasty!"], ["Tiếng ăn nghe đã tai ghê!", "Those eating sounds!"], ["Mình đói bụng rồi!", "I'm hungry now!"], ["Bạn ăn giỏi quá!", "You eat so well!"], ["Làm sao ăn hết được vậy?", "How do you eat it all?"], ["Thèm quá đi mất!", "I want some too!"]]};
    this.mkJTop = (t) => this.MKJ.tops.find((x) => x[0] === t);
    this.mkJellyTopUrl = (f, m, t) => {
      const F = this.MK.flavors.find((x) => x[0] === f), M = this.MK.molds.find((x) => x[0] === m), T = this.mkJTop(t);
      if (!F || !M) return '';
      const q = this.mkFlavPx(F, (T ? T[3] : []).concat(M[3])); return this.pxUrl('jt-' + f + '|' + m + '|' + (t || ''), q[0], q[1]);
    };
    this.mkJTopIcon = (t) => { const T = this.mkJTop(t); return T ? this.pxUrl('jti-' + t, T[3]) : ''; };
    // ---- jelly levels: every level unlocks one new flavour and one new mould
    this.MKLV = { flav: [["chanh", "Chanh", "Lime", "#b8e04a", "#e6f7a8", ""], ["cam", "Cam", "Orange", "#ff9a3c", "#ffd0a0", ""], ["nho", "Nho", "Grape", "#9a4ab8", "#d6a6ec", ""], ["socola", "Sô-cô-la", "Chocolate", "#8a5530", "#c08a5a", ""], ["sakura", "Hoa anh đào", "Sakura", "#ffb3d0", "#ffe6f0", ""], ["bacha", "Bạc hà", "Mint", "#4fd6b8", "#bff5ea", ""], ["khoaimon", "Khoai môn", "Taro", "#b79ce0", "#e3d6f7", ""], ["thantre", "Than tre", "Bamboo charcoal", "#34343c", "#6a6a78", ""], ["galaxy", "Galaxy", "Galaxy", "#3a2a7a", "#7a5ad8", "galaxy"], ["cauvong", "Cầu vồng", "Rainbow", "#ff6b8a", "#fff6fb", "rainbow"]], mold: [["tho", "Thỏ", "Bunny", [".OO....OO.", ".OJO..OJO.", ".OJJOOJJO.", "OJJJJJJJJO", "OJNJJJJNJO", "OJjJJJJjJO", ".OJJJJJJO.", "..OOOOOO.."]], ["meo", "Mèo", "Cat", ["O........O", "OO......OO", "OJO....OJO", "OJJOOOOJJO", "OJNJJJJNJO", "OJJJjjJJJO", ".OJJJJJJO.", "..OOOOOO.."]], ["ca", "Cá", "Fish", ["...OOOO...", "..OJJJJO.O", ".OJNJJJJOO", "OJJJJJJJJO", ".OJjJJJJOO", "..OJJJJO.O", "...OOOO..."]], ["hoa", "Bông hoa", "Flower", ["...OOOO...", ".OOJJJJOO.", "OJJOJJOJJO", "OJJJjjJJJO", "OJJOJJOJJO", ".OOJJJJOO.", "...OOOO..."]], ["trang", "Trăng", "Moon", ["...OOOO...", "..OJJJO...", ".OJjJO....", ".OJJO.....", ".OJJO.....", ".OJJJO..O.", "..OJJJOOO.", "...OOOO..."]], ["nam", "Nấm", "Mushroom", ["...OOOO...", ".OOJjJJOO.", "OJJjJJJjJO", "OJJJJJJJJO", "OOOOOOOOOO", "...OJJO...", "...OJJO...", "...OOOO..."]], ["may", "Đám mây", "Cloud", ["...OOO....", "..OJjJOOO.", ".OOJJJJJJO", "OJJJJJJJJO", "OJjJJJJJJO", ".OOOOOOOO."]], ["kimcuong", "Kim cương", "Diamond", ["..OOOOOO..", ".OJjJJjJO.", "OOOOOOOOOO", ".OJJJJJJO.", "..OJJJJO..", "...OJJO...", "....OO...."]], ["vuongmien", "Vương miện", "Crown", ["O...OO...O", "OO.OJJO.OO", "OJOJJJJOJO", "OJJJjjJJJO", "OJJJJJJJJO", "OOOOOOOOOO"]], ["capy", "Capybara", "Capybara", [".OO....OO.", "OJJOOOOJJO", "OJJJJJJJJO", "OJNJJJJNJO", "OJJjjjjJJO", "OJjNjjNjJO", "OJJJJJJJJO", ".OOOOOOOO."]]] };
    this.MKLV.flav.forEach((F) => { if (!this.MK.flavors.some((x) => x[0] === F[0])) this.MK.flavors.push(F); });
    this.MKLV.mold.forEach((M) => { if (!this.MK.molds.some((x) => x[0] === M[0])) this.MK.molds.push(M); });
    this.mkUnlockLv = {}; this.MKLV.flav.forEach((F, i) => { this.mkUnlockLv['f:' + F[0]] = i + 2; }); this.MKLV.mold.forEach((M, i) => { this.mkUnlockLv['m:' + M[0]] = i + 2; });
    this.MKLV.top = [["cherry", "Anh đào", "Cherry", ["....GG....", "...G..G...", "..RR..RR..", "..Rr..Rr.."]], ["kemtuoi", "Kem tươi", "Whipped cream", ["...OWWO...", "..OWWWWO..", ".OWWCWWWO.", "OWWWWWWWWO"]], ["kiwi", "Kiwi", "Kiwi", ["...gggg...", "..gGNNGg..", "..gGNNGg..", "...gggg..."]], ["saoduong", "Sao đường", "Sugar star", ["....YY....", "..YYYYYY..", "...YYYY...", "..YY..YY.."]], ["keogau", "Kẹo dẻo gấu", "Gummy bear", ["..R....R..", "..RRRRRR..", "..RNRRNR..", "...RRRR..."]], ["banhquy", "Bánh quy nhỏ", "Mini cookie", ["...bbbb...", "..bDbbDb..", "..bbbDbb..", "...bbbb..."]], ["keobong", "Kẹo bông", "Cotton candy", ["..qq..LL..", ".qqqqLLLL.", ".qqqqLLLL.", "..qq..LL.."]], ["macaron", "Macaron", "Macaron", ["..pppppp..", ".CCCCCCCC.", ".pppppppp.", "..pppppp.."]], ["lavang", "Lá vàng", "Gold leaf", ["...YY.....", "..YyYY....", "...YYyY...", "....YY...."]], ["comcauvong", "Cốm cầu vồng", "Rainbow sprinkles", ["R..Y..G..S", "..p..R..Y.", ".G..S..p..", "Y..R..G..q"]]];
    this.MKLV.top.forEach((T, i) => { if (!this.MKJ.tops.some((x) => x[0] === T[0])) this.MKJ.tops.push(T); this.mkUnlockLv['t:' + T[0]] = i + 2; });
    this.mkLvMax = this.MKLV.flav.length + 1;
    this.mkLvNeed = (lv) => 3 + lv;
    this.mkHas = (kind, id) => (this.mkUnlockLv[kind + ':' + id] || 1) <= (this.mk.lv || 1);
    this.mkFlavPx = (F, rows) => {
      if (F[5] === 'rainbow') {
        const cols = ['#ff5c7a', '#ffa04a', '#ffe14a', '#7ed08a', '#5fb8ff', '#a07aff'], h = rows.length;
        return [rows.map((r, y) => r.replace(/J/g, String(1 + Math.floor(y * 6 / h)))), { 1: cols[0], 2: cols[1], 3: cols[2], 4: cols[3], 5: cols[4], 6: cols[5], j: F[4], J: F[3] }];
      }
      if (F[5] === 'galaxy') return [rows.map((r, y) => r.split('').map((c, x) => (c === 'J' && (x * 7 + y * 13) % 11 === 0 ? 'W' : c === 'J' && (x * 5 + y * 3) % 9 === 0 ? 'p' : c)).join('')), { J: F[3], j: F[4] }];
      return [rows, { J: F[3], j: F[4] }];
    };
    this.mkJellyUrl = (fl, mo) => { const F = this.MK.flavors.find((x) => x[0] === fl), M = this.MK.molds.find((x) => x[0] === mo); if (!F || !M) return ''; const q = this.mkFlavPx(F, M[3]); return this.pxUrl('jelly-' + fl + '|' + mo, q[0], q[1]); };
    this.mkBottleUrl = (fl) => { const F = this.MK.flavors.find((x) => x[0] === fl); if (!F) return ''; const q = this.mkFlavPx(F, this.MK.bottle); return this.pxUrl('bottle-' + fl, q[0], q[1]); };
    this.mkGainXp = (score) => {
      const mk = this.mk; if ((mk.lv || 1) >= this.mkLvMax) return null;
      mk.xp = (mk.xp || 0) + 1 + score; let up = null;
      while ((mk.lv || 1) < this.mkLvMax && mk.xp >= this.mkLvNeed(mk.lv || 1)) { mk.xp -= this.mkLvNeed(mk.lv || 1); mk.lv = (mk.lv || 1) + 1; up = mk.lv; }
      if ((mk.lv || 1) >= this.mkLvMax) mk.xp = 0;
      this.mkSave(); return up;
    };
    // ---- the live stream around jelly making: chat, viewers, gifts
    this.mkLiveStart = () => {
      this.mk.live = { viewers: 800 + Math.floor(Math.random() * 900), chat: [], fx: [], gift: null, giftsLeft: 2, phase: 'pre', n: 0 };
      this.mkChatPush(this.L('Chào mừng!', 'Welcome!'), true);
      clearInterval(this.mkLiveT);
      this.mkLiveT = setInterval(() => this.mkLiveTick(), 1700);
    };
    this.mkLiveStop = () => { clearInterval(this.mkLiveT); this.mkLiveT = null; this.mk.live = null; };
    this.mkChatPush = (text, me, name) => {
      const lv = this.mk.live; if (!lv) return;
      lv.n += 1;
      lv.chat.push({ id: lv.n, text, me: !!me, name: me ? this.L('Bạn', 'You') : name || this.MKJ.names[Math.floor(Math.random() * this.MKJ.names.length)] });
      if (lv.chat.length > 4) lv.chat.shift();
    };
    this.mkLiveTick = () => {
      const lv = this.mk.live; if (!lv) return;
      const pool = lv.kind === 'mart' ? this.MKS.chat : lv.phase === 'eat' ? this.MKJ.eat.concat(this.MKJ.chat) : this.MKJ.chat, c = pool[Math.floor(Math.random() * pool.length)];
      this.mkChatPush(this.L(c[0], c[1]));
      lv.viewers += 20 + Math.floor(Math.random() * (lv.phase === 'eat' ? 260 : 90));
      const em = ['❤', '★', '♪', '♥', '✿'];
      lv.fx.push({ id: lv.n, ch: em[lv.n % em.length], cls: 'mk-emo e' + (lv.n % 4) }); if (lv.fx.length > 6) lv.fx.shift();
      if (lv.phase === 'eat' && lv.giftsLeft > 0 && !lv.gift && Math.random() < 0.3) {
        lv.gift = { name: this.MKJ.names[Math.floor(Math.random() * this.MKJ.names.length)], amt: 10 + 5 * Math.floor(Math.random() * 5) };
      }
      this.mkRender();
    };
    this.mkGiftTake = () => {
      const lv = this.mk.live; if (!lv || !lv.gift) return;
      this.ensureAudio(); this.sfx('coin');
      const g = lv.gift; lv.gift = null; lv.giftsLeft -= 1;
      this.mk.money += g.amt; this.mkSave();
      this.mk.float = '+' + g.amt + ' xu'; clearTimeout(this.mkFloatT); this.mkFloatT = setTimeout(() => { this.mk.float = ''; this.mkRender(); }, 1500);
      this.mkChatPush(this.L('Cảm ơn ' + g.name + ' nhiều nha!', 'Thank you so much, ' + g.name + '!'), true);
      this.mkRender();
    };
    // ---- jelly kitchen: mould -> pour -> chill -> flip -> topping -> rating
    this.mkJSteps = ['mold', 'pour', 'cool', 'flip', 'top', 'rate'];
    this.mkStartJelly = () => {
      this.ensureAudio(); this.sfx('uiOpen');
      this.mkLiveStart();
      this.mk.jelly = { step: 'live', req: null, m: '', f: '', t: '', cool: 0, pouring: false, flipping: false, score: 0, reward: 0 };
      this.mk.view = 'jelly'; this.mk.msg = ''; this.mkRender();
    };
    this.mkJellyGo = () => {
      const j = this.mk.jelly; if (!j) return;
      this.ensureAudio(); this.sfx('uiOpen');
      j.req = { f: pick(this.MK.flavors.filter((F) => this.mkHas('f', F[0])))[0], m: pick(this.MK.molds.filter((M) => this.mkHas('m', M[0])))[0], t: pick(this.MKJ.tops.filter((T) => this.mkHas('t', T[0])))[0], name: this.MKJ.names[Math.floor(Math.random() * this.MKJ.names.length)] };
      j.step = 'req'; this.mkRender();
    };
    this.mkJellyAccept = () => { const j = this.mk.jelly; if (!j) return; this.sfx('ui'); j.step = 'mold'; this.mkChatPush(this.L('Mình làm ngay đây!', 'Making it now!'), true); this.mkRender(); };
    this.mkJMoldFns = {}; this.MK.molds.forEach((M) => { this.mkJMoldFns[M[0]] = () => { const j = this.mk.jelly; if (!j || j.step !== 'mold') return; if (!this.mkHas('m', M[0])) { this.sfx('bump'); mkSay('Khuôn ' + M[1] + ' mở khóa ở cấp ' + this.mkUnlockLv['m:' + M[0]], 'The ' + M[2] + ' mould unlocks at level ' + this.mkUnlockLv['m:' + M[0]]); return this.mkRender(); } this.sfx('ui'); j.mSel = j.mSel === M[0] ? '' : M[0]; this.mkRender(); }; });
    this.mkJMoldOk = () => { const j = this.mk.jelly; if (!j || j.step !== 'mold' || !j.mSel) return; this.ensureAudio(); this.sfx('uiToggle'); j.m = j.mSel; j.step = 'pour'; this.mkRender(); };
    this.mkJBottleFns = {}; this.MK.flavors.forEach((F) => { this.mkJBottleFns[F[0]] = () => {
      const j = this.mk.jelly; if (!j || j.step !== 'pour' || j.pouring || j.f) return;
      if (!this.mkHas('f', F[0])) { this.sfx('bump'); mkSay('Vị ' + F[1] + ' mở khóa ở cấp ' + this.mkUnlockLv['f:' + F[0]], 'The ' + F[2] + ' flavour unlocks at level ' + this.mkUnlockLv['f:' + F[0]]); return this.mkRender(); }
      this.ensureAudio(); this.sfx('ui'); j.fSel = j.fSel === F[0] ? '' : F[0]; this.mkRender();
    }; });
    this.mkJPourOk = () => { const j = this.mk.jelly; if (!j || j.step !== 'pour' || j.pouring) return;
      if (!j.f) { if (!j.fSel) return; this.ensureAudio(); j.f = j.fSel; j.pouring = true; this.mkSound('pour'); this.mkRender(); setTimeout(() => { j.pouring = false; this.mkRender(); }, 1400); return; } this.sfx('uiToggle'); j.step = 'cool'; j.cool = 0; this.mkRender(); };
    this.mkJFan = () => {
      const j = this.mk.jelly; if (!j || j.step !== 'cool' || j.cool >= 100) return;
      this.ensureAudio(); this.mkSound('shake');
      j.cool = Math.min(100, j.cool + 14); this.mkRender();
      if (j.cool >= 100) { this.mkSound('fridge'); setTimeout(() => { j.step = 'flip'; this.mkRender(); }, 700); }
    };
    this.mkJFlip = () => {
      const j = this.mk.jelly; if (!j || j.step !== 'flip' || j.flipping) return;
      this.ensureAudio(); this.sfx('uiOpen'); j.flipping = true; this.mkRender();
      setTimeout(() => { j.flipping = false; j.step = 'top'; this.mkSound('squish'); this.mkRender(); }, 900);
    };
    this.mkJTopFns = {}; this.MKJ.tops.forEach((T) => { this.mkJTopFns[T[0]] = () => { const j = this.mk.jelly; if (!j || j.step !== 'top') return; if (!this.mkHas('t', T[0])) { this.sfx('bump'); mkSay(T[1] + ' mở khóa ở cấp ' + this.mkUnlockLv['t:' + T[0]], T[2] + ' unlocks at level ' + this.mkUnlockLv['t:' + T[0]]); return this.mkRender(); } this.sfx('ui'); j.t = T[0]; this.mkRender(); }; });
    this.mkJTopOk = () => {
      const j = this.mk.jelly; if (!j || j.step !== 'top') return;
      if (!j.t) { this.sfx('bump'); mkSay('Hãy chọn một món trang trí', 'Pick a topping first'); return this.mkRender(); }
      const r = j.req, hit = (j.f === r.f ? 1 : 0) + (j.m === r.m ? 1 : 0) + (j.t === r.t ? 1 : 0);
      j.score = hit; j.reward = [10, 25, 40, 60][hit]; j.step = 'rate'; this.mk.msg = ''; j.xpGain = (this.mk.lv || 1) < this.mkLvMax ? 1 + hit : 0; j.lvUp = this.mkGainXp(hit);
      this.sfx(hit === 3 || j.lvUp ? 'win' : 'coin'); if (j.lvUp) this.mkChatPush(this.L('Chúc mừng lên cấp!', 'Congrats on levelling up!'));
      this.mkChatPush(hit === 3 ? this.L('Đúng y như mình muốn!', 'Exactly what I wanted!') : this.L('Cũng ngon nè!', 'Still looks yummy!'), false, r.name);
      this.mkRender();
    };
    this.mkJServe = () => {
      const j = this.mk.jelly; if (!j || j.step !== 'rate') return;
      this.ensureAudio(); this.sfx('uiOpen');
      this.mkStash();
      const icon = this.mkJellyTopUrl(j.f, j.m, j.t), e = this.mk.eat;
      e.who = 0; e.live = true; e.reward = j.reward;
      e.plates = [0, 1, 2].map(() => ({ icon, name: '', bites: 3, done: 0, sound: 'squish', rainbow: j.f === 'cauvong' }));
      if (this.mk.live) this.mk.live.phase = 'eat';
      this.mkChatPush(this.L('Mình ăn thử nha mọi người!', "Let's taste it, everyone!"), true);
      this.mk.view = 'table'; mkSay('Đang live! Kéo từng phần thạch lên miệng để ăn cho người xem xem nhé!', "You're live! Drag each piece of jelly to the mouth for your viewers!", true);
      this.mkRender();
    };
    this.mkJQuit = () => { this.mkLiveStop(); this.mk.jelly = null; this.mk.view = 'sell'; this.mkRender(); };
    // ================= Milk tea, step by step: cup -> tea -> scoop -> bottom topping -> ice -> top topping -> lid -> straw -> serve =================
    this.MKT = { bases: [["truyenthong", "Trà sữa truyền thống", "Classic milk tea", "#c98a5a", 1], ["matcha", "Trà sữa matcha", "Matcha milk tea", "#8fcf8a", 1], ["khoaimon", "Trà sữa khoai môn", "Taro milk tea", "#b9a0e8", 1], ["dau", "Trà sữa dâu", "Strawberry milk tea", "#ff9bb8", 1], ["socola", "Trà sữa sô-cô-la", "Chocolate milk tea", "#8a5530", 2], ["olong", "Trà sữa ô long", "Oolong milk tea", "#d9a066", 3], ["xoai", "Trà sữa xoài", "Mango milk tea", "#ffc24a", 4], ["vietquat", "Trà sữa việt quất", "Blueberry milk tea", "#8a7bff", 5], ["duongden", "Sữa tươi đường đen", "Brown sugar milk", "#a0623a", 6], ["bacha", "Trà sữa bạc hà", "Mint milk tea", "#7fe0c8", 7]], bots: [["tranchau", "Trân châu đen", "Black pearls", "#2b2340", "#5a4a70", "pearl", 1], ["thachdua", "Thạch dừa", "Coconut jelly", "#ffffff", "#e8eef5", "cube", 1], ["pudding", "Pudding trứng", "Egg pudding", "#ffd36e", "#ffe7a8", "layer", 1], ["tranchautrang", "Trân châu trắng", "White pearls", "#f4f0ea", "#d8d0c4", "pearl", 2], ["thachcafe", "Thạch cà phê", "Coffee jelly", "#5a3418", "#8a5530", "cube", 3], ["nhadam", "Nha đam", "Aloe vera", "#d8f5c8", "#a6e8b0", "cube", 4], ["daudo", "Đậu đỏ", "Red beans", "#a0303a", "#c85a64", "pearl", 5], ["thachcauvong", "Thạch cầu vồng", "Rainbow jelly", "#ff5c7a", "#ffe14a", "rainbow", 6], ["tranchauduong", "Trân châu đường đen", "Brown sugar pearls", "#6e3f20", "#a0623a", "pearl", 7]], tops: [["whipping", "Kem tươi (whipping cream)", "Whipped cream", "#ffffff", "#fff3e0", 1], ["mochi", "Mochi", "Mochi", "#fff0f6", "#ffb3d0", 2], ["chanmeo", "Thạch chân mèo", "Cat paw jelly", "#ffc4dd", "#ff6b9a", 3], ["kemcheese", "Kem phô mai", "Cheese foam", "#fff3c4", "#ffd36e", 4], ["oreo", "Bánh oreo vụn", "Cookie crumbs", "#ffffff", "#2b2340", 5], ["dautay", "Dâu tây lát", "Strawberry slices", "#ff6b8a", "#ffd6dc", 6], ["keobong", "Kẹo bông", "Cotton candy", "#ffb3d0", "#c9b6ff", 7]], steps: ['cup', 'tea', 'scoop', 'bot', 'ice', 'top', 'lid', 'straw'] };
    this.mkTeaMax = 7;
    this.mkTHas = (list, id) => { const x = this.MKT[list].find((q) => q[0] === id); return !!x && x[x.length - 1] <= (this.mk.tlv || 1); };
    this.mkTeaPal = (st) => {
      const B = this.MKT.bases.find((x) => x[0] === st.b), O = this.MKT.bots.find((x) => x[0] === st.bot), U = this.MKT.tops.find((x) => x[0] === st.top);
      return { e: '#f3fbff', T: B ? B[3] : '#f3fbff', B: O ? O[3] : '#000', b: O ? O[4] : '#000', I: '#e8f8ff', u: U ? U[3] : '#fff', v: U ? U[4] : '#fff', l: '#eaf6ff', 1: '#ff5c7a', 2: '#ffa04a', 3: '#ffe14a', 4: '#7ed08a', 5: '#5fb8ff', 6: '#a07aff' };
    };
    this.mkTeaRows = (st) => {
      const W = 16, H = 24, rim = 7, g = []; for (let y = 0; y < H; y++) g.push(new Array(W).fill('.'));
      for (let y = rim + 1; y < H; y++) { const k = Math.floor((y - rim - 1) / 6), l = 1 + k, r = 14 - k; g[y][l] = 'O'; g[y][r] = 'O'; for (let x = l + 1; x < r; x++) g[y][x] = y === H - 1 ? 'O' : 'e'; if (y === H - 1) { g[y][l] = 'O'; g[y][r] = 'O'; } }
      for (let x = 0; x < W; x++) g[rim][x] = 'O';
      const top = rim + 1, bot = H - 2, n = bot - top + 1, lvl = Math.round(n * Math.min(3, st.f || 0) / 3);
      for (let y = bot; y > bot - lvl; y--) for (let x = 0; x < W; x++) if (g[y][x] === 'e') g[y][x] = 'T';
      const O = this.MKT.bots.find((x) => x[0] === st.bot);
      if (O) for (let y = bot - 3; y <= bot; y++) for (let x = 0; x < W; x++) {
        if (g[y][x] !== 'e' && g[y][x] !== 'T') continue;
        const p = O[5];
        if (p === 'layer') g[y][x] = y === bot - 3 ? 'b' : 'B';
        else if (p === 'pearl') { if ((y % 2 === 0 && x % 3 !== 0) || (y % 2 === 1 && x % 3 === 1)) g[y][x] = (x + y) % 5 === 0 ? 'b' : 'B'; }
        else if (p === 'cube') { if ((Math.floor(x / 2) + Math.floor(y / 2)) % 2 === 0) g[y][x] = x % 2 ? 'b' : 'B'; }
        else if (p === 'rainbow') { if ((Math.floor(x / 2) + Math.floor(y / 2)) % 2 === 0) g[y][x] = String(1 + ((Math.floor(x / 2) + y) % 6)); }
      }
      [[3, 10], [9, 11], [6, 13]].slice(0, st.ice || 0).forEach((c) => { const x = c[0], y = c[1]; g[y][x] = 'I'; g[y][x + 1] = 'I'; g[y][x + 2] = 'S'; g[y + 1][x] = 'I'; g[y + 1][x + 1] = 'S'; g[y + 1][x + 2] = 'S'; });
      if (st.top) { [[2, 13], [3, 12], [4, 11], [6, 9]].forEach((s, i) => { const y = rim - 1 - i; for (let x = s[0]; x <= s[1]; x++) g[y][x] = (x * 3 + y * 5) % 4 === 0 ? 'v' : 'u'; }); }
      if (st.lid) {
        for (let y = rim - 5; y < rim; y++) for (let x = 1; x < 15; x++) if (g[y][x] === '.') g[y][x] = 'l';
        [[5, 10, rim - 5]].forEach((q) => { for (let x = q[0]; x <= q[1]; x++) g[q[2]][x] = 'O'; });
        g[rim - 4][3] = 'O'; g[rim - 4][4] = 'O'; g[rim - 4][11] = 'O'; g[rim - 4][12] = 'O';
        g[rim - 3][2] = 'O'; g[rim - 3][13] = 'O'; g[rim - 2][1] = 'O'; g[rim - 2][14] = 'O'; g[rim - 1][1] = 'O'; g[rim - 1][14] = 'O';
        for (let y = rim - 5; y < rim; y++) for (let x = 0; x < W; x++) { if (g[y][x] === 'l' && ((y === rim - 4 && (x < 4 || x > 11)) || (y === rim - 5 && (x < 5 || x > 10)) || (y === rim - 3 && (x < 2 || x > 13)) || (y >= rim - 2 && (x < 1 || x > 14)))) g[y][x] = '.'; }
      }
      if (st.straw) for (let y = 0; y <= rim + 6; y++) { g[y][10] = 'R'; g[y][11] = y % 3 === 0 ? 'r' : 'R'; }
      return g.map((r) => r.join(''));
    };
    this.mkTeaUrl = (st) => this.pxUrl('tea2-' + [st.b, st.f, st.bot, st.ice, st.top, st.lid ? 1 : 0, st.straw ? 1 : 0].join('|'), this.mkTeaRows(st), this.mkTeaPal(st));
    this.mkPotUrl = (id) => { const B = this.MKT.bases.find((x) => x[0] === id); return B ? this.pxUrl('pot-' + id, ['..OOOOOO..', '.OWWWWWWO.', 'OOOOOOOOOO', 'OTTTTTTTTO', 'OTWTTTTTTO', 'OTTTTTTTTO', 'OTTTTTTTTO', '.OOOOOOOO.'], { T: B[3] }) : ''; };
    this.mkBotUrl = (id) => this.pxUrl('boti-' + id, this.mkTeaRows({ b: '', f: 0, bot: id }).slice(17, 23).map((r) => r.slice(1, 15)), this.mkTeaPal({ bot: id }));
    this.mkTopUrl2 = (id) => this.pxUrl('topi-' + id, this.mkTeaRows({ top: id }).slice(2, 7).map((r) => r.slice(1, 15).replace(/O/g, '.')), this.mkTeaPal({ top: id }));
    this.mkStartTea = () => {
      this.ensureAudio(); this.sfx('uiOpen');
      const ok = (list) => this.MKT[list].filter((x) => this.mkTHas(list, x[0]));
      this.mk.tea = { v2: true, order: { b: pick(ok('bases'))[0], bot: pick(ok('bots'))[0], top: Math.random() < 0.4 ? '' : pick(ok('tops'))[0] }, step: 'cup', b: '', f: 0, bot: '', ice: 0, top: null, lid: false, straw: false, busy: false, cust: 1 + Math.floor(Math.random() * 4) };
      this.mk.view = 'tea'; this.mk.msg = ''; this.mkRender();
    };
    this.mkTNext = (step, ms) => { const t = this.mk.tea; t.busy = true; this.mkRender(); clearTimeout(this.mkTeaT); this.mkTeaT = setTimeout(() => { if (this.mk.tea === t) { t.busy = false; t.step = step; this.mkRender(); } }, ms || 450); };
    this.mkTCup = () => { const t = this.mk.tea; if (!t || t.step !== 'cup' || t.busy) return; this.ensureAudio(); this.sfx('uiToggle'); t.got = true; this.mkTNext('tea', 500); };
    this.mkTBaseFns = {}; this.MKT.bases.forEach((B) => { this.mkTBaseFns[B[0]] = () => {
      const t = this.mk.tea; if (!t || t.step !== 'tea' || t.busy) return; this.ensureAudio();
      if (!this.mkTHas('bases', B[0])) { this.sfx('bump'); mkSay(B[1] + ' mở khóa ở cấp trà sữa ' + B[4], B[2] + ' unlocks at milk tea level ' + B[4]); return this.mkRender(); }
      this.sfx('ui'); t.b = t.b === B[0] ? '' : B[0]; this.mkRender();
    }; });
    this.mkTScoop = () => { const t = this.mk.tea; if (!t || t.step !== 'scoop' || t.busy || t.f >= 3) return; this.ensureAudio(); this.mkSound('pour'); t.f += 1; t.ladle = (t.ladle || 0) + 1; if (t.f >= 3) this.mkTNext('bot', 700); else this.mkRender(); };
    this.mkTBotFns = {}; this.MKT.bots.forEach((O) => { this.mkTBotFns[O[0]] = () => {
      const t = this.mk.tea; if (!t || t.step !== 'bot' || t.busy) return; this.ensureAudio();
      if (!this.mkTHas('bots', O[0])) { this.sfx('bump'); mkSay(O[1] + ' mở khóa ở cấp trà sữa ' + O[6], O[2] + ' unlocks at milk tea level ' + O[6]); return this.mkRender(); }
      this.sfx('ui'); t.bot = t.bot === O[0] ? '' : O[0]; this.mkRender();
    }; });
    this.mkTStepOk = () => { const t = this.mk.tea; if (!t || t.busy) return; this.ensureAudio();
      if (t.step === 'tea' && t.b) { this.sfx('uiToggle'); this.mkTNext('scoop', 350); } else if (t.step === 'bot' && t.bot) { this.mkSound('squish'); this.mkTNext('ice', 500); } else if (t.step === 'top') this.mkTTopOk(); };
    this.mkTIce = () => { const t = this.mk.tea; if (!t || t.step !== 'ice' || t.busy || t.ice >= 3) return; this.ensureAudio(); this.mkSound('crunch'); t.ice += 1; if (t.ice >= 3) this.mkTNext('top', 600); else this.mkRender(); };
    this.mkTTopFns = {}; this.MKT.tops.forEach((U) => { this.mkTTopFns[U[0]] = () => {
      const t = this.mk.tea; if (!t || t.step !== 'top' || t.busy) return; this.ensureAudio();
      if (!this.mkTHas('tops', U[0])) { this.sfx('bump'); mkSay(U[1] + ' mở khóa ở cấp trà sữa ' + U[5], U[2] + ' unlocks at milk tea level ' + U[5]); return this.mkRender(); }
      this.mkSound('squish'); t.top = t.top === U[0] ? null : U[0]; this.mkRender();
    }; });
    this.mkTNoTop = () => { const t = this.mk.tea; if (!t || t.step !== 'top' || t.busy) return; this.ensureAudio(); this.sfx('ui'); t.top = t.top === '' ? null : ''; this.mkRender(); };
    this.mkTTopOk = () => { const t = this.mk.tea; if (!t || t.step !== 'top' || t.busy) return; this.ensureAudio(); if (t.top == null) { this.sfx('bump'); mkSay('Chọn một topping trên hoặc bấm "Không thêm" trước', 'Pick a top topping or "No top topping" first'); return this.mkRender(); } this.sfx('uiToggle'); this.mk.msg = ''; this.mkTNext('lid', 400); };
    this.mkTLid = () => { const t = this.mk.tea; if (!t || t.step !== 'lid' || t.busy) return; this.ensureAudio(); this.sfx('uiToggle'); t.lid = true; this.mkTNext('straw', 500); };
    this.mkTStraw = () => {
      const t = this.mk.tea; if (!t || t.step !== 'straw' || t.busy) return; this.ensureAudio(); this.sfx('uiToggle'); t.straw = true;
      const o = t.order, hit = (t.b === o.b ? 1 : 0) + (t.bot === o.bot ? 1 : 0) + ((t.top || '') === (o.top || '') ? 1 : 0);
      t.score = hit; t.reward = [6, 15, 25, 40][hit];
      const mk = this.mk; t.xpGain = 0; t.lvUp = 0;
      if ((mk.tlv || 1) < this.mkTeaMax) {
        t.xpGain = 1 + hit; mk.txp = (mk.txp || 0) + t.xpGain;
        while ((mk.tlv || 1) < this.mkTeaMax && mk.txp >= this.mkLvNeed(mk.tlv || 1)) { mk.txp -= this.mkLvNeed(mk.tlv || 1); mk.tlv = (mk.tlv || 1) + 1; t.lvUp = mk.tlv; }
        if (mk.tlv >= this.mkTeaMax) mk.txp = 0;
        this.mkSave();
      }
      this.sfx(hit === 3 || t.lvUp ? 'win' : 'coin'); this.mkTNext('done', 500);
    };
    this.mkTQuit = () => { clearTimeout(this.mkTeaT); this.mk.tea = null; this.mk.view = 'sell'; this.mkRender(); };
    this.mkServeTea = () => {
      const t = this.mk.tea; if (!t || t.step !== 'done') return;
      this.ensureAudio(); this.sfx('uiOpen');
      this.mkStash();
      const st = { b: t.b, f: 3, bot: t.bot, ice: t.ice, top: t.top, lid: true, straw: true }, rows = this.mkTeaRows(st), pal = this.mkTeaPal(st), key = 'tea2-' + [st.b, 3, st.bot, st.ice, st.top, 1, 1].join('|');
      const e = this.mk.eat; e.who = t.cust; e.reward = t.reward;
      e.plates = [{ icon: this.pxUrl(key, rows, pal), name: '', bites: 2, done: 0, sound: 'sip', drink: true, dkey: key, drows: rows, dpal: pal }];
      e.note = t.score === 3 ? this.L('Đúng y ly khách gọi!', 'Exactly what they ordered!') : this.L('Chưa đúng hết ly khách gọi…', 'Not quite what they ordered…');
      e.noteEn = t.score === 3 ? 'Exactly what they ordered!' : 'Not quite what they ordered…';
      this.mk.view = 'table'; mkSay('Đã mang trà sữa ra! Kéo ly lên miệng khách để khách uống nhé!', 'Milk tea served! Drag the cup to the customer\'s mouth!', true);
      this.mkRender();
    };
    // ================= Two more side jobs: rolled ice cream (live) and ramen (customer) =================
    this.MKW = { roll: {"a": [["vani", "Vani", "Vanilla", "#fff3d6", 1], ["dau", "Dâu", "Strawberry", "#ffb3c4", 1], ["socola", "Sô-cô-la", "Chocolate", "#a0623a", 1], ["matcha", "Matcha", "Matcha", "#a6dca0", 2], ["xoai", "Xoài", "Mango", "#ffd36e", 3], ["vietquat", "Việt quất", "Blueberry", "#b9a0e8", 4], ["bacha", "Bạc hà", "Mint", "#a6f0e0", 5], ["cauvong", "Cầu vồng", "Rainbow", "rainbow", 6]], "b": [["dau", "Dâu tây", "Strawberries", "#e8475a", 1], ["chuoi", "Chuối", "Banana", "#ffe14a", 1], ["oreo", "Bánh oreo", "Cookies", "#2b2340", 1], ["xoai", "Xoài", "Mango", "#ff9a3c", 2], ["kiwi", "Kiwi", "Kiwi", "#4fae66", 3], ["vietquat", "Việt quất", "Blueberries", "#5a4ab8", 4], ["hanhnhan", "Hạnh nhân", "Almonds", "#c08a5a", 5], ["keocauvong", "Kẹo cầu vồng", "Rainbow candy", "rainbow", 6]], "c": [["socola", "Sốt sô-cô-la", "Chocolate sauce", "#5a3418", 1], ["dau", "Sốt dâu", "Strawberry sauce", "#e8475a", 1], ["caramel", "Caramel", "Caramel", "#e0a82b", 1], ["matcha", "Sốt matcha", "Matcha sauce", "#4fae66", 2], ["suadac", "Sữa đặc", "Condensed milk", "#fffaf0", 3], ["vietquat", "Sốt việt quất", "Blueberry sauce", "#6b4fa0", 4], ["bacha", "Sốt bạc hà", "Mint sauce", "#4fd6b8", 5], ["cauvong", "Sốt cầu vồng", "Rainbow sauce", "rainbow", 6]]}, ramen: {"a": [["miso", "Miso", "Miso", "#e0a860", 1, 0], ["tonkotsu", "Xương heo", "Pork bone", "#f4ead8", 1, 0], ["shoyu", "Nước tương", "Shoyu", "#a0622a", 1, 0], ["cay", "Cay", "Spicy", "#e8473a", 2, 2], ["kimchi", "Kim chi", "Kimchi", "#ff7a4a", 3, 1], ["cari", "Cà ri", "Curry", "#ffb52a", 4, 0], ["suadau", "Sữa đậu nành", "Soy milk", "#fff6e6", 5, 0], ["cauvong", "Cầu vồng", "Rainbow", "rainbow", 6, 0]], "t": [["trung", "Trứng lòng đào", "Soft egg", ["WWWW", "WKKW", ".WW."], 1], ["naruto", "Chả cá", "Fish cake", [".WW.", "WqqW", ".WW."], 1], ["xaxiu", "Thịt xá xíu", "Chashu pork", ["bbbb", "bDDb", "bbbb"], 1], ["hanh", "Hành lá", "Spring onion", ["G.G.", ".g.G", "G.g."], 1], ["rong", "Rong biển", "Seaweed", ["NN", "NN", "NN"], 2], ["bap", "Bắp", "Sweet corn", ["YyYy", "yYyY"], 3], ["tom", "Tôm", "Shrimp", ["KKr.", "K..r", ".KKr"], 4], ["nam", "Nấm", "Mushroom", [".bb.", "bbbb", ".b.."], 5], ["phomai", "Phô mai", "Cheese", ["YYY", "YWY", "YYY"], 6]]}, max: 6, rollSteps: ['milk', 'mix', 'spread', 'roll', 'top'], ramenSteps: ['broth', 'boil', 'pour', 'top'] };
    this.mkWHas = (kind, item) => item[4] <= ((this.mk.wlv || {})[kind] || 1);
    this.mkWFind = (kind, list, id) => this.MKW[kind][list].find((x) => x[0] === id);
    this.mkWCol = (c, x, y) => (c === 'rainbow' ? String(1 + (((x || 0) + (y || 0)) % 6)) : null);
    this.mkRollRows = (w, final) => {
      const A = this.mkWFind('roll', 'a', w.a || w.aSel), B = this.mkWFind('roll', 'b', w.b), C = this.mkWFind('roll', 'c', final ? w.c : (w.c || w.cSel));
      const pa = (x, y) => (A ? this.mkWCol(A[3], x, 0) || 'A' : 'S'), pb = (x, y) => (B ? this.mkWCol(B[3], x, y) || 'B' : 'B'), pc = (x, y) => (C ? this.mkWCol(C[3], x, y) || 'C' : 'C');
      if (final || w.step === 'top' || w.step === 'rate') {
        const g = []; for (let y = 0; y < 6; y++) g.push(new Array(16).fill('.'));
        [1, 4, 7, 10].forEach((x0) => { ['OOO', 'OAO', 'OBO', 'OAO', 'OBO', 'OOO'].forEach((r, y) => r.split('').forEach((c, dx) => { g[y][x0 + dx + 1] = c === 'A' ? pa(x0 + dx, y) : c === 'B' ? (B ? pb(x0 + dx, y) : pa(x0 + dx, y)) : c; })); });
        if (C) for (let y = 0; y < 3; y++) for (let x = 1; x < 15; x++) if (g[y][x] !== '.' && (x + y) % 3 === 0) g[y][x] = pc(x, y);
        return g.map((r) => r.join('')).concat(['OOOOOOOOOOOOOOOO', '.OqqqqqqqqqqqqO.', '.OqWqqqqqqqqqqO.', '..OqqqqqqqqqqO..', '..OqqqqqqqqqqO..', '...OqqqqqqqqO...', '...OOOOOOOOOO...']);
      }
      const W = 24, H = 12, g = [];
      for (let y = 0; y < H; y++) { const r = []; for (let x = 0; x < W; x++) r.push(y === 0 || y === H - 1 || x === 0 || x === W - 1 ? 'O' : ((x - y) % 9 === 0 ? 'W' : 'S')); g.push(r); }
      if (A && (w.a || w.aSel) && (w.step !== 'milk' || w.a)) {
        const rx = Math.max(2, 4 + (w.spread || 0) * 1.6 - (w.rolls || 0) * 2.2), ry = Math.max(1.5, 2.2 + (w.spread || 0) * 0.6 - (w.rolls || 0) * 0.5), cx = 12, cy = 6.5;
        const pts = [[9, 5], [14, 7], [11, 8], [16, 5], [8, 7], [13, 4], [10, 6], [15, 8], [7, 6], [17, 7], [12, 6], [9, 8]];
        for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) { const d = ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2; if (d <= 1) g[y][x] = w.frozen && (x + y) % 4 === 0 ? 'W' : pa(x, y); }
        if (B && w.b) pts.slice(0, Math.min(12, (w.mix || 0) * 2)).forEach((p) => { const d = ((p[0] - cx) / rx) ** 2 + ((p[1] - cy) / ry) ** 2; if (d <= 1) g[p[1]][p[0]] = pb(p[0], p[1]); });
        for (let i = 0; i < (w.rolls || 0); i++) ['OAO', 'ABA', 'OAO'].forEach((r, dy) => r.split('').forEach((c, dx) => { const x = 2 + i * 5 + dx, y = 1 + dy; g[y][x] = c === 'A' ? pa(x, y) : c === 'B' ? (B ? pb(x, y) : pa(x, y)) : c; }));
      }
      return g.map((r) => r.join(''));
    };
    this.mkRollPal = (w, final) => { const A = this.mkWFind('roll', 'a', w.a || w.aSel), B = this.mkWFind('roll', 'b', w.b), C = this.mkWFind('roll', 'c', final ? w.c : (w.c || w.cSel)); return { A: A && A[3] !== 'rainbow' ? A[3] : '#fff', B: B && B[3] !== 'rainbow' ? B[3] : '#fff', C: C && C[3] !== 'rainbow' ? C[3] : '#fff', S: '#d6e4f0' }; };
    this.mkRollUrl = (w, final) => this.pxUrl('roll-' + [w.a || w.aSel, w.b, final ? w.c : (w.c || w.cSel), w.step, w.mix, w.spread, w.frozen ? 1 : 0, w.rolls, final ? 'f' : ''].join('|'), this.mkRollRows(w, final), this.mkRollPal(w, final));
    this.mkRamenRows = (r, final) => {
      if (!final && r.step === 'boil') {
        const steam = r.boiling ? ['...W....W...W...', '.....W....W.....'] : ['................', '................'];
        const g = steam.concat(['..OOOOOOOOOOOO..', '.OvvvvvvvvvvvvO.', 'OuOOOOOOOOOOOOuO', '.OuuuuuuuuuuuuO.', '.OuWuuuuuuuuuuO.', '.OuuuuuuuuuuuuO.', '..OuuuuuuuuuuO..', '...OOOOOOOOOO...']).map((x) => x.split(''));
        if (r.boiling) for (let x = 2; x < 14; x++) g[3][x] = x % 3 === 1 ? 'n' : (x + Math.floor((r.boil || 0) / 5)) % 5 === 0 ? 'W' : 'v';
        return g.map((x) => x.join(''));
      }
      const g = ['..OOOOOOOOOOOOOO..', '.OAAAAAAAAAAAAAAO.', 'OAAAAAAAAAAAAAAAAO', 'OAAAAAAAAAAAAAAAAO', '.OOOOOOOOOOOOOOOO.', '..ORRRRRRRRRRRRO..', '..ORWRRWRRWRRWRO..', '...ORRRRRRRRRRO...', '....OOOOOOOOOO....', '......OOOOOO......'].map((x) => x.split(''));
      const Bth = this.mkWFind('ramen', 'a', r.a || r.aSel), hasBroth = final || (Bth && (r.step === 'broth' || r.poured || r.step === 'top' || r.step === 'rate'));
      for (let y = 0; y < 4; y++) for (let x = 0; x < 18; x++) if (g[y][x] === 'A') g[y][x] = hasBroth ? (this.mkWCol(Bth[3], x, 0) || 'A') : 'e';
      const ef = r.eaten || 0, noodles = final || r.done; if (noodles) for (let y = 1; y < 4; y++) if (y > Math.round(3 * ef)) for (let x = 0; x < 18; x++) if (g[y][x] !== 'O' && g[y][x] !== '.' && ((x + y * 2) % 4 < 2)) g[y][x] = 'n';
      const tops0 = final ? (r.finalTops || r.tops || []) : (r.tops || []), tops = tops0.slice(0, Math.ceil(tops0.length * (1 - ef)));
      [[2, 0], [7, 1], [12, 0]].forEach((p, i) => { const T = tops[i] && this.mkWFind('ramen', 't', tops[i]); if (!T) return; T[3].forEach((row, dy) => row.split('').forEach((c, dx) => { if (c !== '.' && g[p[1] + dy] && g[p[1] + dy][p[0] + dx] !== undefined) g[p[1] + dy][p[0] + dx] = c; })); });
      return g.map((x) => x.join(''));
    };
    this.mkRamenPal = (r, final) => { const B = this.mkWFind('ramen', 'a', r.a || r.aSel), nd = final ? 'vua' : r.done; return { A: B && B[3] !== 'rainbow' ? B[3] : '#fff', e: '#d8cfc6', n: nd === 'song' ? '#fff6c0' : nd === 'nat' ? '#c49a48' : '#ffd84a', u: '#9aa4b8', v: '#cfe8ff' }; };
    this.mkRamenUrl = (r, final) => this.pxUrl('ramen-' + [r.a || r.aSel, r.step, r.done, r.poured ? 1 : 0, r.boiling ? Math.floor((r.boil || 0) / 5) : '', (final ? (r.finalTops || r.tops || []) : (r.tops || [])).join(','), final ? 'f' : ''].join('|'), this.mkRamenRows(r, final), this.mkRamenPal(r, final));
    this.mkWIcon = (kind, list, X) => {
      if (kind === 'roll') {
        const p = list === 'a' ? ['.OOO.', 'OAWAO', 'OAAAO', '.OOO.'] : list === 'b' ? ['..O..', '.OAO.', 'OAAAO', '.OAO.', '..O..'] : ['..O..', '.OAO.', 'OAAAO', 'OAAAO', '.OOO.'];
        const rows = p.map((r, y) => r.split('').map((c, x) => (c === 'A' && X[3] === 'rainbow' ? String(1 + ((x + y) % 6)) : c)).join(''));
        return this.pxUrl('wic-' + list + X[0], rows, { A: X[3] === 'rainbow' ? '#fff' : X[3] });
      }
      if (list === 'a') { const rows = ['.OOOOOOOO.', 'OAAAAAAAAO', '.ORRRRRRO.', '..OOOOOO..'].map((r) => r.split('').map((c, x) => (c === 'A' && X[3] === 'rainbow' ? String(1 + (x % 6)) : c)).join('')); return this.pxUrl('wic-ra' + X[0], rows, { A: X[3] === 'rainbow' ? '#fff' : X[3] }); }
      return this.pxUrl('wic-rt' + X[0], X[3]);
    };
    this.mkStartRoll = () => {
      this.ensureAudio(); this.sfx('uiOpen');
      const lv = (this.mk.wlv || {}).roll || 1, ok = (l) => this.MKW.roll[l].filter((x) => x[4] <= lv);
      this.mk.work = { kind: 'roll', step: 'milk', order: { a: pick(ok('a'))[0], b: pick(ok('b'))[0], c: pick(ok('c'))[0] }, name: this.MKJ.names[Math.floor(Math.random() * this.MKJ.names.length)], a: '', b: '', c: '', aSel: '', bSel: '', cSel: '', mix: 0, spread: 0, rolls: 0, frozen: false, busy: false };
      this.mk.view = 'work'; this.mk.msg = ''; this.mkRender();
    };
    this.mkStartRamen = () => {
      this.ensureAudio(); this.sfx('uiOpen');
      const lv = (this.mk.wlv || {}).ramen || 1, ts = this.MKW.ramen.t.filter((x) => x[4] <= lv).map((x) => x[0]), t1 = pick(ts); let t2 = pick(ts); while (t2 === t1 && ts.length > 1) t2 = pick(ts);
      this.mk.work = { kind: 'ramen', step: 'broth', order: { a: pick(this.MKW.ramen.a.filter((x) => x[4] <= lv))[0], t: [t1, t2] }, a: '', aSel: '', boil: 0, boiling: false, done: '', poured: false, tops: [], busy: false, cust: 1 + Math.floor(Math.random() * 4) };
      this.mk.view = 'work'; this.mk.msg = ''; this.mkRender();
    };
    this.mkWNext = (step, ms, fn) => { const w = this.mk.work; w.busy = true; this.mkRender(); clearTimeout(this.mkWorkT); this.mkWorkT = setTimeout(() => { if (this.mk.work === w) { w.busy = false; if (fn) fn(w); w.step = step; this.mkRender(); } }, ms || 450); };
    this.mkWPickFns = {};
    ['roll', 'ramen'].forEach((kind) => Object.keys(this.MKW[kind]).forEach((list) => this.MKW[kind][list].forEach((X) => { this.mkWPickFns[kind + list + X[0]] = () => {
      const w = this.mk.work; if (!w || w.kind !== kind || w.busy) return; this.ensureAudio();
      if (!this.mkWHas(kind, X)) { this.sfx('bump'); mkSay(X[1] + ' mở khóa ở cấp ' + X[4], X[2] + ' unlocks at level ' + X[4]); return this.mkRender(); }
      this.sfx('ui');
      if (kind === 'roll') { const k = list + 'Sel'; w[k] = w[k] === X[0] ? '' : X[0]; }
      else if (list === 'a') w.aSel = w.aSel === X[0] ? '' : X[0];
      else { const i = w.tops.indexOf(X[0]); if (i >= 0) w.tops.splice(i, 1); else if (w.tops.length < 3) w.tops.push(X[0]); else { this.sfx('bump'); mkSay('Tối đa 3 topping thôi nha', '3 toppings max'); } }
      this.mkRender();
    }; })));
    this.mkWOk = () => {
      const w = this.mk.work; if (!w || w.busy) return; if (w.kind === 'roll2') return this.mkW2Ok(); this.ensureAudio();
      if (w.kind === 'roll') {
        if (w.step === 'milk' && w.aSel) { w.a = w.aSel; this.mkSound('pour'); this.mkWNext('mix', 900); }
        else if (w.step === 'mix' && !w.b && w.bSel) { w.b = w.bSel; this.sfx('uiToggle'); this.mkRender(); }
        else if (w.step === 'top' && w.cSel) { w.c = w.cSel; this.mkSound('squish'); this.mkWFinish(); }
      } else {
        if (w.step === 'broth' && w.aSel) { w.a = w.aSel; this.sfx('uiToggle'); this.mkWNext('boil', 400); }
        else if (w.step === 'top' && w.tops.length) { this.mkSound('squish'); this.mkWFinish(); }
      }
    };
    this.mkRMix = () => { const w = this.mk.work; if (!w || w.step !== 'mix' || !w.b || w.busy || w.mix >= 6) return; this.ensureAudio(); this.mkSound('crunch'); w.mix += 1; if (w.mix >= 6) this.mkWNext('spread', 450); else this.mkRender(); };
    this.mkRSpread = () => { const w = this.mk.work; if (!w || w.step !== 'spread' || w.busy || w.spread >= 4) return; this.ensureAudio(); this.mkSound('shake'); w.spread += 1;
      if (w.spread >= 4) { w.busy = true; this.mkRender(); setTimeout(() => { if (this.mk.work !== w) return; w.frozen = true; this.mkSound('fridge'); this.mkRender(); this.mkWNext('roll', 1100); }, 350); } else this.mkRender(); };
    this.mkRRoll = () => { const w = this.mk.work; if (!w || w.step !== 'roll' || w.busy || w.rolls >= 4) return; this.ensureAudio(); this.mkSound('squish'); w.rolls += 1; if (w.rolls >= 4) this.mkWNext('top', 500); else this.mkRender(); };
    this.mkNBoil = () => {
      const w = this.mk.work; if (!w || w.step !== 'boil' || w.busy || w.done) return; this.ensureAudio();
      const stop = (auto) => { clearInterval(this.mkBoilT); w.boiling = false; w.done = w.boil < 55 ? 'song' : w.boil <= 78 ? 'vua' : 'nat'; this.sfx(w.done === 'vua' ? 'coin' : 'bump'); this.mkWNext('pour', 900); };
      if (!w.boiling) { w.boiling = true; w.boil = 0; this.mkSound('pour'); clearInterval(this.mkBoilT); this.mkBoilT = setInterval(() => { if (this.mk.work !== w) return clearInterval(this.mkBoilT); w.boil = Math.min(100, w.boil + 2.5); if (w.boil >= 100) stop(true); else this.mkRender(); }, 100); this.mkRender(); }
      else stop(false);
    };
    this.mkNPour = () => { const w = this.mk.work; if (!w || w.step !== 'pour' || w.busy || w.poured) return; this.ensureAudio(); this.mkSound('pour'); w.poured = true; this.mkWNext('top', 700); };
    this.mkWFinish = () => {
      const w = this.mk.work, kind = w.kind, o = w.order; let hit;
      if (kind === 'roll') hit = (w.a === o.a ? 1 : 0) + (w.b === o.b ? 1 : 0) + (w.c === o.c ? 1 : 0);
      else { const m = w.tops.filter((t) => o.t.indexOf(t) >= 0).length, extra = w.tops.length - m; hit = Math.max(0, Math.min(3, (w.a === o.a ? 1 : 0) + m - extra)); }
      w.score = hit; w.reward = (kind === 'roll' ? [10, 25, 40, 60] : [6, 15, 25, 40])[hit] + (kind === 'ramen' && w.done === 'vua' ? 10 : 0);
      const mk = this.mk; mk.wlv = mk.wlv || {}; mk.wxp = mk.wxp || {}; w.xpGain = 0; w.lvUp = 0;
      if ((mk.wlv[kind] || 1) < this.MKW.max) {
        w.xpGain = 1 + hit; mk.wxp[kind] = (mk.wxp[kind] || 0) + w.xpGain;
        while ((mk.wlv[kind] || 1) < this.MKW.max && mk.wxp[kind] >= this.mkLvNeed(mk.wlv[kind] || 1)) { mk.wxp[kind] -= this.mkLvNeed(mk.wlv[kind] || 1); mk.wlv[kind] = (mk.wlv[kind] || 1) + 1; w.lvUp = mk.wlv[kind]; }
        if (mk.wlv[kind] >= this.MKW.max) mk.wxp[kind] = 0;
        this.mkSave();
      }
      if (kind === 'ramen') w.finalTops = w.tops.slice();
      this.sfx(hit === 3 || w.lvUp ? 'win' : 'coin'); this.mkWNext('rate', 400);
    };
    this.mkWQuit = () => { clearTimeout(this.mkWorkT); clearInterval(this.mkBoilT); this.mk.work = null; this.mk.view = 'sell'; this.mkRender(); };
    // ---- rolled ice cream v2: a capybara customer orders, scoop -> fruit -> chop -> milk -> spread -> roll -> toppings -> served icy cold
    this.MKW.roll2 = {"b": [["chuoi", "Chuối", "Banana", "#ffe14a", 1], ["vietquat", "Việt quất", "Blueberry", "#5a4ab8", 1], ["dau", "Dâu tây", "Strawberry", "#e8475a", 1], ["xoai", "Xoài", "Mango", "#ffad2a", 2], ["kiwi", "Kiwi", "Kiwi", "#6fc04a", 3], ["thanhlong", "Thanh long", "Dragon fruit", "#e0457a", 4], ["dua", "Dừa", "Coconut", "#f4efe6", 5], ["cauvong", "Kẹo dẻo cầu vồng", "Rainbow gummies", "rainbow", 6]], "t": [["keo", "Kẹo cầu vồng", "Rainbow candy", ["1.3.5", ".2.4.", "6.1.2"], 1], ["socola", "Thanh sô-cô-la", "Chocolate bar", ["DDD", "DbD", "DDD", "DbD"], 1], ["banhque", "Bánh quế", "Wafer stick", ["...Y", "..Yy", ".Yy.", "Yy.."], 1], ["com", "Cốm màu", "Sprinkles", ["1..4.", "..2..", "5...3"], 2], ["dautay", "Dâu tây", "Strawberry", [".G.", "RRR", "RrR", ".R."], 3], ["kem", "Kem tươi", "Whipped cream", [".OO.", "OWWO", "OWWO"], 4], ["hanhnhan", "Hạnh nhân", "Almonds", ["bb.", ".bb", "bb."], 5], ["sao", "Sao lấp lánh", "Sparkle stars", [".Y.", "YWY", ".Y."], 6]]}; this.MKW.roll2Steps = ['scoop', 'fruit', 'chop', 'milk', 'spread', 'roll', 'top'];
    this.MKCAPY = [["........RRRRRRRRRRRR........", "........RRRRRWWRRRRR........", "......DDRRRRRRRRRRRRDD......", "......DrrrrrrrrrrrrrrD......", "......OBBBBBBBBBBBBBBO......", ".....OBBBBBBBBBBBBBBBBO.....", "....OBBBBNWBBBBBBNWBBBBO....", "....OBBBBNNBBBBBBNNBBBBO....", "....OBBBBBBBBbbBBBBBBBBO....", "....OBBqqBbbDbbDbbBqqBBO....", "....OBBBBbbbbbbbbbbBBBBO....", ".....OBBBbbbDDDDbbbBBBO.....", "......OBBBbbbbbbbbBBBO......", ".......OOBBBBbbBBBBOO.......", "....OBBBBBBBBBBBBBBBBBBO....", "....OBBBBBbbbbbbbbBBBBBO....", "....OBBBBBbbbbbbbbBBBBBO....", "....OBBBBBbbbbbbbbBBBBBO....", "....OBBBBBbbbbbbbbBBBBBO....", "....OBBBBBbbbbbbbbBBBBBO...."], ["........RRRRRRRRRRRR........", "........RRRRRWWRRRRR........", "......DDRRRRRRRRRRRRDD......", "......DrrrrrrrrrrrrrrD......", "......OBBBBBBBBBBBBBBO......", ".....OBBBBBBBBBBBBBBBBO.....", "....OBBBBNWBBBBBBNWBBBBO....", "....OBBBBNNBBBBBBNNBBBBO....", "....OBBBBBBBBbbBBBBBBBBO....", "....OBBqqBbbDbbDbbBqqBBO....", "....OBBBBbbbbbbbbbbBBBBO....", ".....OBBBbbbOOOObbbBBBO.....", "......OBBBbORRRRObBBBO......", ".......OOBBBBbbBBBBOO.......", "....OBBBBBBBBBBBBBBBBBBO....", "....OBBBBBbbbbbbbbBBBBBO....", "....OBBBBBbbbbbbbbBBBBBO....", "....OBBBBBbbbbbbbbBBBBBO....", "....OBBBBBbbbbbbbbBBBBBO....", "....OBBBBBbbbbbbbbBBBBBO...."]];
    this.mkR2Mix = (w) => { const F = this.mkWFind('roll2', 'b', w.b); return F ? F[3] : '#ffffff'; };
    this.mkR2Blend = (hex, k) => { if (hex === 'rainbow') return '#ffffff'; const n = parseInt(hex.slice(1), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255, f = (c) => Math.round(255 + (c - 255) * k); return '#' + [f(r), f(g), f(b)].map((c) => c.toString(16).padStart(2, '0')).join(''); };
    this.mkR2Cup = (w, n, final) => {
      const g = []; for (let y = 0; y < 16; y++) g.push(new Array(14).fill('.'));
      const rb = (x, y) => (this.mkR2Mix(w) === 'rainbow' ? String(1 + ((x + y) % 6)) : 'M');
      for (let i = 0; i < n; i++) { const x0 = 1 + i * 2.4 | 0; for (let y = 3; y < 9; y++) { g[y][x0] = 'O'; g[y][x0 + 1] = y % 2 ? rb(x0 + 1, y) : 'W'; g[y][x0 + 2] = 'O'; } g[2][x0 + 1] = 'O'; }
      const tops = final ? (w.finalTops || w.tops || []) : (w.tops || []);
      [[1, 0], [6, 0], [9, 1]].forEach((p, i) => { const T = tops[i] && this.mkWFind('roll2', 't', tops[i]); if (!T) return; T[3].forEach((row, dy) => row.split('').forEach((c, dx) => { if (c !== '.' && g[p[1] + dy] && g[p[1] + dy][p[0] + dx] !== undefined) g[p[1] + dy][p[0] + dx] = c; })); });
      ['OOOOOOOOOOOOOO', 'OSWSWSWSWSWSWO', 'OSWSWSWSWSWSWO', '.OSWSWSWSWSWO.', '.OSWSWSWSWSWO.', '..OSWSWSWSWO..', '..OOOOOOOOOO..'].forEach((r, k) => { g[9 + k] = r.split(''); });
      return g.map((r) => r.join(''));
    };
    this.mkR2Rows = (w) => {
      const W = 42, H = 16, g = []; for (let y = 0; y < H; y++) g.push(new Array(W).fill('.'));
      this.mkR2Cup(w, w.rolls || 0, false).forEach((r, y) => r.split('').forEach((c, x) => { g[y][x] = c; }));
      const X0 = 15, X1 = 41, Y0 = 1, Y1 = 14;
      for (let y = Y0; y <= Y1; y++) for (let x = X0; x <= X1; x++) g[y][x] = y === Y0 || y === Y1 || x === X0 || x === X1 ? 'O' : (x + y) % 7 === 0 ? 'W' : 'S';
      const cx = 28, cy = 7.5, rb = (x, y) => (this.mkR2Mix(w) === 'rainbow' ? String(1 + ((x + y) % 6)) : 'M');
      const fill = (rx, ry, c) => { for (let y = Y0 + 1; y < Y1; y++) for (let x = X0 + 1; x < X1; x++) if (((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 <= 1) g[y][x] = typeof c === 'function' ? c(x, y) : c; };
      const st = w.step, pieces = [[26, 6], [30, 8], [28, 9], [25, 8], [31, 6], [27, 5], [29, 7], [24, 7]];
      if (w.scooped) {
        if (st === 'scoop' || st === 'fruit' || (st === 'chop' && !w.chop)) { fill(3.2, 2.4, 'W'); g[6][26] = 'l'; g[6][27] = 'l'; }
        if (w.b && (st === 'fruit' || st === 'chop')) { const k = Math.max(0, 8 - (w.chop || 0) * 1.4); if (w.chop) fill(3 + w.chop * 0.5, 2.3 + w.chop * 0.15, (x, y) => ((x * 3 + y) % 5 === 0 ? 'W' : rb(x, y))); pieces.slice(0, Math.ceil(k)).forEach((p) => { g[p[1]][p[0]] = rb(p[0], p[1]) === 'M' ? 'F' : rb(p[0], p[1]); g[p[1]][p[0] + 1] = rb(p[0] + 1, p[1]) === 'M' ? 'F' : rb(p[0] + 1, p[1]); }); }
        if (st === 'milk') { if (w.poured) fill(8, 4.6, 'L'); fill(6, 3.4, rb); }
        if (st === 'spread') { const s = w.spread || 0; if (s < 3) { fill(8 + s * 2.6, 4.6 + s * 1.1, 'L'); fill(6 + s * 2.4, 3.4 + s * 1.1, rb); } else for (let y = Y0 + 1; y < Y1; y++) for (let x = X0 + 1; x < X1; x++) g[y][x] = w.frozen && (x + y) % 6 === 0 ? 'W' : rb(x, y); if (w.frozen) for (let k = 1; k < 5; k++) for (let y = Y0 + 1; y < Y1; y += 2) g[y][X0 + k * 5 + 1] = 'N'; }
        if (st === 'roll') { const left = X1 - (w.rolls || 0) * 5; for (let y = Y0 + 1; y < Y1; y++) for (let x = X0 + 1; x < Math.min(X1, left); x++) g[y][x] = (x + y) % 6 === 0 ? 'W' : rb(x, y); for (let k = 1; k < 5; k++) if (X0 + k * 5 + 1 < left) for (let y = Y0 + 1; y < Y1; y += 2) g[y][X0 + k * 5 + 1] = 'N'; }
      }
      return g.map((r) => r.join(''));
    };
    this.mkR2Pal = (w) => { const c = this.mkR2Mix(w); return { M: this.mkR2Blend(c, 0.55), F: c === 'rainbow' ? '#fff' : c, L: '#fffaf0', S: '#c9d6e2' }; };
    this.mkR2Url = (w) => this.pxUrl('r2-' + [w.b, w.step, w.scooped ? 1 : 0, w.chop, w.poured ? 1 : 0, w.spread, w.frozen ? 1 : 0, w.rolls, (w.tops || []).join(',')].join('|'), this.mkR2Rows(w), this.mkR2Pal(w));
    this.mkR2CupUrl = (w) => this.pxUrl('r2cup-' + w.b + '|' + (w.finalTops || w.tops || []).join(','), this.mkR2Cup(w, 5, true), this.mkR2Pal(w));
    this.mkStartRoll2 = () => {
      this.ensureAudio(); this.sfx('uiOpen');
      const lv = (this.mk.wlv || {}).roll || 1, D = this.MKW.roll2, ts = D.t.filter((x) => x[4] <= lv).map((x) => x[0]), t1 = pick(ts); let t2 = pick(ts); while (t2 === t1 && ts.length > 1) t2 = pick(ts);
      this.mk.work = { kind: 'roll2', step: 'scoop', order: { b: pick(D.b.filter((x) => x[4] <= lv))[0], t: [t1, t2] }, b: '', bSel: '', tops: [], scooped: false, chop: 0, poured: false, spread: 0, frozen: false, rolls: 0, busy: false };
      this.mk.view = 'work'; this.mk.msg = ''; this.mkRender();
    };
    this.mkStartRoll = this.mkStartRoll2;
    this.mkW2PickFns = {}; ['b', 't'].forEach((list) => this.MKW.roll2[list].forEach((X) => { this.mkW2PickFns[list + X[0]] = () => {
      const w = this.mk.work; if (!w || w.kind !== 'roll2' || w.busy) return; this.ensureAudio();
      if (X[4] > ((this.mk.wlv || {}).roll || 1)) { this.sfx('bump'); mkSay(X[1] + ' mở khóa ở cấp ' + X[4], X[2] + ' unlocks at level ' + X[4]); return this.mkRender(); }
      this.sfx('ui');
      if (list === 'b') w.bSel = w.bSel === X[0] ? '' : X[0];
      else { const i = w.tops.indexOf(X[0]); if (i >= 0) w.tops.splice(i, 1); else if (w.tops.length < 3) w.tops.push(X[0]); else { this.sfx('bump'); mkSay('Tối đa 3 topping thôi nha', '3 toppings max'); } }
      this.mkRender();
    }; }));
    this.mkW2Act = () => {
      const w = this.mk.work; if (!w || w.busy) return; this.ensureAudio(); const st = w.step;
      if (st === 'scoop' && !w.scooped) { w.scooped = true; this.mkSound('squish'); this.mkWNext('fruit', 600); }
      else if (st === 'chop' && w.chop < 6) { w.chop += 1; this.mkSound('crunch'); if (w.chop >= 6) this.mkWNext('milk', 450); else this.mkRender(); }
      else if (st === 'milk' && !w.poured) { w.poured = true; this.mkSound('pour'); this.mkWNext('spread', 900); }
      else if (st === 'spread' && w.spread < 3) { w.spread += 1; this.mkSound('shake'); if (w.spread >= 3) { w.busy = true; this.mkRender(); setTimeout(() => { if (this.mk.work !== w) return; w.frozen = true; this.mkSound('fridge'); this.mkRender(); this.mkWNext('roll', 1000); }, 350); } else this.mkRender(); }
      else if (st === 'roll' && w.rolls < 5) { w.rolls += 1; this.mkSound('squish'); if (w.rolls >= 5) this.mkWNext('top', 500); else this.mkRender(); }
    };
    this.mkW2Ok = () => {
      const w = this.mk.work; if (!w || w.busy) return; this.ensureAudio();
      if (w.step === 'fruit' && w.bSel) { w.b = w.bSel; this.mkSound('squish'); this.mkWNext('chop', 500); }
      else if (w.step === 'top' && w.tops.length) {
        const o = w.order, m = w.tops.filter((t) => o.t.indexOf(t) >= 0).length, extra = w.tops.length - m, hit = Math.max(0, Math.min(3, (w.b === o.b ? 1 : 0) + m - extra));
        w.score = hit; w.reward = [8, 20, 35, 50][hit]; w.finalTops = w.tops.slice();
        const mk = this.mk; mk.wlv = mk.wlv || {}; mk.wxp = mk.wxp || {}; w.xpGain = 0; w.lvUp = 0;
        if ((mk.wlv.roll || 1) < this.MKW.max) { w.xpGain = 1 + hit; mk.wxp.roll = (mk.wxp.roll || 0) + w.xpGain; while ((mk.wlv.roll || 1) < this.MKW.max && mk.wxp.roll >= this.mkLvNeed(mk.wlv.roll || 1)) { mk.wxp.roll -= this.mkLvNeed(mk.wlv.roll || 1); mk.wlv.roll = (mk.wlv.roll || 1) + 1; w.lvUp = mk.wlv.roll; } if (mk.wlv.roll >= this.MKW.max) mk.wxp.roll = 0; this.mkSave(); }
        this.sfx(hit === 3 || w.lvUp ? 'win' : 'coin'); this.mkWNext('rate', 400);
      }
    };
    this.mkWServe = () => {
      const w = this.mk.work; if (!w || w.step !== 'rate') return; this.ensureAudio(); this.sfx('uiOpen'); this.mkStash(); const e = this.mk.eat;
      if (w.kind === 'roll2') {
        e.who = 99; e.live = false; e.reward = w.reward;
        e.plates = [{ icon: this.mkR2CupUrl(w), name: '', bites: 4, done: 0, sound: 'slurp', icy: true, rainbow: w.b === 'cauvong' }];
        e.note = w.score === 3 ? this.L('Đúng y ly kem bạn capybara gọi!', 'Exactly what the capybara ordered!') : this.L('Chưa đúng hết ly kem bạn capybara gọi…', 'Not quite what the capybara ordered…'); e.noteEn = w.score === 3 ? 'Exactly what the capybara ordered!' : 'Not quite what the capybara ordered…';
        mkSay('Đã mang kem ra! Kéo ly kem lên miệng bạn capybara nhé, mát lạnh luôn!', 'Ice cream served! Drag it to the capybara\'s mouth, so cold!', true);
      } else if (w.kind === 'roll') {
        const icon = this.mkRollUrl(w, true);
        this.mkLiveStart(); if (this.mk.live) this.mk.live.phase = 'eat';
        e.who = 0; e.live = true; e.mart = false; e.reward = w.reward; e.what = 'món kem cuộn'; e.whatEn = 'the rolled ice cream';
        e.plates = [0, 1, 2].map(() => ({ icon, name: '', bites: 3, done: 0, sound: 'slurp', rainbow: w.a === 'cauvong' || w.c === 'cauvong' || w.b === 'keocauvong' }));
        this.mkChatPush(this.L('Mình ăn thử kem cuộn nha mọi người!', "Let's taste the rolled ice cream, everyone!"), true);
        mkSay('Đang live! Kéo từng cốc kem lên miệng để ăn cho người xem xem nhé!', "You're live! Drag each cup to the mouth for your viewers!", true);
      } else {
        const B = this.mkWFind('ramen', 'a', w.a), rows = this.mkRamenRows(w, true), pal = this.mkRamenPal(w, true);
        e.who = w.cust; e.reward = w.reward; e.live = false;
        e.plates = [{ icon: this.pxUrl('ramenf-' + w.a + w.finalTops.join(','), rows, pal), name: '', bites: 4, done: 0, sound: 'slurp', spicy: B ? B[5] : 0, rainbow: w.a === 'cauvong', noodle: true, rw: { a: w.a, finalTops: w.finalTops.slice() } }];
        e.note = w.score === 3 ? this.L('Đúng tô khách gọi!', 'Exactly what they ordered!') : this.L('Chưa đúng hết tô khách gọi…', 'Not quite what they ordered…'); e.noteEn = w.score === 3 ? 'Exactly what they ordered!' : 'Not quite what they ordered…';
        mkSay('Đã mang ramen ra! Kéo tô lên miệng khách để khách ăn nhé!', 'Ramen served! Drag the bowl to the customer\'s mouth!', true);
      }
      this.mk.work = null; this.mk.view = 'table'; this.mkRender();
    };
    this.openMerge = () => { this.ensureAudio(); this.mSet({}); this.setState({ screen: 'merge' }); };
    this.closeMerge = () => { if (this.mT2) clearTimeout(this.mT2); this.mStopBattle(); this.mSet({ battle: null, result: null, sel: -1 }); this.setState({ screen: 'games' }); };
    this.mTapFns = [0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => () => this.mTap(i));
    this.mBuyWith = (kind) => {
      const g = this.mGame;
      if (g.battle) return;
      const have = kind === 'xu' ? (this.state.xu || 0) : g.coins;
      if (have < 10) { this.sfx('bump'); this.mSet({ msg: kind === 'xu' ? this.L('Thiếu ' + (10 - have) + ' kim cương', 'Need ' + (10 - have) + ' more diamonds') : this.L('Thiếu ' + (10 - have) + ' xu', 'Need ' + (10 - have) + ' more coins') }); return; }
      const i = g.board.indexOf(0);
      if (i < 0) { this.sfx('bump'); this.mSet({ msg: this.L('Bàn đã đầy — hãy ghép bớt', 'The board is full — merge some first') }); return; }
      const board = g.board.slice(); board[i] = 1;
      this.sfx('coin');
      if (kind === 'xu') { this.addXu(-10); this.mSet({ board, msg: '' }); }
      else this.mSet({ coins: g.coins - 10, board, msg: '' });
    };
    this.mBuy = () => this.mBuyWith('gem');
    this.mBuyXu = () => this.mBuyWith('xu');
    this.mFight = () => {
      const g = this.mGame;
      if (g.battle || g.result) return;
      const team = this.mTeam(g.board);
      if (!team.count) { this.sfx('bump'); this.mSet({ msg: this.L('Cần ít nhất 1 chiến binh trên bàn', 'You need at least 1 warrior on the board') }); return; }
      const mon = this.mMon(g.level);
      this.sfx('uiStart');
      this.mSet({ sel: -1, msg: '', battle: { mon: mon.hp + 25, monMax: mon.hp + 25, team: mon.hp, teamMax: mon.hp, log: this.L('Trận đấu bắt đầu!', 'The battle begins!'), phase: 'start', n: 0, pop: '', name: this.monName(g.level), color: this.mMonColors[g.level - 1], lvl: g.level } });
      this.mT0 = setTimeout(() => {
        this.mTick();
        const nb = this.mGame.battle;
        if (nb && !nb.over && nb.mon > 0) this.mTimer = setInterval(() => this.mTick(), 1000);
      }, 250);
    };
    this.mTap15 = () => {
      const b = this.mGame.battle;
      if (!b || b.over || b.armed) return;
      this.mSet({ battle: Object.assign({}, b, { armed: true }) });
    };
    this.mContinue = () => { if (this.mT2) clearTimeout(this.mT2); this.mStopBattle(); this.mSet({ result: null, battle: null, tutDone: true }); };
    this.backHome = () => this.setState({ screen: 'home' });
    this.pickDesktop = () => this.setMode('desktop');
    this.changeMode = (mode) => {
      try { window.localStorage.setItem('capyDuKy.mode', mode); } catch (e) {}
      this.setState({ mode });
    };
    this.useDesktop = () => this.changeMode('desktop');
    this.useMobile = () => this.changeMode('mobile');
    this.toggleSfx = () => this.setState({ sfxOn: this.state.sfxOn === false });
    // ---- accounts (saved in this browser): each account keeps its own copy of every capyDuKy.* save
    this.account = null; this.authName = ''; this.authPw = '';
    this.setAuthName = (el) => { if (el) this.authNameEl = el; };
    this.setAuthPw = (el) => { if (el) this.authPwEl = el; };
    this.onAuthName = (e) => { this.authName = (e && e.target && e.target.value) || ''; if (this.state.authMsg) this.setState({ authMsg: '' }); };
    this.onAuthPw = (e) => { this.authPw = (e && e.target && e.target.value) || ''; if (this.state.authMsg) this.setState({ authMsg: '' }); };
    this.onAuthKey = (e) => { if (e && e.key === 'Enter') { e.preventDefault(); this.authGo(); } };
    const openAuth = (mode) => {
      this.ensureAudio(); this.sfx('ui');
      this.authName = ''; this.authPw = '';
      this.setState({ authMode: mode, authMsg: '' });
      setTimeout(() => { try { if (this.authNameEl) { this.authNameEl.value = ''; this.authNameEl.focus(); } if (this.authPwEl) this.authPwEl.value = ''; } catch (e) {} }, 50);
    };
    this.openLogin = () => openAuth('login');
    this.openCreate = () => openAuth('create');
    this.authBack = () => this.setState({ authMode: '', authMsg: '' });
    this.authGo = () => this.doAuth();
    this.logout = () => {
      this.saveAccount(true);
      this.account = null; this._lastSave = '';
      this.leaveLand(); this.stopMusic();
      this.useData({});
      this.setState({ homeSetOpen: false, screen: 'auth', authMode: '', authMsg: '', welcome: '' });
    };
    this._accT = setInterval(() => this.saveAccount(), 1500);
    this._accHide = () => this.saveAccount(true);
    try { window.addEventListener('pagehide', this._accHide); document.addEventListener('visibilitychange', this._accHide); } catch (e) {}
    try { window.addEventListener('hashchange', () => { this.setState({ candles: this.loadCandles() }); setTimeout(() => this.checkCapyDay(), 300); }); } catch (e) {}
    // home-screen settings (music + sound effects)
    this.openHomeSet = () => { this.ensureAudio(); this.setState({ homeSetOpen: true }); };
    this.closeHomeSet = () => this.setState({ homeSetOpen: false });
    this.musicOnFn = () => { this.ensureAudio(); if (!this.state.musicOn) this.playTrack(typeof this.state.track === 'number' ? this.state.track : this.firstTrack()); };
    this.musicOffFn = () => { if (this.state.musicOn) this.stopMusic(); };
    this.sfxOnFn = () => { this.setState({ sfxOn: true }); setTimeout(() => this.sfx('ui'), 0); };
    this.sfxOffFn = () => this.setState({ sfxOn: false });
    this.toggleMusic = () => { this.ensureAudio(); if (this.state.musicOn) this.stopMusic(); else this.playTrack(typeof this.state.track === 'number' ? this.state.track : this.firstTrack()); };
    this.firstTrack = () => { const ev = this.eventKey(); const i = this.tracks.findIndex((t) => t.ev && t.ev === ev); return i >= 0 ? i : this.randomTrackIndex(); };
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
      { ev: 'xmas', name: 'Tuyết rơi', en: 'Snowfall', mood: 'nhạc Giáng Sinh', moodEn: 'Christmas', bpm: 140, lead: 'square', mel: 'C6 B5 A5 G5 A5 B5 C6 - G5 A5 B5 C6 D6 C6 B5 - A5 B5 C6 A5 G5 E5 F5 G5 C6 B5 A5 B5 C6 - - -', bass: 'C3 C3 G2 G2 A2 A2 E2 E2 F2 F2 C3 C3 G2 G2 C3 C3' },
      { ev: 'patin', name: 'Lướt patin', en: 'Skate park', mood: 'nhạc trượt patin', moodEn: 'roller skating', bpm: 164, lead: 'square', mel: 'E5 G5 A5 B5 A5 G5 E5 - D5 E5 G5 A5 G5 E5 D5 - E5 G5 A5 B5 D6 B5 A5 G5 A5 G5 E5 D5 E5 - - -', bass: 'E3 E3 A2 A2 D3 D3 G2 G2 E3 E3 A2 A2 B2 B2 E3 E3' },
      { ev: 'sleep', name: 'Ru ngủ', en: 'Lullaby', mood: 'nhạc ru ngủ', moodEn: 'lullaby', bpm: 84, lead: 'sine', mel: 'E5 - G5 - C6 - B5 A5 G5 - E5 - G5 - - - F5 - A5 - D6 - C6 B5 A5 - F5 - G5 - - -', bass: 'C3 C3 G2 G2 A2 A2 E2 E2 F2 F2 C3 C3 D3 D3 G2 G2' },
      { ev: 'choco', name: 'Sô-cô-la ngọt ngào', en: 'Sweet chocolate', mood: 'nhạc sô-cô-la', moodEn: 'chocolate', bpm: 124, lead: 'triangle', mel: 'G5 E5 C5 E5 G5 A5 G5 - F5 D5 B4 D5 F5 G5 F5 - E5 G5 C6 B5 A5 F5 D5 - C5 E5 G5 E5 C5 - - -', bass: 'C3 C3 A2 A2 D3 D3 G2 G2 C3 C3 F2 F2 G2 G2 C3 C3' },
      { ev: 'bday', name: 'Tiệc sinh nhật Capy', en: "Capy's party", mood: 'nhạc sinh nhật', moodEn: 'birthday', bpm: 150, lead: 'square', mel: 'C5 E5 G5 C6 B5 G5 A5 - F5 A5 C6 F6 E6 C6 D6 - G5 B5 D6 G6 F6 D6 E6 C6 A5 C6 F6 E6 D6 B5 C6 -', bass: 'C3 C3 F2 F2 G2 G2 C3 C3 F2 F2 C3 C3 G2 G2 C3 C3' },
    ];
    this.trackPicks = this.tracks.map((t, i) => () => { this.ensureAudio(); this.playTrack(i); });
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

  mTeam(board) {
    let hp = 0, atk = 0, count = 0;
    board.forEach((t) => { if (t) { const st = this.mStats(t); hp += st.hp; atk += st.atk; count += 1; } });
    return { hp, atk, count };
  }

  mTap(i) {
    const g = this.mGame;
    if (g.battle) return;
    const board = g.board.slice(), sel = g.sel, t = board[i];
    if (sel < 0) { if (t) { this.sfx('ui'); this.mSet({ sel: i, msg: '' }); } return; }
    if (sel === i) { this.mSet({ sel: -1 }); return; }
    if (!t) { board[i] = board[sel]; board[sel] = 0; this.sfx('ui'); this.mSet({ board, sel: -1, msg: '' }); return; }
    if (t === board[sel]) {
      if (t >= this.mMaxTier) { this.sfx('bump'); this.mSet({ sel: -1, msg: this.L('Chiến binh Cầu vồng đã mạnh nhất rồi!', 'The Rainbow warrior is already the strongest!') }); return; }
      board[i] = t + 1; board[sel] = 0;
      this.sfx('grow');
      this.mSet({ board, sel: -1, msg: this.L('Ghép thành chiến binh ' + this.nm(this.mTiers[t + 1]) + '!', 'Merged into a ' + this.nm(this.mTiers[t + 1]) + ' warrior!') });
      return;
    }
    this.mSet({ sel: i, msg: '' });
  }

  mSkates() { const w = (this.state.wardrobe || {}).wear || {}; const it = this.wearItems.find((x) => x.id === w.feet); return !!(it && it.fast); }

  mTick() {
    // beat 1: the whole team runs over and hits the monster
    const g = this.mGame, b = g.battle;
    if (!b || b.over) { this.mStopBattle(); return; }
    const team = this.mTeam(g.board);
    const boost = b.armed ? 1.5 : 1;
    const hit = Math.round(team.atk * boost * (0.9 + Math.random() * 0.2));
    const monLeft = Math.max(0, b.mon - hit);
    this.sfx(boost > 1 ? 'clang' : 'stomp');
    this.mSet({ battle: Object.assign({}, b, { armed: false, mon: monLeft, phase: 'team', n: (b.n || 0) + 1, pop: (boost > 1 ? this.L('x1,5 ', 'x1.5 ') : '') + '-' + hit, log: boost > 1 ? this.L('Đòn mạnh x1,5! -', 'Power hit x1.5! -') + hit : this.L('Đội bạn tấn công: -', 'Your team attacks: -') + hit }) });
    if (monLeft <= 0) {
      this.mStopBattle();
      this.mT2 = setTimeout(() => {
        const g2 = this.mGame, reward = Math.round(Math.max(10 + 6 * g2.level, Math.round(12 * Math.pow(1.6, g2.level - 1))) * (this.eventKey() ? 1.5 : 1)), maxed = g2.level >= this.mMaxLevel;
        this.sfx('win');
        const bdayWin = !!this.eventKey();
        this.addCandles(5);
        this.mSet({ coins: g2.coins + reward, level: maxed ? this.mMaxLevel : g2.level + 1,
          battle: Object.assign({}, g2.battle, { over: 'win', log: g2.battle.log }),
          result: { title: maxed ? this.L('Vô địch level 20!', 'Level 20 champion!') : this.L('Thắng rồi!', 'You won!'), text: (maxed ? this.L('Bạn đã hạ cả 20 quái vật. ', 'You beat all 20 monsters. ') : this.L('Mở khoá level ', 'Level ') + (g2.level + 1) + this.L('. ', ' unlocked. ')) + '+' + reward + this.L(' xu', ' coins') + (bdayWin ? ' · +' + 5 * this.candleMul() + ' ' + this.tokName() : '') } });
      }, 700);
      return;
    }
    // beat 2: the monster lunges back
    this.mT2 = setTimeout(() => this.mMonHit(), this.mSkates() ? 300 : 470);
  }

  mMonHit() {
    const g = this.mGame, b = g.battle;
    if (!b || b.over) return;
    const mon = this.mMon(g.level);
    const back = Math.round(mon.atk * (0.9 + Math.random() * 0.2));
    const teamLeft = Math.max(0, b.team - back);
    this.sfx('bump');
    this.mSet({ battle: Object.assign({}, b, { team: teamLeft, phase: 'mon', n: (b.n || 0) + 1, pop: '-' + back, log: this.L('Quái vật đánh trả: -', 'The monster hits back: -') + back }) });
    if (teamLeft <= 0) {
      this.mStopBattle();
      this.mT2 = setTimeout(() => {
        const g2 = this.mGame;
        this.sfx('hurt');
        const bdayLose = !!this.eventKey();
        this.addCandles(2);
        this.mSet({ coins: g2.coins + 3, battle: Object.assign({}, g2.battle, { over: 'lose' }),
          result: { title: this.L('Thua rồi…', 'You lost…'), text: this.L('Ghép thêm để đội mạnh hơn rồi thử lại. +3 xu', 'Merge more to grow stronger, then try again. +3 coins') + (bdayLose ? ' · +' + 2 * this.candleMul() + ' ' + this.tokName() : '') } });
      }, 700);
    }
  }

  mVals() {
    const g = this.mGame, b = g.battle, r = g.result;
    const par = b && (b.n % 2) ? 'a' : 'b';
    const ph = b ? b.phase : '';
    const arenaUnits = g.board.filter((t) => t).map((t) => {
      const T = this.mTiers[t], w = 40 + Math.min(t, 5) * 7;
      const cls = b && b.over === 'lose' ? 'm-dead' : ph === 'team' ? 'm-run-' + par : ph === 'mon' ? 'm-hurt-' + par : 'm-idle';
      return { bcls: T.bcls || '', scls: T.scls || '', color: T.color, dark: T.dark, eye: T.eye, stripes: T.stripes, sc: T.sc, fx: T.fx, aura: T.aura, w: String(w), h: String(Math.round(w * 10 / 12)), cls };
    });
    const team = this.mTeam(g.board), mon = this.mMon(g.level), f = (n) => String(Math.round(n));
    return {
      isMerge: this.state.screen === 'merge',
      isMukbang: this.state.screen === 'mukbang', openMukbang: this.openMukbang, openTycoon: this.openTycoon, openStudio: this.openStudio, closeMukbang: this.closeMukbang,
      mkGameTitle: this.L('2 · Mukbang', '2 · Mukbang'), mkGameDesc: this.L('Đi siêu thị, ăn thật ngon có tiếng, bán thạch và trà sữa kiếm xu', 'Shop, eat with tasty sounds, sell jelly and milk tea to earn coins'),
      ...(() => {
        const mk = this.mk, e = mk.eat, v = mk.view, L = this.L;
        const out = {
          mkTitle: 'Mukbang', mkBackLabel: this.L('← Danh sách', '← Games'), mkMoneyLabel: mk.money + ' xu',
          mkTable: v === 'table', mkMarket: v === 'market', mkSell: v === 'sell', mkJelly: v === 'jelly', mkTea: v === 'tea',
          mkMsg: mk.msg, mkHasMsg: !!mk.msg && !mk.msgOk, mkHasGood: !!mk.msg && mk.msgOk, mkFloat: mk.float, mkHasFloat: !!mk.float,
          mkToTable: this.mkToTable, mkToMarket: this.mkToMarket, mkToSell: this.mkToSell,
          mkMarketBtn: L('Siêu thị', 'Market'), mkMarketSub: L('Mua đồ ăn', 'Buy food'), mkSellBtn: L('Bán hàng', 'Sell'), mkSellSub: L('Kiếm xu', 'Earn coins'),
          mkHomeLabel: L('← Về bàn ăn', '← Back to the table')
        };
        // table
        const eaterIdx = e.who || 0;
        const face = { heart: 'heart', star: 'star', happy: 'happy', rainbow: 'rainbow', fire1: 'fire', fire2: 'fire', cold: 'cold' }[mk.emote] || ''; out.mkP0 = this.mkPersonUrl(eaterIdx, false, face); out.mkP1 = this.mkPersonUrl(eaterIdx, true, face); out.mkChewCls = (mk.sipping != null ? 'mk-person sip' : mk.chew ? 'mk-person chew' : 'mk-person') + (mk.emote === 'fire2' ? ' shake' : '') + (mk.emote === 'cold' ? ' shiver' : ''); out.mkHasEmote = !!mk.emote; out.mkEmoteCls = 'mk-emote k-' + (mk.emote || '');
        out.mkSipping = mk.sipping != null && !!e.plates[mk.sipping]; out.mkSipIcon = out.mkSipping ? e.plates[mk.sipping].icon : '';
        out.mkIsMe = e.who === 0 && !e.live; out.mkIsCust = e.who !== 0;
        out.mkAcc = e.who === 0 ? this.mkAccUrl(mk.style.acc) : ''; out.mkHasAcc = !!out.mkAcc;
        out.mkDress = v === 'dress'; out.mkToDress = this.mkToDress; out.mkDressBtn = L('Trang phục', 'Outfits');
        out.mkDressTitle = L('Trang phục', 'Outfits'); out.mkHairTitle = L('Màu tóc · miễn phí', 'Hair colour · free'); out.mkShirtTitle = L('Màu áo · miễn phí', 'Shirt colour · free'); out.mkAccTitle = L('Phụ kiện · mua bằng xu, mua 1 lần là của bạn', 'Accessories · buy once with coins, yours forever');
        out.mkMe0 = this.mkPersonUrl(0, false); out.mkMeAcc = this.mkAccUrl(mk.style.acc); out.mkMeHasAcc = !!out.mkMeAcc;
        out.mkStyleTitle = this.L('Kiểu tóc · 2 kiểu miễn phí, kiểu khác mua bằng xu', 'Hairstyles · 2 free, others cost coins');
        { const H = this.mkStyle().H;
          out.mkStyles = this.MKH.map((S) => { const owned = !S[3] || mk.owned.indexOf('hair:' + S[0]) >= 0, wearing = (mk.style.hs || 'classic') === S[0];
            return { icon: this.pxUrl('hairi-' + S[0] + H + (mk.style.es || ''), this.mkPersonRows(false, S[0], mk.style.es).slice(0, 18).map((r) => r.replace(/[TL]/g, '.')), this.mkHairPal(H)), name: this.L(S[1], S[2]), pick: this.mkHairFnsS[S[0]],
              tag: wearing ? this.L('✓ Đang để', '✓ Wearing') : owned ? (S[3] ? this.L('Để kiểu này', 'Use') : this.L('Miễn phí', 'Free')) : this.L('Mua · ', 'Buy · ') + S[3] + ' xu', cls: 'capy-btn mk-acc' + (wearing ? ' on' : owned ? '' : ' shop') }; }); }
        out.mkEyeTitle = this.L('Kiểu mắt · 2 kiểu miễn phí, kiểu khác mua bằng xu', 'Eyes · 2 free, others cost coins');
        { const H = this.mkStyle().H, hs = mk.style.hs || 'classic';
          out.mkEyes = this.MKE.map((E) => { const owned = !E[3] || mk.owned.indexOf('eye:' + E[0]) >= 0, wearing = (mk.style.es || 'normal') === E[0];
            return { icon: this.pxUrl('eyei-' + E[0] + H + hs, this.mkPersonRows(false, hs, E[0]).slice(3, 10).map((r) => r.slice(6, 22)), this.mkHairPal(H)), name: this.L(E[1], E[2]), pick: this.mkEyeFns[E[0]],
              tag: wearing ? this.L('✓ Đang dùng', '✓ Using') : owned ? (E[3] ? this.L('Dùng', 'Use') : this.L('Miễn phí', 'Free')) : this.L('Mua · ', 'Buy · ') + E[3] + ' xu', cls: 'capy-btn mk-acc' + (wearing ? ' on' : owned ? '' : ' shop') }; }); }
        out.mkHairs = this.MKD.hairs.map((x, i) => ({ cls: 'mk-sw mk-h' + i + ((mk.style.h | 0) === i ? ' on' : ''), pick: this.mkHairFns[i], aria: L('Tóc ', 'Hair ') + L(x[1], x[2]), pressed: (mk.style.h | 0) === i ? 'true' : 'false' }));
        { const F = e.who === 0 ? this.mkFancy() : null; out.mkFx = this.mkShirtFxUrl(F); out.mkHasFx = !!out.mkFx; out.mkFxCls = 'shirtfx ' + (F ? F[5] : ''); }
        { const F = this.mkFancy(); out.mkMeFx = this.mkShirtFxUrl(F); out.mkMeHasFx = !!out.mkMeFx; out.mkMeFxCls = F ? F[5] : ''; }
        out.mkFancyTitle = L('Áo đặc biệt · mua bằng xu (áo chuyển màu có hiệu ứng)', 'Special shirts · bought with coins (shifting ones animate)');
        out.mkFancyList = this.MKF.filter((F) => !F[7]).map((F) => { const owned = mk.owned.indexOf('shirt:' + F[0]) >= 0, wearing = mk.style.f === F[0];
          return { icon: this.mkFancyIcon(F), icls: F[5], name: L(F[1], F[2]), pick: this.mkFancyFns[F[0]], tag: wearing ? L('✓ Đang mặc', '✓ Wearing') : owned ? L('Mặc', 'Wear') : L('Mua · ', 'Buy · ') + F[3] + ' xu', cls: 'capy-btn mk-acc' + (wearing ? ' on' : owned ? '' : ' shop') }; });
        out.mkShirts = this.MKD.shirts.map((x, i) => ({ cls: 'mk-sw mk-t' + i + ((mk.style.t | 0) === i && !mk.style.f ? ' on' : ''), pick: this.mkShirtFns[i], aria: L('Áo ', 'Shirt ') + L(x[2], x[3]), pressed: (mk.style.t | 0) === i && !mk.style.f ? 'true' : 'false' }));
        out.mkAccs = this.MKD.accs.filter((A) => !A[5]).map((A) => { const owned = !A[3] || mk.owned.indexOf(A[0]) >= 0, wearing = mk.style.acc === A[0];
          return { icon: A[4].length ? this.pxUrl('acci-' + A[0], A[4].filter((r) => r.replace(/\./g, '').length)) : '', hasIcon: A[4].length > 0, name: L(A[1], A[2]), pick: this.mkAccFns[A[0]],
            tag: wearing ? L('✓ Đang đội', '✓ Wearing') : owned ? L('Đội', 'Wear') : L('Mua · ', 'Buy · ') + A[3] + ' xu', cls: 'capy-btn mk-acc' + (wearing ? ' on' : owned ? '' : ' shop') }; });
        out.mkWho = e.who === 0 ? L('Bạn', 'You') : L('Khách', 'Customer');
        out.mkPlates = e.plates.map((pl, i) => ({ icon: pl.icon, cls: 'mk-food ' + (pl.drink ? (mk.sipping === i ? 'away' : '') : (pl.wrapped ? 'wrapped' : pl.opening ? 'opening' : pl.pile || pl.noodle ? '' : 'bt-' + Math.min(4, Math.round(pl.done * 4 / pl.bites)))), bite: this.mkBiteFns[i], drag: this.mkDragFns[i], aria: (pl.drink ? L('Uống một ngụm', 'Take a sip') : L('Cắn một miếng', 'Take a bite')) + (pl.name ? ': ' + pl.name : ''), left: pl.wrapped ? (pl.drink ? L('Chạm để cắm ống hút', 'Tap for a straw') : L('Chạm để mở', 'Tap to open')) : pl.done >= pl.bites ? L('Hết rồi!', 'All gone!') : pl.drink ? L('Còn ' + (pl.bites - pl.done) + ' ngụm', (pl.bites - pl.done) + ' sips left') : L('Còn ' + (pl.bites - pl.done) + ' miếng', (pl.bites - pl.done) + ' bites left') }));
        out.mkHasPlates = e.plates.length > 0; out.mkNoPlates = !e.plates.length;
        out.mkEmptyHint = mk.pantry.length ? L('Chạm vào một món trong tủ đồ ăn để dọn ra bàn.', 'Tap a dish in your pantry to put it on the table.') : L('Chưa có đồ ăn. Vào Siêu thị để mua nhé!', 'No food yet. Visit the Market!');
        out.mkPantry = mk.pantry.map((id, i) => { if (!this.mkServeFns[i]) this.mkServeFns[i] = () => this.mkServe(i); const f = this.mkFood(id); return { icon: this.mkFoodUrl(id), name: L(f[1], f[2]), serve: this.mkServeFns[i], pay: f[6] === 'drink' ? L('Uống hết: +' + Math.round(f[3] * 0.9) + ' xu', 'Drink it: +' + Math.round(f[3] * 0.9)) : L('Ăn hết: +' + Math.round(f[3] * 0.9) + ' xu', 'Eat it: +' + Math.round(f[3] * 0.9)) }; });
        out.mkHasPantry = mk.pantry.length > 0; out.mkPantryTitle = L('Tủ đồ ăn', 'Pantry');
        out.mkBiteHint = e.who === 0 ? (e.plates[0] && e.plates[0].drink ? L('Kéo ly lên miệng rồi thả ra để uống!', 'Drag the drink to the mouth and let go to sip!') : L('Kéo món ăn lên miệng rồi thả ra để ăn một miếng!', 'Drag the food to the mouth and let go to take a bite!')) : L('Kéo lên miệng khách rồi thả ra!', 'Drag it to the customer\'s mouth and let go!');
        // market
        const total = this.mkCartTotal(mk.cart, mk.cartTag);
        const mkItem = (f) => ({ icon: this.mkFoodUrl(f[0]), name: L(f[1], f[2]), price: f[3] + ' xu', add: this.mkAddFns[f[0]], aria: L('Thêm ', 'Add ') + L(f[1], f[2]) + ' · ' + f[3] + ' xu' });
        out.mkDrinks = this.MK.foods.filter((f) => f[6] === 'drink').map(mkItem); out.mkFoodHead = L('Đồ ăn', 'Food'); out.mkDrinkHead = L('Nước uống', 'Drinks');
        out.mkFoods = this.MK.foods.filter((f) => f[6] !== 'drink').map((f) => ({ icon: this.mkFoodUrl(f[0]), name: L(f[1], f[2]), price: f[3] + ' xu', add: this.mkAddFns[f[0]], aria: L('Thêm ', 'Add ') + L(f[1], f[2]) + ' · ' + f[3] + ' xu' }));
        out.mkCart = mk.cart.map((id, i) => { const C = this.mkComboOf((mk.cartTag || [])[i]); return { icon: this.mkFoodUrl(id), del: this.mkCartDel[i], cls: 'capy-btn' + (C ? ' cb' : ''), aria: C ? L('Bỏ ' + C[1], 'Remove ' + C[2]) : L('Bỏ ', 'Remove ') + L(this.mkFood(id)[1], this.mkFood(id)[2]) }; });
        out.mkCartSlots = [0, 1, 2, 3, 4].slice(mk.cart.length).map(() => ({}));
        out.mkCartLabel = L('Giỏ hàng ' + mk.cart.length + '/5 · tổng ' + total + ' xu', 'Basket ' + mk.cart.length + '/5 · total ' + total + ' coins');
        out.mkCartNote = L('Chọn 3 đến 5 món. Chạm món trong giỏ để bỏ ra.', 'Pick 3 to 5 items. Tap an item in the basket to remove it.');
        out.mkCheckout = this.mkCheckout; out.mkCheckoutLabel = L('Tính tiền', 'Check out'); out.mkCanPay = mk.cart.length >= 3;
        out.mkAfterLabel = L('Sau khi trả: ' + mk.money + ' − ' + total + ' = ' + (mk.money - total) + ' xu', 'After paying: ' + mk.money + ' − ' + total + ' = ' + (mk.money - total));
        { const k = this.mkEvKey(), T = k ? this.TOK[k] : null, have = k ? ((mk.ev || {})[k] || 0) : 0;
          out.mkEvOn = !!k; out.mkRootCls = 'mk-root' + (k ? ' mkev-' + k : '');
          out.mkDeco = k && this.MKDECO.ev[k] ? this.MKDECO.ev[k].map((d) => ({ src: this.pxUrl('deco-' + d[0], this.MKDECO.spr[d[0]]), cls: d[1] + (d[2] ? ' da-' + d[2] : '') })) : []; out.mkHasDeco = out.mkDeco.length > 0;
          out.mkEvBar = k ? L('Sự kiện ' + this.mkEvName(k) + ' · bạn có ' + have + ' ' + T[0] + ' · live siêu thị +3, làm thạch +2, bán trà sữa +1 → đổi trang phục sự kiện trong Trang phục', this.mkEvName(k) + ' event · you have ' + have + ' ' + T[1] + ' · market live +3, jelly +2, milk tea +1 → redeem event outfits in Outfits') : '';
          out.mkEvBarCls = 'mk-evbar' + (k ? ' mkevb-' + k : '');
          out.mkEvTokIcon = k ? ((this.state.spr || {})[T[2]] || '') : ''; out.mkEvHasIcon = !!out.mkEvTokIcon;
          out.mkFloat2 = mk.float2 || ''; out.mkHasFloat2 = !!mk.float2;
          out.mkEvDressTitle = k ? L('Trang phục sự kiện · đổi bằng ' + T[0] + ' (bạn có ' + have + ')', 'Event outfits · redeem with ' + T[1] + ' (you have ' + have + ')') : L('Trang phục sự kiện · chỉ đổi được khi có sự kiện, mua rồi thì mặc lúc nào cũng được', 'Event outfits · redeem during events, wear any time once owned');
          out.mkEvItems = this.MKEV.accs.concat(this.MKEV.shirts).map((X) => {
            const isShirt = X.length > 6, ev = isShirt ? X[7] : X[5], key = isShirt ? 'shirt:' + X[0] : X[0], owned = mk.owned.indexOf(key) >= 0, wearing = isShirt ? mk.style.f === X[0] : mk.style.acc === X[0], now = ev === k, TT = this.TOK[ev];
            return { name: L(X[1], X[2]), pick: this.mkEvBuyFns[X[0]], icon: isShirt ? this.mkFancyIcon(X) : this.pxUrl('acci-' + X[0], X[4].filter((r) => r.replace(/\./g, '').length)), icls: isShirt ? X[5] : '',
              tag: wearing ? L('✓ Đang dùng', '✓ Wearing') : owned ? L('Dùng', 'Wear') : now ? L('Đổi · ', 'Redeem · ') + X[3] + ' ' + L(TT[0], TT[1]) : L('Sự kiện ' + this.mkEvName(ev), this.mkEvName(ev) + ' event'),
              cls: 'capy-btn mk-acc' + (wearing ? ' on' : owned ? '' : now ? ' shop evnow' : ' evlock') };
          });
        }
        // side jobs: rolled ice cream and ramen
        out.mkWork = v === 'work';
        out.mkRollBtn = L('Kem cuộn', 'Rolled ice cream'); out.mkRollSub = L('Làm kem cuộn cho bạn capybara · tới 50 xu · Cấp ' + (((mk.wlv || {}).roll || 1) >= this.MKW.max ? 'MAX' : ((mk.wlv || {}).roll || 1)), 'Rolled ice cream for a capybara · up to 50 coins · Level ' + (((mk.wlv || {}).roll || 1) >= this.MKW.max ? 'MAX' : ((mk.wlv || {}).roll || 1)));
        out.mkRamenBtn = L('Quán ramen', 'Ramen bar'); out.mkRamenSub = L('Nấu ramen cho khách · tới 50 xu · Cấp ' + (((mk.wlv || {}).ramen || 1) >= this.MKW.max ? 'MAX' : ((mk.wlv || {}).ramen || 1)), 'Cook ramen for customers · up to 50 coins · Level ' + (((mk.wlv || {}).ramen || 1) >= this.MKW.max ? 'MAX' : ((mk.wlv || {}).ramen || 1)));
        out.mkRollIcon = this.mkR2CupUrl({ b: 'vietquat', finalTops: ['keo', 'socola', 'banhque'] }); out.mkRamenIcon = this.mkRamenUrl({ a: 'miso', finalTops: ['trung', 'naruto', 'hanh'] }, true);
        out.mkStartRoll = this.mkStartRoll; out.mkStartRamen = this.mkStartRamen;
        { const w = mk.work;
          if (w) {
            const kind = w.kind, LK = kind === 'roll2' ? 'roll' : kind, st = w.step, D = kind === 'roll2' ? this.MKW.roll2 : this.MKW[kind], steps = kind === 'roll2' ? this.MKW.roll2Steps : kind === 'roll' ? this.MKW.rollSteps : this.MKW.ramenSteps, idx = steps.indexOf(st), o = w.order, wl = (mk.wlv || {})[LK] || 1;
            out.mkWCooking = st !== 'rate'; out.mkWRate = st === 'rate';
            out.mkWDots = steps.map((x, i) => ({ cls: 'mk-dot2' + (st === 'rate' || i < idx ? ' done' : i === idx ? ' now' : '') }));
            out.mkWKitCls = 'mk-kitchen ' + (kind !== 'ramen' ? 'mk-rollbar' : 'mk-teabar');
            if (kind === 'roll2') {
              const F = this.mkWFind('roll2', 'b', o.b), T1 = this.mkWFind('roll2', 't', o.t[0]), T2 = this.mkWFind('roll2', 't', o.t[1]);
              out.mkWCust = this.mkPersonUrl(99, false); out.mkWOrderTitle = L('Bạn capybara gọi:', 'The capybara orders:');
              out.mkWOrder = L('Kem cuộn ' + F[1].toLowerCase() + ' · ' + T1[1] + ' · ' + T2[1], F[2] + ' rolled ice cream · ' + T1[2] + ' · ' + T2[2]);
              out.mkWOrderImg = this.mkR2CupUrl({ b: o.b, finalTops: o.t });
              out.mkWImg = st === 'rate' ? this.mkR2CupUrl(w) : this.mkR2Url(st === 'fruit' && w.bSel && !w.b ? Object.assign({}, w, { b: w.bSel }) : w);
              out.mkWPrompt = { scoop: L('Bước 1: Múc một viên kem đặt lên chảo lạnh', 'Step 1: Scoop the ice cream onto the cold plate'), fruit: w.bSel ? L('Đúng trái cây rồi thì bấm ✓ xanh, chọn lại cũng được', 'Right fruit? Tap the green ✓, or pick again') : L('Bước 2: Chọn trái cây cho vào kem', 'Step 2: Pick the fruit'),
                chop: L('Bước 3: Bấm 🔪 liên tục để băm trộn (' + w.chop + '/6)', 'Step 3: Chop and mix (' + w.chop + '/6)'), milk: L('Bước 4: Rót sữa vào', 'Step 4: Pour in the milk'), spread: w.frozen ? L('Kem đang đông lại…', 'Freezing…') : L('Bước 5: Dàn mỏng ra khắp chảo (' + w.spread + '/3)', 'Step 5: Spread it over the plate (' + w.spread + '/3)'),
                roll: L('Bước 6: Cuộn từng dải kem bỏ vào cốc (' + w.rolls + '/5)', 'Step 6: Roll each strip into the cup (' + w.rolls + '/5)'), top: L('Bước 7: Chọn topping (tối đa 3) rồi bấm ✓', 'Step 7: Pick toppings (up to 3), then tap ✓') }[st] || '';
              const D2 = this.MKW.roll2, listFor = st === 'fruit' ? 'b' : st === 'top' ? 't' : '';
              out.mkWChoices = listFor ? D2[listFor].map((X) => { const ok = X[4] <= wl, on = listFor === 'b' ? w.bSel === X[0] : w.tops.indexOf(X[0]) >= 0; return { icon: listFor === 'b' ? this.mkWIcon('roll', 'b', X) : this.pxUrl('r2t-' + X[0], X[3]), name: L(X[1], X[2]), pick: this.mkW2PickFns[listFor + X[0]], cls: 'capy-btn mk-btl' + (on ? ' on' : '') + (ok ? '' : ' lock'), tag: ok ? '' : L('🔒 Cấp ' + X[4], '🔒 Lv ' + X[4]) }; }) : [];
              out.mkWCanOk = !w.busy && ((st === 'fruit' && !!w.bSel) || (st === 'top' && w.tops.length > 0));
              out.mkWHasAct = !w.busy && ((st === 'scoop' && !w.scooped) || st === 'chop' || (st === 'milk' && !w.poured) || (st === 'spread' && !w.frozen) || st === 'roll');
              out.mkWActLabel = { scoop: L('🍨 Múc kem', '🍨 Scoop'), chop: L('🔪 Băm trộn', '🔪 Chop & mix'), milk: L('🥛 Rót sữa', '🥛 Pour milk'), spread: L('Dàn mỏng', 'Spread'), roll: L('🌀 Cuộn kem', '🌀 Roll') }[st] || '';
              out.mkWAct = this.mkW2Act; out.mkWHasBar = false;
              out.mkWServeLabel = L('Mang cho bạn capybara', 'Serve the capybara');
              out.mkWRateText = L('Đúng ' + (w.score || 0) + '/3 (trái cây, topping) · bạn capybara trả ' + (w.reward || 0) + ' xu khi ăn xong', (w.score || 0) + '/3 right (fruit, toppings) · ' + (w.reward || 0) + ' coins once it is eaten');
            } else if (kind === 'roll') {
              const A = this.mkWFind('roll', 'a', o.a), B = this.mkWFind('roll', 'b', o.b), C = this.mkWFind('roll', 'c', o.c);
              out.mkWCust = this.mkPersonUrl(0, false); out.mkWOrderTitle = L('Yêu cầu từ người xem · ' + w.name, 'Viewer request · ' + w.name);
              out.mkWOrder = L('Kem cuộn vị ' + A[1].toLowerCase() + ', trộn ' + B[1].toLowerCase() + ', rưới ' + C[1].toLowerCase(), A[2] + ' rolled ice cream with ' + B[2].toLowerCase() + ' and ' + C[2].toLowerCase());
              out.mkWOrderImg = this.mkRollUrl({ a: o.a, b: o.b, c: o.c, step: 'rate' }, true);
              out.mkWImg = this.mkRollUrl(w, st === 'rate');
              const n = { milk: w.busy ? L('Đang đổ sữa lên chảo lạnh…', 'Pouring onto the cold plate…') : w.aSel ? L('Đúng vị rồi thì bấm ✓ xanh để đổ, chọn lại cũng được', 'Right flavour? Tap the green ✓ to pour, or pick again') : L('Bước 1: Chọn vị kem', 'Step 1: Pick the ice cream flavour'),
                mix: !w.b ? (w.bSel ? L('Đúng món rồi thì bấm ✓ xanh, chọn lại cũng được', 'Right one? Tap the green ✓, or pick again') : L('Bước 2: Chọn món trộn vào kem', 'Step 2: Pick something to mix in')) : L('Bấm 🔪 liên tục để băm trộn (' + w.mix + '/6)', 'Tap 🔪 again and again to chop and mix (' + w.mix + '/6)'),
                spread: w.frozen ? L('Kem đang đông lại…', 'The ice cream is freezing…') : L('Bước 3: Dàn mỏng kem ra chảo (' + w.spread + '/4)', 'Step 3: Spread it thin (' + w.spread + '/4)'), roll: L('Bước 4: Cuộn kem thành từng cuộn (' + w.rolls + '/4)', 'Step 4: Roll it up (' + w.rolls + '/4)'),
                top: w.cSel ? L('Đúng sốt rồi thì bấm ✓ xanh, chọn lại cũng được', 'Right sauce? Tap the green ✓, or pick again') : L('Bước 5: Chọn sốt rưới lên kem', 'Step 5: Pick a sauce') };
              out.mkWPrompt = n[st] || '';
              const listFor = st === 'milk' ? 'a' : st === 'mix' && !w.b ? 'b' : st === 'top' ? 'c' : '', sel = { a: w.a || w.aSel, b: w.b || w.bSel, c: w.c || w.cSel };
              out.mkWChoices = listFor ? D[listFor].map((X) => { const ok = X[4] <= wl; return { icon: this.mkWIcon('roll', listFor, X), name: L(X[1], X[2]), pick: this.mkWPickFns['roll' + listFor + X[0]], cls: 'capy-btn mk-btl' + (sel[listFor] === X[0] ? ' on' : '') + (ok ? '' : ' lock'), tag: ok ? '' : L('🔒 Cấp ' + X[4], '🔒 Lv ' + X[4]) }; }) : [];
              out.mkWCanOk = !w.busy && ((st === 'milk' && !!w.aSel) || (st === 'mix' && !w.b && !!w.bSel) || (st === 'top' && !!w.cSel));
              out.mkWHasAct = !w.busy && ((st === 'mix' && !!w.b) || st === 'spread' || st === 'roll');
              out.mkWActLabel = st === 'mix' ? L('🔪 Băm trộn', '🔪 Chop & mix') : st === 'spread' ? L('🧊 Dàn mỏng', '🧊 Spread') : L('🌀 Cuộn kem', '🌀 Roll');
              out.mkWAct = st === 'mix' ? this.mkRMix : st === 'spread' ? this.mkRSpread : this.mkRRoll;
              out.mkWHasBar = false;
              out.mkWServeLabel = L('Lên sóng ăn thử!', 'Eat it live!');
              out.mkWRateText = L('Đúng ' + (w.score || 0) + '/3 (vị, món trộn, sốt) · thưởng ' + (w.reward || 0) + ' xu khi ăn hết trên live', (w.score || 0) + '/3 right (flavour, mix-in, sauce) · ' + (w.reward || 0) + ' coins once you eat it live');
            } else {
              const A = this.mkWFind('ramen', 'a', o.a), T1 = this.mkWFind('ramen', 't', o.t[0]), T2 = this.mkWFind('ramen', 't', o.t[1]);
              out.mkWCust = this.mkPersonUrl(w.cust, false); out.mkWOrderTitle = L('Khách gọi:', 'Order:');
              out.mkWOrder = L('Ramen ' + A[1].toLowerCase() + ' · ' + T1[1] + ' · ' + T2[1], A[2] + ' ramen · ' + T1[2] + ' · ' + T2[2]);
              out.mkWOrderImg = this.mkRamenUrl({ a: o.a, finalTops: o.t }, true);
              out.mkWImg = this.mkRamenUrl(w, false);
              const res = { song: L('Mì còn sống!', 'Noodles undercooked!'), vua: L('Mì chín tới, tuyệt vời! +10 xu', 'Perfect noodles! +10 coins'), nat: L('Mì bị nát rồi…', 'Overcooked noodles…') }[w.done] || '';
              const n = { broth: w.aSel ? L('Đúng nước dùng rồi thì bấm ✓ xanh, chọn lại cũng được', 'Right broth? Tap the green ✓, or pick again') : L('Bước 1: Chọn nước dùng', 'Step 1: Pick the broth'),
                boil: w.done ? res : w.boiling ? L('Vớt mì khi thanh chạy vào vùng xanh!', 'Lift the noodles when the bar is in the green!') : L('Bước 2: Thả mì vào nồi, vớt ra đúng lúc', 'Step 2: Drop the noodles in, lift them out at the right moment'),
                pour: (res ? res + ' · ' : '') + L('Bước 3: Chan nước dùng vào tô', 'Step 3: Pour the broth'), top: L('Bước 4: Chọn topping (tối đa 3) rồi bấm ✓', 'Step 4: Pick toppings (up to 3), then tap ✓') };
              out.mkWPrompt = n[st] || '';
              const listFor = st === 'broth' ? 'a' : st === 'top' ? 't' : '';
              out.mkWChoices = listFor ? D[listFor].map((X) => { const ok = X[4] <= wl, on = listFor === 'a' ? (w.a || w.aSel) === X[0] : w.tops.indexOf(X[0]) >= 0; return { icon: this.mkWIcon('ramen', listFor, X), name: L(X[1], X[2]), pick: this.mkWPickFns['ramen' + listFor + X[0]], cls: 'capy-btn mk-btl' + (on ? ' on' : '') + (ok ? '' : ' lock'), tag: ok ? '' : L('🔒 Cấp ' + X[4], '🔒 Lv ' + X[4]) }; }) : [];
              out.mkWCanOk = !w.busy && ((st === 'broth' && !!w.aSel) || (st === 'top' && w.tops.length > 0));
              out.mkWHasAct = !w.busy && ((st === 'boil' && !w.done) || (st === 'pour' && !w.poured));
              out.mkWActLabel = st === 'boil' ? (w.boiling ? L('🥢 Vớt mì!', '🥢 Lift!') : L('🍜 Thả mì vào nồi', '🍜 Drop the noodles')) : L('🥣 Chan nước dùng', '🥣 Pour the broth');
              out.mkWAct = st === 'boil' ? this.mkNBoil : this.mkNPour;
              out.mkWHasBar = st === 'boil'; out.mkWBarCls = 'fill p' + Math.round((w.boil || 0) / 5) * 5;
              out.mkWServeLabel = L('Mang ra cho khách', 'Serve it');
              out.mkWRateText = L('Đúng ' + (w.score || 0) + '/3 (nước dùng, topping) · mì ' + ({ song: 'còn sống', vua: 'chín tới', nat: 'bị nát' }[w.done] || '') + ' · khách trả ' + (w.reward || 0) + ' xu khi ăn xong', (w.score || 0) + '/3 right · noodles ' + ({ song: 'undercooked', vua: 'perfect', nat: 'overcooked' }[w.done] || '') + ' · ' + (w.reward || 0) + ' coins once they finish');
              if (st === 'rate') out.mkWImg = this.mkRamenUrl(w, true);
            }
            out.mkWHasChoices = out.mkWChoices.length > 0;
            { const nm = kind === 'roll2' && st === 'fruit' && w.bSel ? this.mkWFind('roll2', 'b', w.bSel) : null; out.mkWOkLabel = nm ? L('✓ Cho ' + nm[1].toLowerCase() + ' vào', '✓ Add the ' + nm[2].toLowerCase()) : L('✓ Xác nhận', '✓ Confirm'); }
            out.mkWImgCls = 'mk-bigcup' + (w.busy ? ' bump' : '') + ((kind === 'roll' || kind === 'roll2') && st !== 'top' && st !== 'rate' ? ' wide' : '');
            out.mkWOk = this.mkWOk; out.mkWQuit = this.mkWQuit; out.mkWQuitLabel = L('← Thôi, không làm', '← Not now'); out.mkWServe = this.mkWServe;
            out.mkWRateTitle = [L('Cố lên lần sau!', 'Better luck next time!'), L('Tạm được!', 'Not bad!'), L('Tốt lắm!', 'Great!'), L('Hoàn hảo!', 'Perfect!')][w.score || 0]; out.mkWRateCls = 'mk-rate s' + (w.score || 0);
            out.mkWHasXp = !!w.xpGain; out.mkWXp = L('+' + (w.xpGain || 0) + ' điểm kinh nghiệm', '+' + (w.xpGain || 0) + ' XP');
            const max = wl >= this.MKW.max, need = this.mkLvNeed(wl), xp = (mk.wxp || {})[LK] || 0, nm = kind !== 'ramen' ? L('Kem cuộn', 'Rolled ice cream') : L('Ramen', 'Ramen');
            out.mkWLvTitle = nm + ' · ' + (max ? L('Cấp MAX', 'Level MAX') : L('Cấp ', 'Level ') + wl);
            out.mkWLvBar = 'mk-bar-in w' + (max ? 100 : Math.min(100, Math.round(xp * 10 / need) * 10));
            const nextOf = (lv) => Object.keys(D).map((l) => D[l].find((x) => x[4] === lv)).filter(Boolean).map((x) => L(x[1], x[2])).join(', ');
            out.mkWLvText = max ? L('Đã mở khóa tất cả!', 'Everything unlocked!') : L(xp + '/' + need + ' điểm · cấp ' + (wl + 1) + ' mở: ' + nextOf(wl + 1), xp + '/' + need + ' XP · level ' + (wl + 1) + ' unlocks: ' + nextOf(wl + 1));
            out.mkWLvUp = !!w.lvUp; out.mkWLvUpText = w.lvUp ? L('LÊN CẤP ' + (w.lvUp >= this.MKW.max ? 'MAX' : w.lvUp) + '! Mở khóa ' + nextOf(w.lvUp), 'LEVEL ' + (w.lvUp >= this.MKW.max ? 'MAX' : w.lvUp) + '! Unlocked ' + nextOf(w.lvUp)) : '';
          }
        }
        // supermarket
        { const s = mk.shop || this.mkShopNew(), stp = s.step;
          out.mkShopDoor = stp === 'door'; out.mkShopAisle = stp === 'aisle'; out.mkShopScan = stp === 'scan';
          out.mkShopClose = this.mkShopClose; out.mkShopCloseLabel = stp === 'scan' && !s.thanks ? L('Quay lại kệ hàng', 'Back to the shelves') : L('Rời siêu thị', 'Leave the market');
          out.mkDoorCls = 'mk-door' + (s.open ? ' open' : ''); out.mkShopOpen = this.mkShopOpen;
          out.mkDoorSign = L('SIÊU THỊ CAPY', 'CAPY MARKET'); out.mkDoorOpenTag = L('MỞ CỬA', 'OPEN'); out.mkDoorTap = L('Chạm để mở', 'Tap to open');
          const A = this.MKS.aisles[s.aisle] || this.MKS.aisles[0];
          out.mkAisleCls = 'mk-aisle a-' + A[0] + (A[3] ? ' fridge' : '') + (s.dir ? (s.dir > 0 ? ' sr' : ' sl') + (s.aisle % 2) : '');
          out.mkAisleName = L(A[1], A[2]); out.mkAisleSwipe = this.mkAisleSwipe; out.mkAislePrev = this.mkAislePrev; out.mkAisleNext = this.mkAisleNext;
          out.mkPrevLabel = L('Quầy trước', 'Previous aisle'); out.mkNextLabel = L('Quầy sau', 'Next aisle');
          out.mkAisleItems = []; out.mkIsCombo = A[0] === 'combo'; out.mkNotCombo = !out.mkIsCombo;
          out.mkCombos = this.MKC.map((C) => { const sum = C[3].reduce((a, id) => a + this.mkFood(id)[3], 0), off = this.mkComboOff(C); return { name: L(C[1], C[2]), i1: this.mkFoodUrl(C[3][0]), i2: this.mkFoodUrl(C[3][1]), i3: this.mkFoodUrl(C[3][2]), old: '● ' + sum, price: '● ' + (sum - off), badge: '−' + C[4] + '%', cls: 'capy-btn mk-combo' + (C[5] ? ' special' : ''), add: this.mkComboFns[C[0]], aria: L('Bỏ vào giỏ: ', 'Add to basket: ') + L(C[1], C[2]) + ' · ' + (sum - off) + ' xu' }; });
          A[4].forEach((row) => { for (let k = 0; k < 4; k++) { const f = this.mkFood(row[k % row.length]); if (f) out.mkAisleItems.push({ icon: this.mkFoodUrl(f[0]), price: '● ' + f[3], add: this.mkShopAdd[f[0]], hold: this.mkHoldFns[f[0]], aria: L('Bỏ vào giỏ: ', 'Add to basket: ') + L(f[1], f[2]) + ' · ' + f[3] + ' xu' }); } });
          { const pk = s.peek ? this.mkFood(s.peek) : null; out.mkPeek = !!pk && stp === 'aisle'; out.mkPeekName = pk ? L(pk[1], pk[2]) : ''; out.mkPeekIcon = pk ? this.mkFoodUrl(pk[0]) : ''; out.mkPeekPrice = pk ? L('Giá: ', 'Price: ') + pk[3] + ' xu' + (pk[6] === 'drink' ? L(' · nước uống', ' · drink') : '') : ''; }
          out.mkHoldHint = L('Mẹo: ấn giữ thật lâu vào một món để xem tên món đó', 'Tip: press and hold an item to see its name');
          out.mkAisleDots = this.MKS.aisles.map((x, i) => ({ cls: 'mk-adot' + (i === s.aisle ? ' on' : '') }));
          out.mkCartCount = mk.cart.length + '/5'; out.mkTotalLabel = L('Tổng ', 'Total ') + total;
          out.mkPayCls = 'capy-btn mk-pay' + (mk.cart.length >= 3 ? ' go' : ''); out.mkShopOk = this.mkShopOk;
          out.mkShopHint = L('Chạm món trên kệ để bỏ vào giỏ (3–5 món), chạm món trong giỏ để bỏ ra. Bấm ‹ › hoặc vuốt để sang quầy khác. Xong thì bấm ✓.', 'Tap an item on the shelf to put it in the basket (3–5 items); tap one in the basket to take it out. Use ‹ › or swipe for other aisles. Tap ✓ when done.');
          out.mkCashierUrl = this.pxUrl('cashier', this.MKS.cashier);
          out.mkScanIdle = stp === 'scan' && !s.thanks && !s.bill.length; out.mkScanBill = stp === 'scan' && !s.thanks && s.bill.length > 0; out.mkThanks = !!s.thanks;
          out.mkScanHere = L('Quét tại đây!', 'Scan here!'); out.mkBillTitle = L('Hóa đơn', 'Receipt'); out.mkTotalWord = L('Tổng', 'Total'); out.mkThanksText = L('Cảm ơn bạn!!', 'Thank you!!');
          { const bi = s.bill.map((i) => s.items[i]), bt = s.bill.map((i) => (s.tags || [])[i]), groups = [], byKey = {};
            bi.forEach((id, k) => { const C = this.mkComboOf(bt[k]), key = C ? 'c:' + C[0] : 'f:' + id;
              if (!byKey[key]) { byKey[key] = { key, C, id, ids: [], tags: [] }; groups.push(byKey[key]); }
              byKey[key].ids.push(id); byKey[key].tags.push(bt[k] || null); });
            out.mkBill = groups.map((g) => { const f = this.mkFood(g.id); return { name: g.C ? L(g.C[1], g.C[2]) : L(f[1], f[2]), qty: 'x' + g.ids.length, price: '● ' + this.mkCartTotal(g.ids, g.tags), cls: 'mk-billrow' + (g.C ? ' combo' : '') }; });
            out.mkBillTotal = '● ' + this.mkCartTotal(bi, bt); }
          out.mkScanItems = s.thanks ? [] : s.items.map((id, i) => ({ id, i })).filter((x) => s.bill.indexOf(x.i) < 0).map((x) => { const f = this.mkFood(x.id); return { icon: this.mkFoodUrl(x.id), scan: this.mkScanFns[x.i], drag: this.mkScanDrag[x.i], aria: L('Quét ', 'Scan ') + L(f[1], f[2]) }; });
          out.mkScanHint = s.thanks ? L('Đã trả ' + (s.paid || 0) + ' xu. Chuẩn bị lên sóng…', 'Paid ' + (s.paid || 0) + ' coins. Going live…') : L('Kéo từng món lên máy quét màu đỏ (hoặc chạm vào món) để tính tiền.', 'Drag each item onto the red scanner (or tap it) to ring it up.');
        }
        { const r = mk.liveEnd; out.mkLiveEnd = !!r; out.mkEndTitle = L('Kết thúc phát trực tiếp', 'Stream ended'); out.mkEndTake = this.mkEndTake; out.mkEndBtn = L('Nhận thưởng', 'Collect');
          out.mkEndViewers = r ? L('👁 ' + r.viewers.toLocaleString('vi-VN') + ' người xem', '👁 ' + r.viewers.toLocaleString('en-US') + ' viewers') : '';
          out.mkEndEarned = r ? L('Tiền ăn đã nhận: +' + r.earned + ' xu', 'Earned from eating: +' + r.earned + ' coins') : '';
          out.mkEndBonus = r ? L('Thưởng người xem: +' + r.bonus + ' xu', 'Viewer bonus: +' + r.bonus + ' coins') : ''; }
        out.mkSceneCls = 'mk-scene' + (e.mart ? ' mart' : '') + (e.plates.some((p) => p.icy && p.done < p.bites) || mk.emote === 'cold' ? ' icy' : ''); out.mkQuickOn = !!(e.mart && mk.live); out.mkQuickLabel = L('Bình luận nhanh', 'Quick comments'); out.mkQuick = this.MKQ.map((q, i) => ({ text: L(q[0], q[1]), say: this.mkQuickFns[i] })); out.mkPlatesCls = 'mk-plates' + (e.plates.length > 3 ? ' many' : '');
        // sell
        out.mkSellTitle = L('Bạn muốn bán gì?', 'What will you sell?');
        out.mkStartJelly = this.mkStartJelly; out.mkStartTea = this.mkStartTea;
        out.mkJellyBtn = L('Làm thạch', 'Make jelly'); out.mkJellySub = L('Live stream làm thạch theo yêu cầu người xem · tới 60 xu + quà', 'Live-stream jelly for your viewers · up to 60 coins + gifts');
        out.mkTeaBtn = L('Bán trà sữa', 'Sell milk tea'); out.mkTeaSub = L('Pha từng bước theo khách gọi · tới 40 xu · Cấp ' + ((mk.tlv || 1) >= this.mkTeaMax ? 'MAX' : (mk.tlv || 1)), 'Make it step by step · up to 40 coins · Level ' + ((mk.tlv || 1) >= this.mkTeaMax ? 'MAX' : (mk.tlv || 1)));
        out.mkJellyIcon = this.mkJellyUrl('dau', 'tim'); out.mkTeaIcon = this.mkTeaUrl({ b: 'truyenthong', f: 3, bot: 'tranchau', ice: 2, top: 'whipping', lid: true, straw: true });
        // jelly
        const j = mk.jelly, lv = mk.live;
        out.mkLive = !!lv; out.mkLiveTitle = lv && lv.kind === 'mart' ? L('Trực tiếp: Ăn uống tại siêu thị, tham gia cùng tôi!!', 'Live: eating at the market, join me!!') : L('Cùng nấu và thưởng thức món ngon tại nhà!', 'Cooking and tasting yummy food at home!');
        out.mkViewers = lv ? lv.viewers.toLocaleString('vi-VN') : '';
        out.mkChat = lv ? lv.chat.map((c) => ({ cls: c.me ? 'mk-chat me' : 'mk-chat', name: c.name, text: c.text })) : [];
        out.mkFx = lv ? lv.fx.map((x) => ({ cls: x.cls, ch: x.ch })) : [];
        out.mkGift = !!(lv && lv.gift); out.mkGiftText = lv && lv.gift ? L(lv.gift.name + ': Tôi có món quà cho bạn!', lv.gift.name + ': I have a gift for you!') : '';
        out.mkGiftAmt = lv && lv.gift ? lv.gift.amt + ' xu' : ''; out.mkGiftTake = this.mkGiftTake; out.mkGiftBtn = L('Nhận', 'Take');
        if (j) {
          const st = j.step, idx = this.mkJSteps.indexOf(st);
          out.mkJLive = st === 'live' || st === 'req'; out.mkJReq = st === 'req'; out.mkJKitchen = idx >= 0 && st !== 'rate'; out.mkJRate = st === 'rate';
          out.mkJDots = this.mkJSteps.map((x, i) => ({ cls: 'mk-dot2' + (i < idx ? ' done' : i === idx ? ' now' : '') }));
          out.mkJGo = this.mkJellyGo; out.mkJGoLabel = L('Làm thạch', 'Make jelly'); out.mkJQuit = this.mkJQuit; out.mkJQuitLabel = L('← Thôi, không làm', '← Not now');
          out.mkMe0 = this.mkPersonUrl(0, false);
          if (j.req) {
            const r = j.req, F = this.MK.flavors.find((x) => x[0] === r.f), M = this.MK.molds.find((x) => x[0] === r.m), T = this.mkJTop(r.t);
            out.mkReqTitle = L('Yêu cầu từ người xem', 'Request from a viewer'); out.mkReqName = r.name;
            out.mkReqImg = this.mkJellyTopUrl(r.f, r.m, r.t);
            out.mkReqText = L('Thạch ' + F[1].toLowerCase() + ', khuôn ' + M[1].toLowerCase() + ', trang trí ' + T[1].toLowerCase(), F[2] + ' jelly, ' + M[2].toLowerCase() + ' mould, ' + T[2].toLowerCase() + ' on top');
            out.mkReqReward = L('Phần thưởng: tới 60 xu + quà của người xem', 'Reward: up to 60 coins + viewer gifts');
            out.mkReqOk = this.mkJellyAccept; out.mkReqOkLabel = L('Nhận làm', 'Accept');
            out.mkReqMini = this.mkJellyTopUrl(r.f, r.m, r.t);
          }
          out.mkJMold = st === 'mold'; out.mkJPour = st === 'pour'; out.mkJCool = st === 'cool'; out.mkJFlip = st === 'flip'; out.mkJTop = st === 'top';
          out.mkJPrompt = { mold: j.mSel ? L('Đúng khuôn rồi thì bấm ✓ xanh, chọn lại cũng được', 'Right mould? Tap the green ✓, or pick again') : L('Bước 1: Chọn khuôn', 'Step 1: Pick a mould'), pour: j.f ? (j.pouring ? L('Đang đổ thạch…', 'Pouring…') : L('Đổ xong! Bấm ✓ để tiếp', 'Poured! Tap ✓ to go on')) : j.fSel ? L('Đúng vị rồi thì bấm ✓ xanh để đổ, chọn lại cũng được', 'Right flavour? Tap the green ✓ to pour, or pick again') : L('Bước 2: Chọn một chai vị thạch', 'Step 2: Pick a flavour bottle'),
            cool: j.cool >= 100 ? L('Thạch đã đông!', 'The jelly is set!') : L('Bước 3: Bấm quạt liên tục để làm lạnh', 'Step 3: Tap the fan again and again to chill it'),
            flip: L('Bước 4: Chạm vào khuôn để lật thạch ra đĩa', 'Step 4: Tap the mould to flip the jelly onto the plate'), top: L('Bước 5: Chọn đồ trang trí rồi bấm ✓', 'Step 5: Pick a topping, then tap ✓') }[st] || '';
          out.mkJMolds = this.MK.molds.map((M) => { const ok = this.mkHas('m', M[0]); return { icon: this.mkMoldUrl(M[0]), name: L(M[1], M[2]), pick: this.mkJMoldFns[M[0]], cls: 'capy-btn mk-btl big' + (j.mSel === M[0] ? ' on' : '') + (ok ? '' : ' lock'), tag: ok ? '' : L('🔒 Cấp ' + this.mkUnlockLv['m:' + M[0]], '🔒 Lv ' + this.mkUnlockLv['m:' + M[0]]) }; });
          out.mkJBottles = this.MK.flavors.map((F) => { const ok = this.mkHas('f', F[0]); return { icon: this.mkBottleUrl(F[0]), name: L(F[1], F[2]), pick: this.mkJBottleFns[F[0]], cls: 'capy-btn mk-btl' + ((j.f || j.fSel) === F[0] ? ' on' : '') + (ok ? '' : ' lock'), tag: ok ? '' : L('🔒 Cấp ' + this.mkUnlockLv['f:' + F[0]], '🔒 Lv ' + this.mkUnlockLv['f:' + F[0]]) }; });
          { const lvl = mk.lv || 1, max = lvl >= this.mkLvMax, need = this.mkLvNeed(lvl), xp = mk.xp || 0;
            out.mkLvTitle = max ? L('Cấp MAX', 'Level MAX') : L('Cấp ' + lvl, 'Level ' + lvl);
            out.mkLvBarCls = 'mk-bar-in w' + (max ? 100 : Math.min(100, Math.round(xp * 10 / need) * 10));
            out.mkLvText = max ? L('Đã mở khóa tất cả vị, khuôn và đồ trang trí!', 'Every flavour, mould and topping unlocked!') : L(xp + '/' + need + ' điểm · lên cấp mở 1 vị + 1 khuôn + 1 đồ trang trí mới', xp + '/' + need + ' XP · level up for 1 new flavour, mould and topping');
            out.mkLvCount = L('Vị ' + this.MK.flavors.filter((F) => this.mkHas('f', F[0])).length + '/' + this.MK.flavors.length + ' · Khuôn ' + this.MK.molds.filter((M) => this.mkHas('m', M[0])).length + '/' + this.MK.molds.length + ' · Trang trí ' + this.MKJ.tops.filter((T) => this.mkHas('t', T[0])).length + '/' + this.MKJ.tops.length, 'Flavours ' + this.MK.flavors.filter((F) => this.mkHas('f', F[0])).length + '/' + this.MK.flavors.length + ' · Moulds ' + this.MK.molds.filter((M) => this.mkHas('m', M[0])).length + '/' + this.MK.molds.length + ' · Toppings ' + this.MKJ.tops.filter((T) => this.mkHas('t', T[0])).length + '/' + this.MKJ.tops.length);
            const nx = this.MKLV.flav[lvl - 1], nm = this.MKLV.mold[lvl - 1], nt = this.MKLV.top[lvl - 1];
            out.mkLvNext = max ? '' : L('Cấp ' + (lvl + 1) + ' mở: vị ' + nx[1] + ', khuôn ' + nm[1] + ', ' + nt[1].toLowerCase(), 'Level ' + (lvl + 1) + ' unlocks: ' + nx[2] + ', ' + nm[2] + ' mould, ' + nt[2].toLowerCase()); out.mkLvHasNext = !max;
            out.mkJLvUp = !!j.lvUp; const uf = j.lvUp ? this.MKLV.flav[j.lvUp - 2] : null, um = j.lvUp ? this.MKLV.mold[j.lvUp - 2] : null, ut = j.lvUp ? this.MKLV.top[j.lvUp - 2] : null;
            out.mkJLvUpText = j.lvUp ? L('LÊN CẤP ' + (j.lvUp >= this.mkLvMax ? 'MAX' : j.lvUp) + '! Mở khóa vị ' + uf[1] + ', khuôn ' + um[1] + ' và ' + ut[1].toLowerCase(), 'LEVEL ' + (j.lvUp >= this.mkLvMax ? 'MAX' : j.lvUp) + '! Unlocked ' + uf[2] + ' flavour, ' + um[2] + ' mould and ' + ut[2].toLowerCase()) : '';
            out.mkJLvUpImg = j.lvUp ? this.mkJellyTopUrl(uf[0], um[0], ut[0]) : '';
            out.mkJXpGain = j.xpGain ? L('+' + j.xpGain + ' điểm kinh nghiệm', '+' + j.xpGain + ' XP') : ''; out.mkJHasXp = !!j.xpGain;
          }

          out.mkJMoldImg = j.m ? this.mkMoldUrl(j.m) : ''; out.mkJJelly = j.m && j.f ? this.mkJellyUrl(j.f, j.m) : '';
          out.mkJHasJelly = !!(j.f && j.m); out.mkJFillCls = 'mk-bigj' + (j.pouring ? ' filling' : '');
          out.mkJPouring = !!j.pouring; out.mkJBottleNow = j.f ? this.mkBottleUrl(j.f) : ''; out.mkJStreamCls = 'mk-stream st-' + (j.f || 'dau');
          out.mkJCanOk = !!((j.f && !j.pouring) || (!j.f && j.fSel)); out.mkJMoldOk = this.mkJMoldOk; out.mkJMoldCanOk = st === 'mold' && !!j.mSel; out.mkJPourOk = this.mkJPourOk;
          out.mkJCoolW = 'mk-bar-in w' + Math.round(j.cool / 10) * 10; out.mkJFrostCls = 'mk-frost fr' + Math.round(j.cool / 10) * 10; out.mkJFan = this.mkJFan; out.mkJFanLabel = L('❄ Quạt lạnh', '❄ Fan');
          out.mkJFlipFn = this.mkJFlip; out.mkJFlipCls = 'capy-btn mk-flipmold' + (j.flipping ? ' go' : ''); out.mkJFlipAria = L('Lật khuôn', 'Flip the mould');
          out.mkJTops = this.MKJ.tops.map((T) => { const ok = this.mkHas('t', T[0]); return { icon: this.mkJTopIcon(T[0]), name: L(T[1], T[2]), pick: this.mkJTopFns[T[0]], cls: 'capy-btn mk-btl' + (j.t === T[0] ? ' on' : '') + (ok ? '' : ' lock'), tag: ok ? '' : L('🔒 Cấp ' + this.mkUnlockLv['t:' + T[0]], '🔒 Lv ' + this.mkUnlockLv['t:' + T[0]]) }; });
          out.mkJTopImg = j.f && j.m ? this.mkJellyTopUrl(j.f, j.m, j.t) : ''; out.mkJTopOk = this.mkJTopOk;
          out.mkJRateTitle = [L('Cố lên lần sau!', 'Better luck next time!'), L('Tạm được!', 'Not bad!'), L('Tốt lắm!', 'Great!'), L('Hoàn hảo!', 'Perfect!')][j.score || 0];
          out.mkJRateText = L('Đúng ' + (j.score || 0) + '/3 yêu cầu (vị, khuôn, trang trí) · thưởng ' + j.reward + ' xu khi ăn hết trên sóng live', (j.score || 0) + '/3 right (flavour, mould, topping) · ' + j.reward + ' coins once you eat it live');
          out.mkJServe = this.mkJServe; out.mkJServeLabel = L('Lên sóng ăn thử!', 'Eat it live!'); out.mkJRateCls = 'mk-rate s' + (j.score || 0);
        }
        // tea
        const t = mk.tea;
        if (t && t.v2) {
          const o = t.order, B = this.MKT.bases.find((x) => x[0] === o.b), O = this.MKT.bots.find((x) => x[0] === o.bot), U = this.MKT.tops.find((x) => x[0] === o.top), st = t.step, idx = this.MKT.steps.indexOf(st);
          out.mkTeaCust = this.mkPersonUrl(t.cust, false);
          out.mkT2OrderTitle = L('Khách gọi:', 'Order:');
          out.mkT2Order = L(B[1] + ' · ' + O[1] + ' · ' + (U ? 'trên: ' + U[1] : 'không topping trên'), B[2] + ' · ' + O[2] + ' · ' + (U ? 'top: ' + U[2] : 'no top topping'));
          out.mkT2OrderImg = this.mkTeaUrl({ b: o.b, f: 3, bot: o.bot, ice: 3, top: o.top, lid: true, straw: true });
          out.mkT2Dots = this.MKT.steps.map((x, i) => ({ cls: 'mk-dot2' + (st === 'done' || i < idx ? ' done' : i === idx ? ' now' : '') }));
          out.mkT2Cup = t.got ? this.mkTeaUrl(t) : ''; out.mkT2HasCup = !!t.got;
          out.mkT2CupCls = 'mk-bigcup' + (t.busy ? ' bump' : '');
          out.mkT2Prompt = { cup: L('Bước 1: Lấy một cái ly', 'Step 1: Take a cup'), tea: t.b ? L('Đúng loại trà rồi thì bấm ✓ xanh, chọn lại cũng được', 'Right tea? Tap the green ✓, or pick again') : L('Bước 2: Chọn loại trà sữa', 'Step 2: Pick the milk tea'), scoop: L('Bước 3: Múc trà sữa vào ly (' + t.f + '/3)', 'Step 3: Scoop the tea into the cup (' + t.f + '/3)'),
            bot: t.bot ? L('Đúng topping rồi thì bấm ✓ xanh, chọn lại cũng được', 'Right topping? Tap the green ✓, or pick again') : L('Bước 4: Chọn topping cho vào ly', 'Step 4: Add a topping to the cup'), ice: L('Bước 5: Cho đá (' + t.ice + '/3)', 'Step 5: Add ice (' + t.ice + '/3)'), top: t.top == null ? L('Bước 6: Topping phía trên (nếu khách gọi)', 'Step 6: Top topping (if ordered)') : L('Đúng rồi thì bấm ✓ xanh để tiếp, chọn lại cũng được', 'Happy with it? Tap the green ✓, or pick again'),
            lid: L('Bước 7: Đóng nắp', 'Step 7: Put the lid on'), straw: L('Bước 8: Cắm ống hút', 'Step 8: Add the straw'), done: '' }[st] || '';
          out.mkT2SCup = st === 'cup'; out.mkT2STea = st === 'tea'; out.mkT2SScoop = st === 'scoop'; out.mkT2SBot = st === 'bot'; out.mkT2SIce = st === 'ice'; out.mkT2STop = st === 'top'; out.mkT2SLid = st === 'lid'; out.mkT2SStraw = st === 'straw'; out.mkT2Done = st === 'done'; out.mkT2Work = st !== 'done';
          out.mkT2CupFn = this.mkTCup; out.mkT2CupLabel = L('Lấy ly', 'Take a cup'); out.mkT2EmptyCup = this.mkTeaUrl({});
          const lockTag = (lv) => (lv <= (mk.tlv || 1) ? '' : L('🔒 Cấp ' + lv, '🔒 Lv ' + lv));
          out.mkT2Bases = this.MKT.bases.map((x) => ({ icon: this.mkPotUrl(x[0]), name: L(x[1].replace('Trà sữa ', ''), x[2].replace(' milk tea', '')), pick: this.mkTBaseFns[x[0]], cls: 'capy-btn mk-btl' + (t.b === x[0] ? ' on' : '') + (x[4] <= (mk.tlv || 1) ? '' : ' lock'), tag: lockTag(x[4]) }));
          out.mkT2Scoop = this.mkTScoop; out.mkT2ScoopLabel = L('🥄 Múc trà sữa', '🥄 Scoop'); out.mkT2LadleCls = 'mk-ladle l' + ((t.ladle || 0) % 2);
          out.mkT2Bots = this.MKT.bots.map((x) => ({ icon: this.mkBotUrl(x[0]), name: L(x[1], x[2]), pick: this.mkTBotFns[x[0]], cls: 'capy-btn mk-btl' + (t.bot === x[0] ? ' on' : '') + (x[6] <= (mk.tlv || 1) ? '' : ' lock'), tag: lockTag(x[6]) }));
          out.mkT2Ice = this.mkTIce; out.mkT2IceLabel = L('🧊 Cho đá', '🧊 Add ice');
          out.mkT2Tops = this.MKT.tops.map((x) => ({ icon: this.mkTopUrl2(x[0]), name: L(x[1], x[2]), pick: this.mkTTopFns[x[0]], cls: 'capy-btn mk-btl' + (t.top === x[0] ? ' on' : '') + (x[5] <= (mk.tlv || 1) ? '' : ' lock'), tag: lockTag(x[5]) }));
          out.mkT2NoTop = this.mkTNoTop; out.mkT2NoTopLabel = L('Không thêm', 'No top topping'); out.mkT2NoTopCls = 'capy-btn mk-btl' + (t.top === '' ? ' on' : ''); out.mkT2TopOk = this.mkTStepOk; out.mkT2CanTopOk = !t.busy && ((st === 'top' && t.top != null) || (st === 'tea' && !!t.b) || (st === 'bot' && !!t.bot));
          out.mkT2Lid = this.mkTLid; out.mkT2LidLabel = L('Đóng nắp', 'Put the lid on'); out.mkT2Straw = this.mkTStraw; out.mkT2StrawLabel = L('Cắm ống hút', 'Add the straw');
          out.mkT2Quit = this.mkTQuit; out.mkT2QuitLabel = L('← Thôi, không pha', '← Not now');
          out.mkT2RateTitle = [L('Cố lên lần sau!', 'Better luck next time!'), L('Tạm được!', 'Not bad!'), L('Tốt lắm!', 'Great!'), L('Hoàn hảo!', 'Perfect!')][t.score || 0];
          out.mkT2RateCls = 'mk-rate s' + (t.score || 0);
          out.mkT2RateText = L('Đúng ' + (t.score || 0) + '/3 (trà, topping, topping trên) · khách trả ' + (t.reward || 0) + ' xu khi uống xong', (t.score || 0) + '/3 right (tea, topping, top) · ' + (t.reward || 0) + ' coins once they finish');
          out.mkT2Serve = this.mkServeTea; out.mkT2ServeLabel = L('Mang ra cho khách', 'Serve it');
          out.mkT2HasXp = !!t.xpGain; out.mkT2Xp = L('+' + (t.xpGain || 0) + ' điểm kinh nghiệm', '+' + (t.xpGain || 0) + ' XP');
          const tl = mk.tlv || 1, tmax = tl >= this.mkTeaMax, tneed = this.mkLvNeed(tl), txp = mk.txp || 0;
          out.mkT2LvUp = !!t.lvUp;
          if (t.lvUp) { const ub = this.MKT.bases.find((x) => x[4] === t.lvUp), uo = this.MKT.bots.find((x) => x[6] === t.lvUp), uu = this.MKT.tops.find((x) => x[5] === t.lvUp);
            out.mkT2LvUpText = L('LÊN CẤP ' + (t.lvUp >= this.mkTeaMax ? 'MAX' : t.lvUp) + '! Mở khóa ' + ub[1] + ', ' + uo[1] + ' và ' + uu[1], 'LEVEL ' + (t.lvUp >= this.mkTeaMax ? 'MAX' : t.lvUp) + '! Unlocked ' + ub[2] + ', ' + uo[2] + ' and ' + uu[2]);
            out.mkT2LvUpImg = this.mkTeaUrl({ b: ub[0], f: 3, bot: uo[0], ice: 2, top: uu[0], lid: true, straw: true }); }
          out.mkT2LvTitle = tmax ? L('Trà sữa · Cấp MAX', 'Milk tea · Level MAX') : L('Trà sữa · Cấp ' + tl, 'Milk tea · Level ' + tl);
          out.mkT2LvBar = 'mk-bar-in w' + (tmax ? 100 : Math.min(100, Math.round(txp * 10 / tneed) * 10));
          out.mkT2LvText = tmax ? L('Đã mở khóa tất cả trà, topping và topping trên!', 'Every tea and topping unlocked!') : L(txp + '/' + tneed + ' điểm · lên cấp mở 1 trà + 1 topping + 1 topping trên', txp + '/' + tneed + ' XP · level up for 1 tea, 1 topping and 1 top topping');
          if (!tmax) { const nb = this.MKT.bases.find((x) => x[4] === tl + 1), no = this.MKT.bots.find((x) => x[6] === tl + 1), nu = this.MKT.tops.find((x) => x[5] === tl + 1); out.mkT2LvNext = L('Cấp ' + (tl + 1) + ' mở: ' + nb[1] + ', ' + no[1] + ', ' + nu[1], 'Level ' + (tl + 1) + ' unlocks: ' + nb[2] + ', ' + no[2] + ', ' + nu[2]); } else out.mkT2LvNext = '';
          out.mkT2LvHasNext = !tmax;
        }
        out.mkShake = this.mkShake; out.mkServeTea = this.mkServeTea; out.mkServeTeaLabel = L('Đưa cho khách', 'Serve it');
        out.mkTeaStep1 = L('1. Chọn loại trà sữa', '1. Pick the milk tea'); out.mkTeaStep2 = L('2. Chọn topping', '2. Pick a topping'); out.mkTeaStep3 = L('3. Lắc đều 5 lần', '3. Shake it 5 times');
        return out;
      })(),
      openMerge: this.openMerge, closeMerge: this.closeMerge, mBuy: this.mBuy, mBuyXu: this.mBuyXu, mBuyGemLabel: this.L('10 xu', '10 coins'), mBuyXuLabel: this.L('10 kim cương', '10 diamonds'), mFight: this.mFight, mContinue: this.mContinue,
      mCoins: String(g.coins), mLevel: String(g.level), mMsg: g.msg || '',
      mCells: g.board.map((t, i) => {
        const T = this.mTiers[t];
        const size = t ? 44 + Math.min(t, 5) * 8 : 0;
        return { bcls: T && T.bcls ? T.bcls : '', scls: T && T.scls ? T.scls : '', filled: !!t, color: T ? T.color : '', dark: T ? T.dark : '', eye: T ? T.eye : '#3b2a52', stripes: T ? T.stripes : 'M0 0', sc: T ? T.sc : '#ffffff', fx: T ? T.fx : '', aura: T ? T.aura : '', size: String(size), sizeH: String(Math.round(size * 10 / 12)),
          label: T ? this.L('Bậc ', 'Tier ') + t + ' · ' + this.nm(T) : '', tap: this.mTapFns[i], cls: g.sel === i ? 'm-sel' : '', hop: g.battle && t ? 'm-hop' : '',
          aria: T ? this.L('Ô ', 'Square ') + (i + 1) + this.L(': chiến binh ', ': ') + this.nm(T) + this.L('', ' warrior') + (g.sel === i ? this.L(' (đang chọn)', ' (selected)') : '') : this.L('Ô ', 'Square ') + (i + 1) + this.L(': trống', ': empty') };
      }),
      mMonName: this.monName(g.level), mMonColor: this.mMonColors[g.level - 1], mMonCls: b ? 'm-wobble' : '',
      mMonHpText: f(mon.hp + 25), mMonAtk: f(mon.atk),
      mTeamCount: String(team.count), mTeamHp: f(mon.hp), mTeamAtk: f(team.atk),
      mBattling: !!b, mBMon: b ? f(b.mon) : '0', mBMonMax: b ? f(b.monMax) : '1', mBTeam: b ? f(b.team) : '0', mBTeamMax: b ? f(b.teamMax) : '1',
      mBMonText: b ? f(b.mon) + ' / ' + f(b.monMax) : '', mBTeamText: b ? f(b.team) + ' / ' + f(b.teamMax) : '', mBLog: b ? b.log : '',
      mHasResult: !!r, mResultTitle: r ? r.title : '', mResultText: r ? r.text : '',
      mCanFight: !b && !r,
      mShp: this.mShapes[g.level - 1], mBShp: this.mShapes[(b && b.lvl ? b.lvl : g.level) - 1],
      mCanTap: !!b && !b.over && !r, mArmed: !!(b && b.armed), mNotArmed: !(b && b.armed) && !g.tutDone, mTap15: this.mTap15,
      mShowArena: !!b || !!r, mBMonName: b ? b.name : '', mBMonColor: b ? b.color : '#c9b6ff', mArenaUnits: arenaUnits,
      mMonArena: b && b.over === 'win' ? 'm-dead' : ph === 'team' ? 'm-mhurt-' + par : ph === 'mon' ? 'm-lunge-' + par : 'm-idle',
      mPopMon: ph === 'team' ? b.pop : '', mPopMonCls: ph === 'team' && !b.over ? 'm-pop-' + par : (ph === 'team' && b.over ? '' : ''),
      mBurstCls: ph === 'team' && !(b && b.over) ? 'm-burst-' + par : '',
      mPopTeam: ph === 'mon' ? b.pop : '', mPopTeamCls: ph === 'mon' && !(b && b.over) ? 'm-pop-' + par : ''
    };
  }

  mStopBattle() { if (this.mTimer) { clearInterval(this.mTimer); this.mTimer = null; } if (this.mT0) { clearTimeout(this.mT0); this.mT0 = null; } }

  // browser storage can be blocked or wiped (some app previews, private windows): fall back to memory so the game still runs
  lsSetup() {
    let ok = false;
    try { const ls = window.localStorage; ls.setItem('capyDuKy.__t', '1'); ok = ls.getItem('capyDuKy.__t') === '1'; ls.removeItem('capyDuKy.__t'); } catch (e) {}
    this.lsOK = ok;
    if (ok) return;
    const m = new Map();
    const mem = { getItem: (k) => (m.has(String(k)) ? m.get(String(k)) : null), setItem: (k, v) => { m.set(String(k), String(v)); }, removeItem: (k) => { m.delete(String(k)); }, key: (i) => Array.from(m.keys())[i] ?? null, clear: () => m.clear() };
    Object.defineProperty(mem, 'length', { get: () => m.size });
    try { Object.defineProperty(window, 'localStorage', { configurable: true, get: () => mem }); } catch (e) {}
  }

  // accounts are also kept online (db) when the game runs on the Claude link, so they survive cleared storage and other devices
  cloudDb() {
    if (!this._dbP) this._dbP = (async () => { try { return window.claude && typeof window.claude.use === 'function' ? await window.claude.use('db') : null; } catch (e) { return null; } })();
    return this._dbP;
  }

  cloudPath(id) { let hex = ''; try { hex = Array.from(new TextEncoder().encode(id)).map((b) => b.toString(16).padStart(2, '0')).join(''); } catch (e) { hex = id.replace(/[^a-z0-9]/g, '_'); } return 'capyAccounts/a' + hex.slice(0, 180); }

  // undefined = no online save here, null = no such account online
  async cloudGet(id) {
    const db = await this.cloudDb(); if (!db) return undefined;
    try {
      const snap = await Promise.race([db.doc(this.cloudPath(id)).get(), new Promise((res, rej) => setTimeout(() => rej(new Error('timeout')), 8000))]);
      return snap && snap.exists ? (db.login ? { exists: true } : snap.data()) : null; // own server: hash stays server-side, see doAuth
    } catch (e) { return undefined; }
  }

  cloudPut(id, rec) {
    this.cloudDb().then((db) => {
      if (!db) return;
      if (this._cloudBusy) { this._cloudNext = [id, rec]; return; }
      this._cloudBusy = true;
      db.doc(this.cloudPath(id)).set(rec).catch(() => {}).then(() => {
        this._cloudBusy = false; const n = this._cloudNext; this._cloudNext = null; if (n) this.cloudPut(n[0], n[1]);
      });
    });
  }

  accKeys() {
    const out = [];
    try { const ls = window.localStorage; for (let i = 0; i < ls.length; i++) { const k = ls.key(i); if (k && k.indexOf('capyDuKy.') === 0 && k !== 'capyDuKy.accounts') out.push(k); } } catch (e) {}
    return out;
  }

  loadAccounts() { try { return JSON.parse(window.localStorage.getItem('capyDuKy.accounts') || '{}') || {}; } catch (e) { return {}; } }

  saveAccounts(a) { try { window.localStorage.setItem('capyDuKy.accounts', JSON.stringify(a)); } catch (e) {} }

  // copy this browser's current save into the signed-in account
  saveAccount(force) {
    if (!this.account) return;
    const data = {};
    try { this.accKeys().forEach((k) => { data[k] = window.localStorage.getItem(k); }); } catch (e) { return; }
    const js = JSON.stringify(data), now = Date.now();
    const a = this.loadAccounts(), id = this.account.toLowerCase();
    if (!a[id]) return;
    if (js !== this._lastSave) {
      a[id].data = data; a[id].savedAt = now;
      this.saveAccounts(a); this._lastSave = js; this._cloudDirty = true;
    }
    if (this._cloudDirty && (force === true || now - (this._cloudAt || 0) > 4000)) {
      this._cloudAt = now; this._cloudDirty = false;
      this.cloudPut(id, { name: a[id].name, h: a[id].h, data: a[id].data || {}, savedAt: a[id].savedAt || now });
    }
  }

  // replace this browser's save with an account's save, then refresh everything on screen
  useData(data) {
    try {
      const ls = window.localStorage;
      this.accKeys().forEach((k) => ls.removeItem(k));
      Object.keys(data || {}).forEach((k) => { if (k.indexOf('capyDuKy.') === 0 && k !== 'capyDuKy.accounts' && typeof data[k] === 'string') ls.setItem(k, data[k]); });
    } catch (e) {}
    try { this.evOverride = window.localStorage.getItem('capyDuKy.evMode') || ''; } catch (e) { this.evOverride = ''; }
    try { this.playerName = (window.localStorage.getItem('capyDuKy.name') || '').slice(0, 16); } catch (e) { this.playerName = ''; }
    this.nameText = this.playerName;
    if (this.mT2) clearTimeout(this.mT2); this.mStopBattle();
    this.mGame = this.mLoad();
    if (this.mkLoad) this.mkLoad();
    this.setState({ m: this.mGame, mode: this.loadMode() || 'desktop', unlocked: this.loadUnlocked(), wallet: this.loadWallet(), candles: this.loadCandles(), wardrobe: this.loadWardrobe(), bag: this.loadJSON('capyDuKy.bag', { smoothie: 0, pwings: 0, cake: 0 }), xu: this.loadXu(), playOnline: false, onlineAsk: false, onlineMsg: '' });
  }

  async hashPw(id, pw) {
    const txt = 'capyDuKy|' + id + '|' + pw;
    try {
      const buf = await window.crypto.subtle.digest('SHA-256', new TextEncoder().encode(txt));
      return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, '0')).join('');
    } catch (e) {
      let h = 2166136261; for (let i = 0; i < txt.length; i++) { h ^= txt.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; }
      return 'f' + h.toString(16);
    }
  }

  async doAuth() {
    if (this._authBusy) return;
    const nf = (t) => { try { return t.normalize('NFC'); } catch (e) { return t; } };
    const name = nf(String(this.authName || (this.authNameEl && this.authNameEl.value) || '')).replace(/\s+/g, ' ').trim().slice(0, 16);
    const rawPw = String(this.authPw || (this.authPwEl && this.authPwEl.value) || ''), pw = nf(rawPw);
    this.ensureAudio();
    const fail = (vi, en) => { this._authBusy = false; this.sfx('bump'); this.setState({ authMsg: vi + ' · ' + en }); };
    const create = this.state.authMode === 'create';
    if (!name) return fail('Hãy nhập tên tài khoản', 'Type your name');
    if (!pw) return fail('Hãy nhập mật khẩu', 'Type your password');
    if (create && pw.length < 4) return fail('Mật khẩu cần ít nhất 4 ký tự', 'Password needs at least 4 characters');
    const id = name.toLowerCase();
    this._authBusy = true;
    this.setState({ authMsg: 'Đang kiểm tra… · Checking…' });
    const accs = this.loadAccounts(), local = accs[id]; let cloud = await this.cloudGet(id);
    const h = await this.hashPw(id, pw), hRaw = rawPw === pw ? h : await this.hashPw(id, rawPw);
    if (create) {
      if (local || cloud) return fail('Tên này đã có người dùng rồi, hãy chọn tên khác', 'That name is taken, pick another');
      const first = Object.keys(accs).length === 0;
      accs[id] = { name, h, data: {}, created: Date.now() };
      this.saveAccounts(accs);
      if (!first) this.useData({}); // the very first account keeps the progress already on this device
      this.account = name; this._lastSave = ''; this.saveAccount(true);
    } else {
      if (cloud && cloud.exists === true) { // own server: it checks the password and returns the save without the hash
        let r = null; try { r = await (await this.cloudDb()).login(this.cloudPath(id), h, hRaw); } catch (e) {}
        if (r && !r.ok) return fail('Sai mật khẩu rồi', 'Wrong password');
        cloud = r ? Object.assign(r.rec || {}, { h: r.matched === 'hRaw' ? hRaw : h }) : undefined; // network error: offline login
      }
      const rec = cloud || local;
      if (!rec) {
        if (cloud === undefined) return fail('Không tìm thấy tài khoản này trên trình duyệt này. Nếu bạn tạo tài khoản ở link khác (link Claude và link Netlify là hai nơi riêng) hãy mở đúng link đó.', 'No such account in this browser. If you made it on another link, open that link.');
        return fail('Không tìm thấy tài khoản này. Kiểm tra lại tên nhé!', 'No account with that name. Check the spelling!');
      }
      const okPw = (x) => x && (x.h === h || x.h === hRaw);
      if (!okPw(rec) && !okPw(local)) return fail('Sai mật khẩu rồi', 'Wrong password');
      // use whichever save is newer: this browser's or the online one
      const lt = (local && local.savedAt) || 0, ct = (cloud && cloud.savedAt) || 0;
      const best = cloud && ct >= lt ? cloud : local || cloud;
      accs[id] = { name: rec.name || name, h: rec.h, data: best.data || {}, savedAt: Math.max(lt, ct) || Date.now(), created: (local && local.created) || Date.now() };
      this.saveAccounts(accs);
      this.useData(accs[id].data || {});
      this.account = accs[id].name; this._lastSave = '';
      if (cloud === null || lt > ct) { this._cloudDirty = true; this.saveAccount(true); }
    }
    this._authBusy = false;
    if (!this.playerName) { this.playerName = this.account; this.nameText = this.account; }
    this.authName = ''; this.authPw = '';
    this.sfx('win');
    this.setState({ screen: 'lang', authMode: '', authMsg: '', welcome: create ? 'Tạo tài khoản thành công! Chào ' + this.account + ' · Account created!' : 'Đăng nhập thành công! Chào ' + this.account + ' · Signed in!' });
  }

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

  maxLives() { return this.startLives() + 2; }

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

  // ---- Capy's birthday: candles (reset every year) ----
  candleSeason() { return this.eventKey() + '-' + new Date().getFullYear(); }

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

  loadJSON(key, def) {
    try { const o = JSON.parse(window.localStorage.getItem(key) || 'null'); if (o && typeof o === 'object') return Object.assign({}, def, o); } catch (e) {}
    return Object.assign({}, def);
  }

  saveJSON(key, o) { try { window.localStorage.setItem(key, JSON.stringify(o)); } catch (e) {} }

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

  // ---- online: one named room per land
  enterLand(li) {
    if (!this.state.playOnline) { this.leaveLand(); return; }
    const name = 'capy-land-' + li;
    if (this.online.land && this.online.landName === name) return;
    this.onlineInit().then(async (room) => {
      if (!room || !this.state.playOnline) return;
      this.leaveLand();
      try {
        const r = await room.join(name);
        this.online.land = r; this.online.landName = name; this.online.last = '';
        r.onPeers((ch) => {
          this.online.peers = ch.peers.filter((pp) => pp.kind === 'viewer' && !pp.isMe);
          this.setState({ onlineCount: this.online.peers.length + 1 });
        }, () => { this.online.land = null; this.online.peers = []; this.setState({ onlineCount: 0 }); });
      } catch (e) { this.online.land = null; }
    });
  }

  leaveLand() {
    const r = this.online.land;
    this.online.land = null; this.online.landName = ''; this.online.peers = [];
    if (r) { try { r.leave().catch(() => {}); } catch (e) {} }
    if (this.state.onlineCount) this.setState({ onlineCount: 0 });
  }

  // what this player looks like, sent ~10 times a second while playing online
  sendOnline(sc) {
    const r = this.online.land; if (!r || !sc || !sc.player) return;
    const now = performance.now(); if (now - this.online.sentAt < 100) return;
    const p = sc.player, tk = (o) => (o ? o.texture.key : '');
    const pres = { n: this.playerName || '', x: Math.round(p.x), y: Math.round(p.y), f: p.flipX ? 1 : 0, fr: p.texture.key, s: +p.scaleX.toFixed(2), lv: sc.li,
      h: tk(sc.costume), hx: sc.costumeOff ? sc.costumeOff[0] : 0, hy: sc.costumeOff ? sc.costumeOff[1] : 0, hs: sc.costumeFixed ? 1 : 0,
      b: sc.shirtKey || '', fc: tk(sc.beard), bg: tk(sc.bagSpr), sk: sc.shoe ? sc.shoeKind || '' : '', sc: sc.shoe ? sc.shoeColor || '' : '', em: sc.myEmo ? sc.myEmo.em : '', et: sc.myEmo ? sc.myEmo.et : 0 };
    const key = JSON.stringify(pres);
    if (key === this.online.last && now - this.online.sentAt < 2000) return;
    this.online.last = key; this.online.sentAt = now;
    r.presence(pres).catch(() => {});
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

  // ---- chiptune music (generated with Web Audio) ----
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
    const mel = tr.mel.split(' ').map((t) => this.noteFreq(t));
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
        if (f) tone(f, next, eighth * 0.9, tr.lead, tr.lead === 'square' ? 0.022 : 0.04);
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

  setLang(lang) {
    try { window.localStorage.setItem('capyDuKy.lang', lang); } catch (e) {}
    this.ensureAudio();
    this.setState({ lang, screen: 'home', welcome: '' });
    setTimeout(() => this.checkCapyDay(), 300);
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

  onLevelWin(stats) {
    this.attemptYuzu = 0; this.attemptCandles = 0;
    this.addCandles(10);
    this.run.score = stats.score;
    this.run.lives = stats.lives;
    this.unlockUpTo(this.run.level + 2);
    this.setState({ screen: this.run.level >= this.meta.length - 1 ? 'end' : 'win' });
  }

  onGameOver() { this.setState({ screen: 'over' }); }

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
export { Component };
