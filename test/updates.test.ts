import { describe, test } from 'vitest';
import assert from 'node:assert/strict';

import { DEFAULT_UPDATES, isCheckDue, readUpdateSettings, UPDATE_INTERVALS } from '../src/shared/updates';

const MINUTE = 60_000;

describe('réglages des mises à jour', () => {
  test('nouvelle installation : tout est activé, aucune version connue', () => {
    assert.deepEqual(readUpdateSettings({}), DEFAULT_UPDATES);
    const { autoCheck, autoDownload, installOnQuit, showNotes, intervalMinutes, lastVersion } = DEFAULT_UPDATES;
    assert.deepEqual([autoCheck, autoDownload, installOnQuit, showNotes], [true, true, true, true]);
    assert.equal(intervalMinutes, 60);
    assert.equal(lastVersion, '');
  });

  test('ancien interrupteur unique : activé ou désactivé, toutes les options le suivent', () => {
    assert.deepEqual(readUpdateSettings({ autoUpdate: true }), { ...DEFAULT_UPDATES, lastVersion: '0.12.0' });
    assert.deepEqual(readUpdateSettings({ autoUpdate: false }), {
      autoCheck: false,
      intervalMinutes: 60,
      autoDownload: false,
      installOnQuit: false,
      showNotes: false,
      lastVersion: '0.12.0',
    });
  });

  test('réglages enregistrés : gardés, complétés, intervalle inconnu remplacé', () => {
    const read = readUpdateSettings({ updates: { autoDownload: false, intervalMinutes: 7 }, autoUpdate: false });
    assert.deepEqual(read, { ...DEFAULT_UPDATES, autoDownload: false });
    for (const intervalMinutes of UPDATE_INTERVALS)
      assert.equal(readUpdateSettings({ updates: { intervalMinutes } }).intervalMinutes, intervalMinutes);
  });
});

describe('recherche régulière', () => {
  const settings = { autoCheck: true, intervalMinutes: 60 };
  const now = 1_000 * 60 * MINUTE;

  test('au lancement, puis une fois l’intervalle écoulé', () => {
    assert.equal(isCheckDue(settings, { state: 'idle', lastCheck: 0, now }), true);
    assert.equal(isCheckDue(settings, { state: 'up-to-date', lastCheck: now - 59 * MINUTE, now }), false);
    assert.equal(isCheckDue(settings, { state: 'up-to-date', lastCheck: now - 60 * MINUTE, now }), true);
    assert.equal(isCheckDue(settings, { state: 'error', lastCheck: now - 60 * MINUTE, now }), true);
  });

  test('jamais si l’option est désactivée, ni pendant ou après un téléchargement', () => {
    assert.equal(isCheckDue({ ...settings, autoCheck: false }, { state: 'idle', lastCheck: 0, now }), false);
    for (const state of ['checking', 'downloading', 'downloaded', 'unavailable'] as const)
      assert.equal(isCheckDue(settings, { state, lastCheck: 0, now }), false, state);
  });
});
