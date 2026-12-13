// Langue de l'interface (standard « Langue de l'UI ») : anglais par défaut, français toujours proposé.
// Les textes sont dans src/locales/en.json (référence) et src/locales/fr.json ; une clé absente de
// fr.json s'affiche en anglais. Partagé par le processus principal (dont le journal) et par la fenêtre :
// chacun garde sa langue actuelle (setLanguage). La fenêtre la reçoit du préchargement au démarrage
// (window.studio.language) et se recharge quand elle change, pour que tous les textes suivent.
// Le contenu des CV n'est jamais traduit ; les textes fixes d'un CV suivent la langue du CV (cv-text.js).

import en from '../locales/en.json';
import fr from '../locales/fr.json';

export type Language = 'en' | 'fr';
type Dictionary = Record<string, string>;
/** Variables d'un texte : {nom} remplacé par vars.nom ; `count` choisit le singulier ou le pluriel. */
export type TextVars = Record<string, string | number>;

export const DICTIONARIES: Record<Language, Dictionary> = { en, fr };
export const LANGUAGES: Language[] = ['en', 'fr'];
/** Noms des langues, chacun dans sa propre langue (menu Langue, fenêtre de choix). */
export const LANGUAGE_NAMES: Record<Language, string> = { en: 'English', fr: 'Français' };
/** Formats de date : anglais britannique (jour/mois), français. */
export const LOCALES: Record<Language, string> = { en: 'en-GB', fr: 'fr-FR' };

export const isLanguage = (value: unknown): value is Language => LANGUAGES.includes(value as Language);

/** Langue d'une liste d'étiquettes (« fr-FR », « en-US »…) : 'fr' si la première est en français, sinon 'en'. */
export function languageFromTags(tags: readonly (string | null | undefined)[] | null | undefined): Language {
  const first = (tags || []).find((tag) => tag && !/^(C|POSIX)(\.|$)/i.test(tag));
  return first && /^fr([-_.@]|$)/i.test(first) ? 'fr' : 'en';
}

const initial = (globalThis as { studio?: { language?: unknown } }).studio?.language;
let current: Language = isLanguage(initial) ? initial : 'en';

export const getLanguage = () => current;
export const getLocale = (lang: string = current): string => LOCALES[lang as Language] || LOCALES.en;

export function setLanguage(value: unknown): Language {
  if (isLanguage(value)) current = value;
  return current;
}

const pluralRules: Record<string, Intl.PluralRules> = {};
function pluralKey(key: string, count: number, lang: string): string {
  pluralRules[lang] ||= new Intl.PluralRules(getLocale(lang));
  return `${key}.${pluralRules[lang].select(count) === 'one' ? 'one' : 'other'}`;
}

/**
 * Texte de la clé `key` dans la langue `lang` (par défaut la langue actuelle), avec ses variables
 * {nom} remplacées. Avec une variable `count`, la clé `.one` ou `.other` est choisie. Clé inconnue :
 * le texte anglais, sinon la clé elle-même.
 */
export function t(key: string, vars: TextVars = {}, lang: string = current): string {
  const dict: Dictionary = DICTIONARIES[lang as Language] || en;
  let id = key;
  if (typeof vars.count === 'number' && !(key in dict) && !(key in en)) id = pluralKey(key, vars.count, lang);
  const text = dict[id] ?? (en as Dictionary)[id] ?? id;
  return text.replace(/\{(\w+)\}/g, (match, name) => (name in vars ? String(vars[name]) : match));
}

/** Date et heure dans le format de la langue (ex. « 12 December 2026, 10:44 » / « 12 décembre 2026 à 10:44 »). */
export function formatDate(
  value: string | number | Date,
  options?: Intl.DateTimeFormatOptions,
  lang: string = current,
): string {
  return new Date(value).toLocaleString(getLocale(lang), options);
}

/**
 * Langue enregistrée de l'interface, d'après settings.json (`stored`, null s'il manque ou est illisible).
 * Sans clé `language`, une installation d'avant la 0.10.0 (paramètres ou données déjà là) garde le
 * français sans rien demander ; une nouvelle installation reçoit null : la fenêtre de choix s'affiche.
 * `write` : le résultat doit être écrit dans settings.json.
 */
export function savedLanguage(stored: unknown, hasData = false): { language: Language | null; write: boolean } {
  const settings = stored && typeof stored === 'object' ? (stored as { language?: unknown }) : null;
  if (settings && 'language' in settings)
    return { language: isLanguage(settings.language) ? settings.language : null, write: false };
  return { language: settings || hasData ? 'fr' : null, write: true };
}
