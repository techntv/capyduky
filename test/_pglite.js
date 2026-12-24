// Real Postgres in memory (PGlite) behind the slice of the Neon driver the store uses:
// sql.query(text, params) -> rows, usable alone or inside sql.transaction([...]).
import { PGlite } from '@electric-sql/pglite';

export async function pgSql() {
  const db = new PGlite();
  await db.waitReady;
  const query = (text, params = []) => {
    const run = (runner = db) => runner.query(text, params).then((r) => r.rows);
    let p; const go = () => (p ??= run());
    // lazy, like Neon: runs once when awaited, or inside a transaction
    return { run, then: (ok, bad) => go().then(ok, bad), catch: (bad) => go().catch(bad), finally: (f) => go().finally(f) };
  };
  const transaction = (queries) => db.transaction(async (tx) => {
    const out = [];
    for (const q of queries) out.push(await q.run(tx));
    return out;
  });
  return { query, transaction, close: () => db.close(), db };
}
