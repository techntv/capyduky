import { test } from 'vitest';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

// The game used to be one 7,000-line page; keep every source file small enough to read.
const MAX = 800;
const SRC = join(import.meta.dirname, '..', 'src');

test(`no file under src/ is over ${MAX} lines`, () => {
  const files = readdirSync(SRC, { recursive: true }).filter((f) => /\.(js|jsx|css)$/.test(f));
  assert.ok(files.length > 20);
  const big = files.map((f) => [f, readFileSync(join(SRC, f), 'utf8').split('\n').length]).filter(([, n]) => n > MAX);
  assert.deepEqual(big, []);
});
