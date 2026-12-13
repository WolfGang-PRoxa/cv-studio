// Identifiants stables des éléments du CV.
// Chaque élément masquable (bloc, entrée de liste, composant…) porte un identifiant unique :
// les CV générés mémorisent la liste des identifiants masqués.

export function newId(prefix = 'el'): string {
  const random = Math.random().toString(36).slice(2, 8);
  const time = Date.now().toString(36).slice(-4);
  return `${prefix}-${time}${random}`;
}

/** Copie profonde d'une valeur JSON. */
export function clone<T>(value: T): T {
  return value === undefined ? value : (JSON.parse(JSON.stringify(value)) as T);
}

/**
 * Copie profonde qui attribue de nouveaux identifiants à tous les éléments copiés
 * (utile pour dupliquer un bloc sans créer de doublons d'identifiants).
 */
export function cloneWithNewIds<T>(value: T): T {
  const copy = clone(value);
  const visit = (node: unknown): void => {
    if (Array.isArray(node)) {
      node.forEach(visit);
      return;
    }
    if (!node || typeof node !== 'object') return;
    const item = node as { id?: unknown };
    if (typeof item.id === 'string') {
      const prefix = item.id.includes('-') ? item.id.slice(0, item.id.indexOf('-')) : 'el';
      item.id = newId(prefix);
    }
    Object.values(node).forEach(visit);
  };
  visit(copy);
  return copy;
}
