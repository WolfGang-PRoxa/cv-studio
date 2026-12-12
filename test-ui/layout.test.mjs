// Tests de mise en page dans la vraie fenêtre (Electron) : chaque vue doit occuper la place
// disponible et s'y adapter en continu, sans débordement, du petit écran au très grand.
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

/** Fenêtres essayées : taille minimale de la fenêtre, petit portable, écran courant, grand écran 1440p. */
const WIDTHS = [
  [960, 640],
  [1100, 760],
  [1600, 900],
  [2560, 1400],
];
const VIEWS = ['library', 'editor', 'settings'];
/** Colonnes qui doivent s'élargir avec la fenêtre (pas de largeur figée). */
const FLUID_COLUMNS = { library: '.library-list', editor: '.structure' };

/** Mesures prises dans la page, pour la vue affichée. */
function measure() {
  const view = document.querySelector('.view');
  const viewRect = view.getBoundingClientRect();
  const style = getComputedStyle(view);
  const visible = (el) => {
    const r = el.getBoundingClientRect();
    return r.width > 0 && r.height > 0 && getComputedStyle(el).visibility !== 'hidden';
  };
  let contentRight = viewRect.left;
  for (const el of view.querySelectorAll('*')) {
    if (!visible(el)) continue;
    contentRight = Math.max(contentRight, el.getBoundingClientRect().right);
  }
  const scrollers = [view, ...view.querySelectorAll('*')].filter((el) => {
    const overflow = getComputedStyle(el).overflowX;
    return (overflow === 'auto' || overflow === 'scroll') && visible(el);
  });
  const fluid = (selector) => {
    const el = selector && document.querySelector(selector);
    return el ? el.getBoundingClientRect().width : null;
  };
  return {
    innerWidth,
    pageScrollWidth: document.documentElement.scrollWidth,
    viewLeft: viewRect.left,
    viewRight: viewRect.right - parseFloat(style.paddingRight || '0'),
    contentRight,
    horizontalScroll: scrollers
      .filter((el) => el.scrollWidth > el.clientWidth + 1)
      .map((el) => `${el.tagName.toLowerCase()}.${[...el.classList].join('.')}`),
    cards: [...document.querySelectorAll('.settings > .card')].filter(visible).map((el) => {
      const r = el.getBoundingClientRect();
      return { left: Math.round(r.left), width: Math.round(r.width) };
    }),
    fluidWidth: fluid(window.__fluidSelector),
  };
}

describe('mise en page adaptative', { timeout: 180_000 }, () => {
  let app;
  let win;
  let userData;
  const results = {};

  before(async () => {
    userData = fs.mkdtempSync(path.join(os.tmpdir(), 'cv-studio-layout-'));
    fs.writeFileSync(path.join(userData, 'settings.json'), JSON.stringify({ language: 'fr' }));
    app = await _electron.launch({
      executablePath: electronPath,
      args: [root, '--no-sandbox'],
      cwd: root,
      env: { ...process.env, CV_STUDIO_USER_DATA: userData },
    });
    win = await app.firstWindow();
    await win.waitForSelector('.view');
    for (const [width, height] of WIDTHS) {
      await app.evaluate(
        ({ BrowserWindow }, size) => {
          const window = BrowserWindow.getAllWindows()[0];
          window.unmaximize();
          window.setContentSize(size[0], size[1]);
        },
        [width, height],
      );
      for (const view of VIEWS) {
        await win.evaluate((name) => {
          location.search = `?view=${name}`;
        }, view);
        await win.waitForSelector(`.view--${view}`);
        await win.waitForTimeout(700);
        await win.evaluate((selector) => {
          window.__fluidSelector = selector;
        }, FLUID_COLUMNS[view] || null);
        results[`${view}@${width}`] = await win.evaluate(measure);
      }
    }
  });

  after(async () => {
    await app?.close();
    if (userData) fs.rmSync(userData, { recursive: true, force: true });
  });

  for (const view of VIEWS)
    for (const [width] of WIDTHS) {
      const key = `${view}@${width}`;

      test(`${key} : rien ne dépasse, pas de défilement horizontal`, () => {
        const m = results[key];
        assert.ok(m.pageScrollWidth <= m.innerWidth, `page de ${m.pageScrollWidth} px pour ${m.innerWidth} px`);
        assert.deepEqual(m.horizontalScroll, []);
      });

      test(`${key} : le contenu occupe toute la largeur`, () => {
        const m = results[key];
        const available = m.viewRight - m.viewLeft;
        const unused = m.viewRight - m.contentRight;
        assert.ok(
          unused <= Math.max(48, available * 0.03),
          `${Math.round(unused)} px vides à droite sur ${Math.round(available)} px`,
        );
      });
    }

  test('paramètres : cartes de largeur lisible, plus de colonnes sur grand écran', () => {
    const columns = (m) => new Set(m.cards.map((card) => card.left)).size;
    for (const [width] of WIDTHS) {
      const m = results[`settings@${width}`];
      for (const card of m.cards)
        assert.ok(card.width >= 360 && card.width <= 960, `carte de ${card.width} px à ${width} px`);
    }
    const counts = WIDTHS.map(([width]) => columns(results[`settings@${width}`]));
    assert.ok(counts.at(-1) > counts[0], `colonnes : ${counts.join(' → ')}`);
    assert.ok(counts.at(-1) >= 3, `seulement ${counts.at(-1)} colonnes à 2560 px`);
  });

  for (const [view, selector] of Object.entries(FLUID_COLUMNS))
    test(`${view} : ${selector} s'élargit avec la fenêtre`, () => {
      const widths = WIDTHS.map(([width]) => results[`${view}@${width}`].fluidWidth);
      const message = `largeurs : ${widths.map(Math.round).join(' → ')}`;
      for (let i = 1; i < widths.length; i += 1) assert.ok(widths[i] >= widths[i - 1], message);
      assert.ok(widths.at(-1) >= widths[0] * 1.3, message);
    });
});
