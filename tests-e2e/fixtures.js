// Shared setup for every parity test: CDN/fonts from a recorded HAR, a fixed clock, seeded Math.random,
// and a CSP watcher. Tests import { test, expect } from here instead of '@playwright/test'.
import { test as base, expect } from '@playwright/test';

export const FIXED_TIME = '2026-12-19T09:00:00+07:00';
const HAR = new URL('./har/cdn.har', import.meta.url).pathname;
const CDN = /^https:\/\/(cdnjs\.cloudflare\.com|cdn\.jsdelivr\.net|fonts\.googleapis\.com|fonts\.gstatic\.com)\//;
const REF = (process.env.TARGET || 'dist') === 'ref';
// the reference's x-dc template keeps onClick="{{ … }}" placeholders, which Chromium reports; the React build has none
export const KNOWN_CSP = Number(process.env.KNOWN_CSP ?? (REF ? 3 : 0));

// seed: a second player in the same test needs its own, or both pages build the same shim clientId (seeded
// Math.random + frozen clock) and the server sees one player
export async function preparePage(page, { seed = 0x9e3779b9 } = {}) {
  await page.routeFromHAR(HAR, { url: CDN, update: !!process.env.RECORD_HAR, notFound: process.env.RECORD_HAR ? 'fallback' : 'abort' });
  if (!process.env.NO_CLOCK) await page.clock.install({ time: new Date(FIXED_TIME) });
  await page.addInitScript((seed) => {
    let a = seed; // mulberry32: same sequence on every run
    Math.random = () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    window.__csp = [];
    new ReportingObserver((rs) => { for (const r of rs) window.__csp.push(r.body.effectiveDirective + ' ' + (r.body.blockedURL || 'inline')); }, { types: ['csp-violation'], buffered: true }).observe();
  }, seed);
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  const cdnHits = [];
  page.on('request', (r) => { if (/cdnjs\.cloudflare\.com|cdn\.jsdelivr\.net/.test(r.url())) cdnHits.push(r.url()); });
  const notFound = []; // the reference fetches ~140 {{ … }} placeholder URLs; the build must fetch none
  page.on('response', (r) => { if (r.status() === 404) notFound.push(r.url()); });
  return { errors, cdnHits, notFound };
}

export async function cspReports(page) {
  return page.evaluate(() => new Promise((res) => setTimeout(() => res(window.__csp || []), 300)));
}

export const test = base.extend({
  watched: async ({ page }, use) => {
    const w = await preparePage(page);
    await use(w);
    const csp = await cspReports(page).catch(() => []);
    expect(csp.filter((c) => !c.startsWith('script-src-attr')), 'CSP violations: ' + csp.join(', ')).toEqual([]);
    expect(csp.length, 'unexpected script-src-attr reports: ' + csp.join(', ')).toBeLessThanOrEqual(KNOWN_CSP);
    expect(w.errors, 'page errors').toEqual([]);
    // from phase 1 the build loads nothing from cdnjs/jsdelivr (the reference still does)
    if (!REF) expect(w.cdnHits, 'CDN script requests').toEqual([]);
    if (!REF) expect(w.notFound, '404 responses').toEqual([]);
  },
});
export { expect };

// the game's own buttons, by visible text (Vietnamese + English labels are both on screen)
export const button = (page, text) => page.getByRole('button', { name: text }).first();
