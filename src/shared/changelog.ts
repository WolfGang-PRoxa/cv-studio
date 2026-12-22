// Lecture du journal des modifications (CHANGELOG.md, CHANGELOG.fr.md) pour les nouveautés affichées
// après une mise à jour : sections « ## [X.Y.Z] - AAAA-MM-JJ », sous-titres, listes et texte simple.

import type { ReleaseNotes } from './api';

const HEADING = /^## \[(\d+\.\d+\.\d+)\](?: - (\d{4}-\d{2}-\d{2}))?/;
/** Définition de lien en fin de fichier : `[0.5.0]: https://…`. */
const LINK_DEFINITION = /^\[[^\]]+\]:\s*\S+/;

/** Compare deux versions X.Y.Z : négatif si a < b, 0 si égales, positif si a > b. */
export function compareVersions(a: string, b: string): number {
  const left = a.split('.').map(Number);
  const right = b.split('.').map(Number);
  for (let i = 0; i < 3; i += 1) {
    const difference = (left[i] || 0) - (right[i] || 0);
    if (difference) return difference;
  }
  return 0;
}

/** Notes des versions après `from` et jusqu'à `to` comprise, dans l'ordre du journal (récentes d'abord). */
export function notesBetween(changelog: string, from: string, to: string): ReleaseNotes[] {
  const sections: { version: string; date: string; lines: string[] }[] = [];
  let current: (typeof sections)[number] | null = null;
  for (const line of changelog.split(/\r?\n/)) {
    if (line.startsWith('## ')) {
      const match = HEADING.exec(line);
      current = match ? { version: match[1], date: match[2] || '', lines: [] } : null;
      if (current) sections.push(current);
    } else if (current && !LINK_DEFINITION.test(line)) current.lines.push(line);
  }
  return sections
    .filter(({ version }) => compareVersions(version, from) > 0 && compareVersions(version, to) <= 0)
    .map(({ version, date, lines }) => ({ version, date, body: lines.join('\n').trim() }))
    .filter(({ body }) => body);
}

export type NotesBlock = { type: 'heading' | 'paragraph'; text: string } | { type: 'list'; items: string[] };

/** Texte d'une version, découpé en sous-titres, listes et paragraphes. */
export function notesBlocks(body: string): NotesBlock[] {
  const blocks: NotesBlock[] = [];
  let open = false; // le dernier bloc continue-t-il sur la ligne suivante ?
  for (const raw of body.split('\n')) {
    const line = raw.trim();
    const last = blocks.at(-1);
    if (!line) open = false;
    else if (line.startsWith('#')) {
      blocks.push({ type: 'heading', text: line.replace(/^#+\s*/, '') });
      open = false;
    } else if (/^[-*] /.test(line)) {
      const item = line.slice(2).trim();
      if (last?.type === 'list') last.items.push(item);
      else blocks.push({ type: 'list', items: [item] });
      open = true;
    } else if (open && last?.type === 'list') last.items[last.items.length - 1] += ` ${line}`;
    else if (open && last?.type === 'paragraph') last.text += ` ${line}`;
    else {
      blocks.push({ type: 'paragraph', text: line });
      open = true;
    }
  }
  return blocks;
}

export interface NotesSpan {
  type: 'text' | 'strong' | 'code' | 'link';
  text: string;
  /** Adresse web d'un lien ; un lien vers un fichier du dépôt devient du texte simple. */
  url?: string;
}

/** Texte d'un bloc, découpé selon `**gras**`, `code` et `[lien](https://…)`. */
export function notesSpans(text: string): NotesSpan[] {
  const spans: NotesSpan[] = [];
  let end = 0;
  for (const match of text.matchAll(/\*\*(.+?)\*\*|`([^`]+)`|\[([^\]]+)\]\(([^)\s]+)\)/g)) {
    if (match.index > end) spans.push({ type: 'text', text: text.slice(end, match.index) });
    const [whole, strong, code, label, url] = match;
    if (strong) spans.push({ type: 'strong', text: strong });
    else if (code) spans.push({ type: 'code', text: code });
    else if (/^https?:\/\//.test(url)) spans.push({ type: 'link', text: label, url });
    else spans.push({ type: 'text', text: label });
    end = match.index + whole.length;
  }
  if (end < text.length) spans.push({ type: 'text', text: text.slice(end) });
  return spans;
}
