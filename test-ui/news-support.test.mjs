// What's new after an update, and the Buy Me a Coffee button, in the real window (Electron). The sync
// service is a local server that answers with the account the test needs.
// Run: npm run test:layout (on Linux without a screen: xvfb-run -a npm run test:layout).

import { after, before, describe, test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

import { _electron } from 'playwright-core';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const electronPath = createRequire(import.meta.url)('electron');
const { version } = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));

const folders = [];
const apps = [];
let service;
let serviceUrl;
let identities = [];

before(async () => {
  service = http.createServer((request, response) => {
    const known = request.url === '/v1/account';
    response.writeHead(known ? 200 : 404, { 'Content-Type': 'application/json' });
    response.end(JSON.stringify(known ? { account: { id: 'a', name: 'someone' }, identities, devices: [] } : {}));
  });
  await new Promise((resolve) => service.listen(0, '127.0.0.1', resolve));
  serviceUrl = `http://127.0.0.1:${service.address().port}`;
});

after(async () => {
  for (const app of apps) await app.close().catch(() => {});
  for (const folder of folders) fs.rmSync(folder, { recursive: true, force: true });
  service?.closeAllConnections();
  service?.close();
});

function temporaryFolder() {
  const folder = fs.mkdtempSync(path.join(os.tmpdir(), 'cv-studio-news-'));
  folders.push(folder);
  return folder;
}

async function launch(settings, { userData = temporaryFolder(), publisher = temporaryFolder() } = {}) {
  if (settings) fs.writeFileSync(path.join(userData, 'settings.json'), JSON.stringify(settings));
  const app = await _electron.launch({
    executablePath: electronPath,
    args: [root, '--no-sandbox'],
    cwd: root,
    env: {
      ...process.env,
      CV_STUDIO_USER_DATA: userData,
      CV_STUDIO_SYNC_URL: serviceUrl,
      WOLFGANG_PROXA_DIR: publisher,
    },
  });
  apps.push(app);
  const win = await app.firstWindow();
  await win.waitForSelector('.view--library');
  return { app, win, userData, publisher };
}

const readSettings = (userData) => JSON.parse(fs.readFileSync(path.join(userData, 'settings.json'), 'utf8'));

async function waitUntil(check, timeout = 10_000) {
  const end = Date.now() + timeout;
  while (!(await check())) {
    if (Date.now() > end) throw new Error('Timed out');
    await new Promise((resolve) => setTimeout(resolve, 50));
  }
}

describe('what’s new after an update', { timeout: 120_000 }, () => {
  test('shows the versions since the previous one, once', async () => {
    const first = await launch({ language: 'en', updates: { lastVersion: '0.10.0' } });
    const dialog = first.win.locator('dialog.app-dialog[open]');
    await dialog.getByRole('heading', { name: `What’s new in CV Studio ${version}` }).waitFor();
    const titles = await dialog.locator('.release-notes h3').allTextContents();
    assert.equal(titles.at(-1), 'Version 0.11.0 · 13 December 2026');
    assert.ok(!titles.some((title) => title.includes('0.10.0')));
    // Not seen yet: it would come back if the app were closed now.
    assert.equal(readSettings(first.userData).updates.lastVersion, '0.10.0');
    await dialog.getByRole('button', { name: 'Got it' }).click();
    await waitUntil(() => readSettings(first.userData).updates.lastVersion === version);
    await first.app.close();

    const second = await launch(null, { userData: first.userData });
    await second.win.waitForTimeout(500);
    assert.equal(await second.win.locator('dialog[open]').count(), 0);
  });

  test('stays quiet on a new install, or with the option off', async () => {
    for (const updates of [undefined, { lastVersion: '0.10.0', showNotes: false }]) {
      const { win, userData } = await launch({ language: 'en', updates });
      await waitUntil(() => readSettings(userData).updates?.lastVersion === version);
      assert.equal(await win.locator('dialog[open]').count(), 0);
    }
  });
});

describe('Buy Me a Coffee button', { timeout: 120_000 }, () => {
  const cloud = {
    language: 'en',
    sync: { mode: 'cloud', token: `raw:${Buffer.from('key').toString('base64')}`, account: 'a', provider: 'github' },
  };
  const openSettings = async (win) => {
    await win.locator('.nav-item', { hasText: 'Settings' }).click();
    await win.waitForSelector('.view--settings');
  };
  const button = (win) => win.getByRole('button', { name: 'Buy me a coffee' });

  test('is always there without the owner’s account, even if the shared file hides it', async () => {
    const publisher = temporaryFolder();
    fs.writeFileSync(path.join(publisher, 'soutien.json'), JSON.stringify({ masque: true }));
    identities = [{ id: 'github:1', provider: 'github', name: 'someone' }];
    for (const settings of [{ language: 'en' }, cloud]) {
      const { win } = await launch(settings, { publisher });
      await button(win).waitFor();
      await openSettings(win);
      assert.equal(await win.locator('#settings-support').count(), 0);
      await assert.rejects(win.evaluate(() => window.studio.support.setHidden(true)));
    }
  });

  test('can be hidden by the owner, for every app on the computer', async () => {
    identities = [{ id: 'github:194086681', provider: 'github', name: 'WolfGang-PRoxa' }];
    const { win, publisher } = await launch(cloud);
    const shared = path.join(publisher, 'soutien.json');
    await button(win).waitFor();
    await openSettings(win);
    const option = win.locator('#settings-support').getByRole('checkbox');
    await option.click();
    await button(win).waitFor({ state: 'detached' });
    assert.equal(JSON.parse(fs.readFileSync(shared, 'utf8')).masque, true);
    await option.click();
    await button(win).waitFor();
    assert.equal(JSON.parse(fs.readFileSync(shared, 'utf8')).masque, false);
  });
});
