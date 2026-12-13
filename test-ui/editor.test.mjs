// Vue « Reference CV » dans la vraie fenêtre (Electron) : formulaire, annuler / rétablir, blocs
// (ajout, déplacement, duplication, suppression), listes, sélection dans l'aperçu, enregistrement.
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

describe('editor view', { timeout: 180_000 }, () => {
  let app;
  let win;
  let userData;
  const consoleErrors = [];
  const savedBase = () => JSON.parse(fs.readFileSync(path.join(userData, 'base.json'), 'utf8'));

  before(async () => {
    userData = fs.mkdtempSync(path.join(os.tmpdir(), 'cv-studio-editor-'));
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
    await win.locator('.nav-item', { hasText: 'Reference CV' }).click();
    await win.waitForSelector('.view--editor');
  });

  after(async () => {
    await app?.close();
    if (userData) fs.rmSync(userData, { recursive: true, force: true });
  });

  const status = () => win.locator('.save-status').textContent();
  const toolbar = (title) => win.locator(`.view--editor .view-actions button[title^="${title}"]`);
  const firstName = () => win.locator('.form-panel .field', { hasText: 'First name' }).locator('input');
  const zoneBlocks = (index) =>
    win
      .locator('.structure > .structure-group')
      .nth(index + 1)
      .locator('.structure-block');
  const dialog = () => win.locator('dialog.app-dialog[open]');
  const notice = (text) => win.locator('#toasts .toast', { hasText: text });

  test('opens on the header, nothing to save', async () => {
    assert.ok(await win.locator('.structure-item.is-active', { hasText: 'Header' }).count());
    assert.equal(await firstName().inputValue(), 'Camille');
    assert.match(await status(), /^Saved · version/);
    assert.ok(await toolbar('Undo').isDisabled());
    assert.ok(await toolbar('Save').isDisabled());
  });

  test('edits a text: preview, structure and unsaved state follow', async () => {
    await firstName().fill('Camilla');
    assert.equal(await status(), 'Unsaved changes');
    assert.ok(!(await toolbar('Save').isDisabled()));
    assert.match(await win.locator('.structure-item', { hasText: 'Header' }).textContent(), /Camilla/);
    await win.waitForFunction(() => document.querySelector('.preview-frame')?.srcdoc.includes('Camilla'));
    await win.locator('.nav-item.has-changes').waitFor();
  });

  test('undoes and redoes with the buttons and the keyboard', async () => {
    // Saisie regroupée dans l'historique après une courte pause.
    await win.waitForTimeout(700);
    await toolbar('Undo').click();
    assert.equal(await firstName().inputValue(), 'Camille');
    assert.match(await status(), /^Saved · version/);
    await toolbar('Redo').click();
    assert.equal(await firstName().inputValue(), 'Camilla');
    await win.locator('.view-header h1').click();
    await win.keyboard.press('Control+z');
    assert.equal(await firstName().inputValue(), 'Camille');
    await win.keyboard.press('Control+y');
    assert.equal(await firstName().inputValue(), 'Camilla');
  });

  test('opens a block, then moves it to another area', async () => {
    const before = await zoneBlocks(1).count();
    await zoneBlocks(1).first().locator('.structure-text').click();
    assert.ok(
      await zoneBlocks(1)
        .first()
        .evaluate((el) => el.classList.contains('is-active')),
    );
    const zone = win.locator('.zone-picker select');
    assert.equal(await zone.inputValue(), 'main');
    await zone.selectOption('side');
    assert.equal(await zoneBlocks(1).count(), before - 1);
    assert.ok(
      await zoneBlocks(2)
        .last()
        .evaluate((el) => el.classList.contains('is-active')),
    );
    assert.equal(await zone.inputValue(), 'side');
  });

  test('adds an item to a list and shows it open', async () => {
    const list = win.locator('.form-panel .field--list >> visible=true').first();
    const add = list.locator(':scope > .btn--dashed');
    const cards = list.locator(':scope > .list > .item-card, :scope > .list > .item-row');
    const count = await cards.count();
    await add.click();
    assert.equal(await cards.count(), count + 1);
    const last = cards.last();
    assert.ok(await last.evaluate((el) => el.classList.contains('is-open') || el.classList.contains('item-row')));
  });

  test('drags a block by its handle to another area', async () => {
    const fromCount = await zoneBlocks(1).count();
    const toCount = await zoneBlocks(0).count();
    const grip = zoneBlocks(1).first().locator('.grip');
    const target = win.locator('.structure-add').first();
    const from = await grip.boundingBox();
    const to = await target.boundingBox();
    await win.mouse.move(from.x + from.width / 2, from.y + from.height / 2);
    await win.mouse.down();
    await win.mouse.move(from.x + 20, from.y + 20, { steps: 4 });
    await win.mouse.move(to.x + to.width / 2, to.y + to.height / 2, { steps: 8 });
    await win.mouse.up();
    await win.waitForFunction(
      (count) =>
        document.querySelectorAll('.structure > .structure-group')[1].querySelectorAll('.structure-block').length ===
        count,
      toCount + 1,
    );
    assert.equal(await zoneBlocks(1).count(), fromCount - 1);
  });

  test('duplicates and deletes a block', async () => {
    const count = await zoneBlocks(2).count();
    await zoneBlocks(2).first().locator('button[title="Duplicate"]').click();
    assert.equal(await zoneBlocks(2).count(), count + 1);
    assert.ok(
      await zoneBlocks(2)
        .nth(1)
        .evaluate((el) => el.classList.contains('is-active')),
    );
    await zoneBlocks(2).nth(1).locator('button[title="Delete"]').click();
    await dialog().locator('.btn--danger').click();
    await dialog().waitFor({ state: 'detached' });
    assert.equal(await zoneBlocks(2).count(), count);
  });

  test('adds a block from the list of block types', async () => {
    const count = await zoneBlocks(0).count();
    await win.locator('.structure-add').first().click();
    await dialog().locator('.choice').first().click();
    assert.equal(await zoneBlocks(0).count(), count + 1);
    assert.ok(
      await zoneBlocks(0)
        .last()
        .evaluate((el) => el.classList.contains('is-active')),
    );
    assert.ok(await win.locator('.form-panel .block-head').count());
  });

  test('selects an element by clicking it in the preview', async () => {
    await win.locator('.preview-toolbar button', { hasText: 'Select' }).click();
    const frame = win.frameLocator('.preview-frame');
    await frame.locator('html.cv-preview-select').waitFor({ state: 'attached' });
    // Clic transmis directement : la carte du CV, réduite dans le cadre, n'est jamais tout à fait immobile.
    await frame.locator('.hero [data-cv-id]').first().dispatchEvent('click');
    await win.locator('.structure-item.is-active', { hasText: 'Header' }).waitFor();
    await win.locator('.preview-toolbar button', { hasText: 'Select' }).click();
  });

  test('saves with Ctrl+S', async () => {
    await win.keyboard.press('Control+s');
    await notice('Reference CV saved').waitFor();
    assert.match(await status(), /^Saved · version 2$/);
    assert.equal(await win.locator('.nav-item.has-changes').count(), 0);
    const base = savedBase();
    assert.equal(base.hero.firstName, 'Camilla');
    assert.equal(base.revision, 2);
  });

  test('discards changes after confirmation', async () => {
    await win.locator('.structure-item', { hasText: 'Header' }).click();
    await firstName().fill('Someone else');
    await win.locator('.view-actions button', { hasText: 'Discard' }).click();
    await dialog().locator('.btn--danger').click();
    assert.equal(await firstName().inputValue(), 'Camilla');
    assert.match(await status(), /^Saved · version 2$/);
    assert.ok(await toolbar('Undo').isDisabled());
  });

  test('keeps the console free of errors', async () => {
    await win.waitForFunction(() => {
      const html = document.querySelector('.preview-frame')?.srcdoc ?? '';
      return html.includes('Camilla') && !html.includes('Someone else');
    });
    assert.deepEqual(consoleErrors, []);
  });
});
