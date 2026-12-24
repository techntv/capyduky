// One table per collection: the single place that knows each field's column, type and rule.
// toRow/toDoc convert exactly both ways (a value that does not fit its column is kept in `extra`),
// and the DDL, write SQL and query translation are all generated from this registry.
// [field in the game's doc, column, type, check]
const REG = {
  capyAccounts: { table: 'accounts', fields: [['name', 'name', 'text'], ['h', 'pw_hash', 'text'], ['data', 'save', 'object'], ['savedAt', 'saved_at', 'bigint']] },
  tyShops: { table: 'shops', fields: [['n', 'owner_name', 'text'], ['reb', 'rebirths', 'bigint'], ['owned', 'owned', 'array'], ['total', 'total', 'bigint']] },
  tyGifts: { table: 'gifts', fields: [['to', 'to_id', 'text'], ['from', 'from_id', 'text'], ['fn', 'from_name', 'text'], ['amt', 'amount', 'bigint', 'amount']] },
  stGames: { table: 'studio_games', fields: [['name', 'name', 'text'], ['mode', 'mode', 'text'], ['cells', 'cells', 'array'], ['aid', 'author_id', 'text'], ['an', 'author_name', 'text'], ['plays', 'plays', 'bigint'], ['likes', 'likes', 'bigint']] },
  stComments: { table: 'studio_comments', fields: [['gid', 'game_id', 'text'], ['id', 'author_id', 'text'], ['n', 'author_name', 'text'], ['text', 'text', 'text', 'text500']] },
};
export const COLL_NAMES = Object.keys(REG);
export const tableOf = (coll) => REG[coll].table;
const fieldsOf = (coll) => REG[coll].fields;

const SQL_TYPE = { text: 'text', bigint: 'bigint', object: 'jsonb', array: 'jsonb' };
const CHECKS = { amount: (v) => v === 100 || v === 1000 || v === 2000, text500: (v) => v.length <= 500 };
const CHECK_SQL = { amount: (c) => `${c} in (100, 1000, 2000)`, text500: (c) => `char_length(${c}) <= 500` };
const isObj = (v) => v !== null && typeof v === 'object' && !Array.isArray(v);
const TYPE_OK = {
  text: (v) => typeof v === 'string',
  bigint: (v) => Number.isSafeInteger(v) && !Object.is(v, -0), // -0 stays in jsonb like docs keeps it
  object: isObj,
  array: Array.isArray,
};
const fits = ([, , type, check], v) => TYPE_OK[type](v) && (!check || CHECKS[check](v));
// defineProperty, not `o[k] = v`: a key named __proto__ must stay a plain key, as it does in jsonb
const put = (o, k, v) => Object.defineProperty(o, k, { value: v, enumerable: true, writable: true, configurable: true });

// The table row for a doc: never throws. t is docs.t; t_in_data says whether data.t is that same number.
export function toRow(coll, id, data, t) {
  const row = { id, t, t_in_data: typeof data.t === 'number' && data.t === t, extra: {} };
  for (const f of fieldsOf(coll)) row[f[1]] = null;
  const byField = new Map(fieldsOf(coll).map((f) => [f[0], f]));
  for (const [k, v] of Object.entries(data)) {
    if (k === 't') { if (!row.t_in_data) put(row.extra, 't', v); continue; }
    const f = byField.get(k);
    if (f && fits(f, v)) row[f[1]] = v; else put(row.extra, k, v);
  }
  return row;
}

// The doc for a table row (as JSON, e.g. from to_jsonb): { id, data, t }
export function toDoc(coll, row) {
  const data = {};
  for (const [field, col] of fieldsOf(coll)) if (row[col] !== null && row[col] !== undefined) data[field] = row[col];
  for (const [k, v] of Object.entries(row.extra)) put(data, k, v);
  if (row.t_in_data) data.t = row.t;
  return { id: row.id, data, t: row.t };
}

// ---------- DDL ----------
const BASE_COLS = ['id text primary key', 't bigint not null', 'created_t bigint not null', 't_in_data boolean not null', "extra jsonb not null default '{}'"];
// what a `where` field compares, exactly like docs' data->>'f'
export function whereExpr(coll, field) {
  const f = fieldsOf(coll).find((x) => x[0] === field);
  return f ? `coalesce(${f[1]}, extra->>'${field}')` : `extra->>'${field}'`;
}
// readable times; to_timestamp only takes 4714 BC .. year 294276, so values outside a safe range read as null
const ts = (c) => `case when ${c} between -210866803200000 and 8.64e15 then to_timestamp(${c} / 1000.0) end`;
export const TABLES_DDL = COLL_NAMES.flatMap((coll) => {
  const tb = tableOf(coll);
  const cols = fieldsOf(coll).map(([, c, type, check]) => `${c} ${SQL_TYPE[type]}${check ? ` check (${CHECK_SQL[check](c)})` : ''}`);
  return [
    `create table if not exists ${tb} (${[...BASE_COLS, ...cols].join(', ')})`,
    `create index if not exists ${tb}_t on ${tb} (t, id)`,
    ...(coll === 'tyGifts' ? [`create index if not exists gifts_to on gifts ((${whereExpr(coll, 'to')}))`] : []),
    ...(coll === 'stComments' ? [`create index if not exists studio_comments_gid on studio_comments ((${whereExpr(coll, 'gid')}))`] : []),
    ...(coll === 'capyAccounts' ? ['create index if not exists accounts_name on accounts (name)'] : []),
    `create or replace view ${tb}_v as select *, ${ts('t')} as updated_at, ${ts('created_t')} as created_at from ${tb}`,
  ];
});

// ---------- write SQL (the table half of one statement whose docs half is the CTE `d`) ----------
// Params start at $n; every value is cast, because INSERT ... SELECT does not infer types from the target.
function rowValues(coll, row, n) {
  const cols = ['id', 't', 'created_t', 't_in_data', 'extra', ...fieldsOf(coll).map((f) => f[1])];
  const types = ['text', 'bigint', 'bigint', 'boolean', 'jsonb', ...fieldsOf(coll).map((f) => SQL_TYPE[f[2]])];
  const vals = [row.id, row.t, row.t, row.t_in_data, JSON.stringify(row.extra), ...fieldsOf(coll).map((f) => {
    const v = row[f[1]];
    return v !== null && SQL_TYPE[f[2]] === 'jsonb' ? JSON.stringify(v) : v;
  })];
  return { cols, params: vals, exprs: types.map((ty, i) => `$${n + i}::${ty}`) };
}

// set/add: the whole row; a later set keeps created_t
export function tableSet(coll, id, data, t, n) {
  const tb = tableOf(coll); const v = rowValues(coll, toRow(coll, id, data, t), n);
  const upd = v.cols.filter((c) => c !== 'id' && c !== 'created_t').map((c) => `${c} = excluded.${c}`);
  return { text: `insert into ${tb} (${v.cols.join(', ')}) select ${v.exprs.join(', ')} from d on conflict (id) do update set ${upd.join(', ')}`, params: v.params };
}

// update: insert the patch as a row (new id), or merge only the patch's keys (same result as docs' data || patch)
export function tableUpdate(coll, id, patch, t, n) {
  const tb = tableOf(coll); const row = toRow(coll, id, patch, t); const v = rowValues(coll, row, n);
  const byField = new Map(fieldsOf(coll).map((f) => [f[0], f[1]]));
  const drop = Object.keys(patch).filter((k) => !Object.hasOwn(row.extra, k)); // keys now held by a column (or by t)
  const p = n + v.params.length;
  const upd = [`extra = (${tb}.extra - $${p}::text[]) || excluded.extra`];
  for (const k of Object.keys(patch)) if (byField.has(k)) upd.push(`${byField.get(k)} = excluded.${byField.get(k)}`);
  if ('t' in patch) upd.push(typeof patch.t === 'number' ? 't = excluded.t' : `t = ${tb}.t`, 't_in_data = excluded.t_in_data');
  return { text: `insert into ${tb} (${v.cols.join(', ')}) select ${v.exprs.join(', ')} from d on conflict (id) do update set ${upd.join(', ')}`, params: [...v.params, drop] };
}

// delete: reading d makes the docs half run first, so every write locks docs then the table
export function tableDelete(coll, id, n) {
  return { text: `delete from ${tableOf(coll)} where id = $${n} and exists (select count(*) from d)`, params: [id] };
}

// ---------- reads ----------
export function tableQuery(coll, { where, orderBy, limit } = {}) {
  const p = []; let s = `select to_jsonb(x) as r from ${tableOf(coll)} x`;
  if (where) { p.push(String(where[1])); s += ` where ${whereExpr(coll, where[0])} = $1`; }
  const dir = orderBy === 'desc' ? 'desc' : 'asc';
  s += orderBy ? ` order by t ${dir}, id ${dir}` : ' order by id';
  if (limit) { p.push(limit); s += ' limit $' + p.length; }
  return { text: s, params: p };
}
export const tableGet = (coll, id) => ({ text: `select to_jsonb(x) as r from ${tableOf(coll)} x where id = $1`, params: [id] });
