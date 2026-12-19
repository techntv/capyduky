// Parity tests. TARGET picks what is served: `ref` = .reference/ (today's deployed site, the baseline),
// `dist` = the Vite build (default; `pnpm e2e` builds first).
import { defineConfig } from '@playwright/test';

const ROOTS = { ref: '.reference', dist: 'dist' };
const TARGET = process.env.TARGET || 'dist';
const ROOT = ROOTS[TARGET] || TARGET;
const HEADERS = TARGET === 'ref' ? '.reference/vercel.json' : 'vercel.json';
const PORT = 4173;
const BASE_URL = process.env.BASE_URL; // set by `pnpm smoke` to test a deployment instead of a local server
const DEV_URL = process.env.DEV_URL; // a running `pnpm dev` (Vite + API proxy): runs dev.spec.js only
const ONLY = BASE_URL ? 'smoke.spec.js' : DEV_URL ? 'dev.spec.js' : null;

export default defineConfig({
  testDir: 'tests-e2e',
  testIgnore: ONLY ? undefined : ['smoke.spec.js', 'dev.spec.js'],
  testMatch: ONLY ? [ONLY] : undefined,
  workers: 1, // one server, deterministic order
  timeout: 60000,
  expect: { toHaveScreenshot: { maxDiffPixels: 50, threshold: 0.1 } },
  snapshotPathTemplate: 'tests-e2e/__screenshots__/{arg}{ext}', // shared by every TARGET: baselines come from ref
  use: {
    baseURL: BASE_URL || DEV_URL || `http://localhost:${PORT}`,
    viewport: { width: 1056, height: 820 },
    deviceScaleFactor: 1,
    reducedMotion: 'reduce',
    locale: 'en-US',
    timezoneId: 'Asia/Ho_Chi_Minh',
    serviceWorkers: 'block',
  },
  webServer: BASE_URL || DEV_URL ? undefined : {
    command: `node dev/server.mjs --root ${ROOT} --headers ${HEADERS}`,
    env: { PORT: String(PORT) },
    url: `http://localhost:${PORT}/`,
    reuseExistingServer: false,
  },
});
