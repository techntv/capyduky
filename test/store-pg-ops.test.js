// The three store modes give the same answers, and the sync tools catch and fix every kind of drift (real Postgres via PGlite).
import { test, beforeAll, afterAll, vi } from 'vitest';
import assert from 'node:assert/strict';
import { memoryStore, neonStore, ensureTables, MIGRATION } from '../lib/store.js';
import { copy, check, repair, compareReads, stress, guardedInsert } from '../lib/db-sync.js';
import { COLL_NAMES } from '../lib/tables.js';
import { pgSql } from './_pglite.js';

const TABLES = 'docs, accounts, shops, gifts, studio_games, studio_comments';
const opts = (sql, mode, extra = {}) => ({ mode, sql, preview: false, log: () => { throw new Error('unexpected shadow-skip'); }, ...extra });
async function freshDb() {
  const sql = await pgSql();
  for (const s of MIGRATION.split(';').map((x) => x.trim()).filter(Boolean)) await sql.query(s);
  await ensureTables(sql);
  return sql;
}
let A, B; // A: shadow store (reads docs), B: tables store
beforeAll(async () => { A = await freshDb(); B = await freshDb(); });
afterAll(async () => { await A.close(); await B.close(); });

const rng = (seed) => () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let x = Math.imul(seed ^ (seed >>> 15), 1 | seed); x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x; return ((x ^ (x >>> 14)) >>> 0) / 4294967296; };
const pick = (r, a) => a[Math.floor(r() * a.length)];
// to/gid hold only scalars: the memory store compares String(value), which matches data->>'f' for scalars only
const KEY_VALS = ['a', 'b', 1, null, true, 7.5];
const ANY_VALS = ['a', 'x'.repeat(600), 3, 2 ** 53, 1.25, null, false, [1, 'a'], { k: [null] }, 100, 1000, 50];
const FIELDS = ['to', 'gid', 'name', 'h', 'data', 'savedAt', 'n', 'reb', 'owned', 'total', 'from', 'fn', 'amt', 'mode', 'cells', 'aid', 'an', 'plays', 'likes', 'id', 'text', 'extra', 'zz'];
function genDoc(r) {
  const d = {};
  for (const f of FIELDS) if (r() < 0.3) d[f] = pick(r, f === 'to' || f === 'gid' ? KEY_VALS : ANY_VALS);
  const tk = r(); if (tk < 0.5) d.t = 1 + Math.floor(r() * 4); else if (tk < 0.6) d.t = 'soon'; // small ints: many t ties
  return d;
}
function genOp(r) {
  const coll = pick(r, COLL_NAMES); const id = 'i' + Math.floor(r() * 5); const k = r();
  if (k < 0.3) return ['set', coll, id, genDoc(r)];
  if (k < 0.55) return ['update', coll, id, genDoc(r)];
  if (k < 0.65) return ['delete', coll, id];
  if (k < 0.8) return ['get', coll, id];
  const q = {};
  if (r() < 0.5) q.where = [pick(r, ['to', 'gid']), pick(r, ['a', 'b', '1'])];
  if (r() < 0.7) q.orderBy = pick(r, ['asc', 'desc']);
  if (r() < 0.5) q.limit = 1 + Math.floor(r() * 3);
  return ['query', coll, q];
}

test('300 random op sequences: memory, docs (shadow) and tables answer alike, and both copies stay equal', async () => {
  let clock = 1000;
  const now = vi.spyOn(Date, 'now').mockImplementation(() => clock);
  try {
    for (let s = 0; s < 300; s++) {
      await A.query(`truncate ${TABLES}`); await B.query(`truncate ${TABLES}`);
      const stores = [memoryStore(), neonStore(null, opts(A, 'shadow')), neonStore(null, opts(B, 'tables'))];
      const r = rng(s + 1);
      for (let i = 0; i < 15; i++) {
        const [op, ...args] = genOp(r); clock += 10; // same Date.now() for every store within one op
        const ans = [];
        for (const st of stores) ans.push(await st[op](...structuredClone(args)));
        assert.deepStrictEqual(ans[1], ans[0], `seq ${s} op ${i} ${op} ${JSON.stringify(args)}: docs vs memory`);
        assert.deepStrictEqual(ans[2], ans[0], `seq ${s} op ${i} ${op} ${JSON.stringify(args)}: tables vs memory`);
      }
      const rep = await check(A);
      assert.ok(rep.ok, `seq ${s}: shadow copies differ ${JSON.stringify(rep.colls)}`);
    }
  } finally { now.mockRestore(); }
}, 240000);

test('check finds a row missing on either side and a changed row; repair --from docs fixes all three', async () => {
  const sql = await freshDb();
  const st = neonStore(null, opts(sql, 'shadow'));
  for (const id of ['a', 'b', 'c']) await st.set('tyShops', id, { n: id, total: 1, t: 5 });
  await sql.query("delete from shops where id = 'a'");
  await sql.query("update shops set total = 99 where id = 'b'");
  await sql.query("insert into shops (id, t, created_t, t_in_data) values ('ghost', 1, 1, true)");
  const rep = await check(sql);
  assert.equal(rep.ok, false);
  assert.deepEqual([rep.colls.tyShops.missingInTable, rep.colls.tyShops.different, rep.colls.tyShops.missingInDocs], [['a'], ['b'], ['ghost']]);
  const fixed = await repair(sql, 'docs');
  assert.equal(fixed.fixed, 3);
  assert.ok(fixed.after.ok);
  assert.equal((await sql.query("select count(*)::int as n from shops where id = 'ghost'"))[0].n, 0);
  await assert.rejects(repair(sql, 'sideways'), /--from docs or --from tables/);
  await sql.close();
});

test('repair --from tables makes docs match the tables (after the switch)', async () => {
  const sql = await freshDb();
  const st = neonStore(null, opts(sql, 'tables'));
  await st.set('stGames', 'g', { name: 'G', likes: 1, t: 2 });
  await sql.query("update docs set data = '{\"name\":\"old\"}' where id = 'g'");
  await sql.query("insert into docs values ('stGames', 'stale', '{}', 1)");
  const fixed = await repair(sql, 'tables');
  assert.ok(fixed.after.ok);
  assert.deepEqual(await neonStore(null, opts(sql, 'docs')).get('stGames', 'g'), { name: 'G', likes: 1, t: 2 });
  await sql.close();
});

test('copy fills the tables from docs, is safe to repeat, and skips a row that changed after it was read', async () => {
  const sql = await freshDb();
  const docs = neonStore(null, opts(sql, 'docs'));
  await docs.set('tyGifts', 'g1', { to: 'p', amt: 100, t: 1 });
  await docs.set('stComments', 'c1', { gid: 'nope', text: 'hi', t: 2 });
  assert.equal((await check(sql)).ok, false);
  await copy(sql); await copy(sql);
  const rep = await check(sql);
  assert.ok(rep.ok);
  assert.deepEqual(rep.orphanComments, ['c1']);
  // a stale read: the row changes between reading it and the guarded insert
  await docs.set('tyShops', 's', { n: 'v1', t: 1 });
  const [stale] = await sql.query("select id, data, t from docs where coll = 'tyShops' and id = 's'");
  await docs.set('tyShops', 's', { n: 'v2', t: 2 });
  const g = guardedInsert('tyShops', { id: 's', data: stale.data, t: Number(stale.t) });
  await sql.query(g.text, g.params);
  assert.equal((await sql.query("select count(*)::int as n from shops where id = 's'"))[0].n, 0);
  await sql.close();
});

test('shadow: if the table half fails, the save still lands in docs and is logged', async () => {
  const sql = await freshDb(); const logs = [];
  const broken = { ...sql, query: (text, p) => (text.startsWith('with d as') ? Promise.reject(new Error('boom')) : sql.query(text, p)) };
  const st = neonStore(null, opts(broken, 'shadow', { log: (m) => logs.push(m) }));
  await st.set('tyShops', 'x', { n: 'kept', t: 1 });
  assert.deepEqual(await st.get('tyShops', 'x'), { n: 'kept', t: 1 });
  assert.match(logs[0], /^shadow-skip tyShops\/x boom/);
  assert.deepEqual((await check(sql)).colls.tyShops.missingInTable, ['x']); // repair picks it up later
  await sql.close();
});

test('preview guard: shadow/tables refuse before any DDL unless db_guard has the redesign-test row', async () => {
  const sql = await pgSql();
  for (const mode of ['shadow', 'tables']) {
    const st = neonStore(null, opts(sql, mode, { preview: true }));
    await assert.rejects(st.get('tyShops', 'a'), /preview guard/);
    await assert.rejects(st.set('tyShops', 'a', {}), /preview guard/);
  }
  assert.deepEqual(await sql.query("select to_regclass('docs') as d, to_regclass('shops') as s"), [{ d: null, s: null }]);
  await sql.query('create table db_guard (name text primary key)');
  await sql.query("insert into db_guard values ('redesign-test')");
  const st = neonStore(null, opts(sql, 'shadow', { preview: true }));
  await st.set('tyShops', 'a', { n: 'ok', t: 1 });
  assert.deepEqual(await st.get('tyShops', 'a'), { n: 'ok', t: 1 });
  assert.deepEqual((await stress(sql)).missing, []);
  await sql.close();
});

test('stress refuses off the test branch', async () => {
  const sql = await freshDb();
  await assert.rejects(stress(sql), /redesign-test branch/);
  await sql.close();
});

test('a tables-mode write reads back the same through docs mode (rollback), and compare-reads agrees', async () => {
  const sql = await freshDb();
  const tables = neonStore(null, opts(sql, 'tables'));
  const doc = { gid: 'g1', n: 'Capy', id: 'p1', text: 'hi', t: 7, odd: [1] };
  await tables.set('stComments', 'c', doc);
  await tables.update('stGames', 'g1', { likes: 2 });
  await tables.set('tyGifts', 'x', { to: 'p1', amt: 1000, t: 3 });
  await tables.set('tyShops', 's', { n: 'S', total: 5, t: 9 });
  assert.deepEqual(await neonStore(null, opts(sql, 'docs')).get('stComments', 'c'), doc);
  assert.ok((await compareReads(sql)).ok);
  await sql.query("update shops set total = 6 where id = 's'");
  assert.deepEqual((await compareReads(sql)).diffs.map((d) => d.coll), ['tyShops', 'tyShops']);
  await sql.close();
});

test('tables DDL is a no-op when run again or concurrently; the database refuses a bad amount and a long comment', async () => {
  const sql = await freshDb();
  await ensureTables(sql);
  await Promise.all([ensureTables(sql), ensureTables(sql)]);
  await assert.rejects(sql.db.query("insert into gifts (id, t, created_t, t_in_data, amount) values ('g', 1, 1, false, 50)"), /check constraint/);
  await assert.rejects(sql.db.query('insert into studio_comments (id, t, created_t, t_in_data, text) values ($1, 1, 1, false, $2)', ['c', 'x'.repeat(501)]), /check constraint/);
  await sql.query('insert into studio_comments (id, t, created_t, t_in_data, text) values ($1, 1, 1, false, $2)', ['c', 'x'.repeat(500)]);
  assert.deepEqual(await sql.query('select updated_at is not null as ok from studio_comments_v'), [{ ok: true }]);
  // t comes from the client unchecked: a far-out value must read as null, not break the view
  await sql.query("insert into shops (id, t, created_t, t_in_data) values ('a', -1000000000000000, 9000000000000000, true), ('b', -210866803200000, 0, true)");
  assert.deepEqual(await sql.query('select id, updated_at is null as u, created_at is null as c from shops_v order by id'), [{ id: 'a', u: true, c: true }, { id: 'b', u: false, c: false }]);
  await sql.close();
});
