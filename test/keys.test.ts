import { describe, test } from 'vitest';
import assert from 'node:assert/strict';

import { appShortcutFor, type KeyInput } from '../src/shared/keys';

const key = (value: string, modifiers: Partial<KeyInput> = {}): KeyInput => ({
  type: 'keyDown',
  key: value,
  control: false,
  meta: false,
  alt: false,
  shift: false,
  ...modifiers,
});

describe('raccourcis de la fenêtre', () => {
  test('F1, Ctrl + virgule et Ctrl + W', () => {
    assert.equal(appShortcutFor(key('F1')), 'help');
    assert.equal(appShortcutFor(key(',', { control: true })), 'settings');
    assert.equal(appShortcutFor(key('w', { control: true })), 'close');
    assert.equal(appShortcutFor(key('W', { control: true })), 'close');
  });

  test('ni au relâchement, ni avec une autre touche de modification', () => {
    assert.equal(appShortcutFor({ ...key('F1'), type: 'keyUp' }), null);
    assert.equal(appShortcutFor(key('F1', { shift: true })), null);
    assert.equal(appShortcutFor(key('F1', { control: true })), null);
    assert.equal(appShortcutFor(key(',', { control: true, alt: true })), null);
    assert.equal(appShortcutFor(key('w', { control: true, shift: true })), null);
    assert.equal(appShortcutFor(key(',', { meta: true })), null);
  });

  test('les autres touches ne sont pas prises', () => {
    assert.equal(appShortcutFor(key(',')), null);
    assert.equal(appShortcutFor(key('w')), null);
    assert.equal(appShortcutFor(key('s', { control: true })), null);
    assert.equal(appShortcutFor(key('F2')), null);
  });
});
