import { test, beforeAll as before, afterAll as after } from 'vitest';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { startDev } from '../dev/server.mjs';
import { memoryStore } from '../lib/store.js';
import { memoryBus } from '../lib/bus.js';

let dev;
before(async () => {
  execFileSync('node', ['scripts/ref-build.mjs'], { stdio: 'ignore' });
  dev = await startDev({ store: memoryStore(), bus: memoryBus(), root: '.reference', headersFile: '.reference/vercel.json' });
});
after(() => dev.close());

test('the reference build is served with its own dad0420 headers', async () => {
  const r = await fetch(`http://localhost:${dev.port}/`);
  assert.equal(r.status, 200);
  const refCsp = JSON.parse(readFileSync('.reference/vercel.json', 'utf8')).headers.find((h) => h.source === '/(.*)').headers.find((h) => h.key === 'Content-Security-Policy').value;
  assert.equal(r.headers.get('content-security-policy'), refCsp);
  assert.match(refCsp, /cdnjs\.cloudflare\.com/); // the reference still loads Phaser from cdnjs, whatever the current CSP says
  assert.match(await r.text(), /<script src="\.\/claude-shim\.js"><\/script>/);
});
