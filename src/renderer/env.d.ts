import type { StudioApi } from '../shared/api';

declare global {
  interface Window {
    /** Pont vers le processus principal (préchargement). */
    studio: StudioApi;
    /** Utilisé par les captures d'écran automatiques. */
    cvStudio?: { navigate: (view: string, params?: Record<string, unknown>) => Promise<void> };
  }
}

export {};
