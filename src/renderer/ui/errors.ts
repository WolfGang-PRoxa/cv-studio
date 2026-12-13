// Erreurs : journal de l'application, détails copiables, message lisible.

import type { LogLevel } from '../../shared/api';
import { formatDate, t } from '../../shared/i18n';

/** Version affichée dans les détails copiés (renseignée au démarrage de l'interface). */
export const appContext = { version: '' };

/** Note une ligne dans le journal de l'application (sans jamais faire échouer l'appelant). */
export function logEntry(level: LogLevel, scope: string, message: unknown): void {
  try {
    window.studio?.log?.(level, scope, String(message)).catch(() => {});
  } catch {
    /* pont indisponible */
  }
}

/** Message d'une erreur renvoyée par le processus principal, sans le préfixe d'Electron. */
export function errorMessage(error: unknown): string {
  const raw = (error as { message?: string } | null)?.message || error || t('error.unknown');
  return String(raw).replace(/^Error invoking remote method '[^']+':\s*(Error:\s*)?/, '');
}

/** Texte de « Copier les détails » : message, version, date et détail technique. */
export function errorDetails(message: string, error?: unknown): string {
  const lines = [
    `CV Studio ${appContext.version ? `v${appContext.version}` : ''} — ${formatDate(new Date())}`.trim(),
    t('error.details.message', { message }),
  ];
  if (error) {
    const technical = typeof error === 'string' ? error : (error as { stack?: string }).stack || errorMessage(error);
    lines.push('', t('error.details.technical'), technical);
  }
  return lines.join('\n');
}
