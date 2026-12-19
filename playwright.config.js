// Parity tests. TARGET picks what is served: `ref` = .reference/ (today's deployed site, the baseline),
// `public` = the working tree before Vite (phases 0-S), `dist` = the Vite build (phase 1 on).
import { defineConfig } from '@playwright/test';

const ROOTS = { ref: '.reference', public: 'public', dist: 'dist' };
const TARGET = process.env.TARGET || 'public';
const ROOT = ROOTS[TARGET] || TARGET;
const HEADERS = TARGET === 'ref' ? '.reference/vercel.json' : 'vercel.json';
const PORT = 4173;
const BASE_URL = process.env.BASE_URL; // set by `pnpm smoke` to test a deployment instead of a local server

export default defineConfig({
  testDir: 'tests-e2e',
  testIgnore: BASE_URL ? undefined : ['smoke.spec.js'],
  testMatch: BASE_URL ? ['smoke.spec.js'] : undefined,
  workers: 1, // one server, deterministic order
  timeout: 60000,
  expect: { toHaveScreenshot: { maxDiffPixels: 50, threshold: 0.1 } },
  snapshotPathTemplate: 'tests-e2e/__screenshots__/{arg}{ext}', // shared by every TARGET: baselines come from ref
  use: {
    baseURL: BASE_URL || `http://localhost:${PORT}`,
    viewport: { width: 1056, height: 820 },
    deviceScaleFactor: 1,
    reducedMotion: 'reduce',
    locale: 'en-US',
    timezoneId: 'Asia/Ho_Chi_Minh',
    serviceWorkers: 'block',
  },
  webServer: BASE_URL ? undefined : {
    command: `node dev/server.mjs --root ${ROOT} --headers ${HEADERS}`,
    env: { PORT: String(PORT) },
    url: `http://localhost:${PORT}/`,
    reuseExistingServer: false,
  },
});
