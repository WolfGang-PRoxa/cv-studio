// Textes fixes d'un CV généré (boutons, libellés d'accessibilité, fenêtre détaillée).
// Ils suivent la langue du CV lui-même (`document.lang`), pas celle de l'application :
// un CV en anglais fait dans une interface en français reste entièrement en anglais.

export type CvTextKey = keyof (typeof TEXTS)['en'];
type CvTextLanguage = 'en' | 'fr';

const TEXTS = {
  en: {
    actions: 'Page actions',
    back: 'Back to the CV',
    clickToCopy: 'Click to copy',
    closeDetail: 'Close the detail window',
    contactDetails: 'Contact details',
    copied: 'Copied!',
    copiedToClipboard: 'Copied to the clipboard',
    copyEmail: 'Copy the email address',
    copyFailed: 'Copy failed',
    copyPhone: 'Copy the phone number',
    copyUnavailable: 'Copy unavailable',
    darkMode: 'Dark mode',
    detailKicker: 'Detailed view',
    details: 'Details',
    download: 'Download / Print',
    information: 'Information',
    lightMode: 'Light mode',
    mapsLocation: 'Open {place} in Google Maps',
    mapsOpen: 'Open in Google Maps',
    moreInformation: 'More information',
    open: 'Open',
    openDetail: 'Open the details: {title}',
    sideColumn: 'Skills and further information',
    switchToDark: 'Switch to dark mode',
    switchToLight: 'Switch to light mode',
    viewProject: 'View the project',
  },
  fr: {
    actions: 'Actions de la page',
    back: 'Retour au CV',
    clickToCopy: 'Cliquer pour copier',
    closeDetail: 'Fermer la fenêtre de détail',
    contactDetails: 'Coordonnées',
    copied: 'Copié !',
    copiedToClipboard: 'Information copiée dans le presse-papiers',
    copyEmail: 'Copier l’adresse e-mail',
    copyFailed: 'Copie impossible',
    copyPhone: 'Copier le numéro de téléphone',
    copyUnavailable: 'Copie indisponible',
    darkMode: 'Mode nuit',
    detailKicker: 'Vue détaillée',
    details: 'Détails',
    download: 'Télécharger / Imprimer',
    information: 'Information',
    lightMode: 'Mode jour',
    mapsLocation: 'Ouvrir la localisation de {place} dans Google Maps',
    mapsOpen: 'Ouvrir dans Google Maps',
    moreInformation: 'Informations complémentaires',
    open: 'Ouvrir',
    openDetail: 'Ouvrir le détail : {title}',
    sideColumn: 'Compétences et informations complémentaires',
    switchToDark: 'Activer le mode nuit',
    switchToLight: 'Activer le mode jour',
    viewProject: 'Voir le projet',
  },
};

/** Textes dont le script de la page a besoin une fois la page ouverte. */
export const RUNTIME_KEYS: CvTextKey[] = [
  'copied',
  'copiedToClipboard',
  'copyFailed',
  'copyUnavailable',
  'darkMode',
  'lightMode',
  'switchToDark',
  'switchToLight',
];

export const CV_TEXT_LANGUAGES = Object.keys(TEXTS) as CvTextLanguage[];

/** Langue des textes fixes pour l'étiquette de langue d'un CV (`fr`, `fr-CA`, `en`…) : français ou anglais. */
export function cvTextLanguage(lang: unknown): CvTextLanguage {
  return /^fr\b/i.test(String(lang || '')) ? 'fr' : 'en';
}

/** Texte fixe d'un CV, avec `{nom}` remplacé par `vars.nom`. */
export function cvText(lang: unknown, key: CvTextKey, vars: Record<string, string | number> = {}): string {
  const text: string = TEXTS[cvTextLanguage(lang)][key] ?? TEXTS.en[key] ?? key;
  return text.replace(/\{(\w+)\}/g, (match, name) => (name in vars ? String(vars[name]) : match));
}

/** Textes du script de la page, pour le bloc JSON intégré à la page. */
export function runtimeTexts(lang: unknown): Record<string, string> {
  return Object.fromEntries(RUNTIME_KEYS.map((key) => [key, cvText(lang, key)]));
}

export const CV_TEXTS = TEXTS;
