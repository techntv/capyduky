// Runs the game's real account code (pulled from src/game/Component.js) + the real shim against the dev server.
import { test, beforeAll as before, afterAll as after } from 'vitest';
import assert from 'node:assert/strict';
import { startDev } from '../dev/server.mjs';
import { memoryStore } from '../lib/store.js';
import { memoryBus } from '../lib/bus.js';
import { browser, gameAccounts, until } from './_browser.js';

let dev, origin;
const store = memoryStore();
before(async () => { dev = await startDev({ store, bus: memoryBus() }); origin = 'http://localhost:' + dev.port; });
after(() => dev.close());

async function auth(win, mode, name, pw) {
  const g = gameAccounts(win);
  g.state.authMode = mode; g.authName = name; g.authPw = pw;
  await g.doAuth();
  return g;
}
const serverRec = async (g, name) => store.get('capyAccounts', g.cloudPath(name.toLowerCase()).split('/')[1]);

test('create, then log in from another browser and keep saving: the hash survives', async () => {
  const a = browser(origin, { speed: 1 });
  const ga = await auth(a, 'create', 'Capy Ana', 'pass1234');
  assert.equal(ga.state.screen, 'lang');
  await until(async () => (await serverRec(ga, 'Capy Ana'))?.h);
  const h = (await serverRec(ga, 'Capy Ana')).h;

  const b = browser(origin, { speed: 1 });
  const gb = await auth(b, '', 'Capy Ana', 'pass1234');
  assert.equal(gb.state.screen, 'lang', gb.msgs.join(' | '));
  assert.equal(gb.loadAccounts()['capy ana'].h, h, 'local copy keeps the real hash');
  for (let i = 1; i <= 3; i++) {
    b.localStorage.setItem('capyDuKy.xu', String(i * 10));
    gb.saveAccount(true);
    await until(async () => (await serverRec(gb, 'Capy Ana')).data['capyDuKy.xu'] === String(i * 10));
    assert.equal((await serverRec(gb, 'Capy Ana')).h, h, 'autosave ' + i + ' kept the hash');
  }

  const c = browser(origin, { speed: 1 });
  const gc = await auth(c, '', 'Capy Ana', 'pass1234');
  assert.equal(gc.state.screen, 'lang', 'still able to log in after saves');
  assert.equal(gc.loadAccounts()['capy ana'].data['capyDuKy.xu'], '30', 'got the newest save');
});

test('name taken and wrong password', async () => {
  const a = browser(origin, { speed: 1 });
  await auth(a, 'create', 'Capy Bo', 'pass1234');
  await until(async () => (await store.get('capyAccounts', gameAccounts(a).cloudPath('capy bo').split('/')[1])));
  const dup = await auth(browser(origin, { speed: 1 }), 'create', 'Capy Bo', 'other1234');
  assert.match(dup.msgs.join(), /name is taken/);
  const wrong = await auth(browser(origin, { speed: 1 }), '', 'Capy Bo', 'nope1234');
  assert.match(wrong.msgs.join(), /Wrong password/);
  assert.notEqual(wrong.state.screen, 'lang');
});

test('server unreachable during login: offline login, local save untouched', async () => {
  const a = browser(origin, { speed: 1 });
  const ga = await auth(a, 'create', 'Capy Cu', 'pass1234');
  a.localStorage.setItem('capyDuKy.xu', '77'); ga.saveAccount(true);
  const localBefore = JSON.stringify(ga.loadAccounts()['capy cu'].data);
  const failLogin = (url, init) => (String(url).endsWith('/api/login') ? Promise.reject(new TypeError('network down')) : fetch(url, init));
  // same browser storage, fresh page whose login call fails
  const b = browser(origin, { speed: 1, fetchImpl: failLogin });
  b.localStorage = a.localStorage;
  const gb = await auth(b, '', 'Capy Cu', 'pass1234');
  assert.equal(gb.state.screen, 'lang', gb.msgs.join(' | '));
  assert.equal(JSON.stringify(gb.loadAccounts()['capy cu'].data), localBefore);
  assert.ok(gb.loadAccounts()['capy cu'].h);
});
