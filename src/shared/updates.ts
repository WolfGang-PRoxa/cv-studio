// Réglages des mises à jour (Paramètres › Mises à jour) et moment de la prochaine recherche.

import type { UpdateSettings, UpdateStatus } from './api';

/** Fréquences de recherche proposées, en minutes (de 30 minutes à 24 heures). */
export const UPDATE_INTERVALS = [30, 60, 180, 360, 720, 1440];

/** Tout est activé par défaut. `lastVersion` vide : aucune version lancée jusqu'ici sur ce poste. */
export const DEFAULT_UPDATES: UpdateSettings = {
  autoCheck: true,
  intervalMinutes: 60,
  autoDownload: true,
  installOnQuit: true,
  showNotes: true,
  lastVersion: '',
};

/** Dernière version sans ces réglages : elle n'avait qu'un interrupteur, `autoUpdate`. */
const LAST_SINGLE_SWITCH_VERSION = '0.12.0';

/**
 * Réglages enregistrés, complétés et vérifiés. Un poste d'avant la 0.13.0 n'a que `autoUpdate` : coupé, il
 * désactive toutes les options ; et les nouveautés affichées sont celles d'après la 0.12.0.
 */
export function readUpdateSettings(stored: {
  updates?: Partial<UpdateSettings>;
  autoUpdate?: unknown;
}): UpdateSettings {
  if (!stored.updates) {
    if (typeof stored.autoUpdate !== 'boolean') return { ...DEFAULT_UPDATES };
    const on = stored.autoUpdate;
    return {
      ...DEFAULT_UPDATES,
      autoCheck: on,
      autoDownload: on,
      installOnQuit: on,
      showNotes: on,
      lastVersion: LAST_SINGLE_SWITCH_VERSION,
    };
  }
  const merged = { ...DEFAULT_UPDATES, ...stored.updates };
  if (!UPDATE_INTERVALS.includes(merged.intervalMinutes)) merged.intervalMinutes = DEFAULT_UPDATES.intervalMinutes;
  return merged;
}

/** États pendant lesquels une recherche automatique n'a pas lieu d'être. */
const BUSY: UpdateStatus['state'][] = ['checking', 'downloading', 'downloaded', 'unavailable'];

/** Faut-il relancer une recherche ? `lastCheck` et `now` en millisecondes (0 : jamais cherché). */
export function isCheckDue(
  settings: Pick<UpdateSettings, 'autoCheck' | 'intervalMinutes'>,
  { state, lastCheck, now }: { state: UpdateStatus['state']; lastCheck: number; now: number },
): boolean {
  if (!settings.autoCheck || BUSY.includes(state)) return false;
  return now - lastCheck >= settings.intervalMinutes * 60_000;
}
