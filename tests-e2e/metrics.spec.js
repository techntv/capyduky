// Load cost compared with the reference: bytes downloaded until the title screen shows, and the median
// time to get there, each the median of 5 loads. MEASURE_REF=1 TARGET=ref records tests-e2e/fixtures/metrics-ref.json.
// Thresholds: bytes <= reference + 0.1% (loads differ by a few bytes run to run; a real regression such as a
// duplicated library is hundreds of KB), median time <= reference x 1.10.
import { test, expect, preparePage } from './fixtures.js';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const FILE = new URL('./fixtures/metrics-ref.json', import.meta.url).pathname;

async function measure(browser) {
  const ctx = await browser.newContext();
  const page = await ctx.newPage();
  await preparePage(page);
  let bytes = 0; const pending = [];
  // count every finished response's body, and wait for all of them (HAR-replayed bodies arrive late)
  page.on('requestfinished', (req) => pending.push(req.response().then((r) => r.body()).then((b) => { bytes += b.length; }, () => {})));
  const t0 = Date.now();
  await page.goto('/');
  await expect(page.getByRole('button', { name: /Create a new account/ })).toBeVisible({ timeout: 20000 });
  const ms = Date.now() - t0;
  await page.waitForTimeout(300);
  await Promise.all(pending);
  await ctx.close();
  return { bytes, ms };
}

test('load size and time to title are no worse than the reference', async ({ browser }) => {
  const runs = [];
  for (let i = 0; i < 5; i++) runs.push(await measure(browser));
  const mid = (xs) => xs.sort((a, b) => a - b)[2]; // median of 5: one odd load (a duplicated network event) doesn't decide
  const bytes = mid(runs.map((r) => r.bytes));
  const median = mid(runs.map((r) => r.ms));
  console.log(`metrics: bytes ${bytes}, median time-to-title ${median} ms`);
  if (process.env.MEASURE_REF) {
    mkdirSync(new URL('./fixtures/', import.meta.url).pathname, { recursive: true });
    writeFileSync(FILE, JSON.stringify({ bytes, median }, null, 2) + '\n');
    return;
  }
  const ref = JSON.parse(readFileSync(FILE, 'utf8'));
  expect(bytes, `bytes vs reference ${ref.bytes}`).toBeLessThanOrEqual(Math.ceil(ref.bytes * 1.001));
  expect(median, `median ms vs reference ${ref.median}`).toBeLessThanOrEqual(Math.ceil(ref.median * 1.1));
});
