import { describe, test } from 'vitest';
import assert from 'node:assert/strict';
import fs from 'node:fs';

import { compareVersions, notesBetween, notesBlocks, notesSpans } from '../src/shared/changelog';

const CHANGELOG = `# Changelog

Intro.

## [Unreleased]

- Not yet.

## [0.13.0] - 2026-12-23

### Added

- **Zoom** with \`Ctrl\` + \`=\`.
- Second item
  on two lines.

## [0.12.0] - 2026-12-21

Paragraph.

## [0.9.0] - 2026-12-06

- Old.

[0.9.0]: https://example.com
`;

describe('nouveautés tirées du journal', () => {
  test('ordre des versions', () => {
    assert.ok(compareVersions('0.9.0', '0.12.0') < 0);
    assert.ok(compareVersions('1.0.0', '0.12.9') > 0);
    assert.equal(compareVersions('0.12.0', '0.12.0'), 0);
  });

  test('versions après la précédente, jusqu’à l’actuelle, sans [Unreleased]', () => {
    const versions = (from: string, to: string) => notesBetween(CHANGELOG, from, to).map((notes) => notes.version);
    assert.deepEqual(versions('0.12.0', '0.13.0'), ['0.13.0']);
    assert.deepEqual(versions('0.9.0', '0.13.0'), ['0.13.0', '0.12.0']);
    assert.deepEqual(versions('0.9.0', '0.12.0'), ['0.12.0']);
    assert.deepEqual(versions('0.13.0', '0.12.0'), []);
    assert.deepEqual(notesBetween(CHANGELOG, '0.8.0', '0.9.0'), [
      { version: '0.9.0', date: '2026-12-06', body: '- Old.' },
    ]);
  });

  test('sous-titres, listes et paragraphes', () => {
    const [latest, previous] = notesBetween(CHANGELOG, '0.9.0', '0.13.0');
    assert.deepEqual(notesBlocks(latest.body), [
      { type: 'heading', text: 'Added' },
      { type: 'list', items: ['**Zoom** with `Ctrl` + `=`.', 'Second item on two lines.'] },
    ]);
    assert.deepEqual(notesBlocks(previous.body), [{ type: 'paragraph', text: 'Paragraph.' }]);
  });

  test('gras, code et liens web ; un lien vers un fichier du dépôt devient du texte', () => {
    assert.deepEqual(notesSpans('**A** and `b`, [c](https://example.com) or [d](README.md)'), [
      { type: 'strong', text: 'A' },
      { type: 'text', text: ' and ' },
      { type: 'code', text: 'b' },
      { type: 'text', text: ', ' },
      { type: 'link', text: 'c', url: 'https://example.com' },
      { type: 'text', text: ' or ' },
      { type: 'text', text: 'd' },
    ]);
  });

  test('les deux journaux livrés se lisent, avec les mêmes versions', () => {
    const versions = (file: string) =>
      notesBetween(fs.readFileSync(new URL(`../${file}`, import.meta.url), 'utf8'), '0.0.0', '999.0.0').map(
        (notes) => `${notes.version} ${notes.date}`,
      );
    const english = versions('CHANGELOG.md');
    assert.ok(english.length >= 8);
    assert.deepEqual(versions('CHANGELOG.fr.md'), english);
  });
});
