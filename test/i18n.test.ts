import { test, describe } from 'vitest';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { DICTIONARIES, formatDate, languageFromTags, savedLanguage, t } from '../src/shared/i18n';
import { CV_TEXTS, cvText, cvTextLanguage, runtimeTexts } from '../src/shared/cv/cv-text';
import { renderCvHtml } from '../src/shared/cv/render';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const { en, fr } = DICTIONARIES;
const varsOf = (text: unknown): string[] => [...String(text).matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort();

function sourceFiles(dir: string): string[] {
  const files: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...sourceFiles(full));
    else if (/\.(c?m?[jt]sx?)$/.test(entry.name) && !entry.name.endsWith('.d.ts')) files.push(full);
  }
  return files;
}

describe('dictionnaires', () => {
  test('les mêmes clés en anglais et en français', () => {
    assert.deepEqual(Object.keys(fr).sort(), Object.keys(en).sort());
  });

  test('les mêmes variables dans les deux langues', () => {
    for (const key of Object.keys(en)) assert.deepEqual(varsOf(fr[key]), varsOf(en[key]), key);
  });

  test('aucun texte vide', () => {
    for (const [lang, dict] of Object.entries(DICTIONARIES))
      for (const [key, text] of Object.entries(dict)) assert.ok(String(text).trim(), `${lang} ${key}`);
  });

  test('chaque clé utilisée dans le code existe', () => {
    const missing: string[] = [];
    for (const file of sourceFiles(path.join(root, 'src'))) {
      const source = fs.readFileSync(file, 'utf8');
      for (const [, key] of source.matchAll(/\bt\(\s*'([a-zA-Z][\w.-]*)'/g)) {
        const known = key in en || (`${key}.one` in en && `${key}.other` in en);
        if (!known) missing.push(`${path.relative(root, file)}: ${key}`);
      }
    }
    assert.deepEqual(missing, []);
  });

  test('clés construites dans le code (erreurs du service, icônes)', async () => {
    for (const code of ['signin', 'blocked', 'identity-used', 'last-identity', 'conflict', 'size', 'quota'])
      assert.ok(`cloud.error.${code}` in en, code);
    const { ICONS } = await import('../src/shared/cv/icons');
    for (const [value, icon] of Object.entries(ICONS))
      if (icon.kind !== 'logo') assert.ok(`icon.${value}` in en, value);
  });
});

describe('traduction', () => {
  test('variables, pluriels et repli sur l’anglais', () => {
    assert.equal(t('nope.missing', {}, 'fr'), 'nope.missing');
    const plural = Object.keys(en)
      .find((key) => key.endsWith('.one'))
      ?.slice(0, -4);
    assert.ok(plural, 'au moins un pluriel');
    if (!plural) return;
    assert.equal(t(plural, { count: 1 }, 'en'), t(`${plural}.one`, { count: 1 }, 'en'));
    assert.equal(t(plural, { count: 2 }, 'en'), t(`${plural}.other`, { count: 2 }, 'en'));
    // En français, 0 et 1 sont au singulier.
    assert.equal(t(plural, { count: 0 }, 'fr'), t(`${plural}.one`, { count: 0 }, 'fr'));
  });

  test('dates en anglais britannique (jour puis mois)', () => {
    const text = formatDate('2026-12-03T10:00:00', { day: 'numeric', month: 'numeric', year: 'numeric' }, 'en');
    assert.equal(text, '03/12/2026');
  });

  test('langue du système', () => {
    assert.equal(languageFromTags(['fr-FR', 'en-US']), 'fr');
    assert.equal(languageFromTags(['en-US', 'fr-FR']), 'en');
    assert.equal(languageFromTags(['C.UTF-8', 'fr_CA.UTF-8']), 'fr');
    assert.equal(languageFromTags(['de-DE']), 'en');
    assert.equal(languageFromTags([]), 'en');
  });
});

describe('langue enregistrée', () => {
  test('nouvelle installation : à choisir', () => {
    assert.deepEqual(savedLanguage(null, false), { language: null, write: true });
  });

  test('installation d’avant la 0.10.0 : français sans rien demander', () => {
    assert.deepEqual(savedLanguage({ autoUpdate: true }, false), { language: 'fr', write: true });
    assert.deepEqual(savedLanguage(null, true), { language: 'fr', write: true });
  });

  test('choix déjà fait ou encore à faire : rien à réécrire', () => {
    assert.deepEqual(savedLanguage({ language: 'en' }), { language: 'en', write: false });
    assert.deepEqual(savedLanguage({ language: 'fr' }), { language: 'fr', write: false });
    assert.deepEqual(savedLanguage({ language: null }, true), { language: null, write: false });
    assert.deepEqual(savedLanguage({ language: 'de' }), { language: null, write: false });
  });
});

describe('textes fixes du CV', () => {
  const sample = (name: string) => JSON.parse(fs.readFileSync(path.join(root, 'src', 'shared', 'cv', name), 'utf8'));

  test('les mêmes textes en anglais et en français', () => {
    assert.deepEqual(Object.keys(CV_TEXTS.fr).sort(), Object.keys(CV_TEXTS.en).sort());
    for (const key of Object.keys(CV_TEXTS.en) as (keyof typeof CV_TEXTS.en)[])
      assert.deepEqual(varsOf(CV_TEXTS.fr[key]), varsOf(CV_TEXTS.en[key]), key);
  });

  test('suivent la langue du CV', () => {
    assert.equal(cvTextLanguage('fr-CA'), 'fr');
    assert.equal(cvTextLanguage('en'), 'en');
    assert.equal(cvTextLanguage('es'), 'en');
    assert.equal(cvText('fr', 'openDetail', { title: 'Projets' }), 'Ouvrir le détail : Projets');
    assert.equal(cvText('en', 'openDetail', { title: 'Projects' }), 'Open the details: Projects');
  });

  test('un CV en anglais n’a aucun texte fixe en français, et inversement', () => {
    const english = renderCvHtml(sample('sample-cv.en.json'));
    assert.match(english, /<html lang="en"/);
    assert.match(english, /Download \/ Print/);
    assert.doesNotMatch(english, /Télécharger|Mode nuit|Coordonnées|Retour au CV/);
    assert.ok(english.includes(JSON.stringify(runtimeTexts('en'))));

    const french = renderCvHtml(sample('sample-cv.json'));
    assert.match(french, /<html lang="fr"/);
    assert.match(french, /Télécharger \/ Imprimer/);
    assert.doesNotMatch(french, /Download \/ Print|Dark mode|Back to the CV/);
  });

  test('les deux CV d’exemple ont la même structure', () => {
    const shape = (node: unknown): unknown =>
      Array.isArray(node)
        ? node.map(shape)
        : node && typeof node === 'object'
          ? Object.fromEntries(Object.entries(node).map(([key, value]) => [key, key === 'id' ? value : shape(value)]))
          : typeof node;
    assert.deepEqual(shape(sample('sample-cv.en.json')), shape(sample('sample-cv.json')));
  });
});
