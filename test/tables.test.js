// lib/tables.js: every doc comes back exactly from its table row, whatever is in it.
import { test } from 'vitest';
import assert from 'node:assert/strict';
import { toRow, toDoc, COLL_NAMES, TABLES_DDL, whereExpr, tableQuery } from '../lib/tables.js';

const back = (coll, data, t) => toDoc(coll, JSON.parse(JSON.stringify(toRow(coll, 'x1', data, t))));
const roundTrip = (coll, data, t) => assert.deepStrictEqual(back(coll, data, t), { id: 'x1', data, t }, `${coll} ${JSON.stringify(data)}`);

// the shapes the game writes (src/game/three/tycoon.js:446,592,719, studio.js:223,278, accounts.js:99)
const FIXTURES = {
  tyShops: { n: 'Capy', reb: 2, owned: ['a', 'b'], total: 12345, t: 1700000000000 },
  tyGifts: { to: 'p2', from: 'p1', fn: 'Capy', amt: 1000, t: 1700000000000 },
  stComments: { gid: 'g1', n: 'Capy', id: 'p1', text: 'hi', t: 1700000000000 },
  stGames: { name: 'Game', mode: '3d', cells: [[0, 1, 's'], [2, 3, 'w']], an: 'Capy', aid: 'p1', plays: 0, likes: 3, t: 1700000000000 },
  capyAccounts: { name: 'Capy', h: 'HASH', data: { 'capyDuKy.xu': '5' }, savedAt: 1700000000000 },
};

test('game fixtures come back exactly, and use columns only (extra stays empty)', () => {
  for (const [coll, d] of Object.entries(FIXTURES)) {
    const t = typeof d.t === 'number' ? d.t : 1700000000001;
    roundTrip(coll, d, t);
    assert.deepEqual(toRow(coll, 'x1', d, t).extra, {}, coll);
  }
});

test('odd values go to extra and come back', () => {
  const cases = [
    ['tyShops', { n: 5, reb: 1.5, owned: {}, total: 1e30, junk: [1, { a: null }], t: 9 }],
    ['tyShops', { total: 2 ** 53, reb: 0, n: null }], // unsafe int, present null
    ['tyGifts', { to: 'p', amt: 50, t: 1 }], // fails the amount check
    ['stComments', { text: 'x'.repeat(501), gid: 7, t: 1 }],
    ['stGames', { extra: { x: 1 }, t_in_data: true, id: 'shadow', cells: 'nope' }], // names of real columns
    ['capyAccounts', { data: [1], savedAt: '1', ['__proto__']: { evil: 1 } }],
    ['tyShops', { t: 'later' }], // non-numeric t
    ['tyShops', { t: 5 }], // numeric t that differs from docs.t
    ['tyShops', {}],
  ];
  for (const [coll, d] of cases) {
    const parsed = JSON.parse(JSON.stringify(d)); // what the API hands the store
    roundTrip(coll, parsed, 9e15);
    roundTrip(coll, parsed, 3);
  }
  assert.equal(toRow('tyGifts', 'g', { amt: 50 }, 1).amount, null);
  assert.deepEqual(toRow('tyGifts', 'g', { amt: 50 }, 1).extra, { amt: 50 });
  assert.equal(toRow('tyShops', 's', { t: 7 }, 7).t_in_data, true);
  assert.deepEqual(toRow('tyShops', 's', { t: 'x' }, 7).extra, { t: 'x' });
});

// mulberry32: a small seeded generator, so a failure always reproduces
const rng = (seed) => () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let x = Math.imul(seed ^ (seed >>> 15), 1 | seed); x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x; return ((x ^ (x >>> 14)) >>> 0) / 4294967296; };
function genValue(r, depth = 0) {
  const k = Math.floor(r() * (depth > 1 ? 8 : 10));
  return [
    () => Math.floor(r() * 3000), () => r() * 1e6, () => 2 ** 53 + Math.floor(r() * 9), () => -Math.floor(r() * 99),
    () => [100, 1000, 2000, 50][Math.floor(r() * 4)], () => 'é😀'.repeat(Math.floor(r() * 300)), () => null, () => r() < 0.5,
    () => Array.from({ length: Math.floor(r() * 3) }, () => genValue(r, depth + 1)), () => ({ a: genValue(r, depth + 1) }),
  ][k]();
}
const FIELDS = ['name', 'h', 'data', 'savedAt', 'n', 'reb', 'owned', 'total', 'to', 'from', 'fn', 'amt', 'mode', 'cells', 'aid', 'an', 'plays', 'likes', 'gid', 'id', 'text', 't', 'extra', 'other'];

test('1000 generated docs per collection come back exactly; toRow never throws', () => {
  for (const coll of COLL_NAMES) {
    const r = rng(coll.length * 7919);
    for (let i = 0; i < 1000; i++) {
      const g = {};
      for (const f of FIELDS) if (r() < 0.4) g[f] = genValue(r);
      const d = JSON.parse(JSON.stringify(g)); // what the API hands the store (no -0, no undefined)
      const t = r() < 0.5 && typeof d.t === 'number' && Number.isSafeInteger(d.t) ? d.t : Math.floor(r() * 1e13);
      roundTrip(coll, d, t);
    }
  }
});

test('DDL covers the 5 tables with checks and indexes, and never creates db_guard', () => {
  const ddl = TABLES_DDL.join(';\n');
  for (const tb of ['accounts', 'shops', 'gifts', 'studio_games', 'studio_comments']) {
    assert.match(ddl, new RegExp(`create table if not exists ${tb} \\(id text primary key, t bigint not null, created_t bigint not null, t_in_data boolean not null, extra jsonb not null default '\\{\\}'`));
    assert.match(ddl, new RegExp(`create index if not exists ${tb}_t on ${tb} \\(t, id\\)`));
    assert.match(ddl, new RegExp(`create or replace view ${tb}_v`));
  }
  assert.match(ddl, /amount bigint check \(amount in \(100, 1000, 2000\)\)/);
  assert.match(ddl, /text text check \(char_length\(text\) <= 500\)/);
  assert.match(ddl, /gifts_to on gifts \(\(coalesce\(to_id, extra->>'to'\)\)\)/);
  assert.doesNotMatch(ddl, /db_guard/);
});

test('where and orderBy translate like docs (data->>f, then id as tie-break)', () => {
  assert.equal(whereExpr('tyGifts', 'to'), "coalesce(to_id, extra->>'to')");
  assert.equal(whereExpr('tyShops', 'to'), "extra->>'to'");
  assert.deepEqual(tableQuery('stComments', { where: ['gid', 'g1'], limit: 200 }), { text: "select to_jsonb(x) as r from studio_comments x where coalesce(game_id, extra->>'gid') = $1 order by id limit $2", params: ['g1', 200] });
  assert.match(tableQuery('tyShops', { orderBy: 'desc', limit: 300 }).text, /order by t desc, id desc limit \$1$/);
});
