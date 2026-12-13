// Settings view in the real window (Electron): updates, appearance, window size, sync, shortcuts,
// GitHub, data and language. The sync service and the GitHub API point at an address that does not
// answer, so the test never depends on the network.
// Run: npm run test:layout (on Linux without a screen: xvfb-run -a npm run test:layout).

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
const nowhere = 'http://127.0.0.1:9';

describe('settings view', { timeout: 120_000 }, () => {
  let app;
  let win;
  let userData;
  const consoleErrors = [];
  const savedSettings = () => JSON.parse(fs.readFileSync(path.join(userData, 'settings.json'), 'utf8'));
  const notice = (text) => win.locator('#toasts .toast', { hasText: text });
  // The settings file is written by the main process, shortly after the change.
  const settled = async (check) => {
    for (let tries = 0; tries < 40; tries += 1) {
      try {
        if (check(savedSettings())) return;
      } catch {
        // Being rewritten: read it again.
      }
      await new Promise((resolve) => setTimeout(resolve, 50));
    }
    assert.fail(`settings.json never matched: ${JSON.stringify(savedSettings())}`);
  };

  before(async () => {
    userData = fs.mkdtempSync(path.join(os.tmpdir(), 'cv-studio-settings-'));
    fs.writeFileSync(path.join(userData, 'settings.json'), JSON.stringify({ language: 'en' }));
    app = await _electron.launch({
      executablePath: electronPath,
      args: [root, '--no-sandbox'],
      cwd: root,
      env: {
        ...process.env,
        CV_STUDIO_USER_DATA: userData,
        CV_STUDIO_SYNC_URL: nowhere,
        CV_STUDIO_GITHUB_API: nowhere,
      },
    });
    win = await app.firstWindow();
    win.on('console', (message) => {
      if (message.type() === 'error') consoleErrors.push(message.text());
    });
    win.on('pageerror', (error) => consoleErrors.push(String(error)));
    await win.waitForSelector('.view--library');
    await win.locator('.nav-item', { hasText: 'Settings' }).click();
    await win.waitForSelector('.view--settings');
  });

  after(async () => {
    await app?.close();
    if (userData) fs.rmSync(userData, { recursive: true, force: true });
  });

  test('turns automatic updates off and on, and saves the choice', async () => {
    const toggle = win.getByLabel('Check for and install updates automatically at launch');
    const initial = await toggle.isChecked();
    await toggle.click();
    await notice(initial ? 'Automatic updates turned off' : 'Automatic updates turned on').waitFor();
    await settled((saved) => saved.autoUpdate === !initial);
    await toggle.click();
    await notice(initial ? 'Automatic updates turned on' : 'Automatic updates turned off').waitFor();
    await settled((saved) => saved.autoUpdate === initial);
  });

  test('switches the appearance to dark', async () => {
    await win.locator('select.input--setting').nth(1).selectOption('dark');
    await win.waitForFunction(() => document.documentElement.dataset.appTheme === 'dark');
    await settled((saved) => saved.appTheme === 'dark');
  });

  test('sets a custom window size with the frame and the fields', async () => {
    await win.getByText('Custom size and position').click();
    const frameWindow = win.locator('.frame-window');
    await frameWindow.waitFor();
    const width = win.getByLabel('Width');
    await width.fill('1000');
    await win.waitForFunction(() =>
      /^1000 × \d+$/.test(document.querySelector('.frame-window-label')?.textContent ?? ''),
    );
    await settled((saved) => saved.window?.mode === 'custom' && saved.window.bounds.width === 1000);
  });

  test('offers the account sign-in, then says the service cannot be reached', async () => {
    await win.getByText('GitHub or Google account').click();
    await win
      .getByText(/Looking for the sync service…|Sync service unreachable/)
      .first()
      .waitFor();
    await win.getByText('Sync service unreachable: check the Internet connection, then try again.').waitFor();
    await win.locator('.sync-form button', { hasText: 'Cancel' }).click();
    assert.equal(await win.locator('.sync-form', { hasText: 'Sync service unreachable' }).count(), 0);
    assert.notEqual(savedSettings().sync?.mode, 'cloud');
  });

  test('says shortcuts are only for Windows', async () => {
    await win.getByText('Shortcuts are only available on Windows.').waitFor();
  });

  // Without a token (CI) or with one but no network (the GitHub API points nowhere), publishing is off.
  test('finishes checking the GitHub connection, which cannot publish here', async () => {
    await win.locator('.github-status.is-error', { hasText: /^Cannot publish: / }).waitFor();
    assert.equal(await win.getByText('Checking the connection…').count(), 0);
  });

  test('restores the original base after asking', async () => {
    await win.locator('.settings button', { hasText: 'Restore the original base' }).click();
    const dialog = win.locator('dialog.app-dialog[open]');
    await dialog.waitFor();
    await dialog.locator('button', { hasText: /^Restore$/ }).click();
    await notice('Original base restored').waitFor();
  });

  test('switches the interface to French', async () => {
    await win.locator('select.input--setting').first().selectOption('fr');
    await win.waitForSelector('.view--settings');
    await win.locator('.nav-item', { hasText: 'Paramètres' }).waitFor();
    await settled((saved) => saved.language === 'fr');
  });

  test('logs no error in the console', () => {
    assert.deepEqual(consoleErrors, []);
  });
});
