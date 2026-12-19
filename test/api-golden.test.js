// The API must answer every recorded case exactly as before the Express change: status, body, content-type, cache-control.
import { test } from 'vitest';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runAll } from './api-cases.js';

test('API responses match the golden file recorded before the Express change', async () => {
  const golden = JSON.parse(readFileSync(new URL('./fixtures/api-golden.json', import.meta.url), 'utf8'));
  const now = await runAll();
  assert.deepEqual(Object.keys(now), Object.keys(golden));
  for (const k of Object.keys(golden)) assert.deepEqual(now[k], golden[k], k);
}, 30000);
