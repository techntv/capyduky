// US-302 spike: prove the oracle's two halves on 3 screens of the reference (ORACLE=1 TARGET=ref).
import { test, expect, preparePage } from './fixtures.js';
import { openGame, toMenu } from './helpers.js';
import { ORACLE_INIT } from './oracle/capture.js';
import { writeFileSync } from 'node:fs';

test.skip(!process.env.ORACLE, 'oracle spike runs with ORACLE=1');

test('capture renderVals and render x-dc trees for 3 screens', async ({ page }) => {
  await preparePage(page);
  await page.addInitScript(ORACLE_INIT);
  const out = {};
  const grab = async (name) => {
    await expect.poll(() => page.evaluate(() => !!window.__capyLogic), { timeout: 10000 }).toBe(true);
    out[name] = await page.evaluate(() => { const s = window.__oracle.snapshot(); const a = window.__oracle.renderTree(s), b = window.__oracle.renderTree(JSON.parse(JSON.stringify(s))); return { snap: s, tree: a, same: JSON.stringify(a) === JSON.stringify(b) }; });
  };
  await openGame(page); await grab('title');
  await toMenu(page, 'Oracle'); await grab('menu');
  await page.getByRole('button', { name: /^Events$/ }).click(); await grab('events');
  writeFileSync('test-results/oracle-spike.json', JSON.stringify(out));
  for (const [k, v] of Object.entries(out)) {
    const s = JSON.stringify(v.tree);
    console.log(`SPIKE ${k}: snapshot keys ${Object.keys(v.snap).length}, tree ${s.length} chars, handler stubs ${(s.match(/"@[a-zA-Z]/g) || []).length}, anonymous fns ${(s.match(/"@fn"/g) || []).length}`);
    expect(s.length).toBeGreaterThan(1000);
    expect(v.same, k + ': same snapshot renders the same tree').toBe(true);
  }
});
