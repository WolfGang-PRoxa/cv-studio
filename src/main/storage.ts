// Stockage local des données de l'application.
//   base.json      CV de référence                                    ┐ dossier de données :
//   cvs/<id>.json  CV générés (instantané de la base + éléments masqués) ┘ AppData, ou dossier synchronisé
//   settings.json  paramètres de l'application (toujours dans AppData : propres à chaque poste)
//   sync-state.json état de la dernière synchronisation distante (AppData)

import { app } from 'electron';
import fsSync from 'node:fs';
import fs from 'node:fs/promises';
import path from 'node:path';

import { renamedAppRepo } from '../shared/github-tags';
import { DEFAULT_UPDATES, readUpdateSettings } from '../shared/updates';
import { DEFAULT_ZOOM, normalizeZoom } from '../shared/zoom';
import type { Cv, GeneratedCv } from '../shared/cv/types';
import type { CvTemplate, SettingsPatch, StoredSettings } from '../shared/api';
import {
  getLanguage,
  isLanguage,
  languageFromTags,
  savedLanguage,
  setLanguage,
  t,
  type Language,
} from '../shared/i18n';
// Intégrés à la construction : CV d'exemple, styles et script du modèle des CV exportés.
import sampleCvEn from '../shared/cv/sample-cv.en.json';
import sampleCvFr from '../shared/cv/sample-cv.json';
import cvCss from '../shared/cv/template/cv.css?raw';
import cvRuntime from '../shared/cv/template/cv-runtime.ts?script';

/** CV d'exemple livré avec l'application, dans chaque langue de l'interface. */
const BUNDLED_BASES = { en: sampleCvEn, fr: sampleCvFr } as unknown as Record<'en' | 'fr', Cv>;

export const DEFAULT_SETTINGS: StoredSettings = {
  // Langue de l'interface ('en' ou 'fr') ; null tant qu'elle n'a pas été choisie (nouvelle installation).
  language: null,
  updates: DEFAULT_UPDATES,
  appTheme: 'system',
  zoom: DEFAULT_ZOOM,
  // Publication des CV en releases GitHub. `repo` vide : dépôt de l'application.
  // `token` : jeton chiffré (« enc:… »), jamais transmis à l'interface.
  github: { repo: '', token: '' },
  // Synchronisation entre postes : 'off', 'cloud' (compte GitHub ou Google, service
  // cv.romainpiau.dev) ou 'folder' (dossier synchronisé, ex. OneDrive). `token` (clé du
  // poste pour le service) est protégé (« enc:… ») et jamais transmis à l'interface.
  // `login` : nom du compte affiché ; `provider` : 'github' ou 'google'.
  // `gistRetired` : ce poste utilisait le mode Gist, retiré en 0.7.0 (message à afficher).
  sync: { mode: 'off', folder: '', token: '', account: '', provider: '', login: '', gistRetired: false },
  window: {
    mode: 'maximized',
    bounds: { x: 120, y: 80, width: 1400, height: 900 },
    // Fermer la fenêtre quitte l'application, sauf si l'option est cochée : la fenêtre se cache alors dans
    // la zone de notification (icône en bas à droite de la barre des tâches).
    closeToTray: false,
    trayNoticeShown: false,
  },
};

function appDataDir() {
  return app.getPath('userData');
}

/** Dossier de la base et des CV : AppData, ou le dossier synchronisé choisi. */
let dataRoot: string | null = null;
function dataDir(): string {
  return dataRoot || appDataDir();
}

/** Redirige la base et les CV vers un autre dossier (null : retour à AppData). */
export function setDataRoot(dir: string | null): void {
  dataRoot = dir || null;
}

export function getAppDataDir(): string {
  return appDataDir();
}

const cvFile = (root: string, id: unknown): string =>
  path.join(root, 'cvs', `${String(id).replace(/[^\w-]/g, '')}.json`);

const paths = {
  base: () => path.join(dataDir(), 'base.json'),
  cvs: () => path.join(dataDir(), 'cvs'),
  cv: (id: unknown) => cvFile(dataDir(), id),
  settings: () => path.join(appDataDir(), 'settings.json'),
  syncState: () => path.join(appDataDir(), 'sync-state.json'),
};

export function getDataDir(): string {
  return dataDir();
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any -- contenu d'un fichier JSON enregistré
async function readJson(file: string, fallback: any): Promise<any> {
  try {
    return JSON.parse(await fs.readFile(file, 'utf8'));
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === 'ENOENT') return fallback;
    throw error;
  }
}

/** Écriture atomique : fichier temporaire puis renommage. */
async function writeJson(file: string, value: unknown): Promise<void> {
  await fs.mkdir(path.dirname(file), { recursive: true });
  const temporary = `${file}.${process.pid}.tmp`;
  await fs.writeFile(temporary, JSON.stringify(value, null, 2), 'utf8');
  await fs.rename(temporary, file);
}

/* -- CV de référence ------------------------------------------------ */

export async function readBundledBase(lang: unknown = getLanguage()): Promise<Cv> {
  return structuredClone(BUNDLED_BASES[isLanguage(lang) ? lang : 'en']);
}

/**
 * Au premier choix de langue, le CV d'exemple écrit avant ce choix est remplacé par celui de la
 * langue choisie, tant qu'il n'a jamais été enregistré.
 */
export async function matchSampleToLanguage(lang: string): Promise<boolean> {
  const base = await readJson(paths.base(), null);
  if (!base || base.savedAt || base.document?.lang === lang) return false;
  const sample = await readBundledBase(lang);
  await writeJson(paths.base(), sample);
  return true;
}

export async function readBase(): Promise<Cv> {
  const base = await readJson(paths.base(), null);
  if (base) return base;
  const seeded = await readBundledBase();
  await writeJson(paths.base(), seeded);
  return seeded;
}

export async function writeBase(cv: Cv): Promise<Cv> {
  const current = await readJson(paths.base(), null);
  const next = { ...cv, revision: (current?.revision || cv.revision || 0) + 1, savedAt: new Date().toISOString() };
  await writeJson(paths.base(), next);
  return next;
}

/* -- CV générés ----------------------------------------------------- */

export async function listCvs(): Promise<GeneratedCv[]> {
  await fs.mkdir(paths.cvs(), { recursive: true });
  const files = (await fs.readdir(paths.cvs())).filter((name) => name.endsWith('.json'));
  const cvs: GeneratedCv[] = [];
  for (const name of files) {
    try {
      cvs.push(JSON.parse(await fs.readFile(path.join(paths.cvs(), name), 'utf8')));
    } catch {
      // Un fichier illisible est ignoré plutôt que de bloquer toute la liste.
    }
  }
  return cvs.sort((a, b) => String(b.updatedAt).localeCompare(String(a.updatedAt)));
}

export async function writeCv(cv: GeneratedCv): Promise<GeneratedCv> {
  if (!cv?.id) throw new Error(t('storage.cvWithoutId'));
  const now = new Date().toISOString();
  // contentUpdatedAt ne change que si le contenu affiché change (instantané ou éléments
  // masqués) : renommer ou enregistrer une publication ne compte pas comme une modification.
  const previous = await readJson(paths.cv(cv.id), null);
  const contentKey = (value: GeneratedCv | null) =>
    JSON.stringify([value?.snapshot ?? null, [...(value?.hidden || [])].sort()]);
  const contentChanged = !previous || contentKey(previous) !== contentKey(cv);
  const saved = {
    ...cv,
    updatedAt: now,
    contentUpdatedAt: contentChanged ? now : previous.contentUpdatedAt || previous.updatedAt || now,
  };
  await writeJson(paths.cv(cv.id), saved);
  return saved;
}

export async function deleteCv(id: unknown): Promise<void> {
  await fs.rm(paths.cv(id), { force: true });
}

/* -- Paramètres ----------------------------------------------------- */

/**
 * Langue de l'interface au démarrage (lecture synchrone, avant le journal). Une installation d'avant
 * la 0.10.0 (settings.json sans clé `language`, ou des données déjà là) garde le français sans rien
 * demander. Une nouvelle installation reçoit `language: null` : la fenêtre propose alors le choix, et
 * le reproposera tant qu'il n'est pas fait. En attendant, la langue du système est utilisée.
 * `systemTags` : langues préférées du système (« fr-FR », « en-US »…). Renvoie la langue enregistrée,
 * ou null si elle reste à choisir.
 */
export function initLanguage(systemTags: (string | undefined)[]): Language | null {
  const file = paths.settings();
  let stored;
  try {
    stored = JSON.parse(fsSync.readFileSync(file, 'utf8'));
  } catch {
    stored = null;
  }
  const hasData =
    fsSync.existsSync(path.join(appDataDir(), 'base.json')) || fsSync.existsSync(path.join(appDataDir(), 'cvs'));
  const { language: saved, write } = savedLanguage(stored, hasData);
  if (write) {
    try {
      fsSync.mkdirSync(path.dirname(file), { recursive: true });
      fsSync.writeFileSync(file, JSON.stringify({ ...(stored || {}), language: saved }, null, 2), 'utf8');
    } catch {
      // Pas d'écriture possible : même résultat au prochain lancement.
    }
  }
  setLanguage(saved || languageFromTags(systemTags));
  return saved;
}

export async function readSettings(): Promise<StoredSettings> {
  // `autoUpdate` : unique interrupteur des mises à jour jusqu'à la 0.12.0, repris dans `updates`.
  const { autoUpdate, ...stored } = await readJson(paths.settings(), {});
  return {
    ...DEFAULT_SETTINGS,
    ...stored,
    updates: readUpdateSettings({ updates: stored.updates, autoUpdate }),
    zoom: normalizeZoom(stored.zoom ?? DEFAULT_ZOOM),
    github: { ...DEFAULT_SETTINGS.github, ...(stored.github || {}), repo: renamedAppRepo(stored.github?.repo || '') },
    sync: { ...DEFAULT_SETTINGS.sync, ...(stored.sync || {}) },
    window: {
      ...DEFAULT_SETTINGS.window,
      ...(stored.window || {}),
      bounds: { ...DEFAULT_SETTINGS.window.bounds, ...(stored.window?.bounds || {}) },
    },
  };
}

/** Modification des paramètres : `sync` et `github` peuvent être partiels. */
export type StoredSettingsPatch = Omit<SettingsPatch, 'github'> & {
  github?: Partial<StoredSettings['github']>;
  sync?: Partial<StoredSettings['sync']>;
};

let lastSettingsWrite: Promise<unknown> = Promise.resolve();

/** Écritures l'une après l'autre : chacune relit le fichier, puis le complète. */
export function writeSettings(partial: StoredSettingsPatch): Promise<StoredSettings> {
  const write = lastSettingsWrite.catch(() => {}).then(() => mergeSettings(partial));
  lastSettingsWrite = write;
  return write;
}

async function mergeSettings(partial: StoredSettingsPatch): Promise<StoredSettings> {
  const current = await readSettings();
  const next = {
    ...current,
    ...partial,
    updates: { ...current.updates, ...(partial.updates || {}) },
    github: { ...current.github, ...(partial.github || {}) },
    sync: { ...current.sync, ...(partial.sync || {}) },
    window: {
      ...current.window,
      ...(partial.window || {}),
      bounds: { ...current.window.bounds, ...(partial.window?.bounds || {}) },
    },
  };
  await writeJson(paths.settings(), next);
  return next;
}

/* -- Synchronisation ------------------------------------------------ */

/**
 * Tous les éléments synchronisés, par clé : « base » et « cv:<id> ».
 * `pristine` : la base est encore celle livrée avec l'application (jamais enregistrée).
 */
export async function readSyncItems(): Promise<{ items: Record<string, Cv | GeneratedCv>; pristine: string[] }> {
  const items: Record<string, Cv | GeneratedCv> = { base: await readBase() };
  for (const cv of await listCvs()) items[`cv:${cv.id}`] = cv;
  return { items, pristine: items.base.savedAt ? [] : ['base'] };
}

/** Écrit (ou supprime, si `value` est null) un élément tel quel, sans changer ses dates. */
export async function writeSyncItem(key: string, value: unknown): Promise<void> {
  if (key === 'base') {
    if (value) await writeJson(paths.base(), value);
    return;
  }
  const id = key.slice(3);
  if (value) await writeJson(paths.cv(id), value);
  else await deleteCv(id);
}

/** État de la dernière synchronisation distante : empreinte de chaque élément sur le service. */
export interface SyncState {
  scope: string;
  items: Record<string, string | undefined>;
}

export async function readSyncState(): Promise<SyncState | null> {
  return readJson(paths.syncState(), null);
}

export async function writeSyncState(value: SyncState | null): Promise<void> {
  if (value) await writeJson(paths.syncState(), value);
  else await fs.rm(paths.syncState(), { force: true });
}

/** Le dossier contient-il déjà des données de CV Studio ? */
export async function hasDataIn(dir: string): Promise<boolean> {
  try {
    await fs.access(path.join(dir, 'base.json'));
    return true;
  } catch {
    return false;
  }
}

/** Copie la base et les CV d'un dossier de données vers un autre (les fichiers présents sont remplacés). */
export async function copyData(fromDir: string, toDir: string): Promise<void> {
  await fs.mkdir(path.join(toDir, 'cvs'), { recursive: true });
  const base = await readJson(path.join(fromDir, 'base.json'), null);
  if (base) await writeJson(path.join(toDir, 'base.json'), base);
  let names: string[] = [];
  try {
    names = (await fs.readdir(path.join(fromDir, 'cvs'))).filter((name) => name.endsWith('.json'));
  } catch {
    /* aucun CV */
  }
  for (const name of names) {
    const cv = await readJson(path.join(fromDir, 'cvs', name), null);
    if (cv?.id) await writeJson(cvFile(toDir, cv.id), cv);
  }
}

/* -- Modèle du CV (styles et script intégrés aux pages générées) ---- */

export async function readTemplate(): Promise<CvTemplate> {
  return { css: cvCss, runtime: cvRuntime };
}
