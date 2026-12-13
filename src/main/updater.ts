// Mises à jour automatiques à partir des releases GitHub du projet.
// Au lancement (si le paramètre est activé), la nouvelle version est téléchargée en
// arrière-plan puis installée à la fermeture de l'application, ou immédiatement
// sur demande.
//
// Le dépôt contient aussi les releases des CV (tags « cv-… »). electron-updater ne
// regarde que la release marquée « Latest » sur GitHub, et les releases de CV sont
// toujours créées avec make_latest = false (voir github.js) : elles sont donc ignorées.

import { app } from 'electron';
import updaterPackage from 'electron-updater';

import * as log from './logger';
import type { UpdateStatus } from '../shared/api';
import { t } from '../shared/i18n';

const { autoUpdater } = updaterPackage;

let sendStatus: (status: UpdateStatus) => void = () => {};
let lastStatus: UpdateStatus = { state: 'idle' };
let configured = false;

/** Message d'erreur lisible : première ligne seulement, sans le détail HTTP. */
function shortMessage(error: unknown): string {
  const text = String((error as Error)?.message || error || t('error.unknown'));
  if (/\b404\b/.test(text)) return t('update.error.noRelease');
  if (/ENOTFOUND|ECONNREFUSED|ETIMEDOUT|net::ERR_/i.test(text)) return t('update.error.offline');
  const firstLine = text.split('\n')[0].trim();
  return firstLine.length > 160 ? `${firstLine.slice(0, 157)}…` : firstLine;
}

function emit(status: UpdateStatus): void {
  lastStatus = { ...status, at: new Date().toISOString() };
  sendStatus(lastStatus);
}

function configure() {
  if (configured) return;
  configured = true;
  autoUpdater.autoDownload = true;
  autoUpdater.autoInstallOnAppQuit = true;
  autoUpdater.on('checking-for-update', () => emit({ state: 'checking' }));
  autoUpdater.on('update-available', (info) => {
    log.info('update', t('log.updateAvailable', { version: info.version }));
    emit({ state: 'available', version: info.version });
  });
  autoUpdater.on('update-not-available', () => emit({ state: 'up-to-date' }));
  autoUpdater.on('download-progress', (progress) =>
    emit({ state: 'downloading', percent: Math.round(progress.percent) }),
  );
  autoUpdater.on('update-downloaded', (info) => {
    log.info('update', t('log.updateDownloaded', { version: info.version }));
    emit({ state: 'downloaded', version: info.version });
  });
  autoUpdater.on('error', (error) => {
    log.warn('update', error);
    emit({ state: 'error', message: shortMessage(error) });
  });
}

export function initUpdater(send: (status: UpdateStatus) => void): void {
  sendStatus = send;
}

export function getUpdateStatus(): UpdateStatus {
  return lastStatus;
}

export async function checkForUpdates(): Promise<UpdateStatus> {
  if (!app.isPackaged) {
    emit({
      state: 'unavailable',
      message: t('update.devOnly'),
    });
    return lastStatus;
  }
  configure();
  try {
    await autoUpdater.checkForUpdates();
  } catch (error) {
    // Déjà noté dans le journal par l'événement « error » d'electron-updater.
    emit({ state: 'error', message: shortMessage(error) });
  }
  return lastStatus;
}

export function installUpdateNow(): boolean {
  if (lastStatus.state !== 'downloaded') return false;
  setImmediate(() => autoUpdater.quitAndInstall(false, true));
  return true;
}
