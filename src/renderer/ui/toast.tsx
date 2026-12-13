// Notifications en bas de la fenêtre. Une erreur est notée dans le journal ; si `error` est fourni
// (échec réel, pas une simple saisie à corriger), elle propose « Copier les détails » et « Ouvrir
// le journal » et reste affichée plus longtemps (tant que la souris est dessus).

import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { createRoot } from 'react-dom/client';

import { t } from '../../shared/i18n';
import { errorDetails, logEntry } from './errors';
import { Icon } from './Icon';
import type { UiIconName } from './icons';

export interface ToastOptions {
  type?: 'info' | 'error';
  duration?: number;
  /** Erreur technique : ajoute les boutons de détails et du journal. */
  error?: unknown;
  /** Déjà noté dans le journal par l'appelant. */
  logged?: boolean;
}

interface ToastEntry {
  id: number;
  message: string;
  type: 'info' | 'error';
  duration: number;
  error: unknown;
}

let entries: ToastEntry[] = [];
let nextId = 1;
let render: ((list: ToastEntry[]) => void) | null = null;

function host(): (list: ToastEntry[]) => void {
  if (render) return render;
  const element = document.createElement('div');
  element.id = 'toasts';
  element.className = 'toasts';
  element.setAttribute('role', 'status');
  element.setAttribute('aria-live', 'polite');
  document.body.append(element);
  const root = createRoot(element);
  render = (list) => root.render(<ToastList entries={list} />);
  return render;
}

function remove(id: number): void {
  entries = entries.filter((entry) => entry.id !== id);
  host()(entries);
}

export function toast(
  message: string,
  { type = 'info', duration = 3200, error = null, logged = false }: ToastOptions = {},
) {
  if (type === 'error' && !logged)
    logEntry(error ? 'error' : 'warn', 'message', error ? errorDetails(message, error) : message);
  entries = [...entries, { id: nextId++, message, type, duration, error }];
  host()(entries);
}

/** Erreur non prévue (fenêtre ou processus principal) : déjà notée dans le journal par l'appelant. */
export function unexpectedErrorToast(detail?: string): void {
  toast(t('error.unexpected'), { type: 'error', error: detail || t('error.unknown'), logged: true });
}

function ToastList({ entries: list }: { entries: ToastEntry[] }) {
  return list.map((entry) => <ToastItem key={entry.id} entry={entry} />);
}

function ToastAction({ label, icon, onClick }: { label: string; icon: UiIconName; onClick: (e: MouseEvent) => void }) {
  return (
    <button type="button" className="toast-action" onClick={onClick}>
      <Icon name={icon} size={14} />
      <span>{label}</span>
    </button>
  );
}

function ToastItem({ entry }: { entry: ToastEntry }) {
  const { message, type, duration, error } = entry;
  const withActions = type === 'error' && Boolean(error);
  const [visible, setVisible] = useState(false);
  const [copyLabel, setCopyLabel] = useState(t('error.copyDetails'));
  const timer = useRef<number | undefined>(undefined);

  const dismiss = () => {
    window.clearTimeout(timer.current);
    setVisible(false);
    window.setTimeout(() => remove(entry.id), 300);
  };
  const schedule = () => {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(dismiss, withActions ? Math.max(duration, 12000) : duration);
  };

  useEffect(() => {
    const frame = requestAnimationFrame(() => setVisible(true));
    schedule();
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(timer.current);
    };
    // Une seule fois, à l'apparition.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const copy = async () => {
    try {
      await window.studio.copyText(errorDetails(message, error));
      setCopyLabel(t('error.detailsCopied'));
    } catch {
      setCopyLabel(t('error.copyFailed'));
    }
  };

  const classes = ['toast', `toast--${type}`, withActions ? 'toast--actions' : '', visible ? 'is-visible' : '']
    .filter(Boolean)
    .join(' ');
  return (
    <div
      className={classes}
      onMouseEnter={withActions ? () => window.clearTimeout(timer.current) : undefined}
      onMouseLeave={withActions ? schedule : undefined}
    >
      <Icon name={type === 'error' ? 'x' : 'check'} size={16} />
      <div className="toast-content">
        <span>{message}</span>
        {withActions ? (
          <div className="toast-actions">
            <ToastAction label={copyLabel} icon="copy" onClick={copy} />
            <ToastAction label={t('error.openLog')} icon="doc" onClick={() => window.studio.openLog()} />
          </div>
        ) : null}
      </div>
      {withActions ? (
        <button type="button" className="toast-close" aria-label={t('common.close')} onClick={dismiss}>
          <Icon name="x" size={14} />
        </button>
      ) : null}
    </div>
  );
}
