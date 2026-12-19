// Creates the docs table and indexes. Safe to run again. Usage: DATABASE_URL=... npm run migrate
import { neon } from '@neondatabase/serverless';
import { MIGRATION } from '../lib/store.js';

const url = process.env.DATABASE_URL || process.env.POSTGRES_URL;
if (!url) { console.error('Set DATABASE_URL first (vercel env pull .env.local, then: node --env-file=.env.local scripts/migrate.mjs)'); process.exit(1); }
const sql = neon(url);
for (const stmt of MIGRATION.split(';').map((s) => s.trim()).filter(Boolean)) await sql.query(stmt);
console.log('migrate: ok');
