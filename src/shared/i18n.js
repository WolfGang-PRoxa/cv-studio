// Langue de l'interface (standard « Langue de l'UI ») : anglais par défaut, français toujours proposé.
// Les textes sont dans src/locales/en.json (référence) et src/locales/fr.json ; une clé absente de
// fr.json s'affiche en anglais. Partagé par le processus principal (dont le journal) et par la fenêtre :
// chacun garde sa langue actuelle (setLanguage). La fenêtre la reçoit du préchargement au démarrage
// (window.studio.language) et se recharge quand elle change, pour que tous les textes suivent.
// Le contenu des CV n'est jamais traduit ; les textes fixes d'un CV suivent la langue du CV (cv-text.js).

import en from '../locales/en.json' with { type: 'json' };
import fr from '../locales/fr.json' with { type: 'json' };

export const DICTIONARIES = { en, fr };
export const LANGUAGES = ['en', 'fr'];
/** Noms des langues, chacun dans sa propre langue (menu Langue, fenêtre de choix). */
export const LANGUAGE_NAMES = { en: 'English', fr: 'Français' };
/** Formats de date : anglais britannique (jour/mois), français. */
export const LOCALES = { en: 'en-GB', fr: 'fr-FR' };

export const isLanguage = (value) => LANGUAGES.includes(value);

/** Langue d'une liste d'étiquettes (« fr-FR », « en-US »…) : 'fr' si la première est en français, sinon 'en'. */
export function languageFromTags(tags) {
  const first = (tags || []).find((tag) => tag && !/^(C|POSIX)(\.|$)/i.test(tag));
  return first && /^fr([-_.@]|$)/i.test(first) ? 'fr' : 'en';
}

const initial = globalThis.studio?.language;
let current = isLanguage(initial) ? initial : 'en';

export const getLanguage = () => current;
export const getLocale = (lang = current) => LOCALES[lang] || LOCALES.en;

export function setLanguage(value) {
  if (isLanguage(value)) current = value;
  return current;
}

const pluralRules = {};
function pluralKey(key, count, lang) {
  pluralRules[lang] ||= new Intl.PluralRules(LOCALES[lang] || LOCALES.en);
  return `${key}.${pluralRules[lang].select(count) === 'one' ? 'one' : 'other'}`;
}

/**
 * Texte de la clé `key` dans la langue `lang` (par défaut la langue actuelle), avec ses variables
 * {nom} remplacées. Avec une variable `count`, la clé `.one` ou `.other` est choisie. Clé inconnue :
 * le texte anglais, sinon la clé elle-même.
 */
export function t(key, vars = {}, lang = current) {
  const dict = DICTIONARIES[lang] || en;
  let id = key;
  if (typeof vars.count === 'number' && !(key in dict) && !(key in en)) id = pluralKey(key, vars.count, lang);
  const text = dict[id] ?? en[id] ?? id;
  return text.replace(/\{(\w+)\}/g, (match, name) => (name in vars ? String(vars[name]) : match));
}

/** Date et heure dans le format de la langue (ex. « 12 December 2026, 10:44 » / « 12 décembre 2026 à 10:44 »). */
export function formatDate(value, options, lang = current) {
  return new Date(value).toLocaleString(getLocale(lang), options);
}

/**
 * Langue enregistrée de l'interface, d'après settings.json (`stored`, null s'il manque ou est illisible).
 * Sans clé `language`, une installation d'avant la 0.10.0 (paramètres ou données déjà là) garde le
 * français sans rien demander ; une nouvelle installation reçoit null : la fenêtre de choix s'affiche.
 * `write` : le résultat doit être écrit dans settings.json.
 */
export function savedLanguage(stored, hasData = false) {
  const settings = stored && typeof stored === 'object' ? stored : null;
  if (settings && 'language' in settings)
    return { language: isLanguage(settings.language) ? settings.language : null, write: false };
  return { language: settings || hasData ? 'fr' : null, write: true };
}
