import { test } from 'vitest';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

test('framework versions are pinned exactly', () => {
  const p = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'));
  const all = { ...p.dependencies, ...p.devDependencies };
  const want = { phaser: '3.80.1', three: '0.128.0', react: '18.3.1', 'react-dom': '18.3.1', express: '5.3.0', helmet: '9.0.0', vite: '8.4.4' };
  for (const [name, v] of Object.entries(want)) assert.equal(all[name], v, name);
});
