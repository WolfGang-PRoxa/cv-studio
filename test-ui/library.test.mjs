// Vue « My CVs » dans la vraie fenêtre (Electron) : liste, aperçu, renommer, dupliquer, mettre à jour
// depuis la base, supprimer. Les exports passent par des fenêtres de Windows : non essayés ici.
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
const sample = JSON.parse(fs.readFileSync(path.join(root, 'src/shared/cv/sample-cv.en.json'), 'utf8'));

describe('library view', { timeout: 120_000 }, () => {
  let app;
  let win;
  let userData;
  const consoleErrors = [];

  before(async () => {
    userData = fs.mkdtempSync(path.join(os.tmpdir(), 'cv-studio-library-'));
    fs.writeFileSync(path.join(userData, 'settings.json'), JSON.stringify({ language: 'en' }));
    // Base en version 2, et un CV généré depuis la version 1 : il est signalé comme à mettre à jour.
    fs.writeFileSync(path.join(userData, 'base.json'), JSON.stringify({ ...sample, revision: 2 }));
    fs.mkdirSync(path.join(userData, 'cvs'));
    const now = new Date().toISOString();
    fs.writeFileSync(
      path.join(userData, 'cvs', 'cv-test.json'),
      JSON.stringify({
        id: 'cv-test',
        name: 'Test CV',
        notes: 'For a test',
        snapshot: { ...sample, revision: 1 },
        hidden: [],
        edits: {},
        baseRevision: 1,
        createdAt: now,
        updatedAt: now,
        releases: [],
      }),
    );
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

  const card = (name) => win.locator('.cv-card', { hasText: name });
  const detailTitle = () => win.locator('.cv-detail-head h2').textContent();
  const action = (title) => win.locator(`.cv-detail-head .view-actions button[title="${title}"]`);
  const frameHtml = () => win.locator('.preview-frame').getAttribute('srcdoc');
  const dialog = () => win.locator('dialog.app-dialog[open]');
  const notice = (text) => win.locator('#toasts .toast', { hasText: text });

  test('lists the reference CV and the generated CVs, the first one selected', async () => {
    assert.equal(await win.locator('.cv-card').count(), 2);
    assert.ok(await card('Test CV').evaluate((el) => el.classList.contains('is-selected')));
    assert.equal(await detailTitle(), 'Test CV');
    assert.equal(await win.locator('.cv-detail-head .notes').textContent(), 'For a test');
    await win.waitForFunction(() => document.querySelector('.preview-frame')?.getAttribute('srcdoc'));
    assert.match(await frameHtml(), /Camille Martin/);
  });

  test('flags a CV made from an older base, and updates it', async () => {
    assert.equal(await card('Test CV').locator('.badge--warning').count(), 1);
    await win.locator('.callout--warning button', { hasText: 'Update from the base' }).click();
    await notice('CV updated from the base').waitFor();
    assert.equal(await win.locator('.callout--warning').count(), 0);
    assert.equal(await card('Test CV').locator('.badge--warning').count(), 0);
  });

  test('shows the reference CV', async () => {
    await win.locator('.cv-card--base').click();
    assert.equal(await detailTitle(), 'Reference CV');
    assert.match(await win.locator('.cv-card--base').textContent(), /Version 2/);
    await card('Test CV').click();
    assert.equal(await detailTitle(), 'Test CV');
  });

  test('renames a CV', async () => {
    await action('Rename').click();
    const input = dialog().locator('input');
    assert.equal(await input.inputValue(), 'Test CV');
    await input.fill('Renamed CV');
    await dialog().locator('button[type="submit"]').click();
    await notice('CV renamed').waitFor();
    assert.equal(await detailTitle(), 'Renamed CV');
    assert.equal(await card('Renamed CV').count(), 1);
  });

  test('duplicates a CV and selects the copy', async () => {
    await action('Duplicate').click();
    await notice('CV duplicated').waitFor();
    assert.equal(await win.locator('.cv-card').count(), 3);
    assert.equal(await detailTitle(), 'Renamed CV (copy)');
    assert.equal(fs.readdirSync(path.join(userData, 'cvs')).length, 2);
  });

  test('deletes a CV after confirmation', async () => {
    await action('Delete').click();
    await dialog().locator('button', { hasText: 'Cancel' }).click();
    assert.equal(await win.locator('.cv-card').count(), 3);
    await action('Delete').click();
    await dialog().locator('.btn--danger').click();
    await notice('CV deleted').waitFor();
    assert.equal(await win.locator('.cv-card').count(), 2);
    assert.equal(fs.readdirSync(path.join(userData, 'cvs')).length, 1);
  });

  test('changes the preview width and theme', async () => {
    await win.locator('.preview-toolbar select').selectOption('mobile');
    await win.waitForFunction(() => document.querySelector('.preview-frame').style.width === '400px');
    await win.locator('.preview-toolbar button', { hasText: 'Night' }).click();
    await win.locator('.preview-toolbar button', { hasText: 'Day' }).waitFor();
    // Les rendus suivants gardent le thème choisi.
    await win.locator('.cv-card--base').click();
    await win.waitForFunction(() => /data-theme="dark"/.test(document.querySelector('.preview-frame').srcdoc));
  });

  test('opens the generator to edit a CV content', async () => {
    await card('Renamed CV').first().click();
    await win.locator('.cv-detail-head button', { hasText: 'Edit content' }).click();
    await win.waitForSelector('.view--generator');
    assert.ok(
      await win.locator('.nav-item', { hasText: 'My CVs' }).evaluate((el) => el.classList.contains('is-active')),
    );
  });

  test('keeps the console free of errors', () => {
    assert.deepEqual(consoleErrors, []);
  });
});
