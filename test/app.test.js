// The Express app on its own (supertest, no server): golden responses for every case, helmet headers present,
// and no duplicate of the headers vercel.json owns (CSP, Referrer-Policy).
import { test } from 'vitest';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import request from 'supertest';
import { createApp } from '../lib/app.js';
import { memoryStore } from '../lib/store.js';
import { memoryBus } from '../lib/bus.js';
import { runAll, normalize } from './api-cases.js';

const supertestTarget = async () => {
  const app = createApp({ store: memoryStore(), bus: memoryBus() });
  return {
    async send(method, path, type, body) {
      let r = method === 'GET' ? request(app).get(path) : request(app).post(path);
      if (type) r = r.set('content-type', type).set('x-client', 'golden');
      if (body != null) r = r.send(typeof body === 'string' ? body : JSON.stringify(body));
      const res = await r.buffer(true).parse((resp, cb) => { let d = ''; resp.on('data', (c) => { d += c; }); resp.on('end', () => cb(null, d)); });
      return { status: res.status, body: normalize(res.body), contentType: res.headers['content-type'] ?? null, cacheControl: res.headers['cache-control'] ?? null };
    },
    close() {},
  };
};

test('Express app answers every golden case exactly', async () => {
  const golden = JSON.parse(readFileSync(new URL('./fixtures/api-golden.json', import.meta.url), 'utf8'));
  const now = await runAll(supertestTarget);
  for (const k of Object.keys(golden)) assert.deepEqual(now[k], golden[k], k);
}, 30000);

test('helmet headers are set; CSP, Referrer-Policy, ETag and X-Powered-By are not', async () => {
  const res = await request(createApp({ store: memoryStore(), bus: memoryBus() })).post('/api/db').set('content-type', 'application/json').send('{"op":"get","path":"tyShops/a"}');
  assert.equal(res.status, 200);
  for (const h of ['strict-transport-security', 'x-content-type-options', 'x-frame-options', 'cross-origin-opener-policy', 'cross-origin-resource-policy']) assert.ok(res.headers[h], h);
  for (const h of ['content-security-policy', 'referrer-policy', 'etag', 'x-powered-by']) assert.equal(res.headers[h], undefined, h);
});
