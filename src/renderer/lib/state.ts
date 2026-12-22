// État partagé de l'interface et accès aux données (via le pont `window.studio`).

import { useSyncExternalStore } from 'react';

import type {
  AppInfo,
  CvTemplate,
  Settings,
  SettingsPatch,
  SupportStatus,
  SyncStatus,
  UpdateStatus,
} from '../../shared/api';
import { renderCvHtml, type RenderOptions } from '../../shared/cv/render';
import { normalizeCv } from '../../shared/cv/schema';
import type { Cv, GeneratedCv } from '../../shared/cv/types';
import { getLanguage, type Language } from '../../shared/i18n';

const api = window.studio;

export interface AppState {
  info: AppInfo;
  template: CvTemplate;
  /** CV de référence enregistré. */
  base: Cv;
  /** CV générés. */
  cvs: GeneratedCv[];
  settings: Settings;
  update: UpdateStatus;
  sync: SyncStatus;
  /** Bouton Buy Me a Coffee : null tant que son état n'est pas lu. */
  support: SupportStatus | null;
  /** Vues contenant des modifications non enregistrées. */
  dirtyGuards: Set<string>;
}

/** Rempli par `loadAll()` avant l'affichage des vues. */
export const state = {
  update: { state: 'idle' },
  sync: { mode: 'off', state: 'idle' },
  support: null,
  dirtyGuards: new Set<string>(),
} as AppState;

export interface StateEvents {
  base: Cv;
  cvs: GeneratedCv[];
  settings: Settings;
  update: UpdateStatus;
  sync: SyncStatus;
  support: SupportStatus | null;
  dirty: Set<string>;
}
export type StateEvent = keyof StateEvents;

type Listener<E extends StateEvent> = (payload: StateEvents[E]) => void;
const listeners = new Map<StateEvent, Set<Listener<StateEvent>>>();

export function on<E extends StateEvent>(event: E, callback: Listener<E>): () => void {
  if (!listeners.has(event)) listeners.set(event, new Set());
  const set = listeners.get(event) as Set<Listener<E>>;
  set.add(callback);
  return () => set.delete(callback);
}

export function emit<E extends StateEvent>(event: E, payload: StateEvents[E]): void {
  (listeners.get(event) as Set<Listener<E>> | undefined)?.forEach((callback) => callback(payload));
}

/**
 * Valeur tirée de l'état, relue quand l'un des événements donnés est émis.
 * `select` doit renvoyer une valeur stable (un objet de l'état, pas une copie).
 */
export function useAppState<T>(select: (current: AppState) => T, events: StateEvent[]): T {
  return useSyncExternalStore(
    (notify) => {
      const offs = events.map((event) => on(event, notify));
      return () => offs.forEach((off) => off());
    },
    () => select(state),
  );
}

export async function loadAll(): Promise<void> {
  const [info, template, base, cvs, settings, update, sync] = await Promise.all([
    api.getAppInfo(),
    api.getTemplate(),
    api.getBase(),
    api.listCvs(),
    api.getSettings(),
    api.getUpdateStatus(),
    api.sync.status(),
  ]);
  Object.assign(state, { info, template, base: normalizeCv(base), cvs, settings, update, sync });
  api.onUpdateStatus((status) => {
    state.update = status;
    emit('update', status);
  });
  api.sync.onStatus((status) => {
    state.sync = status;
    emit('sync', status);
  });
  api.onZoom((zoom) => {
    state.settings = { ...state.settings, zoom };
    emit('settings', state.settings);
  });
  // Le propriétaire est reconnu par son compte : état relu quand le compte change ou que le service répond.
  const accountKey = ({ mode, login, state: progress }: SyncStatus) => `${mode} ${login} ${progress === 'ok'}`;
  let lastAccount = accountKey(sync);
  on('sync', (status) => {
    if (status.state === 'syncing' || accountKey(status) === lastAccount) return;
    lastAccount = accountKey(status);
    void refreshSupport();
  });
  void refreshSupport();
  api.sync.onDataChanged(() => reloadData());
}

/** Relit la base et les CV (modifiés par la synchronisation depuis un autre poste). */
export async function reloadData(): Promise<void> {
  const [base, cvs] = await Promise.all([api.getBase(), api.listCvs()]);
  const nextBase = normalizeCv(base);
  if (JSON.stringify(nextBase) !== JSON.stringify(state.base)) {
    state.base = nextBase;
    emit('base', state.base);
  }
  if (JSON.stringify(cvs) !== JSON.stringify(state.cvs)) {
    state.cvs = cvs;
    emit('cvs', state.cvs);
  }
}

/* -- Modifications non enregistrées ---------------------------------- */

export function setDirty(view: string, dirty: boolean): void {
  if (dirty === state.dirtyGuards.has(view)) return;
  const next = new Set(state.dirtyGuards);
  if (dirty) next.add(view);
  else next.delete(view);
  state.dirtyGuards = next;
  emit('dirty', next);
}

/* -- CV de référence ------------------------------------------------ */

export async function saveBase(cv: Cv): Promise<Cv> {
  state.base = normalizeCv(await api.saveBase(cv));
  emit('base', state.base);
  return state.base;
}

/* -- CV générés ----------------------------------------------------- */

export async function refreshCvs(): Promise<GeneratedCv[]> {
  state.cvs = await api.listCvs();
  emit('cvs', state.cvs);
  return state.cvs;
}

export async function saveCv(cv: GeneratedCv): Promise<GeneratedCv> {
  const saved = await api.saveCv(cv);
  await refreshCvs();
  return saved;
}

export async function deleteCv(id: string): Promise<void> {
  await api.deleteCv(id);
  await refreshCvs();
}

/* -- Paramètres ----------------------------------------------------- */

/** Enregistre la langue ; si elle change, la fenêtre se recharge (sur la vue `view`) pour que tous les textes la suivent. */
export async function setAppLanguage(lang: Language, view = 'library'): Promise<void> {
  await saveSettings({ language: lang });
  if (lang !== getLanguage()) location.search = `?view=${view}`;
}

export async function saveSettings(partial: SettingsPatch): Promise<Settings> {
  state.settings = await api.saveSettings(partial);
  emit('settings', state.settings);
  return state.settings;
}

/* -- Bouton Buy Me a Coffee ------------------------------------------ */

let supportRequest = 0;

function setSupport(support: SupportStatus): void {
  supportRequest += 1;
  state.support = support;
  emit('support', support);
}

/** Relit l'état du bouton (le service peut mettre un moment à répondre : seule la dernière demande compte). */
export async function refreshSupport(): Promise<void> {
  supportRequest += 1;
  const request = supportRequest;
  const support = await api.support.status().catch(() => ({ hidden: false, canHide: false }));
  if (request === supportRequest) setSupport(support);
}

export async function setSupportHidden(hidden: boolean): Promise<void> {
  setSupport(await api.support.setHidden(hidden));
}

/* -- Rendu ---------------------------------------------------------- */

export function renderHtml(cv: Cv, options: Omit<RenderOptions, 'css' | 'runtime'> = {}): string {
  return renderCvHtml(cv, { ...options, css: state.template.css, runtime: state.template.runtime });
}

/** Rendu destiné à l'export HTML (page autonome, animations comprises). */
export function renderExport(cv: Cv, hidden: string[] = []): string {
  return renderHtml(cv, { hidden });
}

/** Rendu destiné au PDF : animations d'entrée désactivées pour une impression immédiate. */
export function renderPdf(cv: Cv, hidden: string[] = []): string {
  return renderHtml(cv, { hidden, instant: true });
}

export { api };
