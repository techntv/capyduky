// Every browser request is checked here before it touches the store.
export const COLLS = new Set(['capyAccounts', 'tyShops', 'tyGifts', 'stGames', 'stComments']);
export const GIFT_AMTS = new Set([100, 1000, 2000]);
const OPS = new Set(['get', 'set', 'update', 'delete', 'add', 'query']);
const MAX_BYTES = 64 * 1024;

export class Bad extends Error { constructor(msg, status = 400) { super(msg); this.status = status; } }

const isObj = (v) => v && typeof v === 'object' && !Array.isArray(v);

// returns { op, coll, id, data, query } normalized, or throws Bad
export function checkDb(body) {
  if (!isObj(body) || !OPS.has(body.op)) throw new Bad('bad op');
  const { op } = body;
  let coll = body.coll, id;
  if (typeof body.path === 'string') [coll, id] = body.path.split('/');
  if (!COLLS.has(coll)) throw new Bad('bad collection');
  // the game only deletes gifts it received, and never lists accounts
  if (op === 'delete' && coll !== 'tyGifts') throw new Bad('not allowed', 403);
  if (op === 'query' && coll === 'capyAccounts') throw new Bad('not allowed', 403);
  if (op !== 'add' && op !== 'query' && (typeof id !== 'string' || !id || id.length > 200)) throw new Bad('bad id');
  let data;
  if (op === 'set' || op === 'update' || op === 'add') {
    if (!isObj(body.data)) throw new Bad('bad data');
    if (JSON.stringify(body.data).length > MAX_BYTES) throw new Bad('too big', 413);
    data = body.data;
  }
  if (coll === 'tyGifts') {
    // the game only adds gifts and deletes them once received
    if (op === 'set' || op === 'update') throw new Bad('gifts are add-only');
    if (op === 'add' && (!GIFT_AMTS.has(data.amt) || typeof data.to !== 'string' || data.to.length > 200)) throw new Bad('bad gift');
  }
  if (coll === 'stComments' && data && (typeof data.text !== 'string' || data.text.length > 500)) throw new Bad('bad comment');
  let query;
  if (op === 'query') {
    const q = isObj(body.query) ? body.query : {};
    query = {};
    if (q.where) {
      if (!Array.isArray(q.where) || !['to', 'gid'].includes(q.where[0]) || typeof q.where[1] !== 'string') throw new Bad('bad where');
      query.where = [q.where[0], q.where[1]];
    }
    if (q.orderBy) { if (!['asc', 'desc'].includes(q.orderBy)) throw new Bad('bad orderBy'); query.orderBy = q.orderBy; }
    if (q.limit != null) { if (!Number.isInteger(q.limit) || q.limit < 1 || q.limit > 300) throw new Bad('bad limit'); query.limit = q.limit; }
  }
  return { op, coll, id, data, query };
}
