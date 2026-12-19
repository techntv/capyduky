// US-402 element-tree oracle (ORACLE=1 TARGET=ref): capture { ...props, ...renderVals() } snapshots of the reference
// in every state of oracle-states.js, then check that src/game/view.jsx renders the same tree as x-dc's compiled
// template (in Chromium) for every snapshot and every sc-if variant of it. Only snapshots are stored (gzipped JSON); x-dc trees
// are recomputed in the page and compared by SHA-1 of their JSON (full trees are fetched only to report a diff).
import { test, expect, preparePage } from './fixtures.js';
import { openGame } from './helpers.js';
import { ORACLE_INIT } from './oracle/capture.js';
import { GROUPS, settle } from './oracle-states.js';
import { toTree, stub, sha1, applyOp } from './oracle/tree.js';
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { gzipSync, gunzipSync } from 'node:zlib';
import { execFileSync } from 'node:child_process';

test.skip(!process.env.ORACLE, 'the template oracle runs with ORACLE=1 TARGET=ref');
const DIR = 'tests-e2e/fixtures/oracle';

for (const g of GROUPS) {
  test(`capture: ${g.name}`, async ({ page }) => {
    mkdirSync(DIR, { recursive: true });
    await preparePage(page);
    await page.addInitScript(ORACLE_INIT);
    if (g.init) await page.addInitScript(g.init);
    for (const [name, go] of g.steps) {
      await go(page);
      await settle(page);
      await expect.poll(() => page.evaluate(() => !!window.__capyLogic)).toBe(true);
      const snap = await page.evaluate(() => window.__oracle.snapshot());
      writeFileSync(`${DIR}/${name}.json.gz`, gzipSync(JSON.stringify(snap) + '\n'));
    }
  });
}

// first differing path between two trees, for the report
function firstDiff(a, b, at = '') {
  if (JSON.stringify(a) === JSON.stringify(b)) return null;
  if (!a || !b || typeof a !== 'object' || typeof b !== 'object') return `${at}: x-dc ${JSON.stringify(a)?.slice(0, 200)} / view ${JSON.stringify(b)?.slice(0, 200)}`;
  for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) { const d = firstDiff(a[k], b[k], at + '/' + k); if (d) return d; }
  return at;
}

test('view.jsx renders the same trees as x-dc on every snapshot and sc-if variant', async ({ page }) => {
  test.setTimeout(600000);
  await preparePage(page);
  await page.addInitScript(ORACLE_INIT);
  await openGame(page);
  // the runtime recompiles the raw <x-dc> source fetched after boot; wait for that template
  await expect.poll(() => page.evaluate(async () => {
    const r = window.__dcRegistry, e = typeof r.get === 'function' ? r.get('Root') : r.Root;
    const src = await (await fetch(location.href)).text(), m = /<x-dc(?:\s[^>]*)?>/.exec(src);
    return !!window.__capyLogic && e.html === src.slice(m.index + m[0].length, src.lastIndexOf('</x-dc>'));
  }), { timeout: 15000 }).toBe(true);
  const { render } = (await (await import('vite')).runnerImport('/src/game/view.jsx')).module; // follows the screen imports
  const ops = JSON.parse(execFileSync(process.execPath, ['--input-type=module', '-e',
    "import { ifOps, legacyTemplate } from './tests-e2e/oracle/xdc-jsdom.js'; process.stdout.write(JSON.stringify(ifOps(legacyTemplate())))"], { encoding: 'utf8' }));
  const files = readdirSync(DIR).filter((f) => f.endsWith('.json.gz')).sort();
  expect(files.length).toBeGreaterThan(0);
  const diffs = [];
  let compared = 0;
  for (const f of files) {
    const snap = JSON.parse(gunzipSync(readFileSync(`${DIR}/${f}`)));
    const theirs = await page.evaluate(async ({ snap, ops, applySrc }) => {
      const apply = new Function('return ' + applySrc)();
      const hash = async (s) => [...new Uint8Array(await crypto.subtle.digest('SHA-1', new TextEncoder().encode(JSON.stringify(window.__oracle.renderTree(s)))))].map((b) => b.toString(16).padStart(2, '0')).join('');
      const out = [await hash(snap)];
      for (const op of ops) { const s = apply(snap, op); out.push(s ? await hash(s) : null); }
      return out;
    }, { snap, ops, applySrc: applyOp.toString() });
    const variants = [snap, ...ops.map((op) => applyOp(snap, op))];
    for (let i = 0; i < variants.length; i++) {
      if (!variants[i]) continue;
      compared++;
      const mine = toTree(render(stub(variants[i])));
      if (sha1(JSON.stringify(mine)) === theirs[i]) continue;
      const want = await page.evaluate((s) => window.__oracle.renderTree(s), variants[i]);
      diffs.push(`${f}${i ? ' with ' + JSON.stringify(ops[i - 1]) : ''}: ${firstDiff(want, mine) ?? 'same tree, different JSON order'}`);
    }
  }
  console.log(`ORACLE: ${files.length} snapshots, ${compared} trees compared (snapshots + sc-if variants), ${diffs.length} differences`);
  expect(diffs).toEqual([]);
});
