// Game states the template oracle captures (tests-e2e/oracle.spec.js, ORACLE=1 TARGET=ref). Each group runs in a
// fresh page; after each step the snapshot { ...props, ...renderVals() } is saved as fixtures/oracle/<step>.json.gz.
// Not covered: paid content, mini-game screens past their first one (except the Mukbang market; the Merge shop button sits under an overlay),
// Land 2-5, online/multiplayer screens, and transient toasts (the sc-if variants flip those flags instead).
import { expect } from '@playwright/test';
import { openGame, createAccount, toMenu } from './helpers.js';

const click = (p, name) => p.getByRole('button', { name }).first().click();
const settle = (p) => p.waitForTimeout(700);
async function backToMenu(p) { // panels open over the menu, so close first (as screens.spec.js does)
  for (const name of [/^Close$/, /^← Back/]) {
    const b = p.getByRole('button', { name }).first();
    if (await b.isVisible().catch(() => false)) { await b.click(); break; }
  }
  await expect(p.getByRole('button', { name: /^Play Start the journey/ })).toBeVisible();
}
const menuPanel = (label) => async (p) => { await backToMenu(p); await click(p, new RegExp('^' + label)); };
const setProps = (props) => (p) => p.evaluate((o) => window.__dcSetProps('Root', o), props);
const game = (name) => async (p) => { await click(p, /^More games/); await click(p, name); await p.waitForTimeout(2000); };

export const EVENT_PREVIEWS = ['auto', 'tet', 'trungthu', 'halloween', 'xmas', 'bday', 'bday23', 'patin', 'sleep', 'choco', 'none'];

export const GROUPS = [
  { name: 'auth', steps: [
    ['title', openGame],
    ['create-account', async (p) => { await click(p, /Create a new account/); await expect(p.getByRole('button', { name: /· Create$/ })).toBeVisible(); }],
  ] },
  { name: 'sign-in', steps: [
    ['sign-in', async (p) => { await openGame(p); await click(p, /Sign in/); await expect(p.getByRole('button', { name: /· Sign in$/ })).toBeVisible(); }],
  ] },
  { name: 'title-en', init: () => localStorage.setItem('capyDuKy.lang', 'en'), steps: [['title-en', openGame]] },
  { name: 'menu-en', steps: [
    ['language', async (p) => { await openGame(p); await createAccount(p, 'OrMenu'); }],
    ['menu', async (p) => { await click(p, /English/); await expect(p.getByRole('button', { name: /^Play Start the journey/ })).toBeVisible(); }],
    ['events', menuPanel('Events')],
    ['code', menuPanel('Code')],
    ['outfits', menuPanel('Outfits')],
    ['souvenirs', menuPanel('Souvenirs')],
    ['menu-settings', menuPanel('Settings')],
    ['more-games', menuPanel('More games')],
  ] },
  { name: 'menu-vi', steps: [
    ['menu-vi', async (p) => { await toMenu(p, 'OrVi'); await click(p, /^VI$/); }],
    ['events-vi', async (p) => { await click(p, /Sự kiện|Events/); }],
  ] },
  { name: 'props', steps: [
    ...EVENT_PREVIEWS.map((ev, i) => ['menu-ev-' + ev, i === 0 ? async (p) => { await toMenu(p, 'OrProps'); await setProps({ eventPreview: ev })(p); } : setProps({ eventPreview: ev })]),
    ['menu-sound-off-lives-6', setProps({ eventPreview: 'auto', sound: false, lives: 6 })],
  ] },
  { name: 'merge', steps: [
    ['merge', async (p) => { await toMenu(p, 'OrMerge'); await game(/^1 · Merge/)(p); }],
  ] },
  { name: 'mukbang', steps: [
    ['mukbang', async (p) => { await toMenu(p, 'OrMuk'); await game(/^2 · Mukbang/)(p); }],
    ['mukbang-market', (p) => click(p, /^Market/)],
  ] },
  { name: 'tycoon', steps: [['tycoon', async (p) => { await toMenu(p, 'OrTycoon'); await game(/^3 · Capy Tycoon/)(p); }]] },
  { name: 'studio', steps: [['studio', async (p) => { await toMenu(p, 'OrStudio'); await game(/^4 · Capies Studio/)(p); }]] },
  { name: 'land', steps: [
    ['play', async (p) => { await toMenu(p, 'OrLand'); await click(p, /^Play Start the journey/); }],
    ['land1', (p) => p.getByText(/Computer/).first().click()],
    ['land1-shop', (p) => click(p, /Open shop/)],
    ['land1-settings', async (p) => { await click(p, /^Back$/); await click(p, /^Settings$/); }],
  ] },
];
export { settle };
