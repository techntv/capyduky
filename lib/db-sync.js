// Moving and checking data between docs and the per-kind tables (run by scripts/db-sync.mjs, tested on PGlite).
// Every write here is guarded: it happens only if the source row still is exactly what was read.
import { isDeepStrictEqual as same } from 'node:util';
import { COLL_NAMES, tableOf, toDoc, tableSet } from './tables.js';
import { neonStore, ensureTables } from './store.js';

const PAGE = 500;
// account saves can be 64 KB each and copy/check carry two copies, so their pages stay small (one HTTP body each)
const pageOf = (coll) => (coll === 'capyAccounts' ? 50 : PAGE);

// docs row -> table row, only while that docs row is unchanged (for share: a delete can't slip in before commit)
const SOURCE_DOCS = (n) => `exists (select 1 from docs where coll = $${n} and id = $${n + 1} and data = $${n + 2}::jsonb and t = $${n + 3} for share)`;
export function guardedInsert(coll, { id, data, t, tRaw = t }, overwrite = false) {
  const set = tableSet(coll, id, data, t, 1); // reuse the write SQL; `from d` becomes the guard
  const n = set.params.length + 1;
  let text = set.text.replace(' from d ', ` where ${SOURCE_DOCS(n)} `);
  if (!overwrite) text = text.replace(/ on conflict .*$/, ' on conflict (id) do nothing');
  return { text, params: [...set.params, coll, id, JSON.stringify(data), tRaw] }; // tRaw: docs.t as read, exact past 2^53
}

async function* docsPages(sql, coll) {
  for (let last = ''; ;) {
    const rows = await sql.query('select id, data, t from docs where coll = $1 and id > $2 order by id limit $3', [coll, last, pageOf(coll)]);
    if (!rows.length) return;
    yield rows.map((r) => ({ id: r.id, data: r.data, t: Number(r.t), tRaw: r.t }));
    last = rows[rows.length - 1].id;
  }
}

// copy: fills in rows the tables lack; never overwrites, so it is safe while the shadow build is writing
export async function copy(sql, { log = () => {} } = {}) {
  await ensureTables(sql);
  const out = {};
  for (const coll of COLL_NAMES) {
    let n = 0;
    for await (const page of docsPages(sql, coll)) {
      await sql.transaction(page.map((r) => { const g = guardedInsert(coll, r); return sql.query(g.text, g.params); }));
      n += page.length;
    }
    out[coll] = n; log(`copy ${coll}: ${n} docs rows seen`);
  }
  return out;
}

// check (read-only): both sides compared by id, a page at a time; each page is one statement, and every write
// changes both copies in one statement, so a page never shows a write half done
export async function check(sql) {
  const report = { ok: true, colls: {} };
  for (const coll of COLL_NAMES) {
    const tb = tableOf(coll);
    const c = { docs: 0, table: 0, missingInTable: [], missingInDocs: [], different: [] };
    for (let last = ''; ;) {
      const rows = await sql.query(`select coalesce(d.id, x.id) as id, to_jsonb(d) as dj, to_jsonb(x) as xj
        from (select id, data, t from docs where coll = $1) d full join ${tb} x on x.id = d.id
        where coalesce(d.id, x.id) > $2 order by 1 limit $3`, [coll, last, pageOf(coll)]);
      if (!rows.length) break;
      for (const { id, dj, xj } of rows) {
        if (dj) c.docs++; if (xj) c.table++;
        if (!xj) c.missingInTable.push(id); else if (!dj) c.missingInDocs.push(id);
        else if (!same(toDoc(coll, xj), { id, data: dj.data, t: dj.t })) c.different.push(id);
      }
      last = rows[rows.length - 1].id;
    }
    if (c.missingInTable.length || c.missingInDocs.length || c.different.length) report.ok = false;
    c.bytes = Number((await sql.query(`select pg_total_relation_size('${tb}') as b`))[0].b);
    report.colls[coll] = c;
  }
  report.orphanComments = (await sql.query(`select c.id from studio_comments c where not exists
    (select 1 from studio_games g where g.id = coalesce(c.game_id, c.extra->>'gid')) order by c.id limit 1000`)).map((r) => r.id);
  report.duplicateNames = (await sql.query('select name, count(*)::int as n from accounts where name is not null group by name having count(*) > 1 order by name limit 1000'));
  return report;
}

// repair: make the target side match the source for every id check reports. from = 'docs' while docs is the truth
// (shadow), 'tables' after the switch. A row only on the target side is deleted.
export async function repair(sql, from) {
  if (from !== 'docs' && from !== 'tables') throw new Error("repair needs --from docs or --from tables");
  const before = await check(sql);
  let fixed = 0;
  for (const [coll, c] of Object.entries(before.colls)) {
    const tb = tableOf(coll);
    for (const id of [...c.missingInTable, ...c.missingInDocs, ...c.different]) {
      const [doc] = await sql.query('select data, t from docs where coll = $1 and id = $2', [coll, id]);
      const [row] = from === 'tables' ? await sql.query(`select to_jsonb(x) as r from ${tb} x where id = $1`, [id]) : [];
      if (from === 'docs') {
        if (doc) { const g = guardedInsert(coll, { id, data: doc.data, t: Number(doc.t), tRaw: doc.t }, true); await sql.query(g.text, g.params); }
        else await sql.query(`delete from ${tb} where id = $1 and not exists (select 1 from docs where coll = $2 and id = $1)`, [id, coll]);
      } else if (!row) {
        await sql.query(`delete from docs where coll = $1 and id = $2 and not exists (select 1 from ${tb} where id = $2)`, [coll, id]);
      } else {
        const d = toDoc(coll, row.r);
        await sql.query(`insert into docs(coll, id, data, t) select $1, $2, $3::jsonb, $4
          where exists (select 1 from ${tb} x where id = $2 and to_jsonb(x) = $5::jsonb for share)
          on conflict (coll, id) do update set data = excluded.data, t = excluded.t`, [coll, id, JSON.stringify(d.data), d.t, JSON.stringify(row.r)]);
      }
      fixed++;
    }
  }
  return { fixed, after: await check(sql) };
}

// the game's four list reads plus random gets, through a docs-mode and a tables-mode store on the same database
export async function compareReads(sql, { gets = 50 } = {}) {
  const docs = neonStore(null, { mode: 'docs', sql, preview: false });
  const tables = neonStore(null, { mode: 'tables', sql, preview: false });
  const diffs = [];
  const firstTo = (await sql.query("select data->>'to' as v from docs where coll = 'tyGifts' limit 1"))[0]?.v ?? 'none';
  const firstGid = (await sql.query("select data->>'gid' as v from docs where coll = 'stComments' limit 1"))[0]?.v ?? 'none';
  const reads = [
    ['tyShops', { orderBy: 'desc', limit: 300 }], ['stGames', { orderBy: 'desc', limit: 60 }],
    ['stComments', { where: ['gid', firstGid], limit: 200 }], ['tyGifts', { where: ['to', firstTo] }],
  ];
  for (const [coll, q] of reads) {
    const a = await docs.query(coll, q); const b = await tables.query(coll, q);
    if (!same(a, b)) diffs.push({ coll, query: q });
  }
  for (const { coll, id } of await sql.query('select coll, id from docs order by random() limit $1', [gets])) {
    if (!same(await docs.get(coll, id), await tables.get(coll, id))) diffs.push({ coll, id });
  }
  return { ok: !diffs.length, diffs };
}

// stress (test branch only): parallel updates of different fields on new and existing ids, then everything must be there
export async function stress(sql, { n = 50, log = () => {} } = {}) {
  const [g] = await sql.query("select 1 from db_guard where name = 'redesign-test'").catch(() => []);
  if (!g) throw new Error('stress runs only on the redesign-test branch (db_guard row missing)');
  const store = neonStore(null, { mode: 'shadow', sql, preview: false, log });
  const ids = [...Array(10)].map((_, i) => 'zz-stress-old-' + i).concat([...Array(10)].map((_, i) => 'zz-stress-new-' + i));
  for (const id of ids.slice(0, 10)) await store.set('stGames', id, { name: 'stress', plays: 0, likes: 0, t: 1 });
  const ms = [];
  const timed = async (fn) => { const s = performance.now(); await fn(); ms.push(performance.now() - s); };
  // op i hits id floor(i/2): every id gets a likes and a plays update racing each other
  await Promise.all([...Array(n)].map((_, i) => timed(() => store.update('stGames', ids[Math.floor(i / 2) % ids.length], i % 2 ? { likes: i } : { plays: i }))));
  await Promise.all(ids.slice(0, 5).map((id, i) => timed(() => store.update('stGames', id, { name: 'stress ' + i }))));
  const missing = [];
  for (const id of ids) { const d = await store.get('stGames', id); if (!d || !('likes' in d) || !('plays' in d)) missing.push(id); }
  const report = await check(sql);
  for (const id of ids) await store.delete('stGames', id);
  ms.sort((a, b) => a - b);
  return { ok: !missing.length && !report.colls.stGames.different.length && !report.colls.stGames.missingInTable.length, missing, p50: ms[Math.floor(ms.length / 2)], p95: ms[Math.floor(ms.length * 0.95)] };
}
