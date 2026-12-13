// Petits utilitaires d'interface : création d'éléments, icônes, notifications, dialogues.
// (Pour les vues pas encore converties en React.)

import { formatDate as formatLocalDate, t } from '../../shared/i18n.js';
import { openDialogElement } from '../ui/dialog';
import { uiIconSvg } from '../ui/icons';

/**
 * Crée un élément DOM.
 * h('button', { class: 'btn', onClick: fn }, 'Libellé')
 */
export function h(tag, props = {}, ...children) {
  const element = document.createElement(tag);
  for (const [key, value] of Object.entries(props || {})) {
    if (value === null || value === undefined || value === false) continue;
    if (key === 'class') element.className = value;
    else if (key === 'style' && typeof value === 'object') Object.assign(element.style, value);
    else if (key === 'dataset') Object.assign(element.dataset, value);
    else if (key === 'html') element.innerHTML = value;
    else if (key.startsWith('on') && typeof value === 'function')
      element.addEventListener(key.slice(2).toLowerCase(), value);
    else if (['value', 'checked', 'disabled', 'selected', 'indeterminate', 'open'].includes(key)) element[key] = value;
    else if (value === true) element.setAttribute(key, '');
    else element.setAttribute(key, String(value));
  }
  append(element, children);
  return element;
}

function append(parent, children) {
  for (const child of children.flat(Infinity)) {
    if (child === null || child === undefined || child === false) continue;
    parent.append(child instanceof Node ? child : document.createTextNode(String(child)));
  }
}

export function clear(element) {
  element.replaceChildren();
  return element;
}

/* ------------------------------------------------------------------ */
/* Icônes de l'interface                                              */
/* ------------------------------------------------------------------ */

export function uiIcon(name, size = 18) {
  const span = document.createElement('span');
  span.className = 'ui-icon';
  span.setAttribute('aria-hidden', 'true');
  span.innerHTML = uiIconSvg(name, size);
  return span;
}

/** Bouton avec icône et libellé facultatif. */
export function button(label, { icon, variant = 'secondary', onClick, title, disabled, size } = {}) {
  return h(
    'button',
    {
      type: 'button',
      class: ['btn', `btn--${variant}`, size ? `btn--${size}` : '', !label ? 'btn--icon' : '']
        .filter(Boolean)
        .join(' '),
      title: title || (!label ? undefined : null),
      'aria-label': !label ? title : null,
      disabled,
      onClick,
    },
    icon ? uiIcon(icon, size === 'small' ? 15 : 17) : null,
    label ? h('span', {}, label) : null,
  );
}

/* ------------------------------------------------------------------ */
/* Notifications et dialogues (partagés avec les vues React)          */
/* ------------------------------------------------------------------ */

export { appContext, errorDetails, errorMessage, logEntry } from '../ui/errors';
export { toast, unexpectedErrorToast } from '../ui/toast';
export { choiceDialog, confirmDialog, promptDialog } from '../ui/dialog';

/** Dialogue construit avec `h()` : `build(close)` renvoie le contenu du <dialog>. */
export function openDialog(build) {
  return openDialogElement((dialog, close) => {
    dialog.append(build(close));
  });
}

/* ------------------------------------------------------------------ */
/* Divers                                                             */
/* ------------------------------------------------------------------ */

export function debounce(fn, delay) {
  let timer = null;
  const debounced = (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
  debounced.flush = (...args) => {
    clearTimeout(timer);
    fn(...args);
  };
  debounced.cancel = () => clearTimeout(timer);
  return debounced;
}

export function formatDate(iso) {
  if (!iso) return '';
  const date = new Date(iso);
  return t('date.at', {
    date: formatLocalDate(date, { day: 'numeric', month: 'long', year: 'numeric' }),
    time: formatLocalDate(date, { hour: '2-digit', minute: '2-digit' }),
  });
}

export function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
}
