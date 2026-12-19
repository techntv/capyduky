// `pnpm dev` check (spec AC 11): DEV_URL=http://localhost:3000 pnpm exec playwright test
// The game is served by Vite and the API + WebSocket go through its proxy to the in-memory dev server.
import { test, expect } from '@playwright/test';
import { preparePage } from './fixtures.js';
import { toMenu, enterLand } from './helpers.js';

test('pnpm dev: create an account and see another player online', async ({ page, browser }) => {
  await preparePage(page);
  await toMenu(page, 'DevA');
  const ctx = await browser.newContext(); const b = await ctx.newPage(); await preparePage(b, { seed: 2 });
  await toMenu(b, 'DevB');
  const peers = [];
  page.on('websocket', (ws) => ws.on('framereceived', (f) => { try { const m = JSON.parse(f.payload); if (m.t === 'peers') peers.push(m.peers.length); } catch {} }));
  for (const p of [page, b]) {
    await p.getByRole('button', { name: /^Play Start the journey/ }).click();
    await p.getByRole('button', { name: /Play online/ }).click();
    const nick = p.locator('#capy-name'), nm = p === page ? 'DevA' : 'DevB';
    await expect(async () => { await nick.fill(nm); await expect(nick).toHaveValue(nm, { timeout: 500 }); }).toPass({ timeout: 10000 });
    await nick.press('Enter');
    await expect(nick).toBeHidden({ timeout: 10000 });
    await p.getByText(/Computer/).first().click();
    await enterLand(p);
  }
  await expect.poll(() => Math.max(0, ...peers), { timeout: 15000 }).toBeGreaterThanOrEqual(2);
  await ctx.close();
});
