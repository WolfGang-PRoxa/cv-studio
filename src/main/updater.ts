// Mises à jour automatiques à partir des releases GitHub du projet.
// Recherche au lancement puis à intervalle régulier, téléchargement en arrière-plan et
// installation à la fermeture de l'application : chaque étape a son option (Paramètres ›
// Mises à jour), et peut aussi se faire sur demande.
//
// Le dépôt contient aussi les releases des CV (tags « cv-… »). electron-updater ne
// regarde que la release marquée « Latest » sur GitHub, et les releases de CV sont
// toujours créées avec make_latest = false (voir github.js) : elles sont donc ignorées.

import { app, powerMonitor } from 'electron';
import updaterPackage from 'electron-updater';

import * as log from './logger';
import type { UpdateSettings, UpdateStatus } from '../shared/api';
import { t } from '../shared/i18n';
import { DEFAULT_UPDATES, isCheckDue } from '../shared/updates';

const { autoUpdater } = updaterPackage;

let sendStatus: (status: UpdateStatus) => void = () => {};
let lastStatus: UpdateStatus = { state: 'idle' };
let configured = false;
let options: UpdateSettings = DEFAULT_UPDATES;
let lastCheck = 0;
let running: Promise<UpdateStatus> | null = null;

/** Examen régulier : assez fréquent pour le plus court intervalle proposé (30 minutes). */
const EXAMINE_EVERY = 5 * 60_000;
/** Au réveil du PC, le réseau met un moment à revenir. */
const AFTER_RESUME = 60_000;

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
  // electron-updater ne prépare l'installation à la fermeture que si l'option est active au moment du
  // téléchargement : elle le reste donc, et le réglage est appliqué au moment de quitter.
  autoUpdater.autoInstallOnAppQuit = true;
  app.on('will-quit', () => {
    autoUpdater.autoInstallOnAppQuit = options.installOnQuit;
  });
  autoUpdater.on('checking-for-update', () => emit({ state: 'checking' }));
  autoUpdater.on('update-available', (info) => {
    log.info('update', t('log.updateAvailable', { version: info.version }));
    emit({ state: 'available', version: info.version, manual: !options.autoDownload });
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

/** Prépare les recherches automatiques. La première suit `setUpdateOptions`, avec les réglages enregistrés. */
export function initUpdater(send: (status: UpdateStatus) => void): void {
  sendStatus = send;
  setInterval(checkIfDue, EXAMINE_EVERY).unref();
  powerMonitor.on('resume', () => setTimeout(checkIfDue, AFTER_RESUME).unref());
}

function checkIfDue(): void {
  if (isCheckDue(options, { state: lastStatus.state, lastCheck, now: Date.now() })) void checkForUpdates();
}

/** Réglages enregistrés (au lancement, puis à chaque changement) : ils s'appliquent aussitôt. */
export function setUpdateOptions(next: UpdateSettings): void {
  options = next;
  if (options.autoDownload && lastStatus.state === 'available' && lastStatus.manual) downloadUpdate();
  checkIfDue();
}

export function getUpdateStatus(): UpdateStatus {
  return lastStatus;
}

/** Une seule recherche à la fois (lancement, recherche régulière, bouton). */
export function checkForUpdates(): Promise<UpdateStatus> {
  running ??= check().finally(() => {
    running = null;
  });
  return running;
}

async function check(): Promise<UpdateStatus> {
  lastCheck = Date.now();
  if (!app.isPackaged) {
    emit({
      state: 'unavailable',
      message: t('update.devOnly'),
    });
    return lastStatus;
  }
  configure();
  autoUpdater.autoDownload = options.autoDownload;
  try {
    const result = await autoUpdater.checkForUpdates();
    // Échec du téléchargement : déjà noté et affiché par l'événement « error ».
    result?.downloadPromise?.catch(() => {});
  } catch (error) {
    // Déjà noté dans le journal par l'événement « error » d'electron-updater.
    emit({ state: 'error', message: shortMessage(error) });
  }
  return lastStatus;
}

/** Télécharge la version trouvée, quand le téléchargement automatique est désactivé. */
export function downloadUpdate(): boolean {
  if (lastStatus.state !== 'available' || !lastStatus.manual) return false;
  emit({ state: 'downloading', percent: 0 });
  autoUpdater.downloadUpdate().catch(() => {}); // Échec déjà noté et affiché par l'événement « error ».
  return true;
}

export function installUpdateNow(): boolean {
  if (lastStatus.state !== 'downloaded') return false;
  setImmediate(() => autoUpdater.quitAndInstall(false, true));
  return true;
}
