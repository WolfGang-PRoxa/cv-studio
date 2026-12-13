// Point d'entrée de l'interface.

import { createRoot } from 'react-dom/client';

import { t } from '../shared/i18n';
import { App } from './App';
import { state } from './lib/state';
import { logEntry } from './ui/errors';
import { unexpectedErrorToast } from './ui/toast';
import './styles.css';

/* -- Erreurs non prévues ------------------------------------------------ */
// Notées dans le journal, puis signalées par un message sans trace technique (détails copiables).
// Une même erreur répétée en boucle n'affiche qu'un message toutes les 5 secondes.
let lastUnexpected = { text: '', at: 0 };
function unexpected(kind: string, failure: unknown) {
  const error = failure as { stack?: string; message?: string } | null;
  const detail = error?.stack || `${error?.message || failure || t('error.unknown')}`;
  logEntry('error', kind, detail);
  const now = Date.now();
  if (detail === lastUnexpected.text && now - lastUnexpected.at < 5000) return;
  lastUnexpected = { text: detail, at: now };
  unexpectedErrorToast(detail);
}
window.addEventListener('error', (event) => unexpected('error', event.error || event.message));
window.addEventListener('unhandledrejection', (event) => unexpected('promise', event.reason));
// Erreur non prévue du processus principal : déjà notée dans le journal par celui-ci.
window.studio?.onUnexpectedError?.((failure) => unexpectedErrorToast(failure?.detail || failure?.message));

/* -- Garde des modifications non enregistrées ------------------------ */
window.addEventListener('beforeunload', (event) => {
  if (state.dirtyGuards.size) {
    event.preventDefault();
    event.returnValue = '';
  }
});

createRoot(document.getElementById('root') as HTMLElement).render(<App />);
