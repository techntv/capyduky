import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    include: ['test/**/*.test.js'], // Playwright specs live in tests-e2e/ and run with `pnpm e2e`
    testTimeout: 15000,
  },
});
