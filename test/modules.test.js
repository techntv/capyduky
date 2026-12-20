// The game's topic modules on their own: language, saved progress, and the account helpers.
import { test, beforeEach } from 'vitest';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { installI18n } from '../src/game/i18n.js';
import { StorageMethods } from '../src/game/storage.js';
import { mixin } from '../src/game/mixin.js';
import { installSound, SoundMethods } from '../src/game/sound.js';
import { browser, fakeStorage, gameAccounts } from './_browser.js';

// a bare game object: the module's methods plus the setState the game gets from DCLogic
function game(state = {}, ...mixins) {
  class G { setState(s) { Object.assign(this.state, s); } }
  mixin(G, ...mixins);
  return Object.assign(new G(), { state });
}

beforeEach(() => { globalThis.window = { localStorage: fakeStorage() }; });

test('L() and nm() follow the language in state', () => {
  const g = game({ lang: 'vi' });
  installI18n.call(g);
  assert.equal(g.L('Chơi', 'Play'), 'Chơi');
  assert.equal(g.nm({ name: 'Cánh', en: 'Wings' }), 'Cánh');
  g.state.lang = 'en';
  assert.equal(g.L('Chơi', 'Play'), 'Play');
  assert.equal(g.nm({ name: 'Cánh', en: 'Wings' }), 'Wings');
  assert.equal(g.nm({ name: 'Cánh' }), 'Cánh'); // no English name: falls back
  assert.ok(Object.values(g.TT).every((p) => Array.isArray(p) && p.length === 2));
});

test('every song parses, keeps the bass in step, and Christmas has several', () => {
  const g = game({}, SoundMethods);
  installSound.call(g);
  for (const t of g.tracks) {
    const mel = t.mel.split(' '), bass = t.bass.split(' ');
    assert.equal(mel.length, bass.length * 2, t.en);
    for (const tok of [...mel, ...bass]) assert.ok(tok === '-' || g.noteFreq(tok) > 0, `${t.en}: ${tok}`);
  }
  g.eventKey = () => 'xmas';
  const xmas = g.visibleTracks().filter((i) => g.tracks[i].ev === 'xmas');
  assert.equal(xmas.length, 5);
  for (let n = 0; n < 20; n++) assert.ok(xmas.includes(g.firstTrack()));
});

test('saveJSON/loadJSON round-trip and keep defaults for missing keys', () => {
  const g = game({}, StorageMethods);
  assert.deepEqual(g.loadJSON('capyDuKy.x', { a: 1 }), { a: 1 });
  g.saveJSON('capyDuKy.x', { b: 2 });
  assert.deepEqual(g.loadJSON('capyDuKy.x', { a: 1 }), { a: 1, b: 2 });
  window.localStorage.setItem('capyDuKy.x', '{broken');
  assert.deepEqual(g.loadJSON('capyDuKy.x', { a: 1 }), { a: 1 });
});

test('unlocked lands and diamonds load within range and save on change', () => {
  const g = game({ unlocked: 1, xu: 0 }, StorageMethods);
  g.meta = [1, 2, 3, 4, 5];
  assert.equal(g.loadUnlocked(), 1);
  g.unlockUpTo(9);
  assert.equal(g.state.unlocked, 5);
  assert.equal(g.loadUnlocked(), 5);
  window.localStorage.setItem('capyDuKy.unlocked', '-3');
  assert.equal(g.loadUnlocked(), 1);
  assert.equal(g.loadXu(), 30); // first visit gift
  g.addXu(7);
  assert.equal(g.loadXu(), 7);
  g.addXu(-50);
  assert.equal(g.state.xu, 0);
});

test('mixin refuses a method defined twice', () => {
  class A { f() {} }
  assert.throws(() => mixin(A, class { f() {} }), /A\.f is defined twice/);
});

test('hashPw and cloudPath (account code in its own vm browser)', async () => {
  const g = gameAccounts(browser('http://127.0.0.1:9'));
  const sha = (s) => createHash('sha256').update(s).digest('hex');
  assert.equal(await g.hashPw('mochi', 'pw1'), sha('capyDuKy|mochi|pw1'));
  assert.notEqual(await g.hashPw('mochi', 'pw1'), await g.hashPw('bong', 'pw1')); // salted by the name
  assert.equal(g.cloudPath('ab'), 'capyAccounts/a6162');
  assert.equal(g.cloudPath('Đậu'), 'capyAccounts/a' + Buffer.from('Đậu').toString('hex'));
  assert.equal(g.cloudPath('x'.repeat(200)).length, 'capyAccounts/a'.length + 180);
});
