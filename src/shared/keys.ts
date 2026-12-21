// Raccourcis clavier de toute la fenêtre, reconnus par le processus principal avant la page
// (ils marchent donc aussi quand le focus est dans l'aperçu du CV).

export type AppShortcut = 'settings' | 'help' | 'close';

/** Les champs utiles de l'événement `before-input-event` d'Electron. */
export interface KeyInput {
  type: string;
  key: string;
  control: boolean;
  meta: boolean;
  alt: boolean;
  shift: boolean;
}

/**
 * `F1` : aide ; `Ctrl` + `,` : paramètres ; `Ctrl` + `W` : fermer la fenêtre. La virgule est lue d'après le
 * caractère produit (`key`), pas d'après la touche physique : elle n'est pas au même endroit en AZERTY et en QWERTY.
 */
export function appShortcutFor(input: KeyInput): AppShortcut | null {
  if (input.type !== 'keyDown' || input.alt || input.meta) return null;
  if (!input.control) return input.key === 'F1' && !input.shift ? 'help' : null;
  if (input.shift) return null;
  if (input.key === ',') return 'settings';
  if (input.key.toLowerCase() === 'w') return 'close';
  return null;
}
