// The golden API cases against neonStore on real Postgres (PGlite), one fresh database per group.
// jsonb returns object keys in its own order, so bodies are compared parsed; status and headers stay exact.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runAll, devTarget } from './api-cases.js';
import { neonStore } from '../lib/store.js';
import { pgSql } from './_pglite.js';

const parse = (s) => { try { return JSON.parse(s); } catch { return s; } };

export async function goldenOnPostgres(mode) {
  const golden = JSON.parse(readFileSync(new URL('./fixtures/api-golden.json', import.meta.url), 'utf8'));
  const now = await runAll(async () => { const sql = await pgSql(); return devTarget(neonStore(null, { mode, sql, preview: false }), sql.close); });
  assert.deepEqual(Object.keys(now), Object.keys(golden));
  for (const k of Object.keys(golden)) {
    const { body, ...head } = now[k]; const { body: gBody, ...gHead } = golden[k];
    assert.deepEqual(head, gHead, k);
    assert.deepEqual(parse(body), parse(gBody), k);
  }
}
