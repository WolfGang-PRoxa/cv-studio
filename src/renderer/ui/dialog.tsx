// Dialogues modaux (élément <dialog>) : chaque appel renvoie une promesse, résolue à la fermeture
// avec la valeur choisie (null si le dialogue est fermé par Échap ou Annuler).

import { useRef, type FormEvent, type ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import { flushSync } from 'react-dom';

import { t } from '../../shared/i18n';
import { Button } from './Button';

export type CloseDialog<T> = (value: T | null) => void;

/**
 * Ouvre un dialogue dont `fill` remplit l'élément <dialog> et renvoie de quoi le vider.
 * Le focus va à l'élément marqué `autofocus` (ou `data-autofocus`), sinon au premier champ ou au
 * bouton principal.
 */
export function openDialogElement<T>(
  fill: (dialog: HTMLDialogElement, close: CloseDialog<T>) => (() => void) | void,
): Promise<T | null> {
  return new Promise((resolve) => {
    const dialog = document.createElement('dialog');
    dialog.className = 'app-dialog';
    let closed = false;
    const close: CloseDialog<T> = (value) => {
      if (closed) return;
      closed = true;
      dialog.close();
      dialog.remove();
      // Après le gestionnaire d'événement en cours (React ne démonte pas pendant un rendu).
      window.setTimeout(() => empty?.());
      resolve(value);
    };
    dialog.addEventListener('cancel', (event) => {
      event.preventDefault();
      close(null);
    });
    const empty = fill(dialog, close);
    document.body.append(dialog);
    dialog.showModal();
    const focusTarget = dialog.querySelector<HTMLElement>(
      '[autofocus], [data-autofocus], input, textarea, select, .btn--primary, .btn--danger',
    );
    const preferred = dialog.querySelector<HTMLElement>('[autofocus], [data-autofocus]');
    (preferred || focusTarget)?.focus();
  });
}

/** Dialogue au contenu React. Pour le focus initial, marquer l'élément avec `data-autofocus`. */
export function openDialog<T>(render: (close: CloseDialog<T>) => ReactNode): Promise<T | null> {
  return openDialogElement<T>((dialog, close) => {
    const root = createRoot(dialog);
    flushSync(() => root.render(render(close)));
    return () => root.unmount();
  });
}

/** Formulaire de dialogue : Entrée valide, les boutons d'action sont en bas. */
function DialogForm({ onSubmit, children }: { onSubmit: () => void; children: ReactNode }) {
  return (
    <form
      method="dialog"
      className="dialog-body"
      onSubmit={(event: FormEvent) => {
        event.preventDefault();
        onSubmit();
      }}
    >
      {children}
    </form>
  );
}

export interface ConfirmOptions {
  title: string;
  message?: string;
  confirmLabel?: string;
  cancelLabel?: string;
  danger?: boolean;
}

export async function confirmDialog({
  title,
  message,
  confirmLabel = t('common.confirm'),
  cancelLabel = t('common.cancel'),
  danger = false,
}: ConfirmOptions): Promise<boolean> {
  const answer = await openDialog<boolean>((close) => (
    <DialogForm onSubmit={() => close(true)}>
      <h2>{title}</h2>
      {message ? <p>{message}</p> : null}
      <div className="dialog-actions">
        <Button onClick={() => close(false)}>{cancelLabel}</Button>
        <button type="submit" className={`btn ${danger ? 'btn--danger' : 'btn--primary'}`}>
          {confirmLabel}
        </button>
      </div>
    </DialogForm>
  ));
  return Boolean(answer);
}

export interface PromptOptions {
  title: string;
  label: string;
  value?: string;
  confirmLabel?: string;
  multiline?: boolean;
}

function PromptForm({
  title,
  label,
  value = '',
  confirmLabel,
  multiline,
  close,
}: PromptOptions & { close: CloseDialog<string> }) {
  const input = useRef<HTMLInputElement & HTMLTextAreaElement>(null);
  return (
    <DialogForm onSubmit={() => close(input.current?.value.trim() || null)}>
      <h2>{title}</h2>
      <label className="field">
        <span className="field-label">{label}</span>
        {multiline ? (
          <textarea ref={input} className="input" rows={3} defaultValue={value} data-autofocus />
        ) : (
          <input ref={input} className="input" type="text" defaultValue={value} data-autofocus />
        )}
      </label>
      <div className="dialog-actions">
        <Button onClick={() => close(null)}>{t('common.cancel')}</Button>
        <button type="submit" className="btn btn--primary">
          {confirmLabel}
        </button>
      </div>
    </DialogForm>
  );
}

export function promptDialog({ confirmLabel = t('common.ok'), ...options }: PromptOptions): Promise<string | null> {
  return openDialog<string>((close) => <PromptForm {...options} confirmLabel={confirmLabel} close={close} />);
}

export interface Choice<T> {
  value: T;
  label: string;
  description?: string;
}

/** Choix parmi plusieurs options présentées en cartes. */
export function choiceDialog<T>({
  title,
  message,
  choices,
}: {
  title: string;
  message?: string;
  choices: Choice<T>[];
}) {
  return openDialog<T>((close) => (
    <div className="dialog-body">
      <h2>{title}</h2>
      {message ? <p>{message}</p> : null}
      <div className="choice-list">
        {choices.map((choice) => (
          <button key={String(choice.value)} type="button" className="choice" onClick={() => close(choice.value)}>
            <strong>{choice.label}</strong>
            {choice.description ? <span>{choice.description}</span> : null}
          </button>
        ))}
      </div>
      <div className="dialog-actions">
        <Button onClick={() => close(null)}>{t('common.cancel')}</Button>
      </div>
    </div>
  ));
}
