// Textes modifiés dans un CV généré.
//
// Un CV généré part d'un instantané du CV de référence. Ses textes peuvent y être modifiés sans toucher à la
// référence : chaque modification est notée dans `cv.edits`, par identifiant d'élément puis par champ
// (`{ "<id>": { "title": "…", "detail.title": "…" } }`, un point séparant les champs d'un groupe), et appliquée à
// l'instantané. Quand l'instantané est refait à partir d'une nouvelle version de la référence, les textes
// modifiés sont appliqués de nouveau : ils ne sont jamais perdus.

import { buildTree, getAtPath } from './schema';
import type { Cv, CvEdits, CvObject, FieldDef, TreeNode } from './types';

/** Champ de texte d'un élément : chemin (« a » ou « groupe.a »), définition, objet qui le porte. */
export interface TextField {
  key: string;
  field: FieldDef;
  owner: CvObject;
}

/** Types de champs considérés comme des textes. */
const TEXT_TYPES = new Set(['text', 'textarea', 'rich']);

/**
 * Champs de texte modifiables d'un nœud de l'arbre (buildTree) : ceux de l'objet, et ceux de ses groupes
 * qui ne sont pas des éléments à part (sans identifiant).
 */
export function textFieldsOf(cv: Cv, node: TreeNode): TextField[] {
  const target = getAtPath(cv, node.path);
  const result: TextField[] = [];
  const visit = (fields: FieldDef[] | undefined, owner: CvObject | undefined, prefix: string): void => {
    if (!owner || typeof owner !== 'object') return;
    for (const field of fields || []) {
      if (field.showIf && !field.showIf(owner)) continue;
      if (TEXT_TYPES.has(field.type)) result.push({ key: `${prefix}${field.key}`, field, owner });
      else if (field.type === 'group') {
        const value = owner[field.key];
        // Un groupe masquable avec identifiant est un élément à part, avec ses propres textes.
        if (value && typeof value === 'object' && !(field.hideable && value.id) && value.enabled !== false)
          visit(field.fields, value, `${prefix}${field.key}.`);
      }
    }
  };
  visit(node.fields, target, '');
  return result;
}

/** Index id → nœud de tout l'arbre. */
function nodesById(cv: Cv): Map<string, TreeNode> {
  const index = new Map<string, TreeNode>();
  const walk = (nodes: TreeNode[]): void =>
    nodes.forEach((node) => {
      index.set(node.id, node);
      walk(node.children);
    });
  walk(buildTree(cv));
  return index;
}

/**
 * Applique les textes modifiés à un instantané (modifié sur place, puis renvoyé). Un élément ou un champ
 * qui n'existe plus dans l'instantané est ignoré.
 */
export function applyEdits(snapshot: Cv, edits: CvEdits | null | undefined): Cv {
  if (!edits || typeof edits !== 'object') return snapshot;
  const nodes = nodesById(snapshot);
  for (const [id, fields] of Object.entries(edits)) {
    const node = nodes.get(id);
    if (!node || !fields || typeof fields !== 'object') continue;
    const available = new Map(textFieldsOf(snapshot, node).map((entry) => [entry.key, entry]));
    for (const [key, value] of Object.entries(fields)) {
      const entry = available.get(key);
      if (entry && typeof value === 'string') entry.owner[entry.field.key] = value;
    }
  }
  return snapshot;
}

/** Ne garde que les modifications d'éléments présents dans l'instantané, sans entrée vide. */
export function cleanEdits(snapshot: Cv, edits: CvEdits | null | undefined): CvEdits {
  const nodes = nodesById(snapshot);
  const result: CvEdits = {};
  for (const [id, fields] of Object.entries(edits || {})) {
    if (!nodes.has(id) || !fields || typeof fields !== 'object') continue;
    const kept = Object.fromEntries(Object.entries(fields).filter(([, value]) => typeof value === 'string'));
    if (Object.keys(kept).length) result[id] = kept;
  }
  return result;
}

/** Valeur d'un champ (« a » ou « groupe.a ») de l'élément `id` dans un CV, ou undefined. */
export function textValue(cv: Cv, id: string, key: string): string | undefined {
  const node = nodesById(cv).get(id);
  if (!node) return undefined;
  const entry = textFieldsOf(cv, node).find((item) => item.key === key);
  return entry ? entry.owner[entry.field.key] : undefined;
}
