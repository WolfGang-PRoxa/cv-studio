import { t } from './i18n';
// Règles communes (interface et processus principal) pour les releases de CV.
// Les tags des CV commencent par « cv- » : ils ne ressemblent jamais à une version
// de l'application (vX.Y.Z), dont les releases servent aux mises à jour automatiques.

export const CV_TAG_PREFIX = 'cv-';

/** Transforme un nom libre en segment de tag ou de nom de fichier (ASCII, tirets). */
export function slugify(text: unknown, fallback = 'cv'): string {
  const slug = String(text || '')
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^A-Za-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .toLowerCase()
    .slice(0, 60)
    .replace(/-+$/, '');
  return slug || fallback;
}

/** Message d'erreur si le tag n'est pas un tag de CV valide, sinon null. */
export function validateCvTag(tag: unknown): string | null {
  const value = String(tag || '').trim();
  if (!value.startsWith(CV_TAG_PREFIX)) return t('tag.prefix', { prefix: CV_TAG_PREFIX });
  if (!/^cv-[A-Za-z0-9._-]+$/.test(value)) return t('tag.characters');
  if (/\.\.|\.lock$|\.$/.test(value)) return t('tag.invalid');
  return null;
}

/** Premier tag libre de la forme cv-<nom>-v<n>. */
export function suggestTag(name: unknown, takenTags: Iterable<string> = []): { tag: string; number: number } {
  const stem = `${CV_TAG_PREFIX}${slugify(name)}`.replace(/^cv-cv-/, 'cv-');
  const taken = new Set(takenTags);
  let n = 1;
  while (taken.has(`${stem}-v${n}`)) n += 1;
  return { tag: `${stem}-v${n}`, number: n };
}

/**
 * Dépôt de publication enregistré dans les paramètres : le dépôt de l'application s'appelait
 * « WolfGang-PRoxa/cv » avant la 0.10.0 ; il devient « WolfGang-PRoxa/cv-studio ». Tout autre
 * dépôt est rendu tel quel.
 */
export function renamedAppRepo<T>(value: T): T | string {
  const text = String(value || '').trim();
  return /^(?:https?:\/\/github\.com\/)?WolfGang-PRoxa\/cv(?:\.git)?\/?$/i.test(text)
    ? 'WolfGang-PRoxa/cv-studio'
    : value;
}
