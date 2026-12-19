// db + login handlers, shared by Vercel functions (api/) and the local dev server.
import { randomUUID } from 'node:crypto';
import { Bad, checkDb } from './validate.js';
import { limiter } from './limit.js';

const writeOk = limiter(240, 60000); // per IP: the game saves ~21 times/min per player, so this leaves room for ~10 players behind one router
const loginOk = limiter(10, 60000);
const GIFTS_PER_MIN = 10;

// password hashes never leave the server
export const strip = (coll, data) => {
  if (coll !== 'capyAccounts' || !data) return data;
  const { h, ...rest } = data;
  return rest;
};

// An existing account can only be written by someone who sends its stored hash; the game's autosave always does (h: a[id].h).
async function checkAccountWrite(store, id, data) {
  const old = await store.get('capyAccounts', id);
  if (old?.h && data.h !== old.h) throw new Bad('wrong account key', 403);
}

export async function handleDb(body, { store, bus, ip }) {
  const { op, coll, id, data, query } = checkDb(body);
  // keyed by IP alone: the x-client header is chosen by the browser, so it could reset the count (Vercel sets the IP header itself)
  if (op !== 'get' && op !== 'query' && !writeOk(ip)) throw new Bad('too many writes', 429);
  if (coll === 'capyAccounts' && (op === 'set' || op === 'update')) await checkAccountWrite(store, id, data);
  switch (op) {
    case 'get': {
      const d = await store.get(coll, id);
      return { exists: !!d, id, data: d ? strip(coll, d) : null };
    }
    case 'query': {
      const rows = await store.query(coll, query);
      return { docs: rows.map((r) => ({ id: r.id, data: strip(coll, r.data) })) };
    }
    case 'set':
      await store.set(coll, id, data);
      return {};
    case 'update':
      await store.update(coll, id, data);
      return {};
    case 'delete':
      await store.delete(coll, id);
      return {};
    case 'add': {
      if (coll === 'tyGifts' && (await bus.incr('giftrate:' + ip, 60)) > GIFTS_PER_MIN) throw new Bad('too many gifts', 429);
      const nid = randomUUID().replace(/-/g, '').slice(0, 20);
      await store.set(coll, nid, data);
      if (coll === 'tyGifts') await bus.publish('gift:' + data.to, { id: nid, data });
      return { id: nid };
    }
  }
}

// POST { path: 'capyAccounts/<id>', h, hRaw } -> { ok, matched?, rec? } (rec without h)
export async function handleLogin(body, { store, ip }) {
  const path = body && body.path;
  if (typeof path !== 'string' || !path.startsWith('capyAccounts/') || path.length > 220) throw new Bad('bad path');
  for (const k of ['h', 'hRaw']) if (typeof body[k] !== 'string' || body[k].length > 128) throw new Bad('bad hash');
  if (!loginOk(ip + '|' + path)) throw new Bad('too many tries', 429);
  const rec = await store.get('capyAccounts', path.slice('capyAccounts/'.length));
  const matched = rec && rec.h ? (rec.h === body.h ? 'h' : rec.h === body.hRaw ? 'hRaw' : null) : null;
  return matched ? { ok: true, matched, rec: strip('capyAccounts', rec) } : { ok: false };
}
