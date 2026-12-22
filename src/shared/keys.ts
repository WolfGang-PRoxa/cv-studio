// Raccourcis clavier de toute la fenêtre, reconnus par le processus principal avant la page
// (ils marchent donc aussi quand le focus est dans l'aperçu du CV).

import type { ZoomAction } from './zoom';

/** Raccourcis traités par la page (le zoom l'est par le processus principal). */
export type AppShortcut = 'settings' | 'help' | 'close';

/** Les champs utiles de l'événement `before-input-event` d'Electron. */
export interface KeyInput {
  type: string;
  key: string;
  /** Touche physique (« Digit0 »), quel que soit le caractère qu'elle produit. */
  code: string;
  control: boolean;
  meta: boolean;
  alt: boolean;
  shift: boolean;
}

/**
 * Taille de l'interface : `Ctrl` + `=` ou `+`, `Ctrl` + `-`, `Ctrl` + `0`, pavé numérique compris. Le `+` peut
 * demander Maj, et le `0` d'un clavier AZERTY aussi : sa touche est acceptée avec ou sans.
 */
function zoomActionFor(input: KeyInput): ZoomAction | null {
  if (input.key === '=' || input.key === '+') return 'zoom-in';
  if (input.key === '-') return 'zoom-out';
  if (input.key === '0' || (input.code === 'Digit0' && !input.shift)) return 'zoom-reset';
  return null;
}

/**
 * `F1` : aide ; `Ctrl` + `,` : paramètres ; `Ctrl` + `W` : fermer la fenêtre ; zoom ci-dessus. La virgule est lue
 * d'après le caractère produit (`key`), pas d'après la touche physique : elle n'est pas au même endroit en AZERTY
 * et en QWERTY.
 */
export function appShortcutFor(input: KeyInput): AppShortcut | ZoomAction | null {
  if (input.type !== 'keyDown' || input.alt || input.meta) return null;
  if (!input.control) return input.key === 'F1' && !input.shift ? 'help' : null;
  const zoom = zoomActionFor(input);
  if (zoom) return zoom;
  if (input.shift) return null;
  if (input.key === ',') return 'settings';
  if (input.key.toLowerCase() === 'w') return 'close';
  return null;
}
