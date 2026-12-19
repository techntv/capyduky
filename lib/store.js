// Doc store: same 5 methods for memory (dev/tests) and Neon (production).
// query(coll, { where: [field, value], orderBy: 'asc'|'desc' (on t), limit }) -> [{ id, data }]
import { neon } from '@neondatabase/serverless';

const tOf = (d) => (typeof d?.t === 'number' ? d.t : Date.now());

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
      if (orderBy) rows.sort((a, b) => (orderBy === 'desc' ? b.t - a.t : a.t - b.t));
      if (limit) rows = rows.slice(0, limit);
      return rows.map((r) => ({ id: r.id, data: structuredClone(r.data) }));
    },
  };
}

export function neonStore(url) {
  const sql = neon(url);
  // Vercel keeps DATABASE_URL Sensitive (no local copy), so each server copy creates the table itself once; safe to repeat.
  let ready;
  const migrate = () => (ready ??= (async () => { for (const s of statements()) await sql.query(s); })().catch((e) => { ready = null; throw e; }));
  const q = async (text, params) => { await migrate(); return sql.query(text, params); };
  return {
    async get(c, id) { return (await q('select data from docs where coll=$1 and id=$2', [c, id]))[0]?.data ?? null; },
    async set(c, id, data) {
      await q('insert into docs(coll,id,data,t) values($1,$2,$3::jsonb,$4) on conflict(coll,id) do update set data=excluded.data, t=excluded.t',
        [c, id, JSON.stringify(data), tOf(data)]);
    },
    async update(c, id, patch) {
      await q(`insert into docs(coll,id,data,t) values($1,$2,$3::jsonb,$4)
        on conflict(coll,id) do update set data=docs.data || excluded.data, t=case when $5 then excluded.t else docs.t end`,
      [c, id, JSON.stringify(patch), tOf(patch), typeof patch.t === 'number']);
    },
    async delete(c, id) { await q('delete from docs where coll=$1 and id=$2', [c, id]); },
    async query(c, { where, orderBy, limit } = {}) {
      // where field and orderBy are whitelisted by validate.js, so interpolating the field name is safe
      const p = [c]; let s = 'select id, data from docs where coll=$1';
      if (where) { p.push(String(where[1])); s += ` and data->>'${where[0]}' = $2`; }
      if (orderBy) s += ' order by t ' + (orderBy === 'desc' ? 'desc' : 'asc');
      if (limit) { p.push(limit); s += ' limit $' + p.length; }
      return q(s, p);
    },
  };
}

export const MIGRATION = `
create table if not exists docs (coll text not null, id text not null, data jsonb not null, t bigint not null, primary key (coll, id));
create index if not exists docs_to on docs (coll, (data->>'to'));
create index if not exists docs_gid on docs (coll, (data->>'gid'));
create index if not exists docs_t on docs (coll, t desc);`;
const statements = () => MIGRATION.split(';').map((s) => s.trim()).filter(Boolean);
