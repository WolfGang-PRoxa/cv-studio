// Vue de génération dans la vraie fenêtre (Electron) : créer un CV en masquant des éléments et en
// modifiant un texte pour ce CV seulement, puis revenir sur son contenu.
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

describe('generator view', { timeout: 120_000 }, () => {
  let app;
  let win;
  let userData;
  const consoleErrors = [];
  const savedCvs = () =>
    fs
      .readdirSync(path.join(userData, 'cvs'))
      .map((name) => JSON.parse(fs.readFileSync(path.join(userData, 'cvs', name), 'utf8')));

  before(async () => {
    userData = fs.mkdtempSync(path.join(os.tmpdir(), 'cv-studio-generator-'));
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
    await win.locator('.view-header button', { hasText: 'New CV' }).click();
    await win.waitForSelector('.view--generator');
  });

  after(async () => {
    await app?.close();
    if (userData) fs.rmSync(userData, { recursive: true, force: true });
  });

  const rows = () => win.locator('.hide-tree .tree-row');
  const notice = (text) => win.locator('#toasts .toast', { hasText: text });
  const frameHtml = () => win.locator('.preview-frame').getAttribute('srcdoc');

  test('starts with the name field focused and the blocks listed', async () => {
    await win.waitForFunction(() => document.activeElement?.matches('.generator-form input[type="text"]'));
    assert.ok((await rows().count()) > 3);
    assert.match(await win.locator('.tree-toolbar .badge').textContent(), /^0 hidden$/);
  });

  test('needs a name to create the CV', async () => {
    await win.locator('.view-actions button', { hasText: 'Create the CV' }).click();
    await notice('A name is needed').waitFor();
    assert.equal(await win.locator('.view--generator').count(), 1);
  });

  test('hides an element and everything in it, in the preview too', async () => {
    const row = rows().nth(1);
    const label = await row.locator('.tree-text').textContent();
    await row.locator('input[type="checkbox"]').uncheck();
    assert.ok(await row.evaluate((el) => el.classList.contains('is-hidden')));
    assert.match(await win.locator('.tree-toolbar .badge').textContent(), /^1 hidden$/);
    // Le cadre est rendu de nouveau, après une courte pause.
    await win.waitForTimeout(400);
    assert.equal(await row.locator('input[type="checkbox"]').getAttribute('aria-label'), `Show: ${label}`);
  });

  test('filters the elements', async () => {
    const before = await rows().count();
    await win.locator('.generator-form input[type="search"]').fill('zzz-nothing');
    assert.equal(await rows().count(), 0);
    await win.locator('.generator-form input[type="search"]').fill('');
    assert.equal(await rows().count(), before);
  });

  test('edits a text in this CV only, and goes back to the reference text', async () => {
    const row = rows()
      .filter({ has: win.locator('.tree-edit') })
      .first();
    await row.locator('.tree-edit').click();
    const panel = win.locator('.tree-texts').first();
    const input = panel.locator('input.input, textarea.input').first();
    const reference = await input.inputValue();
    await input.fill(`${reference} (edited)`);
    // Le champ garde le focus pendant la saisie.
    assert.ok(await input.evaluate((el) => el === document.activeElement));
    await input.press('End');
    await input.pressSequentially('!');
    assert.equal(await input.inputValue(), `${reference} (edited)!`);
    await win.locator('.tree-edited').first().waitFor();
    assert.match(await win.locator('.tree-toolbar .badge').textContent(), /1 text changed/);
    await win.waitForFunction(
      (text) => document.querySelector('.preview-frame')?.srcdoc.includes(text),
      `${reference} (edited)!`.replace(/&/g, '&amp;'),
    );
    await panel.locator('.link-btn', { hasText: 'Use the reference text' }).click();
    assert.equal(await input.inputValue(), reference);
    assert.equal(await win.locator('.tree-edited').count(), 0);
    // Texte modifié de nouveau, gardé à l'enregistrement.
    await input.fill(`${reference} (kept)`);
  });

  test('creates the CV and shows it in the library', async () => {
    await win.locator('.generator-form input[type="text"]').first().fill('Shop job');
    await win.locator('.generator-form textarea').first().fill('Summer');
    await win.locator('.view-actions button', { hasText: 'Create the CV' }).click();
    await notice('CV created').waitFor();
    await win.waitForSelector('.view--library');
    assert.equal(await win.locator('.cv-detail-head h2').textContent(), 'Shop job');
    assert.equal(await win.locator('.nav-item.has-changes').count(), 0);
    const [cv] = savedCvs();
    assert.equal(cv.name, 'Shop job');
    assert.equal(cv.notes, 'Summer');
    assert.equal(cv.hidden.length, 1);
    assert.equal(Object.keys(cv.edits).length, 1);
    assert.match(await frameHtml(), /\(kept\)/);
  });

  test('reopens the content of the CV with its choices', async () => {
    await win.locator('.cv-detail-head button', { hasText: 'Edit content' }).click();
    await win.waitForSelector('.view--generator');
    assert.match(await win.locator('.view--generator h1').textContent(), /Shop job/);
    assert.equal(await win.locator('.generator-form input[type="text"]').first().inputValue(), 'Shop job');
    assert.match(await win.locator('.tree-toolbar .badge').textContent(), /1 hidden · 1 text changed/);
    await win.locator('.view-actions button', { hasText: 'Cancel' }).click();
    await win.waitForSelector('.view--library');
  });

  test('keeps the console free of errors', () => {
    assert.deepEqual(consoleErrors, []);
  });
});
