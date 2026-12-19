import { test } from 'node:test';
import assert from 'node:assert/strict';
import { memoryStore } from '../lib/store.js';
import { memoryBus } from '../lib/bus.js';
import { handleDb, handleLogin } from '../lib/api.js';
import { limiter } from '../lib/limit.js';

const ctx = (over = {}) => ({ store: memoryStore(), bus: memoryBus(), ip: '1.1.1.' + Math.random(), key: 'k' + Math.random(), ...over });
const rejects = (p, status) => assert.rejects(p, (e) => e.status === status);

test('doc get/set/update/delete', async () => {
  const c = ctx();
  assert.deepEqual(await handleDb({ op: 'get', path: 'tyShops/a' }, c), { exists: false, id: 'a', data: null });
  await handleDb({ op: 'set', path: 'tyShops/a', data: { n: 1, t: 5 } }, c);
  await handleDb({ op: 'update', path: 'tyShops/a', data: { likes: 2 } }, c);
  assert.deepEqual((await handleDb({ op: 'get', path: 'tyShops/a' }, c)).data, { n: 1, t: 5, likes: 2 });
  await handleDb({ op: 'delete', path: 'tyGifts/a' }, c); // the only delete the game does
  await rejects(handleDb({ op: 'delete', path: 'tyShops/a' }, c), 403);
});

test('query: where ==, orderBy t desc, limit (the shapes the game uses)', async () => {
  const c = ctx();
  for (const [g, t] of [['x', 1], ['y', 2], ['x', 3], ['x', 4]]) await handleDb({ op: 'add', coll: 'stComments', data: { gid: g, text: 'hi', t } }, c);
  const { docs } = await handleDb({ op: 'query', coll: 'stComments', query: { where: ['gid', 'x'], orderBy: 'desc', limit: 2 } }, c);
  assert.deepEqual(docs.map((d) => d.data.t), [4, 3]);
  assert.equal((await handleDb({ op: 'query', coll: 'stComments', query: {} }, c)).docs.length, 4);
});

test('account hash never leaves the server, and saves carrying it go through', async () => {
  const c = ctx();
  await handleDb({ op: 'set', path: 'capyAccounts/abc', data: { name: 'A', h: 'H1', data: {}, savedAt: 1 } }, c);
  const got = await handleDb({ op: 'get', path: 'capyAccounts/abc' }, c);
  assert.equal(got.exists, true); assert.equal('h' in got.data, false);
  await handleDb({ op: 'set', path: 'capyAccounts/abc', data: { name: 'A', h: 'H1', data: { x: 1 }, savedAt: 2 } }, c); // the game's autosave shape
  await handleDb({ op: 'update', path: 'capyAccounts/abc', data: { h: 'H1', savedAt: 3 } }, c);
  assert.equal((await c.store.get('capyAccounts', 'abc')).h, 'H1');
  assert.deepEqual(await handleLogin({ path: 'capyAccounts/abc', h: 'nope', hRaw: 'H1' }, c), { ok: true, matched: 'hRaw', rec: { name: 'A', data: { x: 1 }, savedAt: 3 } });
  assert.deepEqual(await handleLogin({ path: 'capyAccounts/abc', h: 'bad', hRaw: 'bad' }, c), { ok: false });
  assert.deepEqual(await handleLogin({ path: 'capyAccounts/none', h: 'H1', hRaw: 'H1' }, c), { ok: false });
});

test('audit: no account takeover, no deletes beyond gifts, no account listing', async () => {
  const c = ctx(), path = 'capyAccounts/avictim';
  await handleDb({ op: 'set', path, data: { name: 'Victim', h: 'REAL', data: { xu: '5000' } } }, c);
  // overwrite the hash, wipe the save, or patch the hash: all refused
  await rejects(handleDb({ op: 'set', path, data: { name: 'Victim', h: 'ATTACKER', data: {} } }, c), 403);
  await rejects(handleDb({ op: 'set', path, data: { name: 'Victim', data: {} } }, c), 403);
  await rejects(handleDb({ op: 'update', path, data: { h: 'ATTACKER' } }, c), 403);
  await rejects(handleDb({ op: 'update', path, data: { data: {} } }, c), 403);
  assert.equal((await handleLogin({ path, h: 'ATTACKER', hRaw: 'ATTACKER' }, c)).ok, false);
  assert.deepEqual((await handleLogin({ path, h: 'REAL', hRaw: 'x' }, c)).rec.data, { xu: '5000' });
  for (const p of [path, 'tyShops/s', 'stGames/g', 'stComments/c']) await rejects(handleDb({ op: 'delete', path: p }, c), 403);
  await rejects(handleDb({ op: 'query', coll: 'capyAccounts', query: {} }, c), 403);
  // a brand-new account can still be created with any hash
  await handleDb({ op: 'set', path: 'capyAccounts/anew', data: { name: 'New', h: 'N1', data: {} } }, c);
  assert.equal((await c.store.get('capyAccounts', 'anew')).h, 'N1');
});

test('gifts: whitelisted amounts, add-only, pushed to the receiver', async () => {
  const c = ctx(); const got = [];
  c.bus.subscribe('gift:bob', (m) => got.push(m));
  const { id } = await handleDb({ op: 'add', coll: 'tyGifts', data: { to: 'bob', from: 'al', amt: 1000, t: 1 } }, c);
  assert.equal(got.length, 1); assert.equal(got[0].id, id);
  await rejects(handleDb({ op: 'add', coll: 'tyGifts', data: { to: 'bob', amt: 999999 } }, c), 400);
  await rejects(handleDb({ op: 'set', path: 'tyGifts/x', data: { to: 'bob', amt: 100 } }, c), 400);
  await handleDb({ op: 'delete', path: 'tyGifts/' + id }, c);
  assert.equal(got.length, 1); // deletes publish nothing
});

test('validation rejects bad input', async () => {
  const c = ctx();
  await rejects(handleDb({ op: 'drop', path: 'tyShops/a' }, c), 400);
  await rejects(handleDb({ op: 'get', path: 'secrets/a' }, c), 400);
  await rejects(handleDb({ op: 'get', path: 'tyShops/' + 'x'.repeat(201) }, c), 400);
  await rejects(handleDb({ op: 'set', path: 'tyShops/a', data: { big: 'x'.repeat(70000) } }, c), 413);
  await rejects(handleDb({ op: 'add', coll: 'stComments', data: { text: 'x'.repeat(501) } }, c), 400);
  await rejects(handleDb({ op: 'query', coll: 'tyShops', query: { where: ['h', 'x'] } }, c), 400);
  await rejects(handleDb({ op: 'query', coll: 'tyShops', query: { limit: 5000 } }, c), 400);
  await rejects(handleLogin({ path: 'tyShops/a', h: 'x', hRaw: 'x' }, c), 400);
});

test('rate limits trip: writes, gifts, logins', async () => {
  const c = ctx(); // per IP: changing the x-client header no longer resets the count
  for (let i = 0; i < 240; i++) await handleDb({ op: 'set', path: 'tyShops/a', data: { i } }, { ...c, key: 'rotating' + i });
  await rejects(handleDb({ op: 'set', path: 'tyShops/a', data: {} }, { ...c, key: 'fresh' }), 429);
  const g = ctx();
  for (let i = 0; i < 10; i++) await handleDb({ op: 'add', coll: 'tyGifts', data: { to: 'b', amt: 100 } }, { ...g, key: 'g' + i });
  await rejects(handleDb({ op: 'add', coll: 'tyGifts', data: { to: 'b', amt: 100 } }, { ...g, key: 'gx' }), 429);
  const l = ctx();
  for (let i = 0; i < 10; i++) await handleLogin({ path: 'capyAccounts/z', h: 'a', hRaw: 'a' }, l);
  await rejects(handleLogin({ path: 'capyAccounts/z', h: 'a', hRaw: 'a' }, l), 429);
  const lim = limiter(2, 1000);
  assert.deepEqual([lim('k', 0), lim('k', 1), lim('k', 2), lim('k', 1001)], [true, true, false, true]);
});
