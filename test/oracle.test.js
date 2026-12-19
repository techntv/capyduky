// US-402 oracle, Node side: for every captured snapshot (tests-e2e/fixtures/oracle, recorded from the reference by
// `ORACLE=1 TARGET=ref pnpm exec playwright test oracle.spec.js`) and every sc-if variant of it, src/game/view.jsx
// must render the same tree as x-dc's compiled template (source/support.js in jsdom). The Playwright spec runs the
// same comparison against x-dc in Chromium.
import { describe, it, expect } from 'vitest';
import { readdirSync, readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { render } from '../src/game/view.jsx';
import { toTree, stub, applyOp } from '../tests-e2e/oracle/tree.js';
import { bootXdc, ifOps, legacyTemplate } from '../tests-e2e/oracle/xdc-jsdom.js';

const DIR = new URL('../tests-e2e/fixtures/oracle/', import.meta.url);
const files = readdirSync(DIR).filter((f) => f.endsWith('.json.gz')).sort();
const tree = (r, snap) => JSON.stringify(toTree(r(stub(snap))));

describe('view.jsx matches x-dc on the oracle snapshots', async () => {
  const template = legacyTemplate();
  const x = await bootXdc(template);
  const ops = ifOps(template);

  it('has snapshots and the comparison sees real trees', () => {
    expect(files.length).toBeGreaterThan(20);
    const menu = JSON.parse(gunzipSync(readFileSync(new URL('menu.json.gz', DIR))));
    const t = tree(x.tpl, menu);
    expect(t.length).toBeGreaterThan(20000);
    expect(t).toContain('"onClick":"@');
    expect(tree(render, { ...menu, isHome: !menu.isHome })).not.toBe(t);
  });

  it.each(files)('%s and its sc-if variants', (f) => {
    const snap = JSON.parse(gunzipSync(readFileSync(new URL(f, DIR))));
    const diffs = [];
    for (const v of [{ snap }, ...ops.map((op) => ({ op, snap: applyOp(snap, op) }))]) {
      if (v.snap && tree(render, v.snap) !== tree(x.tpl, v.snap)) diffs.push(JSON.stringify(v.op ?? 'snapshot'));
    }
    expect(diffs).toEqual([]);
  });
});
