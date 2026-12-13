// Processus principal de CV Studio.

import { app, BrowserWindow, clipboard, dialog, ipcMain, Menu, shell } from 'electron';
import os from 'node:os';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import * as storage from './storage.js';
import * as exporter from './exporter.js';
import * as github from './github.js';
import * as shortcuts from './shortcuts.js';
import * as sync from './sync.js';
import * as log from './logger.js';
import { issueUrl } from '../shared/report.js';
import { describeDisplays, initialWindowState, MIN_HEIGHT, MIN_WIDTH } from './window-bounds.js';
import { checkForUpdates, getUpdateStatus, initUpdater, installUpdateNow } from './updater.js';
import { getLanguage, isLanguage, setLanguage, t } from '../shared/i18n.js';
import windowIcon from '../renderer/assets/icon.png?asset';

const here = path.dirname(fileURLToPath(import.meta.url));

// Dossier de données alternatif (tests, captures automatiques).
if (process.env.CV_STUDIO_USER_DATA) app.setPath('userData', process.env.CV_STUDIO_USER_DATA);

app.setAppUserModelId('fr.wolfgangproxa.cvstudio');

/* -- Erreurs non prévues ------------------------------------------------ */
// Notées dans le journal ; la fenêtre affiche un message avec « Copier les détails » et
// « Ouvrir le journal » (sans écouteur, Electron afficherait une boîte avec la pile technique).
function reportUnexpected(scope, failure) {
  log.error(scope, failure);
  mainWindow?.webContents.send('app:unexpected-error', {
    message: log.clean(String(failure?.message || failure || t('error.unknown'))).split('\n')[0],
    detail: log.clean(String(failure?.stack || failure || '')),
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

/** @type {BrowserWindow | null} */
let mainWindow = null;

/** Langues préférées du système, pour la langue proposée à une nouvelle installation. */
function systemLanguageTags() {
  const tags = [];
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
  app.on('second-instance', () => {
    if (!mainWindow) return;
    if (mainWindow.isMinimized()) mainWindow.restore();
    mainWindow.focus();
  });
  app.whenReady().then(start);
}

app.on('window-all-closed', () => app.quit());

// Modifications pas encore envoyées à la synchronisation : envoi avant de quitter.
let flushedBeforeQuit = false;
app.on('before-quit', (event) => {
  if (flushedBeforeQuit) return;
  event.preventDefault();
  flushedBeforeQuit = true;
  Promise.race([sync.flush(), new Promise((resolve) => setTimeout(resolve, 8000))]).finally(() => app.quit());
});

async function start() {
  Menu.setApplicationMenu(null);
  registerIpc();
  initUpdater((status) => mainWindow?.webContents.send('update:status', status));
  const settings = await storage.readSettings();
  await sync.init(() => mainWindow);
  await createWindow(settings);
  sync.syncNow();
  if (settings.autoUpdate) checkForUpdates();
}

async function createWindow(settings) {
  const state = initialWindowState(settings.window);
  mainWindow = new BrowserWindow({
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
    },
  });

  mainWindow.once('ready-to-show', () => {
    if (state.maximize) mainWindow.maximize();
    mainWindow.show();
  });

  // Les liens externes (CV, GitHub…) s'ouvrent dans le navigateur par défaut.
  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    if (/^https?:\/\//i.test(url)) shell.openExternal(url);
    return { action: 'deny' };
  });
  // Seule la page de l'application peut se recharger (avec ?view=…, après un changement de langue).
  const pageOf = (value) => String(value).replace(/[?#].*$/, '');
  mainWindow.webContents.on('will-navigate', (event, url) => {
    if (pageOf(url) !== pageOf(mainWindow.webContents.getURL())) {
      event.preventDefault();
      if (/^https?:\/\//i.test(url)) shell.openExternal(url);
    }
  });

  // Modifications non enregistrées : l'interface bloque la fermeture (beforeunload),
  // une confirmation est alors demandée.
  mainWindow.webContents.on('will-prevent-unload', (event) => {
    const choice = dialog.showMessageBoxSync(mainWindow, {
      type: 'warning',
      buttons: [t('app.leave.confirm'), t('common.cancel')],
      defaultId: 1,
      cancelId: 1,
      title: t('app.unsavedChanges'),
      message: t('main.unsaved.message'),
      detail: t('main.unsaved.detail'),
    });
    if (choice === 0) event.preventDefault();
  });

  mainWindow.on('focus', () => sync.notifyFocus());
  mainWindow.on('closed', () => {
    mainWindow = null;
  });

  // En développement (npm run dev), la page vient du serveur de Vite.
  if (!app.isPackaged && process.env.ELECTRON_RENDERER_URL) await mainWindow.loadURL(process.env.ELECTRON_RENDERER_URL);
  else await mainWindow.loadFile(path.join(here, '..', 'renderer', 'index.html'));

  if (!app.isPackaged && process.env.CV_STUDIO_SCREENSHOT) captureAndQuit(process.env.CV_STUDIO_SCREENSHOT);
}

/**
 * Capture d'écran automatique de l'interface (version de développement uniquement).
 * CV_STUDIO_SCRIPT contient des étapes séparées par « ;; » : du JavaScript exécuté dans
 * l'interface, « wait:<ms> », ou « frame:<js> » exécuté dans l'aperçu du CV.
 */
async function captureAndQuit(target) {
  const steps = (process.env.CV_STUDIO_SCRIPT || '').split(';;').filter(Boolean);
  await new Promise((resolve) => setTimeout(resolve, 1500));
  for (const step of steps) {
    if (step.startsWith('wait:')) {
      await new Promise((resolve) => setTimeout(resolve, Number(step.slice(5))));
    } else if (step.startsWith('frame:')) {
      // Exécution dans le cadre d'aperçu du CV (iframe isolée).
      const frame = mainWindow.webContents.mainFrame.frames[0];
      await frame
        ?.executeJavaScript(step.slice(6))
        .catch((error) => log.warn('capture', t('log.captureStepFailed'), error));
    } else {
      await mainWindow.webContents
        .executeJavaScript(step)
        .catch((error) => log.warn('capture', t('log.captureStepFailed'), error));
    }
  }
  await new Promise((resolve) => setTimeout(resolve, 900));
  const image = await mainWindow.webContents.capturePage();
  await fs.writeFile(target, image.toPNG());
  app.exit(0);
}

function registerIpc() {
  // Toute commande en échec est notée dans le journal, avec son nom, puis l'erreur est renvoyée à la fenêtre.
  const handle = (channel, fn) =>
    ipcMain.handle(channel, async (_event, ...args) => {
      try {
        return await fn(...args);
      } catch (failure) {
        log.error(`command ${channel}`, failure);
        throw failure;
      }
    });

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
    (fn) =>
    async (...args) => {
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
    github: { token, ...githubRest } = {},
    sync: { key, salt, token: syncToken, ...syncRest } = {},
    ...rest
  }) => ({ ...rest, github: githubRest, sync: syncRest });
  handle('settings:get', async () => publicSettings(await storage.readSettings()));
  handle('settings:save', async (partial) => {
    const { token, ...githubRest } = partial?.github || {};
    const { sync: _ignored, ...withoutSync } = partial || {};
    const safe = partial?.github ? { ...withoutSync, github: githubRest } : withoutSync;
    let firstChoice = false;
    if ('language' in safe) {
      if (!isLanguage(safe.language)) delete safe.language;
      else {
        firstChoice = !isLanguage((await storage.readSettings()).language);
        setLanguage(safe.language);
      }
    }
    const saved = publicSettings(await storage.writeSettings(safe));
    if (firstChoice) await storage.matchSampleToLanguage(safe.language);
    return saved;
  });
  handle('window:displays', () => describeDisplays());
  handle('window:bounds', () => (mainWindow ? mainWindow.getNormalBounds() : null));

  handle('github:status', () => github.status());
  handle('github:save-token', (token) => github.saveToken(token));
  handle('github:releases', () => github.listReleases());
  handle('github:publish', (payload) =>
    github.publishRelease(payload, {
      makePdf: exporter.renderPdfBuffer,
      onProgress: (progress) => mainWindow?.webContents.send('github:progress', progress),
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
  handle('sync:link', (provider) => sync.linkProvider(String(provider || '')));
  handle('sync:unlink', (id) => sync.unlinkIdentity(id));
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
  handle('update:install', () => installUpdateNow());
}
