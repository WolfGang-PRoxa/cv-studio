// Taille de l'interface (zoom de la fenêtre) : Ctrl + =, Ctrl + - et Ctrl + 0, ou Paramètres › Apparence.

export type ZoomAction = 'zoom-in' | 'zoom-out' | 'zoom-reset';

export const DEFAULT_ZOOM = 1;
export const ZOOM_STEPS = [0.8, 0.9, 1, 1.1, 1.25, 1.5, 1.75, 2];

/** Taille proposée la plus proche de la valeur enregistrée (100 % si elle est illisible). */
export function normalizeZoom(value: unknown): number {
  if (typeof value !== 'number' || !Number.isFinite(value)) return DEFAULT_ZOOM;
  return ZOOM_STEPS.reduce((best, step) => (Math.abs(step - value) < Math.abs(best - value) ? step : best));
}

/** Taille suivante, sans dépasser la plus petite ni la plus grande. */
export function zoomAfter(current: number, action: ZoomAction): number {
  if (action === 'zoom-reset') return DEFAULT_ZOOM;
  const index = ZOOM_STEPS.indexOf(normalizeZoom(current)) + (action === 'zoom-in' ? 1 : -1);
  return ZOOM_STEPS[Math.min(Math.max(index, 0), ZOOM_STEPS.length - 1)];
}
