// Read-only smoke test of a deployment: BASE_URL=<url> pnpm smoke. It writes nothing to the database
// (the user chose no production writes): page, API refusals and a WebSocket round trip only.
// VERCEL_BYPASS=<secret> adds Vercel's protection-bypass header for protected previews.
import { test, expect } from '@playwright/test';

const BASE = process.env.BASE_URL;
const headers = process.env.VERCEL_BYPASS ? { 'x-vercel-protection-bypass': process.env.VERCEL_BYPASS } : {};

test('page loads with the shim and security headers', async ({ request }) => {
  const r = await request.get(BASE + '/', { headers });
  expect(r.status()).toBe(200);
  expect(await r.text()).toContain('claude-shim.js');
  expect(r.headers()['content-security-policy']).toContain("default-src 'self'");
});

test('API answers reads and refuses forbidden operations', async ({ request }) => {
  const post = (path, data) => request.post(BASE + path, { headers, data });
  const missing = await post('/api/db', { op: 'get', path: 'tyShops/smoke-never-written' });
  expect(missing.status()).toBe(200);
  expect(await missing.json()).toEqual({ exists: false, id: 'smoke-never-written', data: null });
  expect((await post('/api/db', { op: 'query', coll: 'capyAccounts', query: {} })).status()).toBe(403);
  expect((await post('/api/db', { op: 'delete', path: 'tyShops/smoke-never-written' })).status()).toBe(403);
  expect((await post('/api/db', { op: 'add', coll: 'tyGifts', data: { to: 'x', amt: 999999 } })).status()).toBe(400);
  expect((await request.get(BASE + '/api/db', { headers })).status()).toBe(405);
});

test('WebSocket joins a room and gets the peer list back', async ({ page }) => {
  // On protected previews the upgrade hangs even with the bypass header (Vercel Authentication); api/ws is
  // unchanged by the phases, so this check runs against production when staging is merged.
  test.skip(!!process.env.VERCEL_BYPASS, 'WebSocket upgrades hang behind Vercel preview protection');
  // on a protected preview, the bypass header plus x-vercel-set-bypass-cookie gives the page a cookie the WebSocket handshake carries
  if (process.env.VERCEL_BYPASS) await page.setExtraHTTPHeaders({ ...headers, 'x-vercel-set-bypass-cookie': 'true' });
  await page.goto(BASE + '/', { waitUntil: 'domcontentloaded' });
  const reply = await page.evaluate((url) => new Promise((res, rej) => {
    const ws = new WebSocket(url);
    const t = setTimeout(() => rej(new Error('no peers frame in 10 s')), 10000);
    ws.onopen = () => { ws.send(JSON.stringify({ t: 'hello', clientId: 'smoke-' + Date.now() })); ws.send(JSON.stringify({ t: 'join', room: 'smoke-room' })); };
    ws.onmessage = (m) => { const j = JSON.parse(m.data); if (j.t === 'peers') { clearTimeout(t); ws.close(); res(j); } };
    ws.onerror = () => rej(new Error('websocket error'));
  }), BASE.replace(/^http/, 'ws') + '/api/ws');
  expect(reply.room).toBe('smoke-room');
  expect(reply.peers.length).toBeGreaterThanOrEqual(1);
});
