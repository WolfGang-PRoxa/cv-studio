import { describe, test } from 'vitest';
import assert from 'node:assert/strict';

import { normalizeZoom, ZOOM_STEPS, zoomAfter } from '../src/shared/zoom';

describe('taille de l’interface', () => {
  test('un cran à la fois, sans dépasser les limites', () => {
    assert.equal(zoomAfter(1, 'zoom-in'), 1.1);
    assert.equal(zoomAfter(1, 'zoom-out'), 0.9);
    assert.equal(zoomAfter(2, 'zoom-in'), 2);
    assert.equal(zoomAfter(0.8, 'zoom-out'), 0.8);
    assert.equal(zoomAfter(1.75, 'zoom-reset'), 1);
  });

  test('valeur enregistrée ramenée à une taille proposée', () => {
    for (const step of ZOOM_STEPS) assert.equal(normalizeZoom(step), step);
    assert.equal(normalizeZoom(1.2), 1.25);
    assert.equal(normalizeZoom(12), 2);
    for (const value of [undefined, null, '1.5', Number.NaN]) assert.equal(normalizeZoom(value), 1);
  });
});
