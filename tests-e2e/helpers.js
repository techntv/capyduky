// Game navigation helpers shared by the parity specs.
import { expect } from '@playwright/test';

export const PW = 'parity-test-pw-1'; // test-only password for accounts in the local in-memory server
let n = 0;
// account names must be unique per run: the server keeps accounts for its whole life (names ≤ 16 chars)
export const uniqueName = (base) => (base.slice(0, 9) + Date.now().toString(36).slice(-5) + (n++ % 10)).slice(0, 16);

export async function openGame(page) {
  await page.goto('/');
  await expect(page.getByRole('button', { name: /Create a new account/ })).toBeVisible({ timeout: 20000 });
  await page.evaluate(() => document.fonts.ready);
}

export async function createAccount(page, name) {
  await page.getByRole('button', { name: /Create a new account/ }).click();
  await expect(page.getByRole('button', { name: /· Create$/ })).toBeVisible(); // the form's "Tạo · Create" button
  await fillForm(page, (name = uniqueName(name)));
  await page.getByRole('button', { name: /· Create$/ }).click();
  await expect(page.getByRole('button', { name: /English/ })).toBeVisible({ timeout: 15000 });
  return name;
}

// The auth form re-renders right after it opens and React reuses its inputs, so a fill can land in the
// other field. Fill, then confirm both values; refill until they hold.
async function fillForm(page, name) {
  const nameBox = page.getByRole('textbox', { name: /Name/ }), pwBox = page.getByRole('textbox', { name: /Password/ });
  await expect(async () => {
    await nameBox.fill(name);
    await pwBox.fill(PW);
    await expect(nameBox).toHaveValue(name, { timeout: 500 });
    await expect(pwBox).toHaveValue(PW, { timeout: 500 });
  }).toPass({ timeout: 10000 });
}

export async function signIn(page, name) {
  await page.getByRole('button', { name: /Sign in/ }).first().click();
  await expect(page.getByRole('button', { name: /· Sign in$/ })).toBeVisible();
  await fillForm(page, name);
  await page.getByRole('button', { name: /Sign in/ }).last().click();
}

export async function toMenu(page, name) {
  await openGame(page);
  name = await createAccount(page, name);
  await page.getByRole('button', { name: /English/ }).click();
  await expect(page.getByRole('button', { name: /Play/ }).first()).toBeVisible();
  return name;
}

// the land screen opens either on the "5 fairy lands" intro (Start) or straight on the land (Enter land)
export async function enterLand(p) {
  await p.getByRole('button', { name: /^Enter land$|^Start$/ }).filter({ visible: true }).first().click();
  const enter = p.getByRole('button', { name: /^Enter land$/ }).filter({ visible: true });
  if (await enter.count()) await enter.first().click();
}
