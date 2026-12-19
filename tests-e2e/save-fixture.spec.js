// A save made on the reference build must load with identical progress in every later build.
// GEN_FIXTURE=1 TARGET=ref records tests-e2e/fixtures/save.json from a real reference session (run once),
// including what the reference restores on sign-in (it does not restore every key, e.g. capyDuKy.wallet):
// later builds must restore exactly the same.
import { test, expect } from './fixtures.js';
import { toMenu, openGame, signIn } from './helpers.js';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const FILE = new URL('./fixtures/save.json', import.meta.url).pathname;
const PROGRESS = { 'capyDuKy.xu': '4321', 'capyDuKy.unlocked': '3', 'capyDuKy.wallet': '77' };
const cloudPath = (id) => 'capyAccounts/a' + Buffer.from(id).toString('hex').slice(0, 180); // same as the game's cloudPath

test('save fixture loads with identical progress', async ({ page: firstPage, browser, request, watched }) => {
  let page = firstPage;
  if (process.env.GEN_FIXTURE) {
    const name = await toMenu(page, 'SaveFix');
    await page.evaluate((p) => { for (const [k, v] of Object.entries(p)) localStorage.setItem(k, v); }, PROGRESS);
    await page.reload(); // the game reads the new values and autosaves them into the account record
    await expect(page.getByRole('button', { name: /^Play Start the journey|Sign in/ }).first()).toBeVisible({ timeout: 20000 });
    const id = name.toLowerCase();
    await expect.poll(async () => JSON.parse(await page.evaluate(() => localStorage.getItem('capyDuKy.accounts')))[id]?.data?.['capyDuKy.xu'], { timeout: 15000 }).toBe('4321');
    const record = JSON.parse(await page.evaluate(() => localStorage.getItem('capyDuKy.accounts')))[id];
    mkdirSync(new URL('./fixtures/', import.meta.url).pathname, { recursive: true });
    writeFileSync(FILE, JSON.stringify({ name, record }, null, 2) + '\n');
  }
  const fixture = JSON.parse(readFileSync(FILE, 'utf8'));
  const { name, record } = fixture;
  // the server already holds this player's save (as after playing on another device)
  if (process.env.GEN_FIXTURE) { const ctx = await browser.newContext(); const p2 = await ctx.newPage(); await (await import('./fixtures.js')).preparePage(p2); page = p2; }
  const r = await request.post('/api/db', { data: { op: 'set', path: cloudPath(name.toLowerCase()), data: record } });
  expect(r.status()).toBe(200);
  await openGame(page);
  await signIn(page, name);
  await expect(page.getByRole('button', { name: /^Play Start the journey|English/ }).first()).toBeVisible({ timeout: 15000 });
  const loaded = () => page.evaluate((keys) => Object.fromEntries(keys.map((k) => [k, localStorage.getItem(k)])), Object.keys(record.data));
  if (process.env.GEN_FIXTURE) {
    await page.waitForTimeout(3000); // let the reference finish restoring, then record what it restored
    writeFileSync(FILE, JSON.stringify({ ...fixture, restored: await loaded() }, null, 2) + '\n');
    return;
  }
  await expect.poll(loaded, { timeout: 10000 }).toEqual(fixture.restored);
});
