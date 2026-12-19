import { test, beforeAll as before, afterAll as after } from 'vitest';
import assert from 'node:assert/strict';
import { startDev } from '../dev/server.mjs';
import { memoryStore } from '../lib/store.js';
import { memoryBus } from '../lib/bus.js';
import { browser, until, wait } from './_browser.js';

let dev, origin;
const store = memoryStore(), bus = memoryBus();
before(async () => { dev = await startDev({ store, bus, tickMs: 50 }); origin = 'http://localhost:' + dev.port; });
after(() => dev.close());

const kickAll = () => dev.wss.clients.forEach((c) => c.terminate()); // what Vercel does every <=300 s
async function joinRoom(win, name) {
  const room = await win.claude.use('room');
  const r = await room.join(name);
  const seen = []; let closed = 0;
  r.onPeers((ch) => seen.push(ch.peers), () => { closed++; });
  return { r, seen, last: () => seen[seen.length - 1] || [], closed: () => closed };
}
const others = (peers) => peers.filter((p) => !p.isMe && !p.sameTab);

test('the shim stays out of the way when a real window.claude exists', async () => {
  const win = browser(origin);
  const real = win.claude;
  const vm = await import('node:vm');
  const { readFileSync } = await import('node:fs');
  vm.runInContext(readFileSync(new URL('../public/claude-shim.js', import.meta.url), 'utf8'), win);
  assert.equal(win.claude, real);
});

test('db through the shim: doc + collection shapes the game reads', async () => {
  const win = browser(origin), db = await win.claude.use('db');
  await db.doc('tyShops/me').set({ name: 'shop', t: 3 });
  const snap = await db.doc('tyShops/me').get();
  assert.equal(snap.exists, true); assert.equal(snap.data().name, 'shop'); assert.equal(snap.id, 'me');
  const ref = await db.collection('stComments').add({ gid: 'g1', text: 'yay', t: 1 });
  assert.ok(ref.id);
  const q = await db.collection('stComments').where('gid', '==', 'g1').limit(200).get();
  assert.equal(q.docs.length, 1); assert.equal(q.docs[0].data().text, 'yay');
  await assert.rejects(db.collection('tyGifts').add({ to: 'x', amt: 999999 }));
});

test('solo player after a reset: no self-ghost, same id rejoins', async () => {
  const win = browser(origin);
  const me = await joinRoom(win, 'land-solo');
  await me.r.presence({ x: 1 });
  await until(() => me.last().length === 1);
  const myId = me.last()[0].peer;
  kickAll();
  await wait(200);
  await until(() => me.last().length === 1);
  assert.equal(me.last()[0].peer, myId);
  assert.deepEqual(others(me.last()), []);
  assert.equal(me.closed(), 0);
});

test('other players do not see a remove/re-add while I reconnect', async () => {
  const a = await joinRoom(browser(origin), 'land-two'), b = await joinRoom(browser(origin), 'land-two');
  await until(() => others(a.last()).length === 1 && others(b.last()).length === 1);
  const before = b.seen.length;
  kickAll();
  await wait(300);
  assert.ok(b.seen.slice(before).every((peers) => peers.length === 2), 'B always saw 2 players');
  assert.equal(a.closed() + b.closed(), 0);
});

test('gift onSnapshot still delivers after a reconnect', async () => {
  const bob = browser(origin), al = browser(origin);
  const got = [];
  (await bob.claude.use('db')).collection('tyGifts').where('to', '==', 'bob-id').onSnapshot((s) => got.push(s.docs.map((d) => d.data().amt)));
  await until(() => got.length >= 1);
  kickAll(); await wait(200);
  await (await al.claude.use('db')).collection('tyGifts').add({ to: 'bob-id', from: 'al', amt: 2000, t: Date.now() });
  await until(() => got.some((amts) => amts.includes(2000)));
});

test('offline for >10 s: ghosts clear, onClose is never called', async () => {
  const solo = await startDev({ store: memoryStore(), bus: memoryBus() });
  const p = await joinRoom(browser('http://localhost:' + solo.port), 'land-off');
  await p.r.presence({ x: 1 });
  await until(() => p.last().length === 1);
  await solo.close();
  await until(() => p.seen.length > 1 && p.last().length === 0, 3000); // 10 s offline timer runs 20x faster here
  assert.equal(p.closed(), 0);
});
