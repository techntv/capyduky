// Gameplay and online flows, checked by state (HUD text, WebSocket presence frames, saved progress),
// because headless canvas pixels are not deterministic (spec amendment 4).
import { test, expect, preparePage } from './fixtures.js';
import { openGame, createAccount, signIn, toMenu } from './helpers.js';

// the land screen opens either on the "5 fairy lands" intro (Start) or straight on the land (Enter land)
async function enterLand(p) {
  await p.getByRole('button', { name: /^Enter land$|^Start$/ }).filter({ visible: true }).first().click();
  const enter = p.getByRole('button', { name: /^Enter land$/ }).filter({ visible: true });
  if (await enter.count()) await enter.first().click();
}

const presenceFrames = (page) => {
  const frames = [];
  page.on('websocket', (ws) => ws.on('framesent', (f) => { try { const m = JSON.parse(f.payload); if (m.t === 'presence') frames.push(m.p); } catch {} }));
  page.on('websocket', (ws) => ws.on('framereceived', (f) => { try { const m = JSON.parse(f.payload); if (m.t === 'peers') frames.push({ peers: m.peers.map((p) => p.peer) }); } catch {} }));
  return frames;
};

test('account created in one browser signs in from another', async ({ page, browser, watched }) => {
  await openGame(page);
  const name = await createAccount(page, 'FlowTwo');
  const ctx = await browser.newContext();
  const other = await ctx.newPage();
  await preparePage(other);
  await openGame(other);
  await signIn(other, name);
  await expect(other.getByRole('button', { name: /English/ })).toBeVisible();
  await ctx.close();
});

test('Land 1: the player moves and jumps', async ({ page, watched }) => {
  await toMenu(page, 'FlowLand');
  await page.getByRole('button', { name: /^Play Start the journey/ }).click();
  await page.getByText(/Computer/).first().click();
  const hud = page.getByText(/Land\s*1\s*\/\s*5/).filter({ visible: true });
  await expect(hud).toBeVisible();
  await enterLand(page);
  await page.keyboard.down('ArrowRight'); await page.waitForTimeout(800); await page.keyboard.up('ArrowRight');
  await page.keyboard.press('Space');
  await expect(hud).toBeVisible();
  await expect(page.getByRole('button', { name: /Open shop/ })).toBeVisible();
});

test('Play online: two players see each other move', async ({ page, browser, watched }) => {
  const framesA = presenceFrames(page);
  await toMenu(page, 'OnlineA');
  const ctx = await browser.newContext();
  const b = await ctx.newPage();
  await preparePage(b);
  const framesB = presenceFrames(b);
  await toMenu(b, 'OnlineB');
  for (const p of [page, b]) {
    await p.getByRole('button', { name: /^Play Start the journey/ }).click();
    await p.getByRole('button', { name: /Play online/ }).click();
    // the online nickname form re-renders as it opens (same as the account form): fill until the value holds
    const nick = p.locator('#capy-name'), nm = p === page ? 'OnA' : 'OnB';
    await expect(async () => { await nick.fill(nm); await expect(nick).toHaveValue(nm, { timeout: 500 }); }).toPass({ timeout: 10000 });
    await nick.press('Enter');
    await expect(nick).toBeHidden({ timeout: 10000 });
    await p.getByText(/Computer/).first().click();
    await enterLand(p);
  }
  await expect.poll(() => framesA.some((f) => f.peers?.length >= 2), { timeout: 15000 }).toBe(true);
  await expect.poll(() => framesB.some((f) => f.peers?.length >= 2), { timeout: 15000 }).toBe(true);
  const before = framesA.filter((f) => typeof f.x === 'number').at(-1)?.x;
  await page.keyboard.down('ArrowRight'); await page.waitForTimeout(1000); await page.keyboard.up('ArrowRight');
  await expect.poll(() => framesA.filter((f) => typeof f.x === 'number').at(-1)?.x, { timeout: 5000 }).not.toBe(before);
  await ctx.close();
});

test('save and reload keeps progress', async ({ page, watched }) => {
  await toMenu(page, 'FlowSave');
  // the autosave copies the language choice into the account record a moment after the menu shows
  await expect.poll(() => page.evaluate(() => localStorage.getItem('capyDuKy.accounts') || ''), { timeout: 10000 }).toContain('"capyDuKy.lang":"en"');
  const before = await page.evaluate(() => Object.fromEntries(Object.keys(localStorage).filter((k) => k.startsWith('capyDuKy.')).map((k) => [k, localStorage.getItem(k)])));
  await page.reload();
  await expect(page.getByRole('button', { name: /^Play Start the journey|Sign in|Create a new account/ }).first()).toBeVisible({ timeout: 20000 });
  const after = await page.evaluate(() => Object.fromEntries(Object.keys(localStorage).filter((k) => k.startsWith('capyDuKy.')).map((k) => [k, localStorage.getItem(k)])));
  expect(after).toEqual(before);
});

test('Capy Tycoon 3D opens and renders', async ({ page, watched }) => {
  await toMenu(page, 'Flow3D');
  await page.getByRole('button', { name: /^More games/ }).click();
  await page.getByRole('button', { name: /Capy Tycoon 3D/ }).click();
  await expect.poll(() => page.evaluate(() => typeof window.THREE), { timeout: 20000 }).toBe('object');
  await expect.poll(() => page.locator('canvas').count(), { timeout: 10000 }).toBeGreaterThan(1);
  await expect(page.getByText(/Could not (start|load) the 3D game/)).toHaveCount(0);
});

test('a gift sent by one player reaches the other live', async ({ page, browser, watched }) => {
  await toMenu(page, 'GiftA');
  const ctx = await browser.newContext();
  const b = await ctx.newPage();
  await preparePage(b);
  await toMenu(b, 'GiftB');
  // B listens the way the tea shop does (tyGifts where to == me); A sends through the same db API
  await b.evaluate(async () => {
    window.__gifts = [];
    const db = await window.claude.use('db');
    db.collection('tyGifts').where('to', '==', 'gift-b').onSnapshot((s) => { window.__gifts = s.docs.map((d) => d.data().amt); });
  });
  await page.evaluate(async () => (await window.claude.use('db')).collection('tyGifts').add({ to: 'gift-b', from: 'gift-a', amt: 2000, t: Date.now() }));
  await expect.poll(() => b.evaluate(() => window.__gifts), { timeout: 10000 }).toContain(2000);
  await ctx.close();
});
