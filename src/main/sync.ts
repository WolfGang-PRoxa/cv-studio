// Synchronisation des données (base et CV générés) entre les postes d'un même utilisateur.
//
// Deux modes, au choix dans les paramètres :
// - « cloud » : connexion avec un compte GitHub ou Google au service de synchronisation
//   de CV Studio (Worker Cloudflare, cv.romainpiau.dev ; code dans cloudflare/). Le
//   service garde la dernière version de chaque élément et refuse un envoi qui
//   écraserait une version arrivée entre-temps d'un autre poste.
// - « folder » : la base et les CV sont enregistrés dans un dossier choisi par
//   l'utilisateur (OneDrive, Dropbox…), que son service de stockage synchronise.
//   L'application surveille le dossier et recharge les données modifiées ailleurs.
// Mode « cloud » : envoi quelques secondes après chaque enregistrement, récupération au
// lancement, au retour sur la fenêtre et toutes les dix minutes.
//
// Le mode « gist » (Gist secret chiffré, versions 0.5 et 0.6) n'existe plus depuis la 0.7.0 :
// un poste qui l'utilisait passe en « désactivée », garde ses données et voit un message qui
// l'invite à se connecter à un compte (le Gist reste dans son compte GitHub).
//
// Les paramètres (fenêtre, thème, jeton…) restent propres à chaque poste.

import { app, dialog, safeStorage, shell, type BrowserWindow } from 'electron';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

import * as storage from './storage';
import * as log from './logger';
import { send } from './ipc';
import { networkMessage } from './github';
import {
  createClient,
  DEFAULT_SERVICE,
  isProvider,
  ServiceError,
  sha256,
  signIn,
  type ServiceClient,
} from './sync-service';
import { planSync, type SyncAction } from '../shared/sync-merge';
import type { Cv, GeneratedCv } from '../shared/cv/types';
import type { CloudAccount, FolderChoice, StoredSettings, SyncProvider, SyncStatus } from '../shared/api';
import { formatDate, t } from '../shared/i18n';

const PUSH_DELAY = 3000;
const FOCUS_INTERVAL = 30 * 1000;
const PERIODIC_INTERVAL = 10 * 60 * 1000;
// Adresse du service remplaçable en développement seulement (service local : npm run dev dans cloudflare/).
const SERVICE = (!app.isPackaged && process.env.CV_STUDIO_SYNC_URL) || DEFAULT_SERVICE;
/** Modes où les données partent sur un service distant (envoi différé, synchronisation périodique). */
const REMOTE_MODES = new Set(['cloud']);
const SYNC_KEY = /^(base|cv:[\w-]+)$/;

let getWindow: () => BrowserWindow | null = () => null;
let status: SyncStatus = {
  mode: 'off',
  state: 'idle',
  lastSync: null,
  error: null,
  errorCode: null,
  login: null,
  provider: null,
  folder: '',
  notice: null, // 'gist-retired' : ce poste utilisait le mode Gist, retiré en 0.7.0
};
let pushTimer: NodeJS.Timeout | null = null;
let periodicTimer: NodeJS.Timeout | null = null;
let watcher: fs.FSWatcher | null = null;
let lastFocusSync = 0;
let running: Promise<unknown> = Promise.resolve();
let pendingSignIn: AbortController | null = null; // connexion en cours dans le navigateur (AbortController)

/* -- État ------------------------------------------------------------- */

function setStatus(patch: Partial<SyncStatus>): void {
  status = { ...status, ...patch };
  send(getWindow(), 'sync:status', status);
}

/** Boîte de dialogue rattachée à la fenêtre si elle existe. */
function showOpenDialog(options: Electron.OpenDialogOptions) {
  const win = getWindow();
  return win ? dialog.showOpenDialog(win, options) : dialog.showOpenDialog(options);
}

function showMessageBox(options: Electron.MessageBoxOptions) {
  const win = getWindow();
  return win ? dialog.showMessageBox(win, options) : dialog.showMessageBox(options);
}

function dataChanged() {
  send(getWindow(), 'sync:data-changed');
}

export function getStatus(): SyncStatus {
  return status;
}

/** Démarrage : rétablit le mode enregistré. */
export async function init(windowGetter: () => BrowserWindow | null): Promise<void> {
  getWindow = windowGetter;
  let { sync } = await storage.readSettings();
  if (sync.mode === 'gist') sync = await retireGist();
  if (sync.gistRetired) setStatus({ notice: 'gist-retired' });
  if (sync.mode === 'folder' && sync.folder) {
    if (fs.existsSync(sync.folder)) {
      storage.setDataRoot(sync.folder);
      startWatcher(sync.folder);
      setStatus({ mode: 'folder', folder: sync.folder, state: 'ok', error: null });
    } else {
      // Dossier indisponible (disque débranché, service arrêté) : les données locales sont utilisées.
      setStatus({
        mode: 'folder',
        folder: sync.folder,
        state: 'error',
        error: t('syncMain.folderMissing', { folder: sync.folder }),
      });
    }
  } else if (sync.mode === 'cloud' && sync.token) {
    setStatus({ mode: 'cloud', login: sync.login || null, provider: sync.provider || null });
    startPeriodic(); // première synchronisation lancée une fois la fenêtre chargée (main.js)
  }
}

/** Poste encore réglé sur le mode Gist (0.5, 0.6) : synchronisation désactivée, données gardées. */
async function retireGist(): Promise<StoredSettings['sync']> {
  await storage.writeSyncState(null);
  const next = await storage.writeSettings({
    sync: { mode: 'off', gistId: '', salt: '', key: '', login: '', gistRetired: true },
  });
  return next.sync;
}

/** Le message sur le retrait du mode Gist ne s'affiche plus. */
export async function dismissNotice(): Promise<SyncStatus> {
  await storage.writeSettings({ sync: { gistRetired: false } });
  setStatus({ notice: null });
  return status;
}

/** Empreinte stable d'un contenu JSON (celle que calcule aussi le service : SHA-256 de son JSON). */
const hashValue = (value: unknown): string => sha256(JSON.stringify(value));

/* -- Protection de la clé sur le poste ------------------------------ */

async function protect(buffer: Buffer): Promise<string> {
  return (await safeStorage.isAsyncEncryptionAvailable())
    ? `enc:${(await safeStorage.encryptStringAsync(buffer.toString('base64'))).toString('base64')}`
    : `raw:${buffer.toString('base64')}`;
}

async function reveal(stored: string | undefined): Promise<Buffer> {
  if (stored?.startsWith('enc:'))
    return Buffer.from((await safeStorage.decryptStringAsync(Buffer.from(stored.slice(4), 'base64'))).result, 'base64');
  if (stored?.startsWith('raw:')) return Buffer.from(stored.slice(4), 'base64');
  throw new Error(t('syncMain.keyMissing'));
}

/* -- Mode « dossier synchronisé » ------------------------------------ */

function startWatcher(folder: string): void {
  stopWatcher();
  let timer: NodeJS.Timeout | undefined;
  try {
    watcher = fs.watch(folder, { recursive: true }, (_event, name) => {
      if (name && /\.tmp$/.test(String(name))) return;
      clearTimeout(timer);
      timer = setTimeout(dataChanged, 800);
    });
    watcher.on('error', () => stopWatcher());
  } catch {
    watcher = null; // surveillance impossible : les données sont relues au prochain lancement
  }
}

function stopWatcher() {
  watcher?.close();
  watcher = null;
}

/**
 * Choix du dossier synchronisé. Un dossier qui contient déjà des données (créées sur
 * un autre poste) est utilisé tel quel ; sinon les données de ce poste y sont copiées.
 */
export async function chooseFolder(): Promise<FolderChoice> {
  const result = await showOpenDialog({
    title: t('syncMain.chooseFolder.title'),
    buttonLabel: t('syncMain.chooseFolder.button'),
    properties: ['openDirectory', 'createDirectory'],
  });
  if (result.canceled || !result.filePaths[0]) return { canceled: true, status };
  const folder = result.filePaths[0];
  const current = storage.getDataDir();
  const existing = await storage.hasDataIn(folder);
  if (existing && path.resolve(folder) !== path.resolve(current)) {
    const choice = await showMessageBox({
      type: 'question',
      buttons: [t('syncMain.existing.use'), t('common.cancel')],
      defaultId: 0,
      cancelId: 1,
      title: t('syncMain.existing.title'),
      message: t('syncMain.existing.message'),
      detail: t('syncMain.existing.detail'),
    });
    if (choice.response !== 0) return { canceled: true, status };
  } else if (!existing) {
    await storage.copyData(current, folder);
  }
  await stopRemote();
  await storage.writeSettings({ sync: { ...(await leaveCloud()), mode: 'folder', folder } });
  storage.setDataRoot(folder);
  startWatcher(folder);
  setStatus({
    mode: 'folder',
    folder,
    state: 'ok',
    error: null,
    errorCode: null,
    login: null,
    provider: null,
    lastSync: null,
  });
  dataChanged();
  return { canceled: false, adopted: existing, status };
}

/* -- Mode « compte GitHub ou Google » (service cv.romainpiau.dev) ---- */

const serviceClient = (token = ''): ServiceClient =>
  createClient({ base: SERVICE, token, userAgent: `CV-Studio/${app.getVersion()}` });

/** Fournisseurs de connexion proposés par le service (null : service injoignable). */
export async function cloudProviders(): Promise<SyncProvider[] | null> {
  try {
    const health = await serviceClient().health();
    return (health.providers || []).filter(isProvider);
  } catch {
    return null;
  }
}

/**
 * Connexion avec GitHub ou Google dans le navigateur, puis première synchronisation. Les données
 * déjà présentes sur le service (envoyées par un autre poste) sont fusionnées avec celles du poste.
 */
export async function enableCloud(provider: string, { choose = false } = {}): Promise<SyncStatus> {
  if (!isProvider(provider)) throw new Error(t('syncService.unknownProvider'));
  pendingSignIn?.abort();
  const controller = new AbortController();
  pendingSignIn = controller;
  let result;
  try {
    result = await signIn({
      base: SERVICE,
      provider,
      device: os.hostname(),
      choose,
      openUrl: (url) => shell.openExternal(url),
      signal: controller.signal,
    });
  } finally {
    if (pendingSignIn === controller) pendingSignIn = null;
  }
  if (status.mode === 'folder') await leaveFolder();
  await stopRemote();
  const cleared = await leaveCloud();
  const login = result.account?.name || null;
  await storage.writeSettings({
    sync: {
      ...cleared,
      mode: 'cloud',
      folder: '',
      token: await protect(Buffer.from(String(result.token), 'utf8')),
      account: String(result.account?.id || ''),
      provider,
      login,
      gistRetired: false,
    },
  });
  setStatus({
    mode: 'cloud',
    login,
    provider,
    folder: '',
    notice: null,
    state: 'idle',
    error: null,
    errorCode: null,
    lastSync: null,
  });
  startPeriodic();
  await syncNow();
  return status;
}

/** Client du service avec la clé de ce poste (erreur si le poste n'est pas connecté). */
async function connectedClient(): Promise<ServiceClient> {
  const { sync } = await storage.readSettings();
  if (sync.mode !== 'cloud' || !sync.token) throw new Error(t('syncMain.notConnected'));
  return serviceClient((await reveal(sync.token)).toString('utf8'));
}

/** Compte du service : identités (GitHub, Google) qui y mènent, espace utilisé, postes connectés. */
export async function cloudAccount(): Promise<CloudAccount> {
  return (await connectedClient()).account();
}

/**
 * Ajoute un compte GitHub ou Google au compte de ce poste (connexion dans le navigateur) : il permettra
 * ensuite de se connecter au même compte. Renvoie le compte à jour.
 */
export async function linkProvider(provider: string): Promise<CloudAccount> {
  if (!isProvider(provider)) throw new Error(t('syncService.unknownProvider'));
  const client = await connectedClient();
  const { sync } = await storage.readSettings();
  pendingSignIn?.abort();
  const controller = new AbortController();
  pendingSignIn = controller;
  try {
    await signIn({
      base: SERVICE,
      provider,
      device: os.hostname(),
      token: (await reveal(sync.token)).toString('utf8'),
      openUrl: (url) => shell.openExternal(url),
      signal: controller.signal,
    });
  } finally {
    if (pendingSignIn === controller) pendingSignIn = null;
  }
  return client.account();
}

/** Retire une identité du compte (le service garde toujours la dernière). Renvoie le compte à jour. */
export async function unlinkIdentity(id: unknown): Promise<CloudAccount> {
  return (await connectedClient()).unlink(String(id));
}

/** Abandonne la connexion en cours dans le navigateur. */
export function cancelSignIn(): SyncStatus {
  pendingSignIn?.abort();
  pendingSignIn = null;
  return status;
}

/**
 * Déconnecte ce poste du service (sans attendre plus de quelques secondes s'il est injoignable)
 * et renvoie les réglages à effacer.
 */
async function leaveCloud(): Promise<Partial<StoredSettings['sync']>> {
  const { sync } = await storage.readSettings();
  if (sync.token) {
    try {
      const token = (await reveal(sync.token)).toString('utf8');
      await Promise.race([serviceClient(token).logout(), new Promise((resolve) => setTimeout(resolve, 5000))]);
    } catch {
      // Hors ligne ou déjà déconnecté : la clé est oubliée de toute façon.
    }
  }
  return { token: '', account: '', provider: '', login: '', gistId: '', salt: '', key: '' };
}

/** Arrête les envois et oublie l'état de la dernière synchronisation distante. */
async function stopRemote(): Promise<void> {
  stopPeriodic();
  if (pushTimer) clearTimeout(pushTimer);
  pushTimer = null;
  await storage.writeSyncState(null);
}

async function leaveFolder(): Promise<void> {
  stopWatcher();
  const folder = storage.getDataDir();
  storage.setDataRoot(null);
  // Les données du dossier sont recopiées sur ce poste : rien n'est perdu en quittant ce mode.
  if (folder && fs.existsSync(folder) && path.resolve(folder) !== path.resolve(storage.getAppDataDir())) {
    await storage.copyData(folder, storage.getAppDataDir());
  }
}

/** Désactive la synchronisation sur ce poste (les données restent sur le poste). */
export async function disable(): Promise<SyncStatus> {
  cancelSignIn();
  if (status.mode === 'folder') await leaveFolder();
  await stopRemote();
  await storage.writeSettings({ sync: { ...(await leaveCloud()), mode: 'off', folder: '' } });
  setStatus({
    mode: 'off',
    folder: '',
    state: 'idle',
    error: null,
    errorCode: null,
    login: null,
    provider: null,
    lastSync: null,
  });
  dataChanged();
  return status;
}

/* -- Déclencheurs ----------------------------------------------------- */

/** Une donnée a été enregistrée sur ce poste : envoi différé. */
export function notifyLocalChange(): void {
  if (!REMOTE_MODES.has(status.mode)) return;
  if (pushTimer) clearTimeout(pushTimer);
  pushTimer = setTimeout(() => syncNow(), PUSH_DELAY);
}

export function notifyFocus(): void {
  if (status.mode === 'folder') {
    dataChanged();
    return;
  }
  if (!REMOTE_MODES.has(status.mode) || Date.now() - lastFocusSync < FOCUS_INTERVAL) return;
  lastFocusSync = Date.now();
  syncNow();
}

function startPeriodic(): void {
  stopPeriodic();
  periodicTimer = setInterval(() => syncNow(), PERIODIC_INTERVAL);
}

function stopPeriodic(): void {
  if (periodicTimer) clearInterval(periodicTimer);
  periodicTimer = null;
}

/** Envoie immédiatement les modifications en attente (fermeture de l'application). */
export async function flush(): Promise<void> {
  if (!REMOTE_MODES.has(status.mode) || !pushTimer) return;
  clearTimeout(pushTimer);
  pushTimer = null;
  await syncNow().catch(() => {});
}

/** Synchronisation complète ; les appels successifs sont exécutés l'un après l'autre. */
export function syncNow(): Promise<SyncStatus> {
  running = running.then(runSync, runSync);
  return running.then(() => status);
}

async function runSync(): Promise<void> {
  pushTimer = null;
  const { sync } = await storage.readSettings();
  if (sync.mode !== 'cloud' || !sync.token) return;
  setStatus({ state: 'syncing', error: null, errorCode: null });
  try {
    const changedLocally = await cloudSync(sync);
    setStatus({ state: 'ok', lastSync: new Date().toISOString(), error: null, errorCode: null });
    if (changedLocally) dataChanged();
  } catch (error) {
    const message = error instanceof ServiceError ? error.message : networkMessage(error);
    log.warn('sync', message, error instanceof ServiceError ? `(code ${error.code || '?'})` : error);
    setStatus({ state: 'error', error: message, errorCode: (error as { code?: string } | null)?.code || null });
  }
}

/**
 * Applique le plan de synchronisation (voir planSync). `getRemote(key)` lit la valeur distante,
 * `push(key, value)` l'envoie, `removeRemote(key)` la supprime. Renvoie true si des données de
 * ce poste ont changé. Rien n'est jamais perdu : un CV modifié sur deux postes est dédoublé, et
 * la version écartée du CV de référence est enregistrée à part.
 */
type SyncItem = Cv | GeneratedCv;

async function applyPlan(
  plan: Record<string, SyncAction>,
  {
    localItems,
    getRemote,
    push,
    removeRemote,
  }: {
    localItems: Record<string, SyncItem>;
    getRemote: (key: string) => Promise<unknown>;
    push: (key: string, value: unknown) => Promise<void>;
    removeRemote: (key: string) => Promise<void>;
  },
): Promise<boolean> {
  let changedLocally = false;
  for (const [itemKey, action] of Object.entries(plan)) {
    if (action === 'push') await push(itemKey, localItems[itemKey]);
    else if (action === 'delete-remote') await removeRemote(itemKey);
    else if (action === 'pull') {
      await storage.writeSyncItem(itemKey, await getRemote(itemKey));
      changedLocally = true;
    } else if (action === 'delete-local') {
      await storage.writeSyncItem(itemKey, null);
      changedLocally = true;
    } else if (action === 'conflict') {
      changedLocally = true;
      const remoteValue = await getRemote(itemKey);
      if (itemKey === 'base') {
        if (await keepLocalBase(localItems.base as Cv, remoteValue as Cv)) await push('base', localItems.base);
        else await storage.writeSyncItem('base', remoteValue);
      } else {
        // CV modifié sur deux postes : la version distante garde sa place, la version
        // de ce poste est conservée à côté, sous un nouveau nom. Rien n'est écrasé.
        await storage.writeSyncItem(itemKey, remoteValue);
        const copy = conflictCopy(localItems[itemKey] as GeneratedCv);
        const copyKey = `cv:${copy.id}`;
        await storage.writeSyncItem(copyKey, copy);
        await push(copyKey, copy);
      }
    }
  }
  return changedLocally;
}

/* -- Synchronisation par le service (compte GitHub ou Google) --------- */

async function cloudSync(sync: StoredSettings['sync']): Promise<boolean> {
  const client = serviceClient((await reveal(sync.token)).toString('utf8'));
  let changedLocally = false;
  // Un envoi refusé (409) signifie qu'un autre poste vient d'écrire : le plan est refait avec ses données.
  for (let pass = 0; pass < 3; pass += 1) {
    const { changed, retry } = await cloudPass(client, sync);
    changedLocally ||= changed;
    if (!retry) return changedLocally;
  }
  throw new Error(t('syncMain.busy'));
}

async function cloudPass(
  client: ServiceClient,
  sync: StoredSettings['sync'],
): Promise<{ changed: boolean; retry: boolean }> {
  const scope = `cloud:${sync.account || ''}`;
  const saved = await storage.readSyncState();
  const synced = saved?.scope === scope ? saved.items || {} : {};
  const { items: localItems, pristine } = await storage.readSyncItems();
  const local = Object.fromEntries(Object.entries(localItems).map(([itemKey, value]) => [itemKey, hashValue(value)]));
  const index = await client.items();
  const remote = Object.fromEntries(
    (index.items || []).filter((item) => SYNC_KEY.test(item.key)).map((item) => [item.key, item.hash]),
  );

  const merged: Record<string, string | undefined> = { ...remote };
  let retry = false;
  const guard = async (task: () => Promise<void>): Promise<void> => {
    try {
      await task();
    } catch (error) {
      if ((error as { code?: string } | null)?.code !== 'conflict') throw error;
      retry = true;
    }
  };
  const changed = await applyPlan(planSync({ local, remote, synced, pristine }), {
    localItems,
    getRemote: (itemKey) => client.read(remote[itemKey]),
    push: (itemKey, value) =>
      guard(async () => {
        merged[itemKey] = await client.write(itemKey, remote[itemKey] || '', value);
      }),
    removeRemote: (itemKey) =>
      guard(async () => {
        await client.remove(itemKey, remote[itemKey] as string);
        delete merged[itemKey];
      }),
  });
  await storage.writeSyncState({ scope, items: merged });
  return { changed, retry };
}

function conflictCopy(cv: GeneratedCv): GeneratedCv {
  const suffix = Date.now().toString(36);
  return {
    ...cv,
    id: `${String(cv.id).replace(/[^\w-]/g, '')}-${suffix}`,
    name: t('syncMain.conflictCopy', { name: cv.name || 'CV', computer: os.hostname() }),
    releases: [],
  };
}

async function keepLocalBase(localBase: Cv, remoteBase: Cv): Promise<boolean> {
  const when = (value: Cv | null | undefined) =>
    value?.savedAt ? formatDate(value.savedAt) : t('syncMain.unknownDate');
  const choice = await showMessageBox({
    type: 'question',
    buttons: [t('syncMain.baseConflict.keepLocal'), t('syncMain.baseConflict.keepRemote')],
    defaultId: 0,
    cancelId: 0,
    noLink: true,
    title: t('syncMain.baseConflict.title'),
    message: t('syncMain.baseConflict.message'),
    detail: t('syncMain.baseConflict.detail', {
      localVersion: localBase?.revision || '?',
      localDate: when(localBase),
      remoteVersion: remoteBase?.revision || '?',
      remoteDate: when(remoteBase),
    }),
  });
  const keepLocal = choice.response === 0;
  const discarded = keepLocal ? remoteBase : localBase;
  const file = path.join(
    storage.getAppDataDir(),
    `discarded-base-${new Date().toISOString().replace(/[:.]/g, '-')}.json`,
  );
  await fs.promises.writeFile(file, JSON.stringify(discarded, null, 2), 'utf8');
  return keepLocal;
}
