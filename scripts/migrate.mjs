// Creates the docs table and indexes; with --tables also the per-kind tables and views. Safe to run again.
// Usage: node --env-file=<your env file> scripts/migrate.mjs [--tables]
import { neon } from '@neondatabase/serverless';
import { MIGRATION, ensureTables } from '../lib/store.js';

const url = process.env.DATABASE_URL || process.env.POSTGRES_URL;
if (!url) { console.error('Set DATABASE_URL first (vercel env pull .env.local, then: node --env-file=.env.local scripts/migrate.mjs)'); process.exit(1); }
const sql = neon(url);
for (const stmt of MIGRATION.split(';').map((s) => s.trim()).filter(Boolean)) await sql.query(stmt);
if (process.argv.includes('--tables')) await ensureTables(sql);
console.log('migrate: ok' + (process.argv.includes('--tables') ? ' (with tables)' : ''));
