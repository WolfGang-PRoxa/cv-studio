// Utilisation de l'application dans la vraie fenêtre (Electron) : navigation, garde des
// modifications non enregistrées, dialogues et notifications, sans erreur dans la console.
// Lancement : npm run test:layout (sous Linux sans écran : xvfb-run -a npm run test:layout).

import { after, before, describe, test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

import { _electron } from 'playwright-core';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const electronPath = createRequire(import.meta.url)('electron');

describe('app shell', { timeout: 120_000 }, () => {
  let app;
  let win;
  let userData;
  const consoleErrors = [];

  before(async () => {
    userData = fs.mkdtempSync(path.join(os.tmpdir(), 'cv-studio-app-'));
    fs.writeFileSync(path.join(userData, 'settings.json'), JSON.stringify({ language: 'en' }));
    app = await _electron.launch({
      executablePath: electronPath,
      args: [root, '--no-sandbox'],
      cwd: root,
      env: { ...process.env, CV_STUDIO_USER_DATA: userData },
    });
    win = await app.firstWindow();
    win.on('console', (message) => {
      if (message.type() === 'error') consoleErrors.push(message.text());
    });
    win.on('pageerror', (error) => consoleErrors.push(String(error)));
    await win.waitForSelector('.view--library');
  });

  after(async () => {
    await app?.close();
    if (userData) fs.rmSync(userData, { recursive: true, force: true });
  });

  const nav = (label) => win.locator('.nav-item', { hasText: label });

  test('shows the version and the navigation', async () => {
    assert.match(await win.locator('#app-version').textContent(), /^v\d+\.\d+\.\d+/);
    assert.deepEqual(await win.locator('#nav .nav-item').allTextContents(), ['My CVs', 'Reference CV', 'Settings']);
    assert.ok(await nav('My CVs').evaluate((el) => el.classList.contains('is-active')));
  });

  test('moves between views from the sidebar', async () => {
    await nav('Settings').click();
    await win.waitForSelector('.view--settings');
    assert.ok(await nav('Settings').evaluate((el) => el.classList.contains('is-active')));
    assert.ok(!(await nav('My CVs').evaluate((el) => el.classList.contains('is-active'))));
    assert.equal(await win.locator('#view').count(), 1);
  });

  test('opens “Report a problem” with the focus on its title, and closes it with Escape', async () => {
    await win.locator('.view--settings button', { hasText: 'Report a problem' }).click();
    const dialog = win.locator('dialog.app-dialog[open]');
    await dialog.waitFor();
    assert.equal(await dialog.locator('h2').textContent(), 'Report a problem');
    assert.equal(await win.evaluate(() => document.activeElement?.getAttribute('maxlength')), '200');
    await win.keyboard.press('Escape');
    await dialog.waitFor({ state: 'detached' });
  });

  test('asks before leaving a view with unsaved changes', async () => {
    await nav('Reference CV').click();
    await win.waitForSelector('.view--editor');
    const field = win.locator('.form-panel input.input[type="text"]').first();
    await field.fill(`${await field.inputValue()} (test)`);
    await win.waitForSelector('.nav-item.has-changes');

    // Annuler : on reste dans l'éditeur, modifications comprises.
    await nav('My CVs').click();
    const dialog = win.locator('dialog.app-dialog[open]');
    await dialog.waitFor();
    await dialog.locator('button', { hasText: 'Cancel' }).click();
    await dialog.waitFor({ state: 'detached' });
    assert.equal(await win.locator('.view--editor').count(), 1);
    assert.match(await field.inputValue(), /\(test\)$/);

    // Quitter sans enregistrer : la bibliothèque s'affiche et la pastille disparaît.
    await nav('My CVs').click();
    await dialog.waitFor();
    await dialog.locator('button', { hasText: 'Leave without saving' }).click();
    await win.waitForSelector('.view--library');
    assert.equal(await win.locator('.nav-item.has-changes').count(), 0);
  });

  test('saves the reference CV and confirms it with a notification', async () => {
    assert.equal(await win.evaluate(() => typeof window.cvStudio?.navigate), 'function');
    await win.evaluate(() => window.cvStudio.navigate('editor'));
    await win.waitForSelector('.view--editor');
    const field = win.locator('.form-panel input.input[type="text"]').first();
    await field.fill(`${await field.inputValue()} (saved)`);
    await win.locator('.view--editor .view-actions button', { hasText: 'Save' }).click();
    const notice = win.locator('#toasts .toast.is-visible');
    await notice.waitFor();
    assert.match(await notice.textContent(), /2/);
    assert.equal(await win.locator('.nav-item.has-changes').count(), 0);
  });

  test('keeps the console free of errors', () => {
    assert.deepEqual(consoleErrors, []);
  });
});

describe('first launch', { timeout: 120_000 }, () => {
  let app;
  let userData;

  after(async () => {
    await app?.close();
    if (userData) fs.rmSync(userData, { recursive: true, force: true });
  });

  test('asks for the language, then shows the app in that language', async () => {
    userData = fs.mkdtempSync(path.join(os.tmpdir(), 'cv-studio-first-'));
    app = await _electron.launch({
      executablePath: electronPath,
      args: [root, '--no-sandbox'],
      cwd: root,
      env: { ...process.env, CV_STUDIO_USER_DATA: userData },
    });
    const win = await app.firstWindow();
    const dialog = win.locator('dialog.app-dialog[open] .language-setup');
    await dialog.waitFor();
    // Le choix proposé (langue du système) a le focus.
    assert.ok(await win.evaluate(() => document.activeElement?.classList.contains('is-suggested')));
    await dialog.locator('button[lang="fr"]').click();
    await win.waitForFunction(() => document.querySelector('.nav-item')?.textContent?.includes('Mes CV'));
    const settings = JSON.parse(fs.readFileSync(path.join(userData, 'settings.json'), 'utf8'));
    assert.equal(settings.language, 'fr');
  });
});
