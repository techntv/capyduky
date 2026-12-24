// Which database and Redis names each Vercel environment uses: a preview must never reach live players.
import { test, vi, afterEach } from 'vitest';
import assert from 'node:assert/strict';
import { memoryBus, prefixBus } from '../lib/bus.js';

vi.mock('../lib/store.js', () => ({ neonStore: (url) => ({ url }), memoryStore: () => ({ url: 'memory' }) }));
afterEach(() => { vi.unstubAllEnvs(); vi.resetModules(); });

async function dbFor(env) {
  for (const k of ['VERCEL_ENV', 'DATABASE_URL', 'POSTGRES_URL', 'PREVIEW_DATABASE_URL', 'REDIS_URL', 'KV_URL']) vi.stubEnv(k, env[k]);
  vi.resetModules();
  return (await import('../lib/env.js')).store.url;
}

test('a preview uses only its own database, never the live one', async () => {
  const live = { DATABASE_URL: 'live', POSTGRES_URL: 'live2' };
  assert.equal(await dbFor({ ...live, VERCEL_ENV: 'preview', PREVIEW_DATABASE_URL: 'staging' }), 'staging');
  assert.equal(await dbFor({ ...live, VERCEL_ENV: 'preview' }), 'memory');
  assert.equal(await dbFor({ ...live, VERCEL_ENV: 'production', PREVIEW_DATABASE_URL: 'staging' }), 'live');
  assert.equal(await dbFor({ POSTGRES_URL: 'live2', VERCEL_ENV: 'production' }), 'live2');
  assert.equal(await dbFor({}), 'memory');
});

test('a prefixed bus shares nothing with the plain one', async () => {
  const live = memoryBus(), pre = prefixBus(live, 'preview:');
  const seen = [];
  live.subscribe('room:a', (m) => seen.push(['live', m]));
  const off = pre.subscribe('room:a', (m) => seen.push(['preview', m]));
  await pre.publish('room:a', 1); await live.publish('room:a', 2);
  assert.deepEqual(seen, [['preview', 1], ['live', 2]]);
  off(); await pre.publish('room:a', 3);
  assert.equal(seen.length, 2);
  await pre.zadd('roomi:a', 5, 'x');
  assert.deepEqual([await live.zrangebyscore('roomi:a', 0), await pre.zrangebyscore('roomi:a', 0)], [[], ['x']]);
  await pre.incr('giftrate:1', 60);
  assert.equal(await live.incr('giftrate:1', 60), 1);
});
