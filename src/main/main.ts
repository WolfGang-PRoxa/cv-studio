// Processus principal de CV Studio.

import { app, BrowserWindow, clipboard, dialog, ipcMain, Menu, screen, shell } from 'electron';
import os from 'node:os';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import * as storage from './storage';
import * as exporter from './exporter';
import * as github from './github';
import * as shortcuts from './shortcuts';
import * as support from './support';
import * as sync from './sync';
import * as whatsNew from './whats-new';
import * as log from './logger';
import { handle, send } from './ipc';
import { issueUrl } from '../shared/report';
import { describeDisplays, initialWindowState, MIN_HEIGHT, minimumSize, MIN_WIDTH } from './window-bounds';
import {
  checkForUpdates,
  downloadUpdate,
  getUpdateStatus,
  initUpdater,
  installUpdateNow,
  setUpdateOptions,
} from './updater';
import { announceBackground, hasTray, hideTray, showTray } from './tray';
import { appShortcutFor } from '../shared/keys';
import { getLanguage, isLanguage, setLanguage, t } from '../shared/i18n';
import { DEFAULT_ZOOM, normalizeZoom, zoomAfter, type ZoomAction } from '../shared/zoom';
import type { Settings, SettingsPatch, StoredSettings } from '../shared/api';
import windowIcon from '../renderer/assets/icon.png?asset';

const here = path.dirname(fileURLToPath(import.meta.url));

// Dossier de données alternatif (tests, captures automatiques).
if (process.env.CV_STUDIO_USER_DATA) app.setPath('userData', process.env.CV_STUDIO_USER_DATA);

app.setAppUserModelId('fr.wolfgangproxa.cvstudio');

/* -- Erreurs non prévues ------------------------------------------------ */
// Notées dans le journal ; la fenêtre affiche un message avec « Copier les détails » et
// « Ouvrir le journal » (sans écouteur, Electron afficherait une boîte avec la pile technique).
function reportUnexpected(scope: string, failure: unknown): void {
  log.error(scope, failure);
  const error = failure as Error | null | undefined;
  send(mainWindow, 'app:unexpected-error', {
    message: log.clean(String(error?.message || failure || t('error.unknown'))).split('\n')[0],
    detail: log.clean(String(error?.stack || failure || '')),
  });
}
process.on('uncaughtException', (failure) => reportUnexpected('main', failure));
process.on('unhandledRejection', (reason) => reportUnexpected('main', reason));
app.on('child-process-gone', (_event, details) => {
  if (details.reason !== 'clean-exit')
    log.warn('process', t('log.processGone', { type: details.type, reason: details.reason }));
});
app.on('render-process-gone', (_event, contents, details) => {
  if (details.reason === 'clean-exit') return;
  log.error('window', t('log.windowGone', { reason: details.reason, code: details.exitCode }));
  if (!mainWindow || contents !== mainWindow.webContents) return;
  const choice = dialog.showMessageBoxSync(mainWindow, {
    type: 'error',
    buttons: [t('main.crash.reload'), t('error.openLog'), t('common.close')],
    defaultId: 0,
    cancelId: 2,
    noLink: true,
    title: 'CV Studio',
    message: t('main.crash.message'),
    detail: t('main.crash.detail'),
  });
  if (choice === 0) mainWindow.reload();
  else if (choice === 1) shell.openPath(log.getLogFile());
  else mainWindow.destroy();
});

let mainWindow: BrowserWindow | null = null;

/** Langues préférées du système, pour la langue proposée à une nouvelle installation. */
function systemLanguageTags(): (string | undefined)[] {
  const tags: (string | undefined)[] = [];
  try {
    tags.push(...app.getPreferredSystemLanguages());
  } catch {
    // Indisponible avant le démarrage complet sur certains systèmes : les autres sources suffisent.
  }
  tags.push(process.env.LC_ALL, process.env.LC_MESSAGES, process.env.LANG);
  try {
    tags.push(Intl.DateTimeFormat().resolvedOptions().locale);
  } catch {
    // Pas de langue Intl.
  }
  return tags;
}

if (!app.requestSingleInstanceLock()) {
  app.quit();
} else {
  storage.initLanguage(systemLanguageTags());
  log.initLogger();
  app.on('second-instance', () => showWindow());
  app.whenReady().then(start);
}

app.on('window-all-closed', () => app.quit());

/** Montre la fenêtre (cachée dans la zone de notification ou réduite) et lui donne le focus. */
function showWindow(): void {
  if (!mainWindow) return;
  if (mainWindow.isMinimized()) mainWindow.restore();
  mainWindow.show();
  mainWindow.focus();
}

/* -- Zone de notification ------------------------------------------- */
// L'icône n'existe que si l'option « Garder CV Studio dans la zone de notification » est cochée :
// fermer la fenêtre la cache alors, et l'application se quitte depuis le menu de l'icône.
let quitting = false;
let trayNoticeShown = false;

function applyTraySetting(settings: StoredSettings): void {
  trayNoticeShown = settings.window.trayNoticeShown;
  if (settings.window.closeToTray) showTray({ open: showWindow, quit: () => app.quit() });
  else {
    hideTray();
    // Fenêtre cachée sans icône pour la rouvrir : elle revient.
    if (mainWindow && !mainWindow.isVisible()) showWindow();
  }
}

/* -- Taille de l'interface --------------------------------------------- */
let zoom = DEFAULT_ZOOM;
let zoomSaveTimer: NodeJS.Timeout | null = null;

function applyZoom(win: BrowserWindow): void {
  win.webContents.setZoomFactor(zoom);
  win.setMinimumSize(...minimumSize(zoom, screen.getDisplayMatching(win.getBounds()).workAreaSize));
}

/** Enregistre la taille choisie au clavier, si ce n'est pas déjà fait. */
async function saveZoom(): Promise<void> {
  if (!zoomSaveTimer) return;
  clearTimeout(zoomSaveTimer);
  zoomSaveTimer = null;
  await storage.writeSettings({ zoom }).catch((error) => log.warn('zoom', t('log.settingsNotSaved'), error));
}

/** Ctrl + =, Ctrl + -, Ctrl + 0 : appliqué aussitôt, enregistré une fois les touches relâchées. */
function changeZoom(win: BrowserWindow, action: ZoomAction): void {
  const next = zoomAfter(zoom, action);
  if (next === zoom) return;
  zoom = next;
  applyZoom(win);
  send(win, 'app:zoom', zoom);
  if (zoomSaveTimer) clearTimeout(zoomSaveTimer);
  zoomSaveTimer = setTimeout(saveZoom, 400);
}

// Modifications pas encore envoyées à la synchronisation : envoi avant de quitter.
let flushedBeforeQuit = false;
app.on('before-quit', (event) => {
  quitting = true;
  if (flushedBeforeQuit) return;
  event.preventDefault();
  flushedBeforeQuit = true;
  Promise.race([Promise.all([saveZoom(), sync.flush()]), new Promise((resolve) => setTimeout(resolve, 8000))]).finally(
    () => app.quit(),
  );
});

async function start() {
  Menu.setApplicationMenu(null);
  registerIpc();
  initUpdater((status) => send(mainWindow, 'update:status', status));
  const settings = await storage.readSettings();
  await sync.init(() => mainWindow);
  await createWindow(settings);
  applyTraySetting(settings);
  sync.syncNow();
  setUpdateOptions(settings.updates);
}

async function createWindow(settings: StoredSettings): Promise<void> {
  const state = initialWindowState(settings.window);
  zoom = settings.zoom;
  const win = new BrowserWindow({
    ...state.bounds,
    minWidth: MIN_WIDTH,
    minHeight: MIN_HEIGHT,
    show: false,
    title: 'CV Studio',
    backgroundColor: '#eef2f7',
    icon: windowIcon,
    webPreferences: {
      preload: path.join(here, '..', 'preload', 'index.cjs'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      zoomFactor: zoom,
    },
  });

  mainWindow = win;
  // Zoom remis à chaque chargement de la page (Chromium le retient par adresse).
  applyZoom(win);
  win.webContents.on('did-navigate', () => applyZoom(win));

  win.once('ready-to-show', () => {
    if (state.maximize) win.maximize();
    win.show();
  });

  // Les liens externes (CV, GitHub…) s'ouvrent dans le navigateur par défaut.
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (/^https?:\/\//i.test(url)) shell.openExternal(url);
    return { action: 'deny' };
  });
  // Seule la page de l'application peut se recharger (avec ?view=…, après un changement de langue).
  const pageOf = (value: string): string => String(value).replace(/[?#].*$/, '');
  win.webContents.on('will-navigate', (event, url) => {
    if (pageOf(url) !== pageOf(win.webContents.getURL())) {
      event.preventDefault();
      if (/^https?:\/\//i.test(url)) shell.openExternal(url);
    }
  });

  // Raccourcis de toute la fenêtre, même quand le focus est dans l'aperçu du CV (autre cadre) : la page
  // décide quoi en faire (rien derrière une fenêtre de dialogue), sauf le zoom, appliqué ici.
  win.webContents.on('before-input-event', (event, input) => {
    const shortcut = appShortcutFor(input);
    if (!shortcut) return;
    event.preventDefault();
    if (shortcut === 'zoom-in' || shortcut === 'zoom-out' || shortcut === 'zoom-reset') changeZoom(win, shortcut);
    else send(win, 'app:shortcut', shortcut);
  });

  // Option « Garder CV Studio dans la zone de notification » : fermer la fenêtre la cache.
  win.on('close', (event) => {
    if (quitting || !hasTray()) return;
    event.preventDefault();
    win.hide();
    if (trayNoticeShown) return;
    trayNoticeShown = true;
    announceBackground();
    storage
      .writeSettings({ window: { trayNoticeShown: true } })
      .catch((error) => log.warn('tray', t('log.settingsNotSaved'), error));
  });

  // Modifications non enregistrées : l'interface bloque la fermeture (beforeunload),
  // une confirmation est alors demandée.
  win.webContents.on('will-prevent-unload', (event) => {
    if (!win.isVisible()) win.show();
    const choice = dialog.showMessageBoxSync(win, {
      type: 'warning',
      buttons: [t('app.leave.confirm'), t('common.cancel')],
      defaultId: 1,
      cancelId: 1,
      title: t('app.unsavedChanges'),
      message: t('main.unsaved.message'),
      detail: t('main.unsaved.detail'),
    });
    if (choice === 0) event.preventDefault();
    else {
      // Fermeture annulée : l'application continue (et enverra encore ses changements en quittant).
      quitting = false;
      flushedBeforeQuit = false;
    }
  });

  win.on('focus', () => sync.notifyFocus());
  win.on('closed', () => {
    mainWindow = null;
  });

  // En développement (npm run dev), la page vient du serveur de Vite.
  if (!app.isPackaged && process.env.ELECTRON_RENDERER_URL) await win.loadURL(process.env.ELECTRON_RENDERER_URL);
  else await win.loadFile(path.join(here, '..', 'renderer', 'index.html'));

  if (!app.isPackaged && process.env.CV_STUDIO_SCREENSHOT) captureAndQuit(win, process.env.CV_STUDIO_SCREENSHOT);
}

/**
 * Capture d'écran automatique de l'interface (version de développement uniquement).
 * CV_STUDIO_SCRIPT contient des étapes séparées par « ;; » : du JavaScript exécuté dans
 * l'interface, « wait:<ms> », ou « frame:<js> » exécuté dans l'aperçu du CV.
 */
async function captureAndQuit(win: BrowserWindow, target: string): Promise<void> {
  const steps = (process.env.CV_STUDIO_SCRIPT || '').split(';;').filter(Boolean);
  await new Promise((resolve) => setTimeout(resolve, 1500));
  for (const step of steps) {
    if (step.startsWith('wait:')) {
      await new Promise((resolve) => setTimeout(resolve, Number(step.slice(5))));
    } else if (step.startsWith('frame:')) {
      // Exécution dans le cadre d'aperçu du CV (iframe isolée).
      const frame = win.webContents.mainFrame.frames[0];
      await frame
        ?.executeJavaScript(step.slice(6))
        .catch((error) => log.warn('capture', t('log.captureStepFailed'), error));
    } else {
      await win.webContents
        .executeJavaScript(step)
        .catch((error) => log.warn('capture', t('log.captureStepFailed'), error));
    }
  }
  await new Promise((resolve) => setTimeout(resolve, 900));
  const image = await win.webContents.capturePage();
  await fs.writeFile(target, image.toPNG());
  app.exit(0);
}

function registerIpc(): void {
  handle('app:info', () => ({
    version: app.getVersion(),
    name: app.getName(),
    packaged: app.isPackaged,
    dataDir: storage.getDataDir(),
  }));
  handle('template:get', () => storage.readTemplate());
  // Langue lue par le préchargement avant le premier affichage (appel synchrone).
  ipcMain.on('app:language', (event) => {
    event.returnValue = getLanguage();
  });

  handle('base:get', () => storage.readBase());
  // Chaque enregistrement est signalé à la synchronisation (envoi différé de quelques secondes).
  const changed =
    <A extends unknown[], R>(fn: (...args: A) => Promise<R>) =>
    async (...args: A): Promise<R> => {
      const result = await fn(...args);
      sync.notifyLocalChange();
      return result;
    };
  handle(
    'base:save',
    changed((cv) => storage.writeBase(cv)),
  );
  handle('base:bundled', () => storage.readBundledBase());
  handle('base:export-json', (payload) => exporter.exportJson(mainWindow, payload));
  handle('base:import-json', () => exporter.importJson(mainWindow));

  handle('cvs:list', () => storage.listCvs());
  handle(
    'cvs:save',
    changed((cv) => storage.writeCv(cv)),
  );
  handle(
    'cvs:delete',
    changed((id) => storage.deleteCv(id)),
  );

  handle('export:html', (payload) => exporter.exportHtml(mainWindow, payload));
  handle('export:pdf', (payload) => exporter.exportPdf(mainWindow, payload));
  handle('export:browser', (payload) => exporter.openInBrowser(payload));
  handle('data:open-folder', () => shell.openPath(storage.getDataDir()));

  handle('log:write', (level, scope, message) => log.writeFromRenderer(level, scope, message));
  handle('log:open', () => shell.openPath(log.getLogFile()));
  handle('log:open-folder', () => shell.openPath(log.getLogDir()));
  handle('log:path', () => log.getLogFile());
  handle('clipboard:write', (text) => clipboard.writeText(log.clean(String(text ?? '').slice(0, 20000))));
  handle('report:open', async ({ title, description, includeLog } = {}) => {
    const repo = (await github.defaultRepo()) || 'WolfGang-PRoxa/cv-studio';
    const url = issueUrl(repo, {
      title: String(title || '').slice(0, 200),
      description: log.clean(String(description || '').slice(0, 3000)),
      version: `${app.getVersion()}${app.isPackaged ? '' : ' (development)'}`,
      system: `${os.version()} (${os.release()}, ${process.arch})`,
      logLines: includeLog ? log.tail(50) : [],
    });
    log.info('report', t('log.reportOpened'));
    return shell.openExternal(url);
  });

  // Le jeton GitHub reste dans le processus principal : il est retiré des paramètres
  // envoyés à l'interface, et l'interface ne peut pas le modifier par ce biais.
  // Même chose pour les clés de synchronisation, et les réglages de synchronisation ne
  // changent que par les commandes « sync:… » ci-dessous.
  const publicSettings = ({
    github: { token, ...githubRest },
    sync: { key, salt, token: syncToken, ...syncRest },
    ...rest
  }: StoredSettings): Settings => ({ ...rest, github: githubRest, sync: syncRest });
  handle('settings:get', async () => publicSettings(await storage.readSettings()));
  handle('settings:save', async (request) => {
    // Envoyé par la fenêtre : le jeton et les réglages de synchronisation sont toujours écartés.
    const partial = request as SettingsPatch & { github?: { token?: unknown }; sync?: unknown };
    const { token, ...githubRest } = partial?.github || {};
    const { sync: _ignored, ...withoutSync } = partial || {};
    const safe: SettingsPatch = partial?.github ? { ...withoutSync, github: githubRest } : withoutSync;
    let firstChoice = false;
    if ('language' in safe) {
      if (!isLanguage(safe.language)) delete safe.language;
      else {
        firstChoice = !isLanguage((await storage.readSettings()).language);
        setLanguage(safe.language);
      }
    }
    // Taille choisie au clavier et pas encore enregistrée : elle part avec cette écriture.
    if ('zoom' in safe) zoom = normalizeZoom(safe.zoom);
    if (zoomSaveTimer) clearTimeout(zoomSaveTimer);
    zoomSaveTimer = null;
    const stored = await storage.writeSettings({ ...safe, zoom });
    if (mainWindow && 'zoom' in safe) applyZoom(mainWindow);
    applyTraySetting(stored);
    setUpdateOptions(stored.updates);
    const saved = publicSettings(stored);
    if (firstChoice && safe.language) await storage.matchSampleToLanguage(safe.language);
    return saved;
  });
  handle('window:displays', () => describeDisplays());
  handle('window:bounds', () => (mainWindow ? mainWindow.getNormalBounds() : null));
  handle('window:close', () => {
    mainWindow?.close();
  });

  handle('github:status', () => github.status());
  handle('github:save-token', (token) => github.saveToken(token));
  handle('github:releases', () => github.listReleases());
  handle('github:publish', (payload) =>
    github.publishRelease(payload, {
      makePdf: exporter.renderPdfBuffer,
      onProgress: (progress) => send(mainWindow, 'github:progress', progress),
    }),
  );
  handle('github:delete-release', (release) => github.deleteRelease(release));
  handle('github:open', (url) => {
    if (/^https:\/\/github\.com\//.test(String(url))) return shell.openExternal(url);
    return false;
  });

  handle('sync:status', () => sync.getStatus());
  handle('sync:choose-folder', () => sync.chooseFolder());
  handle('sync:dismiss-notice', () => sync.dismissNotice());
  handle('sync:providers', () => sync.cloudProviders());
  handle('sync:enable-cloud', (provider, options) =>
    sync.enableCloud(String(provider || ''), { choose: Boolean(options?.choose) }),
  );
  handle('sync:cancel-sign-in', () => sync.cancelSignIn());
  handle('sync:account', () => sync.cloudAccount());
  handle('sync:link', async (provider) => {
    const account = await sync.linkProvider(String(provider || ''));
    support.forgetOwner();
    return account;
  });
  handle('sync:unlink', async (id) => {
    const account = await sync.unlinkIdentity(id);
    support.forgetOwner();
    return account;
  });
  handle('sync:disable', () => sync.disable());
  handle('sync:now', () => sync.syncNow());

  handle('shortcuts:status', () => shortcuts.status());
  handle('shortcuts:create', (id, options) =>
    shortcuts.create(String(id), { confirmReplace: options?.confirmReplace === true }),
  );
  handle('shortcuts:remove', (id) => shortcuts.remove(String(id)));
  handle('shortcuts:reveal', (id) => shortcuts.reveal(String(id)));

  handle('update:check', () => checkForUpdates());
  handle('update:status', () => getUpdateStatus());
  handle('update:download', () => downloadUpdate());
  handle('update:install', () => installUpdateNow());
  handle('update:whats-new', () => whatsNew.pendingNotes());
  handle('update:whats-new-seen', () => whatsNew.markSeen());

  handle('support:status', () => support.supportStatus());
  handle('support:set-hidden', (hidden) => support.setSupportHidden(hidden === true));
  handle('support:open', () => shell.openExternal(support.SUPPORT_URL));
}
