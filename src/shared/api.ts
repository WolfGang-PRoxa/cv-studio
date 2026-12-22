// Contrat entre le processus principal et la fenêtre.
//
// `IpcCommands` décrit chaque commande (`ipcMain.handle` d'un côté, `ipcRenderer.invoke` de l'autre) et
// `IpcEvents` chaque message envoyé à la fenêtre : le processus principal (main.ts) et le préchargement
// (preload) sont typés à partir de ces deux tables, et l'interface utilise `StudioApi` (window.studio).

import type { Language } from './i18n';
import type { Cv, GeneratedCv } from './cv/types';
import type { AppShortcut } from './keys';

/* -- Application ----------------------------------------------------- */

export interface AppInfo {
  version: string;
  name: string;
  packaged: boolean;
  dataDir: string;
}

/** Feuille de style et script du modèle, intégrés à chaque CV généré. */
export interface CvTemplate {
  css: string;
  runtime: string;
}

export interface Bounds {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface DisplayInfo {
  id: number;
  index: number;
  primary: boolean;
  bounds: Bounds;
  workArea: Bounds;
  scaleFactor: number;
}

export type AppTheme = 'system' | 'light' | 'dark';
export type SyncMode = 'off' | 'cloud' | 'folder';
export type SyncProvider = 'github' | 'google';

/** Paramètres tels qu'ils sont enregistrés dans settings.json (processus principal seulement). */
export interface StoredSettings {
  /** null tant qu'elle n'a pas été choisie (nouvelle installation). */
  language: Language | null;
  updates: UpdateSettings;
  appTheme: AppTheme;
  /** Taille de l'interface (1 : 100 %), l'une des valeurs de ZOOM_STEPS. */
  zoom: number;
  /** `repo` vide : dépôt de l'application. `token` : jeton chiffré (« enc:… »). */
  github: { repo: string; token: string };
  sync: {
    mode: SyncMode | 'gist';
    folder: string;
    /** Clé du poste pour le service, protégée (« enc:… »). */
    token: string;
    account: string;
    provider: SyncProvider | '';
    /** Nom du compte affiché (null si le service n'en donne pas). */
    login: string | null;
    /** Ce poste utilisait le mode Gist, retiré en 0.7.0 (message à afficher). */
    gistRetired: boolean;
    /* Restes du mode Gist (0.5, 0.6), effacés à la déconnexion. */
    gistId?: string;
    salt?: string;
    key?: string;
  };
  window: {
    mode: 'maximized' | 'custom' | string;
    bounds: Bounds;
    /** Fermer la fenêtre la cache dans la zone de notification au lieu de quitter (désactivé par défaut). */
    closeToTray: boolean;
    /** La bulle « CV Studio tourne encore » a déjà été montrée. */
    trayNoticeShown: boolean;
  };
}

/** Paramètres envoyés à la fenêtre : sans jeton ni clé. */
export interface Settings extends Omit<StoredSettings, 'github' | 'sync'> {
  github: Omit<StoredSettings['github'], 'token'>;
  sync: Omit<StoredSettings['sync'], 'token' | 'key' | 'salt'>;
}

/** Modification des paramètres demandée par la fenêtre (la synchronisation a ses propres commandes). */
export type SettingsPatch = Partial<Omit<Settings, 'github' | 'sync' | 'window' | 'updates'>> & {
  updates?: Partial<UpdateSettings>;
  github?: Partial<Settings['github']>;
  window?: Partial<Omit<Settings['window'], 'bounds'>> & { bounds?: Partial<Bounds> };
};

/* -- Mises à jour ---------------------------------------------------- */

export interface UpdateSettings {
  /** Rechercher au lancement, puis toutes les `intervalMinutes`. */
  autoCheck: boolean;
  /** L'une des valeurs de UPDATE_INTERVALS. */
  intervalMinutes: number;
  autoDownload: boolean;
  installOnQuit: boolean;
  /** Afficher les nouveautés après une mise à jour. */
  showNotes: boolean;
  /** Dernière version dont les nouveautés ont été vues (vide : première installation). */
  lastVersion: string;
}

export interface UpdateStatus {
  state: 'idle' | 'checking' | 'available' | 'up-to-date' | 'downloading' | 'downloaded' | 'error' | 'unavailable';
  version?: string;
  /** Version disponible mais pas téléchargée : à demander (téléchargement automatique désactivé). */
  manual?: boolean;
  percent?: number;
  message?: string;
  at?: string;
}

export interface ReleaseNotes {
  version: string;
  /** AAAA-MM-JJ, vide si le journal ne la donne pas. */
  date: string;
  /** Texte Markdown du journal des modifications. */
  body: string;
}

/** Nouveautés à montrer après une mise à jour : la version actuelle et celles sautées depuis la précédente. */
export interface WhatsNew {
  version: string;
  releases: ReleaseNotes[];
}

/* -- Bouton Buy Me a Coffee ------------------------------------------ */

export interface SupportStatus {
  hidden: boolean;
  /** Le propriétaire des applications est reconnu : lui seul peut masquer le bouton. */
  canHide: boolean;
}

/* -- Synchronisation ------------------------------------------------- */

export interface SyncStatus {
  mode: SyncMode;
  state: 'idle' | 'syncing' | 'ok' | 'error';
  lastSync: string | null;
  error: string | null;
  errorCode: string | null;
  login: string | null;
  provider: SyncProvider | null;
  folder: string;
  /** 'gist-retired' : ce poste utilisait le mode Gist, retiré en 0.7.0. */
  notice: 'gist-retired' | null;
}

export interface CloudIdentity {
  /** « github:<numéro> » ou « google:<identifiant> ». */
  id: string;
  provider: SyncProvider;
  name: string;
  created: string;
  seen: string;
}

/** Compte du service (GET /v1/account) : identités qui y mènent, espace utilisé, postes connectés. */
export interface CloudAccount {
  account: { id: string; name: string };
  identities: CloudIdentity[];
  /** Poste qui fait la demande. */
  device: string;
  quota: number;
  used: number;
  devices: { id: string; name: string; created: string; seen: string }[];
}

export interface FolderChoice {
  canceled: boolean;
  adopted?: boolean;
  status: SyncStatus;
}

/* -- Publication sur GitHub ------------------------------------------ */

export interface GithubStatus {
  repo: string;
  defaultRepo: string;
  hasToken: boolean;
  encrypted: boolean;
  /** Provenance du jeton : paramètres ('token') ou GitHub CLI ('gh'). */
  source: 'token' | 'gh' | null;
  connected: boolean;
  login: string | null;
  canPush: boolean;
  error: string | null;
}

export interface CvRelease {
  id: number;
  tag: string;
  name: string;
  url: string;
  draft: boolean;
  publishedAt: string;
  cvId: string | null;
  revision: number | null;
  notes: string;
  assets: { name: string; url: string; size: number }[];
}

export interface PublishPayload {
  cvId: string;
  revision?: number | null;
  tag: string;
  name: string;
  notes?: string;
  files: { name: string; kind: 'pdf' | 'html'; html: string }[];
}

export interface PublishProgress {
  step: 'files' | 'release' | 'upload' | 'publish';
  index?: number;
  total?: number;
  name?: string;
}

/* -- Raccourcis Windows ---------------------------------------------- */

export type ShortcutState = 'missing' | 'ok' | 'other-name' | 'outdated' | 'broken' | 'foreign';
export type ShortcutAction = 'create' | 'repair' | 'replace' | 'none';

export interface ShortcutLocation {
  id: string;
  label: string;
  dir: string;
  status: ShortcutState;
  file: string | null;
  name: string | null;
  currentTarget: string | null;
  others: string[];
  action: ShortcutAction;
  removable: boolean;
}

export interface ShortcutsStatus {
  supported: boolean;
  packaged: boolean;
  locations: ShortcutLocation[];
}

export interface ShortcutResult {
  outcome: 'created' | 'repaired' | 'replaced' | 'already' | 'conflict' | 'missing' | 'refused' | 'removed';
  before: ShortcutLocation;
  location: ShortcutLocation;
}

/* -- Fichiers, journal, signalement ---------------------------------- */

export type SaveResult = { canceled: true } | { canceled: false; filePath: string };
export type ImportResult = { canceled: true } | { canceled: false; data: unknown };

export type LogLevel = 'error' | 'warn' | 'info';

export interface ReportRequest {
  title?: string;
  description?: string;
  includeLog?: boolean;
}

/** Erreur non prévue du processus principal, déjà notée dans le journal. */
export interface UnexpectedError {
  message: string;
  detail: string;
}

/* -- Commandes et messages ------------------------------------------- */

export interface IpcCommands {
  'app:info': () => AppInfo;
  'template:get': () => CvTemplate;

  'base:get': () => Cv;
  'base:save': (cv: Cv) => Cv;
  'base:bundled': () => Cv;
  'base:export-json': (payload: { data: unknown; name: string }) => SaveResult;
  'base:import-json': () => ImportResult;

  'cvs:list': () => GeneratedCv[];
  'cvs:save': (cv: GeneratedCv) => GeneratedCv;
  'cvs:delete': (id: string) => void;

  'export:html': (payload: { html: string; name: string }) => SaveResult;
  'export:pdf': (payload: { html: string; name: string }) => SaveResult;
  'export:browser': (payload: { html: string; name: string }) => { filePath: string };
  'data:open-folder': () => string;

  'log:write': (level: LogLevel, scope: string, message: string) => void;
  'log:open': () => string;
  'log:open-folder': () => string;
  'log:path': () => string;
  'clipboard:write': (text: string) => void;
  'report:open': (report: ReportRequest) => void;

  'settings:get': () => Settings;
  'settings:save': (partial: SettingsPatch) => Settings;
  'window:displays': () => DisplayInfo[];
  'window:bounds': () => Bounds | null;
  /** Ferme la fenêtre (Ctrl + W) : elle se cache dans la zone de notification ou l'application quitte. */
  'window:close': () => void;

  'github:status': () => GithubStatus;
  'github:save-token': (token: string) => GithubStatus;
  'github:releases': () => CvRelease[];
  'github:publish': (payload: PublishPayload) => CvRelease;
  'github:delete-release': (release: { id: number; tag: string }) => boolean;
  'github:open': (url: string) => void | false;

  'sync:status': () => SyncStatus;
  'sync:choose-folder': () => FolderChoice;
  'sync:dismiss-notice': () => SyncStatus;
  'sync:providers': () => SyncProvider[] | null;
  'sync:enable-cloud': (provider: SyncProvider, options?: { choose?: boolean }) => SyncStatus;
  'sync:cancel-sign-in': () => SyncStatus;
  'sync:account': () => CloudAccount;
  'sync:link': (provider: SyncProvider) => CloudAccount;
  'sync:unlink': (id: string) => CloudAccount;
  'sync:disable': () => SyncStatus;
  'sync:now': () => SyncStatus;

  'shortcuts:status': () => ShortcutsStatus;
  'shortcuts:create': (id: string, options?: { confirmReplace?: boolean }) => ShortcutResult;
  'shortcuts:remove': (id: string) => ShortcutResult;
  'shortcuts:reveal': (id: string) => boolean;

  'update:check': () => UpdateStatus;
  'update:status': () => UpdateStatus;
  'update:download': () => boolean;
  'update:install': () => boolean;
  'update:whats-new': () => WhatsNew | null;
  'update:whats-new-seen': () => void;

  'support:status': () => SupportStatus;
  'support:set-hidden': (hidden: boolean) => SupportStatus;
  /** Ouvre la page Buy Me a Coffee dans le navigateur. */
  'support:open': () => void;
}

export type IpcChannel = keyof IpcCommands;
export type IpcArgs<K extends IpcChannel> = Parameters<IpcCommands[K]>;
export type IpcResult<K extends IpcChannel> = Awaited<ReturnType<IpcCommands[K]>>;

/** Messages du processus principal vers la fenêtre. */
export interface IpcEvents {
  'update:status': UpdateStatus;
  'sync:status': SyncStatus;
  'sync:data-changed': void;
  'github:progress': PublishProgress;
  'app:unexpected-error': UnexpectedError;
  /** Raccourci de toute la fenêtre (F1, Ctrl + virgule, Ctrl + W), reconnu par le processus principal. */
  'app:shortcut': AppShortcut;
  /** Taille de l'interface changée au clavier. */
  'app:zoom': number;
}

type Invoke<K extends IpcChannel> = (...args: IpcArgs<K>) => Promise<IpcResult<K>>;
type Listen<T> = (callback: (payload: T) => void) => () => void;

/** Pont `window.studio` exposé par le préchargement. */
export interface StudioApi {
  /** Langue de l'interface, connue avant le chargement des modules de la fenêtre. */
  language: Language;
  getAppInfo: Invoke<'app:info'>;
  getTemplate: Invoke<'template:get'>;

  getBase: Invoke<'base:get'>;
  saveBase: Invoke<'base:save'>;
  getBundledBase: Invoke<'base:bundled'>;
  exportBaseJson: (data: unknown, name: string) => Promise<SaveResult>;
  importBaseJson: Invoke<'base:import-json'>;

  listCvs: Invoke<'cvs:list'>;
  saveCv: Invoke<'cvs:save'>;
  deleteCv: Invoke<'cvs:delete'>;

  exportHtml: (html: string, name: string) => Promise<SaveResult>;
  exportPdf: (html: string, name: string) => Promise<SaveResult>;
  openInBrowser: (html: string, name: string) => Promise<{ filePath: string }>;
  openDataFolder: Invoke<'data:open-folder'>;

  log: Invoke<'log:write'>;
  openLog: Invoke<'log:open'>;
  openLogFolder: Invoke<'log:open-folder'>;
  getLogPath: Invoke<'log:path'>;
  copyText: Invoke<'clipboard:write'>;
  openReport: Invoke<'report:open'>;
  onUnexpectedError: Listen<UnexpectedError>;
  onShortcut: Listen<AppShortcut>;
  onZoom: Listen<number>;

  getSettings: Invoke<'settings:get'>;
  saveSettings: Invoke<'settings:save'>;
  getDisplays: Invoke<'window:displays'>;
  getWindowBounds: Invoke<'window:bounds'>;
  closeWindow: Invoke<'window:close'>;

  github: {
    status: Invoke<'github:status'>;
    saveToken: Invoke<'github:save-token'>;
    releases: Invoke<'github:releases'>;
    publish: Invoke<'github:publish'>;
    deleteRelease: Invoke<'github:delete-release'>;
    open: Invoke<'github:open'>;
    onProgress: Listen<PublishProgress>;
  };

  sync: {
    status: Invoke<'sync:status'>;
    chooseFolder: Invoke<'sync:choose-folder'>;
    dismissNotice: Invoke<'sync:dismiss-notice'>;
    providers: Invoke<'sync:providers'>;
    enableCloud: Invoke<'sync:enable-cloud'>;
    cancelSignIn: Invoke<'sync:cancel-sign-in'>;
    account: Invoke<'sync:account'>;
    link: Invoke<'sync:link'>;
    unlink: Invoke<'sync:unlink'>;
    disable: Invoke<'sync:disable'>;
    now: Invoke<'sync:now'>;
    onStatus: Listen<SyncStatus>;
    onDataChanged: Listen<void>;
  };

  shortcuts: {
    status: Invoke<'shortcuts:status'>;
    create: Invoke<'shortcuts:create'>;
    remove: Invoke<'shortcuts:remove'>;
    reveal: Invoke<'shortcuts:reveal'>;
  };

  checkForUpdates: Invoke<'update:check'>;
  getUpdateStatus: Invoke<'update:status'>;
  downloadUpdate: Invoke<'update:download'>;
  installUpdate: Invoke<'update:install'>;
  onUpdateStatus: Listen<UpdateStatus>;
  getWhatsNew: Invoke<'update:whats-new'>;
  whatsNewSeen: Invoke<'update:whats-new-seen'>;

  support: {
    status: Invoke<'support:status'>;
    setHidden: Invoke<'support:set-hidden'>;
    open: Invoke<'support:open'>;
  };
}
