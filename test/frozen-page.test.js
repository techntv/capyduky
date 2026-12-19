// Phase 1 gate: the built page is legacy/index.html byte for byte, except the listed CDN URLs, which point at
// npm copies that are byte-identical to the cdnjs files.
import { test } from 'vitest';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, mkdtempSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { build } from 'vite';
import { VENDOR } from '../vite.config.js';

const sha = (b) => createHash('sha256').update(b).digest('hex');

test('dist/index.html is the frozen page with only the vendor URLs swapped', async () => {
  const out = mkdtempSync(join(tmpdir(), 'capy-build-'));
  await build({ logLevel: 'silent', build: { outDir: out } });
  const built = readFileSync(join(out, 'index.html'), 'utf8');
  const assets = readdirSync(join(out, 'assets'));
  let undone = built;
  for (const v of VENDOR) {
    const asset = assets.find((a) => a.startsWith(v.name.replace(/\.js$/, '')));
    assert.ok(asset, 'vendor asset emitted: ' + v.name);
    assert.equal(sha(readFileSync(join(out, 'assets', asset))), sha(readFileSync(v.file)), 'asset bytes = npm file: ' + v.name);
    undone = undone.split('/assets/' + asset).join(v.url);
  }
  assert.equal(undone, readFileSync(new URL('../legacy/index.html', import.meta.url), 'utf8'));
  assert.equal((built.match(/cdnjs\.cloudflare\.com|cdn\.jsdelivr\.net/g) || []).length, 0);
}, 60000);

test('framework versions are pinned exactly', () => {
  const p = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'));
  const all = { ...p.dependencies, ...p.devDependencies };
  for (const [name, v] of Object.entries({ phaser: '3.80.1', three: '0.128.0', express: '5.3.0', helmet: '9.0.0', vite: '8.4.4' })) assert.equal(all[name], v, name);
});
