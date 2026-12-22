// Étapes d'une mise à jour selon les options, avec un faux electron-updater.

import { beforeEach, describe, test, vi } from 'vitest';
import assert from 'node:assert/strict';
import { EventEmitter } from 'node:events';

import type { UpdateStatus } from '../src/shared/api';
import { DEFAULT_UPDATES } from '../src/shared/updates';

const fakes = vi.hoisted(() => ({
  app: null as unknown as EventEmitter & { isPackaged: boolean },
  powerMonitor: null as unknown as EventEmitter,
  updater: null as unknown as FakeUpdater,
}));

class FakeUpdater extends EventEmitter {
  autoDownload = true;
  autoInstallOnAppQuit = true;
  found: string | null = '9.0.0';
  checks = 0;
  downloads = 0;

  async checkForUpdates() {
    this.checks += 1;
    this.emit('checking-for-update');
    if (!this.found) {
      this.emit('update-not-available');
      return null;
    }
    this.emit('update-available', { version: this.found });
    return { downloadPromise: this.autoDownload ? this.downloadUpdate() : null };
  }

  async downloadUpdate() {
    this.downloads += 1;
    this.emit('update-downloaded', { version: this.found });
    return [];
  }
}

vi.mock('electron', () => ({
  get app() {
    return fakes.app;
  },
  get powerMonitor() {
    return fakes.powerMonitor;
  },
}));
vi.mock('electron-updater', () => ({
  default: {
    get autoUpdater() {
      return fakes.updater;
    },
  },
}));
vi.mock('../src/main/logger', () => ({ info: () => {}, warn: () => {} }));

const HOUR = 3_600_000;
const settle = () => vi.advanceTimersByTimeAsync(0);

describe('mises à jour', () => {
  let updater: typeof import('../src/main/updater');
  let statuses: UpdateStatus[];

  beforeEach(async () => {
    vi.useFakeTimers();
    vi.resetModules();
    fakes.app = Object.assign(new EventEmitter(), { isPackaged: true });
    fakes.powerMonitor = new EventEmitter();
    fakes.updater = new FakeUpdater();
    statuses = [];
    updater = await import('../src/main/updater');
    updater.initUpdater((status) => statuses.push(status));
    return () => vi.useRealTimers();
  });

  test('tout activé : recherche et téléchargement au lancement', async () => {
    updater.setUpdateOptions(DEFAULT_UPDATES);
    await settle();
    assert.deepEqual(
      statuses.map(({ state }) => state),
      ['checking', 'available', 'downloaded'],
    );
    assert.equal(updater.getUpdateStatus().version, '9.0.0');
  });

  test('recherche régulière selon l’intervalle, et au réveil du PC s’il est écoulé', async () => {
    fakes.updater.found = null;
    updater.setUpdateOptions({ ...DEFAULT_UPDATES, intervalMinutes: 180 });
    await settle();
    await vi.advanceTimersByTimeAsync(2.9 * HOUR);
    assert.equal(fakes.updater.checks, 1);
    await vi.advanceTimersByTimeAsync(0.2 * HOUR);
    assert.equal(fakes.updater.checks, 2);
    // PC en veille : les minuteries ne tournent pas, l'heure avance.
    vi.setSystemTime(Date.now() + 8 * HOUR);
    fakes.powerMonitor.emit('resume');
    await vi.advanceTimersByTimeAsync(60_000);
    assert.equal(fakes.updater.checks, 3);
  });

  test('recherche désactivée : seulement sur demande, puis dès que l’option est activée', async () => {
    fakes.updater.found = null;
    updater.setUpdateOptions({ ...DEFAULT_UPDATES, autoCheck: false });
    await vi.advanceTimersByTimeAsync(48 * HOUR);
    assert.equal(fakes.updater.checks, 0);
    updater.setUpdateOptions(DEFAULT_UPDATES);
    await settle();
    assert.equal(fakes.updater.checks, 1);
  });

  test('téléchargement désactivé : sur demande, ou dès que l’option est activée', async () => {
    updater.setUpdateOptions({ ...DEFAULT_UPDATES, autoDownload: false });
    await settle();
    const { state, manual } = updater.getUpdateStatus();
    assert.deepEqual([state, manual, fakes.updater.downloads], ['available', true, 0]);
    assert.equal(updater.installUpdateNow(), false);
    updater.setUpdateOptions(DEFAULT_UPDATES);
    await settle();
    assert.equal(updater.getUpdateStatus().state, 'downloaded');
    assert.equal(fakes.updater.downloads, 1);
    assert.equal(updater.downloadUpdate(), false);
  });

  test('installation à la fermeture : le réglage du moment où l’on quitte', async () => {
    updater.setUpdateOptions({ ...DEFAULT_UPDATES, installOnQuit: false });
    await settle();
    assert.equal(fakes.updater.autoInstallOnAppQuit, true);
    fakes.app.emit('will-quit');
    assert.equal(fakes.updater.autoInstallOnAppQuit, false);
    updater.setUpdateOptions(DEFAULT_UPDATES);
    fakes.app.emit('will-quit');
    assert.equal(fakes.updater.autoInstallOnAppQuit, true);
  });

  test('version de développement : pas de recherche', async () => {
    fakes.app.isPackaged = false;
    updater.setUpdateOptions(DEFAULT_UPDATES);
    await vi.advanceTimersByTimeAsync(48 * HOUR);
    assert.equal(updater.getUpdateStatus().state, 'unavailable');
    assert.equal(fakes.updater.checks, 0);
  });
});
