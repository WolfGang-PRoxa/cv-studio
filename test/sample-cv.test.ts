// Contrôles du CV d'exemple livré, du rendu de chaque type de bloc et de composant, du masquage,
// des tags de CV, des raccourcis Windows et de la fusion de synchronisation (ex-scripts/check.mjs).

import assert from 'node:assert/strict';
import fs from 'node:fs';
import { describe, it } from 'vitest';

import { renderCvHtml } from '../src/shared/cv/render';
import { BLOCK_TYPES, COMPONENT_TYPES, buildTree, indexTree } from '../src/shared/cv/schema';
import type { Cv, CvBlock } from '../src/shared/cv/types';
import { suggestTag, validateCvTag } from '../src/shared/github-tags';
import { planSync } from '../src/shared/sync-merge';
import * as sc from '../src/main/shortcut-rules';
import type { LinkInfo } from '../src/main/shortcut-rules';
import runtime from '../src/shared/cv/template/cv-runtime.ts?script';

const read = (file: string) => fs.readFileSync(new URL(`../src/shared/cv/${file}`, import.meta.url), 'utf8');
const base: Cv = JSON.parse(read('sample-cv.json'));
const css = read('template/cv.css');

describe('CV d’exemple', () => {
  it('a des identifiants uniques', () => {
    const ids: string[] = [];
    const collect = (node: unknown): void => {
      if (Array.isArray(node)) return node.forEach(collect);
      if (!node || typeof node !== 'object') return;
      const { id } = node as { id?: unknown };
      if (typeof id === 'string') ids.push(id);
      Object.values(node).forEach(collect);
    };
    collect(base);
    const duplicates = ids.filter((id, index) => ids.indexOf(id) !== index);
    assert.deepEqual([...new Set(duplicates)], []);
  });

  it('est rendu en entier', () => {
    const html = renderCvHtml(base, { css, runtime });
    assert.ok(html.includes('Camille<br>Martin'), 'le nom n’apparaît pas');
    assert.ok(html.includes('id="detail-modal"'), 'la fenêtre détaillée est absente');
    assert.ok(!html.includes('undefined'));
  });

  it('donne un arbre des éléments complet', () => {
    const tree = indexTree(buildTree(base));
    assert.ok(tree.size > 50, `${tree.size} nœuds`);
  });

  it('masque les éléments demandés', () => {
    const hidden = renderCvHtml(base, { css, runtime, hidden: ['blk-pix', 'item-vendanges', 'detail-github'] });
    assert.ok(!hidden.includes('Certification numérique'), 'le bloc masqué apparaît encore');
    assert.ok(!hidden.includes('Vendanges'), 'l’entrée masquée apparaît encore');
    assert.ok(!hidden.includes('data-detail="blk-github"'), 'la fenêtre détaillée masquée est encore active');
  });
});

it('rend chaque type de bloc et de composant avec ses valeurs par défaut', () => {
  const blocks: CvBlock[] = Object.values(BLOCK_TYPES).map((def) => def.create());
  for (const block of blocks) {
    if (block.detail) {
      block.detail.enabled = true;
      block.detail.components = Object.values(COMPONENT_TYPES)
        .filter((def) => def.contexts.includes('detail'))
        .map((def) => def.create());
    }
    if (block.components)
      block.components = Object.values(COMPONENT_TYPES)
        .filter((def) => def.contexts.includes('summary'))
        .map((def) => def.create());
  }
  const sample = { ...base, zones: { top: blocks, main: blocks, side: blocks } };
  const html = renderCvHtml(sample, { css, runtime, preview: { instant: true } });
  assert.ok(!html.includes('undefined'));
});

it('propose des tags de CV qui ne ressemblent jamais à une version de l’application', () => {
  assert.equal(suggestTag('Développeur web — Alternance').tag, 'cv-developpeur-web-alternance-v1');
  assert.notEqual(suggestTag('CV', ['cv-cv-v1']).tag, 'cv-cv-v1');
  assert.equal(suggestTag('X', ['cv-x-v1', 'cv-x-v2']).tag, 'cv-x-v3');
  assert.ok(validateCvTag('v0.2.0') && validateCvTag('cv/a') && !validateCvTag('cv-dev-v1'));
});

describe('raccourcis Windows', () => {
  const app = { target: 'C:\\Users\\r\\AppData\\Local\\Programs\\cv-studio\\CV Studio.exe', args: '' };
  const dev = { target: 'C:\\cv\\node_modules\\electron\\dist\\electron.exe', args: '"C:\\cv"' };
  const classify = (primary: LinkInfo | null, extra = {}) => sc.classify({ primary, ...extra }, app);

  it('reconnaît chaque situation', () => {
    assert.equal(classify(null), 'missing');
    assert.equal(classify(null, { others: ['Mon CV.lnk'] }), 'other-name');
    assert.equal(classify({ target: app.target.toUpperCase().replace(/\\/g, '/') }), 'ok');
    assert.equal(classify({ target: 'D:\\Ancien\\CV Studio.exe' }), 'outdated');
    assert.equal(classify({ target: 'D:\\Ancien\\CV Studio.exe' }, { primaryTargetExists: false }), 'broken');
    assert.equal(classify({ target: 'C:\\Windows\\notepad.exe' }), 'foreign');
    assert.equal(classify({ error: 'illisible' }), 'foreign');
    assert.equal(sc.classify({ primary: { target: dev.target, args: ' "c:\\cv\\" ' } }, dev), 'ok');
    assert.equal(sc.classify({ primary: { target: dev.target, args: '"C:\\autre"' } }, dev), 'outdated');
  });

  it('prévoit la bonne action', () => {
    assert.equal(
      (['missing', 'outdated', 'broken', 'foreign', 'ok'] as const).map(sc.plannedAction).join(),
      'create,repair,repair,replace,none',
    );
    assert.ok(!sc.canRemove('foreign') && sc.canRemove('broken'));
  });
});

describe('fusion de synchronisation', () => {
  it('choisit l’action de chaque élément', () => {
    const plan = planSync({
      local: {
        same: 'a',
        mine: 'b2',
        theirs: 'c',
        both: 'd2',
        newHere: 'e',
        delHere: undefined,
        delThere: 'g',
        modDel: 'h2',
        delMod: undefined,
      },
      remote: {
        same: 'a',
        mine: 'b',
        theirs: 'c2',
        both: 'd3',
        newThere: 'f',
        delHere: 'x',
        modDel: undefined,
        delMod: 'i2',
      },
      synced: { same: 'a', mine: 'b', theirs: 'c', both: 'd', delHere: 'x', delThere: 'g', modDel: 'h', delMod: 'i' },
    });
    assert.deepEqual(plan, {
      mine: 'push',
      theirs: 'pull',
      both: 'conflict',
      newHere: 'push',
      newThere: 'pull',
      delHere: 'delete-remote',
      delThere: 'delete-local',
      modDel: 'push',
      delMod: 'pull',
    });
  });

  it('laisse la base d’exemple céder la place à la base synchronisée', () => {
    assert.equal(planSync({ local: { base: 'sample' }, remote: { base: 'real' }, pristine: ['base'] }).base, 'pull');
  });

  it('signale deux bases différentes au premier essai', () => {
    assert.equal(planSync({ local: { base: 'mine' }, remote: { base: 'real' } }).base, 'conflict');
  });
});
