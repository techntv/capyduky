import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createRooms } from '../lib/rooms.js';
import { memoryBus } from '../lib/bus.js';

const flush = () => new Promise((r) => setImmediate(r));
function setup() {
  let t = 1000;
  const bus = memoryBus(), pubs = [];
  const orig = bus.publish; bus.publish = (ch, m) => { if (ch.startsWith('room:')) pubs.push(m); return orig(ch, m); };
  const mk = (inst) => createRooms({ bus, inst, now: () => t });
  const client = (id) => { const c = { id, last: null, send: (m) => { c.last = m; } }; return c; };
  const ids = (c) => c.last.peers.map((p) => p.peer).sort();
  return { bus, pubs, mk, client, ids, adv: (ms) => { t += ms; } };
}

test('same-instance players see each other, a rejoin replaces, no publish when alone', async () => {
  const { pubs, mk, client, ids, adv } = setup();
  const R = mk('A'), a = client('a'), b = client('b');
  R.join('land1', a); R.join('land1', b); await flush();
  assert.deepEqual(ids(a), ['a', 'b']);
  R.presence('land1', 'b', { x: 1 });
  assert.deepEqual(a.last.peers.find((p) => p.peer === 'b').presence, { x: 1 });
  R.join('land1', client('b')); // same clientId after a reconnect
  assert.deepEqual(ids(a), ['a', 'b']);
  for (let i = 0; i < 20; i++) { adv(500); R.tick(); await flush(); }
  assert.equal(pubs.length, 0);
});

test('a dropped socket stays visible for the grace period, then goes', async () => {
  const { mk, client, ids, adv } = setup();
  const R = mk('A'), a = client('a'), b = client('b');
  R.join('r', a); R.join('r', b); R.drop('b');
  adv(9000); R.tick(); assert.deepEqual(ids(a), ['a', 'b']);
  R.join('r', client('b')); adv(2000); R.tick(); assert.deepEqual(ids(a), ['a', 'b']); // came back in time
  R.drop('b'); adv(10001); R.tick(); assert.deepEqual(ids(a), ['a']);
});

test('two server copies see each other through the bus, and drop a silent copy', async () => {
  const { pubs, mk, client, ids, adv } = setup();
  const A = mk('A'), B = mk('B'), a = client('a'), b = client('b');
  A.join('r', a); await flush(); B.join('r', b); await flush();
  adv(5000); A.tick(); B.tick(); await flush(); // membership reads
  adv(500); A.tick(); B.tick(); await flush();  // first frames
  assert.deepEqual(ids(a), ['a', 'b']); assert.deepEqual(ids(b), ['a', 'b']);
  const n = pubs.length;
  adv(1000); A.tick(); B.tick(); await flush();
  assert.equal(pubs.length, n, 'no frame without a change before the keepalive');
  B.presence('r', 'b', { x: 9 }); adv(500); B.tick(); await flush();
  assert.deepEqual(a.last.peers.find((p) => p.peer === 'b').presence, { x: 9 });
  B.leave('r', 'b'); adv(10000); A.tick(); await flush();
  assert.deepEqual(ids(a), ['a']);
});
