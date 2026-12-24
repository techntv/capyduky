// Every request shape the game sends plus every edge case and audit attack, run over real HTTP against a dev server.
// scripts/record-golden.mjs records the answers once (before the Express change); test/api-golden.test.js compares.
import { startDev } from '../dev/server.mjs';
import { memoryStore } from '../lib/store.js';
import { memoryBus } from '../lib/bus.js';

const J = 'application/json';
// groups run on a fresh server each, so rate-limit counters and data never leak between them
export const GROUPS = {
  docs: [
    ['get missing doc', 'POST', '/api/db', J, { op: 'get', path: 'tyShops/none' }],
    ['set shop', 'POST', '/api/db', J, { op: 'set', path: 'tyShops/s1', data: { name: 'shop', t: 3 } }],
    ['get shop', 'POST', '/api/db', J, { op: 'get', path: 'tyShops/s1' }],
    ['update game stats', 'POST', '/api/db', J, { op: 'update', path: 'stGames/g1', data: { likes: 2 } }],
    ['add comment', 'POST', '/api/db', J, { op: 'add', coll: 'stComments', data: { gid: 'g1', text: 'hi', t: 1 } }],
    ['query comments', 'POST', '/api/db', J, { op: 'query', coll: 'stComments', query: { where: ['gid', 'g1'], orderBy: 'desc', limit: 200 } }],
    ['query shops', 'POST', '/api/db', J, { op: 'query', coll: 'tyShops', query: { orderBy: 'desc', limit: 300 } }],
    ['add gift', 'POST', '/api/db', J, { op: 'add', coll: 'tyGifts', data: { to: 'bob', from: 'al', amt: 1000, t: 1 } }],
    ['bad gift amount', 'POST', '/api/db', J, { op: 'add', coll: 'tyGifts', data: { to: 'bob', amt: 999999 } }],
    ['gift set refused', 'POST', '/api/db', J, { op: 'set', path: 'tyGifts/x', data: { to: 'bob', amt: 100 } }],
    ['delete gift', 'POST', '/api/db', J, { op: 'delete', path: 'tyGifts/none' }],
    ['bad op', 'POST', '/api/db', J, { op: 'drop', path: 'tyShops/a' }],
    ['bad collection', 'POST', '/api/db', J, { op: 'get', path: 'secrets/a' }],
    ['comment too long', 'POST', '/api/db', J, { op: 'add', coll: 'stComments', data: { text: 'x'.repeat(501) } }],
    ['bad where', 'POST', '/api/db', J, { op: 'query', coll: 'tyShops', query: { where: ['h', 'x'] } }],
  ],
  accounts: [
    ['create account', 'POST', '/api/db', J, { op: 'set', path: 'capyAccounts/avictim', data: { name: 'Victim', h: 'REAL', data: { xu: '5' }, savedAt: 1 } }],
    ['get account (no hash)', 'POST', '/api/db', J, { op: 'get', path: 'capyAccounts/avictim' }],
    ['autosave with hash', 'POST', '/api/db', J, { op: 'set', path: 'capyAccounts/avictim', data: { name: 'Victim', h: 'REAL', data: { xu: '6' }, savedAt: 2 } }],
    ['takeover set', 'POST', '/api/db', J, { op: 'set', path: 'capyAccounts/avictim', data: { name: 'Victim', h: 'EVIL', data: {} } }],
    ['takeover update', 'POST', '/api/db', J, { op: 'update', path: 'capyAccounts/avictim', data: { h: 'EVIL' } }],
    ['delete account', 'POST', '/api/db', J, { op: 'delete', path: 'capyAccounts/avictim' }],
    ['delete shop', 'POST', '/api/db', J, { op: 'delete', path: 'tyShops/s1' }],
    ['list accounts', 'POST', '/api/db', J, { op: 'query', coll: 'capyAccounts', query: {} }],
    ['login right', 'POST', '/api/login', J, { path: 'capyAccounts/avictim', h: 'REAL', hRaw: 'x' }],
    ['login wrong', 'POST', '/api/login', J, { path: 'capyAccounts/avictim', h: 'no', hRaw: 'no' }],
    ['login bad path', 'POST', '/api/login', J, { path: 'tyShops/a', h: 'x', hRaw: 'x' }],
  ],
  bodies: [
    ['bad json', 'POST', '/api/db', J, '{"op":'],
    ['too big', 'POST', '/api/db', J, JSON.stringify({ op: 'set', path: 'tyShops/a', data: { big: 'x'.repeat(90000) } })],
    ['data over 64KB', 'POST', '/api/db', J, { op: 'set', path: 'tyShops/a', data: { big: 'x'.repeat(70000) } }],
    ['empty body', 'POST', '/api/db', J, ''],
    ['text/plain body', 'POST', '/api/db', 'text/plain', JSON.stringify({ op: 'get', path: 'tyShops/a' })],
    ['scalar json', 'POST', '/api/db', J, '42'],
    ['GET db', 'GET', '/api/db', null, null],
    ['GET login', 'GET', '/api/login', null, null],
    ['login empty body', 'POST', '/api/login', J, ''],
  ],
  loginLimit: [['11 logins', 'FLOOD', '/api/login', J, { path: 'capyAccounts/z', h: 'a', hRaw: 'a' }, 11]],
  giftLimit: [['11 gifts', 'FLOOD', '/api/db', J, { op: 'add', coll: 'tyGifts', data: { to: 'b', amt: 100 } }, 11]],
  // last: the write limiter lives in the process (lib/api.js), so a flood would leak into later groups
  writeFlood: [['241 writes', 'FLOOD', '/api/db', J, { op: 'set', path: 'tyShops/f', data: {} }, 241]],
};

const norm = (s) => s.replace(/"id":"[0-9a-f]{20}"/g, '"id":"<id>"');

async function send(base, method, path, type, body) {
  const r = await fetch(base + path, { method, headers: type ? { 'content-type': type, 'x-client': 'golden' } : {}, body: body == null ? undefined : typeof body === 'string' ? body : JSON.stringify(body) });
  return { status: r.status, body: norm(await r.text()), contentType: r.headers.get('content-type'), cacheControl: r.headers.get('cache-control') };
}

// default target: a real dev server over HTTP. makeTarget() can return another { send, close } (e.g. supertest).
export async function devTarget(store = memoryStore(), onClose = () => {}) {
  const dev = await startDev({ store, bus: memoryBus() });
  const base = 'http://localhost:' + dev.port;
  return { send: (...a) => send(base, ...a), close: async () => { await dev.close(); await onClose(); } };
}

export async function runAll(makeTarget = devTarget) {
  const out = {};
  for (const [group, cases] of Object.entries(GROUPS)) {
    const target = await makeTarget(); // fresh store and bus per group
    try {
      for (const [name, method, path, type, body, n] of cases) {
        if (method === 'FLOOD') { // only the last answer matters: the one past the limit
          let last; for (let i = 0; i < n; i++) last = await target.send('POST', path, type, body);
          out[`${group}: ${name}`] = last;
        } else out[`${group}: ${name}`] = await target.send(method, path, type, body);
      }
    } finally { await target.close(); }
  }
  return out;
}

export const normalize = norm;
