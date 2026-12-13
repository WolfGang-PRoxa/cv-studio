// Script des CV exportés (src/shared/cv/template/cv-runtime.ts), compilé comme à la construction
// et exécuté dans une vraie fenêtre Electron : thème jour / nuit, copie, fiches détaillées, et
// messages échangés avec l'application dans l'aperçu.
// Lancement : npm run test:layout (sous Linux sans écran : xvfb-run -a npm run test:layout).

import { after, before, describe, test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

import { _electron } from 'playwright-core';
import { runnerImport } from 'vite';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const electronPath = createRequire(import.meta.url)('electron');
const cvDir = path.join(root, 'src/shared/cv');

/** Module TypeScript du dépôt, chargé par Vite. */
async function load(file) {
  const { module } = await runnerImport(path.join(root, file), { root, configFile: false, logLevel: 'error' });
  return module;
}

let app;
let dir;

before(async () => {
  const { compileScript } = await load('scripts/cv-runtime-plugin.ts');
  const { renderCvHtml } = await load('src/shared/cv/render.ts');
  const runtimeFile = path.join(cvDir, 'template/cv-runtime.ts');
  const runtime = compileScript(fs.readFileSync(runtimeFile, 'utf8'), runtimeFile);
  const css = fs.readFileSync(path.join(cvDir, 'template/cv.css'), 'utf8');
  const cv = JSON.parse(fs.readFileSync(path.join(cvDir, 'sample-cv.json'), 'utf8'));

  dir = fs.mkdtempSync(path.join(os.tmpdir(), 'cv-runtime-'));
  fs.writeFileSync(path.join(dir, 'export.html'), renderCvHtml(cv, { css, runtime }));
  fs.writeFileSync(path.join(dir, 'preview.html'), renderCvHtml(cv, { css, runtime, preview: { theme: 'light' } }));
  fs.writeFileSync(
    path.join(dir, 'main.cjs'),
    `const { app, BrowserWindow } = require('electron');
// Profil propre à ce test : le thème retenu (localStorage) ne vient pas d'un lancement précédent.
app.setPath('userData', process.env.CV_PROFILE);
app.whenReady().then(() => {
  const win = new BrowserWindow({ width: 1280, height: 900, webPreferences: { sandbox: true } });
  win.loadFile(process.env.CV_PAGE);
});`,
  );
});

after(async () => {
  await app?.close();
  if (dir) fs.rmSync(dir, { recursive: true, force: true });
});

/** Ouvre une page du dossier de test dans une nouvelle instance d'Electron. */
async function open(page) {
  await app?.close();
  app = await _electron.launch({
    executablePath: electronPath,
    args: [path.join(dir, 'main.cjs'), '--no-sandbox'],
    env: { ...process.env, CV_PAGE: path.join(dir, page), CV_PROFILE: path.join(dir, 'profile') },
  });
  const win = await app.firstWindow();
  await win.waitForLoadState('load');
  return win;
}

describe('exported CV', () => {
  let win;
  before(async () => {
    win = await open('export.html');
  });

  test('marks the page as scripted', async () => {
    assert.equal(await win.evaluate(() => document.documentElement.classList.contains('js')), true);
  });

  test('switches between light and dark mode, in the CV language, and remembers it', async () => {
    const button = win.locator('#toggle-theme');
    await button.click();
    assert.equal(await win.evaluate(() => document.documentElement.dataset.theme), 'dark');
    assert.equal(await button.getAttribute('aria-pressed'), 'true');
    assert.equal(await button.getAttribute('aria-label'), 'Activer le mode jour');
    assert.equal(await button.locator('.rail-label').textContent(), 'Mode jour');
    assert.equal(await win.evaluate(() => localStorage.getItem('cv-theme')), 'dark');
    await win.reload();
    assert.equal(await win.evaluate(() => document.documentElement.dataset.theme), 'dark');
    await win.locator('#toggle-theme').click();
    assert.equal(await win.evaluate(() => document.documentElement.dataset.theme), 'light');
  });

  test('copies the phone number with visual feedback', async () => {
    const button = win.locator('.copy-button').first();
    const value = await button.getAttribute('data-copy');
    await button.click();
    await win.waitForFunction(() => {
      const el = document.querySelector('.copy-button');
      return el.classList.contains('is-copied') || el.classList.contains('copy-error');
    });
    assert.ok(await button.evaluate((el) => el.classList.contains('is-copied')));
    assert.equal(await button.locator('.copy-feedback').textContent(), 'Copié !');
    assert.equal(await app.evaluate(({ clipboard }) => clipboard.readText()), value);
  });

  test('opens a detail card and closes it with Escape', async () => {
    const card = win.locator('[data-detail]').first();
    await card.scrollIntoViewIfNeeded();
    await card.focus();
    await win.keyboard.press('Enter');
    await win.waitForSelector('#detail-modal.is-open');
    assert.equal(await card.getAttribute('aria-expanded'), 'true');
    assert.ok((await win.locator('#detail-body').innerHTML()).length > 0);
    // Le focus passe sur le bouton de fermeture : Échap et Tab restent dans la fiche.
    await win.waitForFunction(() => document.activeElement?.id === 'detail-close');
    await win.keyboard.press('Escape');
    await win.waitForSelector('#detail-modal:not(.is-open)', { state: 'attached' });
    assert.equal(await win.evaluate(() => document.body.classList.contains('modal-open')), false);
  });
});

describe('preview in the app', () => {
  // L'aperçu est chargé seul : ses messages pour l'application (window.parent) arrivent alors
  // dans sa propre fenêtre, où ils sont recueillis dès le chargement.
  let win;
  const received = () => win.evaluate(() => window.received);
  const send = (message) => win.evaluate((data) => window.postMessage(data, '*'), message);
  before(async () => {
    win = await open('preview.html');
    await win.addInitScript(() => {
      window.received = [];
      window.addEventListener('message', (event) => {
        if (event.data?.source === 'cv-preview') window.received.push(event.data);
      });
    });
    await win.reload();
    await win.waitForFunction(() => window.received.some((m) => m.type === 'ready'));
  });

  test('tells the app when the theme button is used', async () => {
    await win.locator('#toggle-theme').click();
    await win.waitForFunction(() => window.received.some((m) => m.type === 'theme'));
    const message = (await received()).find((m) => m.type === 'theme');
    assert.deepEqual(message, { source: 'cv-preview', type: 'theme', theme: 'dark' });
  });

  test('follows the theme chosen in the app', async () => {
    await send({ type: 'theme', theme: 'light' });
    await win.locator('html[data-theme="light"]').waitFor({ state: 'attached' });
    assert.equal(await win.locator('#toggle-theme').getAttribute('aria-pressed'), 'false');
  });

  test('reports the clicked element in selection mode', async () => {
    await send({ type: 'select-mode', enabled: true });
    await win.locator('html.cv-preview-select').waitFor({ state: 'attached' });
    // Le message nomme l'élément le plus proche du clic qui porte un identifiant.
    await win.locator('.hero [data-cv-id]').first().click();
    await win.waitForFunction(() => window.received.some((m) => m.type === 'select'));
    const message = (await received()).find((m) => m.type === 'select');
    assert.ok(message.id);
    assert.equal(await win.locator(`[data-cv-id="${message.id}"]`).count(), 1);
    // Le clic est intercepté : aucune fiche détaillée ne s'ouvre en mode sélection.
    assert.equal(await win.locator('#detail-modal.is-open').count(), 0);
  });
});
