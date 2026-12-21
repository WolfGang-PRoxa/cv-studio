// Raccourcis de toute la fenêtre (F1, Ctrl + virgule, Ctrl + W) et option « Garder CV Studio dans la zone
// de notification », dans la vraie fenêtre (Electron).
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

async function launch(settings) {
  const userData = fs.mkdtempSync(path.join(os.tmpdir(), 'cv-studio-window-'));
  fs.writeFileSync(path.join(userData, 'settings.json'), JSON.stringify({ language: 'en', ...settings }));
  const app = await _electron.launch({
    executablePath: electronPath,
    args: [root, '--no-sandbox'],
    cwd: root,
    env: { ...process.env, CV_STUDIO_USER_DATA: userData },
  });
  const win = await app.firstWindow();
  await win.waitForSelector('.view--library');
  return { app, win, userData };
}

/**
 * Touche envoyée comme par le clavier, par le processus principal : `keyboard.press` de Playwright passe par
 * le protocole de débogage et n'atteint pas `before-input-event`, où l'application lit ses raccourcis.
 */
const press = (app, keyCode, modifiers = []) =>
  app.evaluate(
    ({ BrowserWindow }, { keyCode, modifiers }) => {
      const contents = BrowserWindow.getAllWindows()[0].webContents;
      contents.sendInputEvent({ type: 'keyDown', keyCode, modifiers });
      contents.sendInputEvent({ type: 'keyUp', keyCode, modifiers });
    },
    { keyCode, modifiers },
  );

async function waitUntil(check, timeout = 10_000) {
  const end = Date.now() + timeout;
  while (!(await check())) {
    if (Date.now() > end) throw new Error('Timed out');
    await new Promise((resolve) => setTimeout(resolve, 50));
  }
}

const readSettings = (userData) => JSON.parse(fs.readFileSync(path.join(userData, 'settings.json'), 'utf8'));
const windowVisible = (app) => app.evaluate(({ BrowserWindow }) => BrowserWindow.getAllWindows()[0]?.isVisible());

describe('keyboard shortcuts', { timeout: 120_000 }, () => {
  let app;
  let win;
  let userData;
  const consoleErrors = [];

  before(async () => {
    ({ app, win, userData } = await launch());
    win.on('console', (message) => {
      if (message.type() === 'error') consoleErrors.push(message.text());
    });
    win.on('pageerror', (error) => consoleErrors.push(String(error)));
  });

  after(async () => {
    await app?.close();
    if (userData) fs.rmSync(userData, { recursive: true, force: true });
  });

  test('Ctrl + comma opens the settings, and goes back to the previous view', async () => {
    await press(app, ',', ['control']);
    await win.waitForSelector('.view--settings');
    await press(app, ',', ['control']);
    await win.waitForSelector('.view--library');
  });

  test('F1 shows the Help card and its keyboard shortcuts, and goes back the same way', async () => {
    await press(app, 'F1');
    const card = win.locator('#settings-help');
    await card.waitFor();
    await win.waitForFunction(() => {
      const box = document.querySelector('#settings-help')?.getBoundingClientRect();
      return box && box.top >= 0 && box.top < window.innerHeight;
    });
    assert.ok(await card.evaluate((el) => document.activeElement === el));
    assert.deepEqual(await card.locator('.key-row dt').allTextContents(), [
      'F1',
      'Ctrl + ,',
      'Ctrl + W',
      'Ctrl + S',
      'Ctrl + Z',
      'Ctrl + Y',
    ]);
    assert.equal(await card.locator('button', { hasText: 'User guide' }).count(), 1);
    await press(app, 'F1');
    await win.waitForSelector('.view--library');
  });

  test('works with the focus in the CV preview', async () => {
    await win.evaluate(() => window.cvStudio.navigate('editor'));
    await win.waitForSelector('.view--editor');
    const frame = win.frameLocator('.preview-frame');
    await frame.locator('body').waitFor();
    await win.locator('.preview-frame').evaluate((el) => el.contentWindow?.focus());
    assert.ok(await win.evaluate(() => document.activeElement?.classList.contains('preview-frame')));
    await press(app, ',', ['control']);
    await win.waitForSelector('.view--settings');
    await press(app, ',', ['control']);
    await win.waitForSelector('.view--editor');
  });

  test('does nothing behind a dialog', async () => {
    await win.evaluate(() => window.cvStudio.navigate('settings'));
    await win.locator('.view--settings button', { hasText: 'Report a problem' }).click();
    const dialog = win.locator('dialog.app-dialog[open]');
    await dialog.waitFor();
    await press(app, ',', ['control']);
    await press(app, 'W', ['control']);
    await win.waitForTimeout(300);
    assert.equal(await dialog.count(), 1);
    assert.equal(await win.locator('.view--settings').count(), 1);
    assert.equal(await windowVisible(app), true);
    await win.keyboard.press('Escape');
    await dialog.waitFor({ state: 'detached' });
  });

  test('keeps the console free of errors', () => {
    assert.deepEqual(consoleErrors, []);
  });
});

describe('closing the window', { timeout: 120_000 }, () => {
  const launched = [];

  after(async () => {
    for (const { app, userData } of launched) {
      await app.close().catch(() => {});
      fs.rmSync(userData, { recursive: true, force: true });
    }
  });

  test('quits the app by default (Ctrl + W)', async () => {
    const run = await launch();
    launched.push(run);
    const switchOff = await run.win.evaluate(() => window.studio.getSettings().then((s) => s.window.closeToTray));
    assert.equal(switchOff, false);
    const closed = new Promise((resolve) => run.app.once('close', resolve));
    await press(run.app, 'W', ['control']);
    await closed;
  });

  test('with the option on, hides the window instead, and the app keeps running', async () => {
    const run = await launch();
    launched.push(run);
    const { app, win, userData } = run;
    await win.evaluate(() => window.cvStudio.navigate('settings'));
    const option = win
      .locator('.view--settings label.field--inline', { hasText: 'notification area' })
      .locator('input');
    await option.check();
    await win.waitForFunction(() => window.studio.getSettings().then((s) => s.window.closeToTray));
    assert.equal(readSettings(userData).window.closeToTray, true);

    await press(app, 'W', ['control']);
    await waitUntil(async () => !(await windowVisible(app)));
    await waitUntil(() => readSettings(userData).window.trayNoticeShown === true);

    // Rouvrir (comme un clic sur l'icône), puis fermer par la croix : la fenêtre se cache encore.
    await app.evaluate(({ BrowserWindow }) => BrowserWindow.getAllWindows()[0].show());
    assert.equal(await windowVisible(app), true);
    await app.evaluate(({ BrowserWindow }) => BrowserWindow.getAllWindows()[0].close());
    assert.equal(await windowVisible(app), false);

    // Option décochée : la fenêtre revient, faute d'icône pour la rouvrir.
    await win.evaluate(() => window.studio.saveSettings({ window: { closeToTray: false } }));
    assert.equal(await windowVisible(app), true);
  });
});
