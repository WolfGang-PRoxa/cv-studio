// Pont sécurisé entre l'interface (renderer) et le processus principal : `window.studio`.
// Chaque commande et chaque message suivent le contrat de src/shared/api.ts.

import { contextBridge, ipcRenderer } from 'electron';

import type { IpcArgs, IpcChannel, IpcEvents, IpcResult, StudioApi } from '../shared/api';

const invoke = <K extends IpcChannel>(channel: K, ...args: IpcArgs<K>): Promise<IpcResult<K>> =>
  ipcRenderer.invoke(channel, ...args);

/** Abonnement à un message du processus principal ; renvoie de quoi se désabonner. */
function listen<E extends keyof IpcEvents>(event: E, callback: (payload: IpcEvents[E]) => void): () => void {
  const listener = (_event: Electron.IpcRendererEvent, payload: IpcEvents[E]) => callback(payload);
  ipcRenderer.on(event, listener);
  return () => ipcRenderer.removeListener(event, listener);
}

const api: StudioApi = {
  // Langue de l'interface ('en' ou 'fr'), connue avant le chargement des modules de la fenêtre.
  language: ipcRenderer.sendSync('app:language'),
  getAppInfo: () => invoke('app:info'),
  getTemplate: () => invoke('template:get'),

  getBase: () => invoke('base:get'),
  saveBase: (cv) => invoke('base:save', cv),
  getBundledBase: () => invoke('base:bundled'),
  exportBaseJson: (data, name) => invoke('base:export-json', { data, name }),
  importBaseJson: () => invoke('base:import-json'),

  listCvs: () => invoke('cvs:list'),
  saveCv: (cv) => invoke('cvs:save', cv),
  deleteCv: (id) => invoke('cvs:delete', id),

  exportHtml: (html, name) => invoke('export:html', { html, name }),
  exportPdf: (html, name) => invoke('export:pdf', { html, name }),
  openInBrowser: (html, name) => invoke('export:browser', { html, name }),
  openDataFolder: () => invoke('data:open-folder'),

  // Journal des erreurs et signalement d'un problème.
  log: (level, scope, message) => invoke('log:write', level, scope, message),
  openLog: () => invoke('log:open'),
  openLogFolder: () => invoke('log:open-folder'),
  getLogPath: () => invoke('log:path'),
  copyText: (text) => invoke('clipboard:write', text),
  openReport: (report) => invoke('report:open', report),
  onUnexpectedError: (callback) => listen('app:unexpected-error', callback),
  onShortcut: (callback) => listen('app:shortcut', callback),
  onZoom: (callback) => listen('app:zoom', callback),

  getSettings: () => invoke('settings:get'),
  saveSettings: (partial) => invoke('settings:save', partial),
  getDisplays: () => invoke('window:displays'),
  getWindowBounds: () => invoke('window:bounds'),
  closeWindow: () => invoke('window:close'),

  github: {
    status: () => invoke('github:status'),
    saveToken: (token) => invoke('github:save-token', token),
    releases: () => invoke('github:releases'),
    publish: (payload) => invoke('github:publish', payload),
    deleteRelease: (release) => invoke('github:delete-release', release),
    open: (url) => invoke('github:open', url),
    onProgress: (callback) => listen('github:progress', callback),
  },

  sync: {
    status: () => invoke('sync:status'),
    chooseFolder: () => invoke('sync:choose-folder'),
    dismissNotice: () => invoke('sync:dismiss-notice'),
    providers: () => invoke('sync:providers'),
    enableCloud: (provider, options) => invoke('sync:enable-cloud', provider, options),
    cancelSignIn: () => invoke('sync:cancel-sign-in'),
    account: () => invoke('sync:account'),
    link: (provider) => invoke('sync:link', provider),
    unlink: (id) => invoke('sync:unlink', id),
    disable: () => invoke('sync:disable'),
    now: () => invoke('sync:now'),
    onStatus: (callback) => listen('sync:status', callback),
    onDataChanged: (callback) => listen('sync:data-changed', callback),
  },

  shortcuts: {
    status: () => invoke('shortcuts:status'),
    create: (id, options) => invoke('shortcuts:create', id, options),
    remove: (id) => invoke('shortcuts:remove', id),
    reveal: (id) => invoke('shortcuts:reveal', id),
  },

  checkForUpdates: () => invoke('update:check'),
  getUpdateStatus: () => invoke('update:status'),
  downloadUpdate: () => invoke('update:download'),
  installUpdate: () => invoke('update:install'),
  onUpdateStatus: (callback) => listen('update:status', callback),
  getWhatsNew: () => invoke('update:whats-new'),
  whatsNewSeen: () => invoke('update:whats-new-seen'),

  support: {
    status: () => invoke('support:status'),
    setHidden: (hidden) => invoke('support:set-hidden', hidden),
    open: () => invoke('support:open'),
  },
};

contextBridge.exposeInMainWorld('studio', api);
