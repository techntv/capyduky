// DOM screens compared pixel by pixel with the reference build (baselines recorded with TARGET=ref).
import { test, expect } from './fixtures.js';
import { openGame, createAccount, toMenu } from './helpers.js';
import { SCREENSHOT_CSS } from './masks.js';
import { writeFileSync, mkdirSync } from 'node:fs';

mkdirSync('test-results', { recursive: true });
const STYLE = 'test-results/screenshot.css';
writeFileSync(STYLE, SCREENSHOT_CSS);

// account names are unique per run, so text that shows them (greetings, the account chip) is masked
const named = (page) => [page.getByRole('status'), page.getByText(/^Hi |Xin chào/)];
const shot = (page, name) => expect(page).toHaveScreenshot(name, { stylePath: STYLE, animations: 'disabled', caret: 'hide', mask: named(page) });

test('title screen', async ({ page, watched }) => {
  await openGame(page);
  await shot(page, 'title.png');
});

test('create-account form', async ({ page, watched }) => {
  await openGame(page);
  await page.getByRole('button', { name: /Create a new account/ }).click();
  await shot(page, 'create-account.png');
});

test('language screen', async ({ page, watched }) => {
  await openGame(page);
  await createAccount(page, 'ShotLang');
  await shot(page, 'language.png');
});

test('menu and its screens', async ({ page, watched }) => {
  await toMenu(page, 'ShotMenu');
  await shot(page, 'menu.png');
  for (const [label, file] of [['Events', 'events.png'], ['Code', 'code.png'], ['Outfits', 'outfits.png'], ['Souvenirs', 'souvenirs.png'], ['More games', 'more-games.png']]) {
    await page.getByRole('button', { name: new RegExp(label) }).first().click();
    await shot(page, file);
        await openMenuAgain(page);
  }
});

async function openMenuAgain(page) {
  // panels open over the menu (the Play button stays "visible" underneath), so close first
  for (const name of [/^Close$/, /^← Back/]) {
    const b = page.getByRole('button', { name }).first();
    if (await b.isVisible().catch(() => false)) { await b.click(); break; }
  }
  await expect(page.getByRole('button', { name: /^Close$/ })).toHaveCount(0);
  await expect(page.getByRole('button', { name: /^Play Start the journey/ })).toBeVisible();
}

test('land shop and settings', async ({ page, watched }) => {
  await toMenu(page, 'ShotLand');
  await page.getByRole('button', { name: /^Play Start the journey/ }).click();
  await page.getByText(/Computer/).first().click();
  await page.getByRole('button', { name: /Open shop/ }).click();
  await shot(page, 'shop.png');
  await page.getByRole('button', { name: /^Back$/ }).click();
  await page.getByRole('button', { name: /^Settings$/ }).click();
  await shot(page, 'settings.png');
});
