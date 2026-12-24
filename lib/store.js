// Doc store: same 5 methods for memory (dev/tests) and Neon (production).
// query(coll, { where: [field, value], orderBy: 'asc'|'desc' (on t), limit }) -> [{ id, data }]; ties and unordered results go by id
import { neon } from '@neondatabase/serverless';
import { TABLES_DDL, toDoc, tableSet, tableUpdate, tableDelete, tableGet, tableQuery } from './tables.js';

const tOf = (d) => (typeof d?.t === 'number' ? d.t : Date.now());
const byId = (a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0);
// runs fn once and shares the result; a failure is forgotten so the next call tries again
const once = (fn) => { let p; return () => (p ??= fn().catch((e) => { p = null; throw e; })); };

export function memoryStore() {
  const m = new Map();
  const k = (c, id) => c + '/' + id;
  return {
    async get(c, id) { const d = m.get(k(c, id)); return d ? structuredClone(d.data) : null; },
    async set(c, id, data) { m.set(k(c, id), { c, id, data: structuredClone(data), t: tOf(data) }); },
    async update(c, id, patch) {
      const old = m.get(k(c, id));
      const data = { ...(old ? old.data : {}), ...structuredClone(patch) };
      m.set(k(c, id), { c, id, data, t: typeof patch.t === 'number' ? patch.t : old ? old.t : Date.now() });
    },
    async delete(c, id) { m.delete(k(c, id)); },
    async query(c, { where, orderBy, limit } = {}) {
      let rows = [...m.values()].filter((r) => r.c === c && (!where || String(r.data[where[0]]) === String(where[1])));
      const dir = orderBy === 'desc' ? -1 : 1;
      rows.sort(orderBy ? (a, b) => dir * (a.t - b.t || byId(a, b)) : byId);
      if (limit) rows = rows.slice(0, limit);
      return rows.map((r) => ({ id: r.id, data: structuredClone(r.data) }));
    },
  };
}

// today's docs SQL; in shadow/tables mode each write also carries its table half in the same statement
const DOCS_SET = 'insert into docs(coll,id,data,t) values($1,$2,$3::jsonb,$4) on conflict(coll,id) do update set data=excluded.data, t=excluded.t';
const DOCS_UPDATE = `insert into docs(coll,id,data,t) values($1,$2,$3::jsonb,$4)
        on conflict(coll,id) do update set data=docs.data || excluded.data, t=case when $5 then excluded.t else docs.t end`;
const DOCS_DELETE = 'delete from docs where coll=$1 and id=$2';
const GUARD = 'redesign-test';

// mode: 'docs' (today), 'shadow' (write docs + tables, read docs), 'tables' (write both, read tables).
// sql is injectable so tests can run real Postgres (PGlite); preview: refuse unless this database is the test branch.
export function neonStore(url, { mode = process.env.DB_MODE || 'docs', sql = neon(url), preview = process.env.VERCEL_ENV === 'preview', log = console.warn } = {}) {
  if (!['docs', 'shadow', 'tables'].includes(mode)) throw new Error('DB_MODE must be docs, shadow or tables');
  // Vercel keeps DATABASE_URL Sensitive (no local copy), so each server copy creates the table itself once; safe to repeat.
  const migrate = once(async () => { for (const s of statements()) await sql.query(s); });
  // a preview pointed at production must not write there: the guard row exists only on the Neon test branch
  const guard = mode === 'docs' || !preview ? () => null : once(async () => {
    const ok = await sql.query('select 1 from db_guard where name = $1', [GUARD]).catch(() => []); // no table = no row = refuse
    if (!ok.length) throw new Error('preview guard: this database is not the redesign-test branch (no db_guard row); refusing');
  });
  const tablesReady = once(() => ensureTables(sql));
  const q = async (text, params) => { await guard(); await migrate(); return sql.query(text, params); };

  // one statement: the docs write as CTE d, the table write reading d (so docs is always locked first)
  async function write(c, id, docsText, docsParams, table) {
    if (mode === 'docs') return q(docsText, docsParams);
    await guard(); await migrate();
    const both = () => { const tb = table(docsParams.length + 1); return sql.query(`with d as (${docsText} returning id) ${tb.text}`, [...docsParams, ...tb.params]); };
    if (mode === 'tables') { await tablesReady(); return both(); }
    try { await tablesReady(); await both(); } catch (e) {
      // shadow: docs stays the truth, so a table problem must never cost a save; repair copies the row later
      log(`shadow-skip ${c}/${id} ${e.message}`);
      await sql.query(docsText, docsParams);
    }
  }
  const read = async (text, params) => { await guard(); await tablesReady(); return sql.query(text, params); };

  return {
    async get(c, id) {
      if (mode === 'tables') { const g = tableGet(c, id); const r = (await read(g.text, g.params))[0]?.r; return r ? toDoc(c, r).data : null; }
      return (await q('select data from docs where coll=$1 and id=$2', [c, id]))[0]?.data ?? null;
    },
    async set(c, id, data) {
      const t = tOf(data);
      await write(c, id, DOCS_SET, [c, id, JSON.stringify(data), t], (n) => tableSet(c, id, data, t, n));
    },
    async update(c, id, patch) {
      const t = tOf(patch);
      await write(c, id, DOCS_UPDATE, [c, id, JSON.stringify(patch), t, typeof patch.t === 'number'], (n) => tableUpdate(c, id, patch, t, n));
    },
    async delete(c, id) { await write(c, id, DOCS_DELETE, [c, id], (n) => tableDelete(c, id, n)); },
    async query(c, opts = {}) {
      if (mode === 'tables') { const tq = tableQuery(c, opts); return (await read(tq.text, tq.params)).map(({ r }) => { const d = toDoc(c, r); return { id: d.id, data: d.data }; }); }
      const { where, orderBy, limit } = opts;
      // where field and orderBy are whitelisted by validate.js, so interpolating the field name is safe
      const p = [c]; let s = 'select id, data from docs where coll=$1';
      if (where) { p.push(String(where[1])); s += ` and data->>'${where[0]}' = $2`; }
      const dir = orderBy === 'desc' ? 'desc' : 'asc';
      s += orderBy ? ` order by t ${dir}, id ${dir}` : ' order by id';
      if (limit) { p.push(limit); s += ' limit $' + p.length; }
      return q(s, p);
    },
  };
}

// the tables DDL in one transaction behind an advisory lock, so concurrent cold starts don't race on create
export const ensureTables = (sql) => sql.transaction([sql.query('select pg_advisory_xact_lock(7316)'), ...TABLES_DDL.map((s) => sql.query(s))]);

export const MIGRATION = `
create table if not exists docs (coll text not null, id text not null, data jsonb not null, t bigint not null, primary key (coll, id));
create index if not exists docs_to on docs (coll, (data->>'to'));
create index if not exists docs_gid on docs (coll, (data->>'gid'));
create index if not exists docs_t on docs (coll, t desc);`;
const statements = () => MIGRATION.split(';').map((s) => s.trim()).filter(Boolean);
