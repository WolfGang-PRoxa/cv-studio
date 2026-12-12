// Point d'entrée de l'interface : navigation entre les vues, bandeau de mise à jour.

import {
  h,
  button,
  uiIcon,
  confirmDialog,
  openDialog,
  toast,
  appContext,
  errorMessage,
  logEntry,
  unexpectedErrorToast,
} from './lib/dom.js';
import { reportProblemDialog } from './components/report-dialog.js';
import { state, loadAll, on, api, setAppLanguage } from './lib/state.js';
import * as library from './views/library.js';
import * as generator from './views/generator.js';
import * as editor from './views/editor.js';
import * as settingsView from './views/settings.js';
import { getLanguage, LANGUAGE_NAMES, LANGUAGES, t } from '../shared/i18n.js';

const VIEWS = {
  library: { module: library, label: t('nav.library'), icon: 'files' },
  editor: { module: editor, label: t('nav.editor'), icon: 'edit' },
  settings: { module: settingsView, label: t('nav.settings'), icon: 'settings' },
  generator: { module: generator, parent: 'library' },
};

let current = { name: null, unmount: null };
const viewHost = document.getElementById('view');
const nav = document.getElementById('nav');
const updateBanner = document.getElementById('update-banner');

/* -- Erreurs non prévues ------------------------------------------------ */
// Notées dans le journal, puis signalées par un message sans trace technique (détails copiables).
// Une même erreur répétée en boucle n'affiche qu'un message toutes les 5 secondes.
let lastUnexpected = { text: '', at: 0 };
function unexpected(kind, failure) {
  const detail = failure?.stack || `${failure?.message || failure || t('error.unknown')}`;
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
function setDirty(viewName, dirty) {
  if (dirty) state.dirtyGuards.add(viewName);
  else state.dirtyGuards.delete(viewName);
  document
    .querySelectorAll('.nav-item')
    .forEach((item) => item.classList.toggle('has-changes', state.dirtyGuards.has(item.dataset.view)));
}

window.addEventListener('beforeunload', (event) => {
  if (state.dirtyGuards.size) {
    event.preventDefault();
    event.returnValue = '';
  }
});

async function navigate(name, params = {}) {
  if (current.name && state.dirtyGuards.has(current.name) && current.name !== name) {
    const ok = await confirmDialog({
      title: t('app.leave.title'),
      message: t('app.leave.message'),
      confirmLabel: t('app.leave.confirm'),
      danger: true,
    });
    if (!ok) return;
    setDirty(current.name, false);
  }
  current.unmount?.();
  viewHost.replaceChildren();
  viewHost.className = `view view--${name}`;
  const view = VIEWS[name];
  current = { name, unmount: null };
  current.unmount =
    view.module.mount(viewHost, params, {
      navigate,
      setDirty: (dirty) => setDirty(name, dirty),
    }) || null;
  const active = view.parent || name;
  document
    .querySelectorAll('.nav-item')
    .forEach((item) => item.classList.toggle('is-active', item.dataset.view === active));
}

function renderNav() {
  nav.replaceChildren(
    ...Object.entries(VIEWS)
      .filter(([, view]) => view.label)
      .map(([name, view]) =>
        h(
          'button',
          { type: 'button', class: 'nav-item', dataset: { view: name }, onClick: () => navigate(name) },
          uiIcon(view.icon, 18),
          h('span', {}, view.label),
          h('span', { class: 'nav-dot', title: t('app.unsavedChanges') }),
        ),
      ),
  );
}

/* -- Mises à jour ------------------------------------------------------ */
function renderUpdateBanner(status) {
  const visible = ['available', 'downloading', 'downloaded'].includes(status?.state);
  updateBanner.hidden = !visible;
  if (!visible) return;
  updateBanner.replaceChildren(
    ...[
      uiIcon('refresh', 16),
      h('span', {}, settingsView.describeUpdate(status)),
      status.state === 'downloaded'
        ? h(
            'button',
            { type: 'button', class: 'btn btn--primary btn--small', onClick: () => api.installUpdate() },
            t('update.restartAndInstall'),
          )
        : null,
    ].filter(Boolean),
  );
}

/* -- Thème de l'application ------------------------------------------ */
function applyAppTheme() {
  const theme = state.settings?.appTheme;
  if (theme === 'light' || theme === 'dark') document.documentElement.dataset.appTheme = theme;
  else delete document.documentElement.dataset.appTheme;
}

/* -- Langue ------------------------------------------------------------ */
// Nouvelle installation : choix de la langue au premier lancement, préselectionnée d'après Windows
// (langue actuelle). Tant qu'aucun choix n'est enregistré, la fenêtre revient au lancement suivant.
async function chooseLanguage() {
  const choice = await openDialog((close) =>
    h(
      'div',
      { class: 'dialog-body language-setup' },
      h('h2', {}, `${LANGUAGE_NAMES.en} · ${LANGUAGE_NAMES.fr}`),
      h('p', {}, t('language.setup.message', {}, 'en'), h('br'), t('language.setup.message', {}, 'fr')),
      h(
        'div',
        { class: 'choice-list' },
        LANGUAGES.map((lang) =>
          h(
            'button',
            {
              type: 'button',
              class: `choice${lang === getLanguage() ? ' is-suggested' : ''}`,
              autofocus: lang === getLanguage(),
              lang,
              onClick: () => close(lang),
            },
            h('strong', {}, LANGUAGE_NAMES[lang]),
            h('span', {}, t('language.setup.hint', {}, lang)),
          ),
        ),
      ),
    ),
  );
  await setAppLanguage(choice || getLanguage(), current.name && VIEWS[current.name]?.label ? current.name : 'library');
}

async function start() {
  document.documentElement.lang = getLanguage();
  nav.setAttribute('aria-label', t('nav.label'));
  try {
    await loadAll();
  } catch (error) {
    logEntry('error', 'loading', error?.stack || error);
    viewHost.replaceChildren(
      h(
        'div',
        { class: 'empty empty--large' },
        h('p', {}, t('app.loadFailed', { error: errorMessage(error) })),
        h(
          'p',
          { class: 'row row--wrap' },
          button(t('error.openLog'), { icon: 'doc', size: 'small', onClick: () => api.openLog() }),
          button(t('report.button'), { icon: 'help', size: 'small', onClick: () => reportProblemDialog() }),
        ),
      ),
    );
    return;
  }
  appContext.version = state.info.version;
  applyAppTheme();
  on('settings', applyAppTheme);
  document.getElementById('app-version').textContent = `v${state.info.version}`;
  renderNav();
  renderUpdateBanner(state.update);
  on('update', (status) => {
    renderUpdateBanner(status);
    if (status.state === 'downloaded') toast(t('update.downloadedToast', { version: status.version }));
  });
  const initial = new URLSearchParams(location.search).get('view');
  navigate(VIEWS[initial] ? initial : 'library');
  if (state.sync.notice === 'gist-retired') toast(t('app.gistRetired'), { duration: 9000 });
  if (!LANGUAGES.includes(state.settings.language)) await chooseLanguage();
  window.cvStudio = { navigate }; // utilisé par les captures d'écran automatiques
}

start();
