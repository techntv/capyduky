// Copy, check and repair the per-kind tables against docs (see README "Database tables").
// The database URL comes only from the environment and is never printed.
// Usage: node --env-file=<your env file> scripts/db-sync.mjs copy | check | repair --from docs|tables | compare-reads | stress
import { setDefaultAutoSelectFamilyAttemptTimeout } from 'node:net';
import { neon } from '@neondatabase/serverless';
import { copy, check, repair, compareReads, stress } from '../lib/db-sync.js';

// Node gives each address 250 ms to connect; Neon in another region can take longer
setDefaultAutoSelectFamilyAttemptTimeout(5000);
const url = process.env.DATABASE_URL || process.env.POSTGRES_URL;
const [cmd, ...rest] = process.argv.slice(2);
const from = rest.includes('--from') ? rest[rest.indexOf('--from') + 1] : undefined;
const sql = url && neon(url);
const RUN = {
  copy: () => copy(sql, { log: console.log }),
  check: () => check(sql),
  repair: () => repair(sql, from),
  'compare-reads': () => compareReads(sql),
  stress: () => stress(sql),
};
if (!RUN[cmd]) { console.error('usage: db-sync.mjs copy | check | repair --from docs|tables | compare-reads | stress'); process.exit(2); }
if (!url) { console.error('Set DATABASE_URL first, in an env file passed with node --env-file=...'); process.exit(2); }

// long id lists are cut to 50 so the output stays readable
const short = (v) => (Array.isArray(v) ? (v.length > 50 ? [...v.slice(0, 50), `… ${v.length - 50} more`] : v) : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, short(x)])) : v);
try {
  const out = await RUN[cmd]();
  console.log(JSON.stringify(short(out), null, 2));
  process.exit((cmd === 'repair' ? out.after.ok : cmd === 'copy' ? true : out.ok) ? 0 : 1);
} catch (e) {
  console.error(`db-sync ${cmd}: ${e.message}`);
  process.exit(1);
}
