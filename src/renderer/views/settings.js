// Vue « Paramètres » : mises à jour, publication, synchronisation, raccourcis, fenêtre au lancement, apparence, données, aide.

import { h, button, uiIcon, toast, confirmDialog, debounce, errorMessage } from '../lib/dom.js';
import { state, api, on, saveSettings, saveBase, setAppLanguage } from '../lib/state.js';
import { createWindowFrame } from '../components/window-frame.js';
import { reportProblemDialog } from '../components/report-dialog.js';
import { normalizeCv } from '../../shared/cv/schema.js';
import { formatDate as formatDateIn, getLanguage, LANGUAGE_NAMES, LANGUAGES, t } from '../../shared/i18n.js';

const MIN = { width: 960, height: 640 };

export function describeUpdate(status) {
  switch (status?.state) {
    case 'checking':
      return t('update.status.checking');
    case 'available':
      return t('update.status.available', { version: status.version });
    case 'downloading':
      return t('update.status.downloading', { percent: status.percent ?? 0 });
    case 'downloaded':
      return t('update.status.downloaded', { version: status.version });
    case 'up-to-date':
      return t('update.status.upToDate');
    case 'unavailable':
      return status.message;
    case 'error':
      return t('update.status.error', { message: status.message });
    default:
      return t('update.status.idle');
  }
}

export function mount(container) {
  const settings = state.settings;
  const cleanups = [];

  /* -- Mises à jour --------------------------------------------------- */
  const updateStatus = h('p', { class: 'muted' }, describeUpdate(state.update));
  const installButton = button(t('update.restartAndInstall'), {
    icon: 'refresh',
    variant: 'primary',
    size: 'small',
    onClick: () => api.installUpdate(),
  });
  installButton.hidden = state.update.state !== 'downloaded';
  cleanups.push(
    on('update', (status) => {
      updateStatus.textContent = describeUpdate(status);
      installButton.hidden = status.state !== 'downloaded';
    }),
  );

  const autoUpdate = h('input', {
    type: 'checkbox',
    class: 'switch',
    checked: settings.autoUpdate,
    onChange: async (event) => {
      await saveSettings({ autoUpdate: event.target.checked });
      toast(event.target.checked ? t('update.autoOn') : t('update.autoOff'));
    },
  });

  const updatesCard = h(
    'section',
    { class: 'card' },
    h(
      'div',
      { class: 'card-head' },
      uiIcon('refresh', 20),
      h(
        'div',
        {},
        h('h2', {}, t('update.title')),
        h('p', { class: 'muted' }, t('update.installed', { version: state.info.version })),
      ),
    ),
    h('label', { class: 'field field--inline' }, autoUpdate, h('span', { class: 'field-label' }, t('update.auto'))),
    h('p', { class: 'field-hint' }, t('update.autoHint')),
    h(
      'div',
      { class: 'row' },
      button(t('update.checkNow'), { icon: 'search', size: 'small', onClick: () => api.checkForUpdates() }),
      installButton,
    ),
    updateStatus,
  );

  /* -- Fenêtre au lancement ------------------------------------------ */
  const windowSettings = settings.window;
  const frameHost = h('div', { class: 'frame-host' });
  const inputs = {};
  let frame = null;

  const persistBounds = debounce((bounds) => saveSettings({ window: { mode: 'custom', bounds } }), 250);

  function syncInputs(bounds) {
    for (const key of ['width', 'height', 'x', 'y']) {
      if (document.activeElement !== inputs[key]) inputs[key].value = bounds[key];
    }
  }

  const numberInput = (key, label) => {
    inputs[key] = h('input', {
      class: 'input input--number',
      type: 'number',
      step: 1,
      value: windowSettings.bounds[key],
      onInput: (event) => {
        const value = Number.parseInt(event.target.value, 10);
        if (!Number.isFinite(value) || !frame) return;
        const bounds = frame.setBounds({ [key]: value });
        persistBounds(bounds);
      },
      onBlur: () => frame && syncInputs(frame.getBounds()),
    });
    return h(
      'label',
      { class: 'field' },
      h('span', { class: 'field-label' }, label),
      h('div', { class: 'input-with-unit' }, inputs[key], h('span', { class: 'unit' }, 'px')),
    );
  };

  const customPanel = h(
    'div',
    { class: 'custom-window' },
    h('p', { class: 'muted' }, t('window.customHint')),
    frameHost,
    h(
      'div',
      { class: 'grid-4' },
      numberInput('width', t('window.width')),
      numberInput('height', t('window.height')),
      numberInput('x', t('window.x')),
      numberInput('y', t('window.y')),
    ),
    h(
      'div',
      { class: 'row' },
      button(t('window.useCurrent'), {
        icon: 'window',
        size: 'small',
        onClick: async () => {
          const bounds = await api.getWindowBounds();
          if (!bounds || !frame) return;
          const applied = frame.setBounds(bounds);
          syncInputs(applied);
          await saveSettings({ window: { mode: 'custom', bounds: applied } });
          toast(t('window.currentSaved'));
        },
      }),
    ),
  );

  const modeRadio = (value, label, description) =>
    h(
      'label',
      { class: 'radio-card' },
      h('input', {
        type: 'radio',
        name: 'window-mode',
        value,
        checked: windowSettings.mode === value,
        onChange: async () => {
          await saveSettings({ window: { mode: value } });
          customPanel.hidden = value !== 'custom';
          if (value === 'custom') ensureFrame();
        },
      }),
      h('span', {}, h('strong', {}, label), h('span', { class: 'muted' }, description)),
    );

  async function ensureFrame() {
    if (frame) return;
    const displays = await api.getDisplays();
    frame = createWindowFrame({
      displays,
      bounds: state.settings.window.bounds,
      min: MIN,
      onChange: syncInputs,
      onCommit: (bounds) => persistBounds(bounds),
    });
    frameHost.replaceChildren(frame.element);
    syncInputs(frame.getBounds());
    cleanups.push(() => frame.destroy());
  }

  customPanel.hidden = windowSettings.mode !== 'custom';
  if (windowSettings.mode === 'custom') ensureFrame();

  const windowCard = h(
    'section',
    { class: 'card' },
    h(
      'div',
      { class: 'card-head' },
      uiIcon('monitor', 20),
      h('div', {}, h('h2', {}, t('window.title')), h('p', { class: 'muted' }, t('window.subtitle'))),
    ),
    h(
      'div',
      { class: 'radio-group' },
      modeRadio('maximized', t('window.maximized'), t('window.maximizedHint')),
      modeRadio('custom', t('window.custom'), t('window.customDescription')),
    ),
    customPanel,
  );

  /* -- Publication sur GitHub ---------------------------------------- */
  const githubCard = createGithubCard(settings);

  /* -- Synchronisation entre postes ---------------------------------- */
  const syncCard = createSyncCard(cleanups);

  /* -- Raccourcis ----------------------------------------------------- */
  const shortcutsCard = createShortcutsCard(cleanups);

  /* -- Langue --------------------------------------------------------- */
  // Le choix est enregistré, puis la fenêtre se recharge sur cette page dans la nouvelle langue.
  const languageSelect = h(
    'select',
    {
      class: 'input input--setting',
      onChange: (event) => setAppLanguage(event.target.value, 'settings'),
    },
    LANGUAGES.map((lang) => h('option', { value: lang, lang, selected: getLanguage() === lang }, LANGUAGE_NAMES[lang])),
  );
  const languageCard = h(
    'section',
    { class: 'card' },
    h(
      'div',
      { class: 'card-head' },
      uiIcon('globe', 20),
      h('div', {}, h('h2', {}, t('language.title')), h('p', { class: 'muted' }, t('language.subtitle'))),
    ),
    h('label', { class: 'field' }, h('span', { class: 'field-label' }, t('language.label')), languageSelect),
  );

  /* -- Apparence ------------------------------------------------------ */
  const themeSelect = h(
    'select',
    {
      class: 'input input--setting',
      onChange: async (event) => {
        await saveSettings({ appTheme: event.target.value });
      },
    },
    [
      ['system', t('appearance.system')],
      ['light', t('appearance.light')],
      ['dark', t('appearance.dark')],
    ].map(([value, label]) => h('option', { value, selected: settings.appTheme === value }, label)),
  );

  const appearanceCard = h(
    'section',
    { class: 'card' },
    h(
      'div',
      { class: 'card-head' },
      uiIcon('sun', 20),
      h('div', {}, h('h2', {}, t('appearance.title')), h('p', { class: 'muted' }, t('appearance.subtitle'))),
    ),
    h('label', { class: 'field' }, h('span', { class: 'field-label' }, t('appearance.theme')), themeSelect),
  );

  /* -- Données -------------------------------------------------------- */
  const dataDirLine = h('p', { class: 'muted' });
  const renderDataDir = (sync) => {
    dataDirLine.textContent =
      sync?.mode === 'folder' && sync.folder && sync.state !== 'error' ? sync.folder : state.info.dataDir;
  };
  renderDataDir(state.sync);
  cleanups.push(on('sync', renderDataDir));
  const dataCard = h(
    'section',
    { class: 'card' },
    h('div', { class: 'card-head' }, uiIcon('folder', 20), h('div', {}, h('h2', {}, t('data.title')), dataDirLine)),
    h('p', { class: 'muted' }, t('data.hint')),
    h(
      'div',
      { class: 'row row--wrap' },
      button(t('data.openFolder'), { icon: 'folder', size: 'small', onClick: () => api.openDataFolder() }),
      button(t('data.export'), {
        icon: 'download',
        size: 'small',
        onClick: async () => {
          const result = await api.exportBaseJson(state.base, 'cv-reference');
          if (!result.canceled) toast(t('data.exported', { path: result.filePath }));
        },
      }),
      button(t('data.import'), { icon: 'upload', size: 'small', onClick: importBase }),
      button(t('data.restore'), {
        icon: 'refresh',
        size: 'small',
        variant: 'ghost-danger',
        onClick: restoreBundled,
      }),
    ),
  );

  /* -- Aide : journal et signalement --------------------------------- */
  const logPathLine = h('p', { class: 'muted' });
  api
    .getLogPath()
    .then((file) => {
      logPathLine.textContent = file;
    })
    .catch(() => {});
  const helpCard = h(
    'section',
    { class: 'card' },
    h('div', { class: 'card-head' }, uiIcon('help', 20), h('div', {}, h('h2', {}, t('help.title')), logPathLine)),
    h('p', { class: 'muted' }, t('help.hint')),
    h(
      'div',
      { class: 'row row--wrap' },
      button(t('error.openLog'), { icon: 'doc', size: 'small', onClick: () => api.openLog() }),
      button(t('help.openLogFolder'), { icon: 'folder', size: 'small', onClick: () => api.openLogFolder() }),
      button(t('report.button'), { icon: 'help', size: 'small', onClick: () => reportProblemDialog() }),
    ),
  );

  async function importBase() {
    if (state.dirtyGuards.size) {
      toast(t('data.saveFirst'), { type: 'error' });
      return;
    }
    const result = await api.importBaseJson();
    if (result.canceled) return;
    if (!result.data?.zones || !result.data?.hero) {
      toast(t('data.invalidFile'), { type: 'error' });
      return;
    }
    const ok = await confirmDialog({
      title: t('data.importConfirm.title'),
      message: t('data.importConfirm.message'),
      confirmLabel: t('form.replace'),
      danger: true,
    });
    if (!ok) return;
    await saveBase(normalizeCv(result.data));
    toast(t('data.imported'));
  }

  async function restoreBundled() {
    if (state.dirtyGuards.size) {
      toast(t('data.saveFirst'), { type: 'error' });
      return;
    }
    const ok = await confirmDialog({
      title: t('data.restoreConfirm.title'),
      message: t('data.restoreConfirm.message'),
      confirmLabel: t('data.restoreConfirm.confirm'),
      danger: true,
    });
    if (!ok) return;
    await saveBase(normalizeCv(await api.getBundledBase()));
    toast(t('data.restored'));
  }

  container.append(
    h(
      'header',
      { class: 'view-header' },
      h('div', {}, h('h1', {}, t('nav.settings')), h('p', { class: 'muted' }, t('settings.subtitle'))),
    ),
    h(
      'div',
      { class: 'settings' },
      updatesCard,
      syncCard,
      githubCard,
      shortcutsCard,
      windowCard,
      languageCard,
      appearanceCard,
      dataCard,
      helpCard,
    ),
  );

  return () => cleanups.forEach((fn) => fn());
}

/** Carte « Publication sur GitHub » : dépôt cible et connexion (jeton ou GitHub CLI). */
function createGithubCard(settings) {
  const statusLine = h('div', { class: 'github-status muted' }, t('github.checking'));
  const tokenActions = h('div', { class: 'row row--wrap' });
  let current = null;

  const repoInput = h('input', {
    class: 'input',
    type: 'text',
    value: settings.github?.repo || '',
    placeholder: t('github.repoPlaceholder'),
    spellcheck: false,
    onChange: async (event) => {
      const value = event.target.value.trim();
      if (
        value &&
        !/^[A-Za-z0-9-]+\/[A-Za-z0-9._-]+$/.test(value.replace(/^https?:\/\/github\.com\//i, '').replace(/\.git$/i, ''))
      ) {
        toast(t('github.invalidRepo'), { type: 'error' });
        return;
      }
      await saveSettings({ github: { repo: value } });
      toast(value ? t('github.repoSet', { repo: value }) : t('github.repoDefault'));
      refresh();
    },
  });

  const tokenInput = h('input', {
    class: 'input',
    type: 'password',
    placeholder: 'github_pat_…',
    autocomplete: 'off',
    spellcheck: false,
  });

  async function saveToken() {
    const value = tokenInput.value.trim();
    if (!value) {
      toast(t('github.pasteToken'), { type: 'error' });
      return;
    }
    tokenInput.value = '';
    render(await api.github.saveToken(value));
    toast(t('github.tokenSaved'));
  }

  async function removeToken() {
    const ok = await confirmDialog({
      title: t('github.deleteToken.title'),
      message: t('github.deleteToken.message'),
      confirmLabel: t('common.delete'),
      danger: true,
    });
    if (!ok) return;
    render(await api.github.saveToken(''));
    toast(t('github.tokenDeleted'));
  }

  function render(status) {
    current = status;
    repoInput.placeholder = status.defaultRepo
      ? t('github.defaultRepo', { repo: status.defaultRepo })
      : t('github.repoPlaceholder');
    const source = status.source === 'gh' ? 'GitHub CLI' : status.source === 'token' ? t('github.savedToken') : null;
    statusLine.className = `github-status ${status.connected && status.canPush ? 'is-ok' : 'is-error'}`;
    statusLine.replaceChildren(
      uiIcon(status.connected && status.canPush ? 'check' : 'x', 16),
      h(
        'span',
        {},
        status.connected && status.canPush
          ? t('github.connected', { repo: status.repo, login: status.login, source })
          : t('github.cannotPublish', { error: status.error }),
      ),
    );
    tokenActions.replaceChildren(
      ...[
        button(t('github.saveToken'), { icon: 'save', size: 'small', variant: 'primary', onClick: saveToken }),
        status.hasToken
          ? button(t('github.deleteToken.button'), {
              icon: 'trash',
              size: 'small',
              variant: 'ghost-danger',
              onClick: removeToken,
            })
          : null,
        button(t('github.test'), { icon: 'refresh', size: 'small', onClick: refresh }),
      ].filter(Boolean),
    );
  }

  async function refresh() {
    statusLine.className = 'github-status muted';
    statusLine.textContent = t('github.checking');
    try {
      render(await api.github.status());
    } catch (error) {
      render({ ...(current || {}), connected: false, error: errorMessage(error) });
    }
  }

  refresh();

  return h(
    'section',
    { class: 'card' },
    h(
      'div',
      { class: 'card-head' },
      uiIcon('upload', 20),
      h('div', {}, h('h2', {}, t('github.title')), h('p', { class: 'muted' }, t('github.subtitle'))),
    ),
    h('label', { class: 'field' }, h('span', { class: 'field-label' }, t('github.repo')), repoInput),
    h('p', { class: 'field-hint' }, t('github.repoHint')),
    h('label', { class: 'field' }, h('span', { class: 'field-label' }, t('github.token')), tokenInput),
    h(
      'p',
      { class: 'field-hint' },
      t('github.tokenHint'),
      ' ',
      h(
        'a',
        { href: 'https://github.com/settings/personal-access-tokens/new', target: '_blank', rel: 'noopener' },
        t('github.createToken'),
      ),
      t('github.tokenHintEnd'),
    ),
    tokenActions,
    statusLine,
  );
}

/* ------------------------------------------------------------------ */
/* Synchronisation                                                    */
/* ------------------------------------------------------------------ */

/** Phrase d'état de la synchronisation et sa tonalité. */
export function describeSync(sync) {
  const time = sync?.lastSync ? formatDateIn(sync.lastSync, { hour: '2-digit', minute: '2-digit' }) : null;
  if (sync?.state === 'error') return { tone: 'error', text: t('sync.status.error', { error: sync.error }) };
  if (sync?.mode === 'cloud') {
    if (sync.state === 'syncing') return { tone: 'muted', text: t('sync.status.syncing') };
    const account = t('sync.account', { provider: PROVIDER_NAMES[sync.provider] || '', login: sync.login || '' })
      .replace(/\s+/g, ' ')
      .trim();
    return {
      tone: 'ok',
      text: time ? t('sync.status.syncedAt', { account, time }) : t('sync.status.active', { account }),
    };
  }
  if (sync?.mode === 'folder') return { tone: 'ok', text: t('sync.status.folder', { folder: sync.folder }) };
  return { tone: 'muted', text: t('sync.status.off') };
}

const PROVIDER_NAMES = { github: 'GitHub', google: 'Google' };

/** Carte « Synchronisation » : aucune, compte GitHub ou Google, ou dossier synchronisé. */
function createSyncCard(cleanups) {
  const statusLine = h('div', { class: 'github-status' });
  const body = h('div', { class: 'sync-body' });
  let pendingMode = null; // « cloud » choisi mais pas encore connecté (choix du compte)
  let chooseAccount = false; // « Changer de compte » : le fournisseur propose de choisir le compte
  let busy = false;
  let signingIn = null; // fournisseur dont la page de connexion est ouverte dans le navigateur
  let providers; // fournisseurs proposés par le service : undefined (pas encore lus), null (injoignable)
  let account; // compte du service (identités) : undefined (pas encore lu), null (illisible)
  let loadingAccount = false;
  let linking = null; // fournisseur en cours d'ajout au compte (page ouverte dans le navigateur)

  const radios = {};
  const modeRadio = (value, label, description) => {
    radios[value] = h('input', { type: 'radio', name: 'sync-mode', value, onChange: () => choose(value) });
    return h(
      'label',
      { class: 'radio-card' },
      radios[value],
      h('span', {}, h('strong', {}, label), h('span', { class: 'muted' }, description)),
    );
  };

  async function guarded(task) {
    if (busy) return;
    if (state.dirtyGuards.size) {
      toast(t('data.saveFirst'), { type: 'error' });
      render();
      return;
    }
    busy = true;
    try {
      await task();
    } catch (error) {
      toast(t('sync.errorToast', { error: errorMessage(error) }), { type: 'error', duration: 7000, error });
    } finally {
      busy = false;
      render();
    }
  }

  async function choose(mode) {
    const current = state.sync.mode;
    if (mode === current) {
      pendingMode = null;
      render();
      return;
    }
    if (mode === 'cloud' || mode === 'cloud-change') {
      pendingMode = 'cloud';
      chooseAccount = mode === 'cloud-change';
      render();
      return;
    }
    pendingMode = null;
    if (mode === 'folder' || mode === 'folder-change') {
      // « Changer de dossier » repasse par le même choix.
      await guarded(async () => {
        const result = await api.sync.chooseFolder();
        if (result.canceled) return;
        state.sync = result.status;
        toast(result.adopted ? t('sync.folderAdopted') : t('sync.folderCopied'));
      });
      return;
    }
    const ok = await confirmDialog({
      title: t('sync.disable.title'),
      message: current === 'folder' ? t('sync.disable.folderMessage') : t('sync.disable.cloudMessage'),
      confirmLabel: t('sync.disable.confirm'),
      danger: true,
    });
    if (!ok) {
      render();
      return;
    }
    await guarded(async () => {
      state.sync = await api.sync.disable();
      account = undefined;
      toast(t('sync.disabled'));
    });
  }

  let loadingProviders = false;
  async function loadProviders() {
    if (loadingProviders) return;
    loadingProviders = true;
    providers = await api.sync.providers().catch(() => null);
    loadingProviders = false;
    render();
  }

  async function connect(provider) {
    await guarded(async () => {
      signingIn = provider;
      render();
      try {
        state.sync = await api.sync.enableCloud(provider, { choose: chooseAccount });
      } catch (error) {
        if (/connexion annulée/.test(errorMessage(error))) return;
        throw error;
      } finally {
        signingIn = null;
      }
      pendingMode = null;
      chooseAccount = false;
      account = undefined;
      if (state.sync.state === 'error')
        toast(t('sync.errorToast', { error: state.sync.error }), {
          type: 'error',
          duration: 7000,
          error: state.sync.error,
        });
      else toast(t('sync.connected', { provider: PROVIDER_NAMES[provider], login: state.sync.login || '' }).trim());
    });
  }

  async function loadAccount() {
    if (loadingAccount) return;
    loadingAccount = true;
    account = await api.sync.account().catch(() => null);
    loadingAccount = false;
    render();
  }

  async function link(provider) {
    await guarded(async () => {
      linking = provider;
      render();
      try {
        account = await api.sync.link(provider);
      } catch (error) {
        if (/connexion annulée/.test(errorMessage(error))) return;
        throw error;
      } finally {
        linking = null;
      }
      toast(t('sync.linked', { provider: PROVIDER_NAMES[provider] }));
    });
  }

  async function unlink(identity) {
    const ok = await confirmDialog({
      title: t('sync.unlink.title', { provider: PROVIDER_NAMES[identity.provider] || '' }).replace(
        /\s+\?/,
        t('sync.questionMark'),
      ),
      message: t('sync.unlink.message', { name: identity.name }),
      confirmLabel: t('form.remove'),
      danger: true,
    });
    if (!ok) return;
    await guarded(async () => {
      account = await api.sync.unlink(identity.id);
      toast(t('sync.unlinked', { provider: PROVIDER_NAMES[identity.provider] || '' }).replace(/\s+/g, ' '));
    });
  }

  /** Comptes GitHub et Google qui mènent au compte de synchronisation, et ajout d'un autre. */
  function identitiesBlock(sync) {
    if (account === undefined) loadAccount();
    if (providers === undefined) loadProviders();
    if (!account) return null;
    const identities = account.identities || [];
    const missing = (providers || []).filter((provider) => !identities.some((i) => i.provider === provider));
    const rows = identities.map((identity) => {
      const here = identity.provider === sync.provider && identity.name === sync.login;
      return h(
        'div',
        { class: 'identity-row' },
        uiIcon('user', 16),
        h(
          'span',
          { class: 'identity-name' },
          h('strong', {}, PROVIDER_NAMES[identity.provider] || identity.provider),
          ` ${identity.name}`,
          here ? h('span', { class: 'muted' }, ` · ${t('sync.usedHere')}`) : null,
        ),
        identities.length > 1
          ? button(t('form.remove'), { icon: 'trash', size: 'small', onClick: () => unlink(identity) })
          : null,
      );
    });
    const parts = [
      h('strong', {}, t('sync.identities.title')),
      h('p', { class: 'field-hint' }, identities.length > 1 ? t('sync.identities.several') : t('sync.identities.one')),
      ...rows,
    ];
    if (linking)
      parts.push(
        h('p', { class: 'field-hint' }, t('sync.linkPageOpen', { provider: PROVIDER_NAMES[linking] })),
        h(
          'div',
          { class: 'row row--wrap' },
          button(t('common.cancel'), { size: 'small', onClick: () => api.sync.cancelSignIn() }),
        ),
      );
    else if (missing.length)
      parts.push(
        h(
          'div',
          { class: 'row row--wrap' },
          ...missing.map((provider) =>
            button(t('sync.addAccount', { provider: PROVIDER_NAMES[provider] }), {
              icon: 'plus',
              size: 'small',
              onClick: () => link(provider),
            }),
          ),
        ),
      );
    return h('div', { class: 'sync-form' }, ...parts);
  }

  function cloudForm() {
    if (providers === undefined) loadProviders();
    const parts = [];
    if (signingIn) {
      parts.push(
        h('p', { class: 'field-hint' }, t('sync.signInPageOpen', { provider: PROVIDER_NAMES[signingIn] })),
        h(
          'div',
          { class: 'row row--wrap' },
          button(t('sync.cancelSignIn'), { size: 'small', onClick: () => api.sync.cancelSignIn() }),
        ),
      );
    } else {
      const offered = providers || [];
      parts.push(
        h('p', { class: 'field-hint' }, t('sync.cloudHint1'), ' ', t('sync.cloudHint2')),
        providers === undefined
          ? h('p', { class: 'muted' }, t('sync.findingService'))
          : providers === null
            ? h('p', { class: 'muted' }, t('sync.serviceUnreachable'))
            : !offered.length
              ? h('p', { class: 'muted' }, t('sync.serviceNotOpen'))
              : null,
        h(
          'div',
          { class: 'row row--wrap' },
          ...offered.map((provider) =>
            button(t('sync.signInWith', { provider: PROVIDER_NAMES[provider] }), {
              icon: 'user',
              size: 'small',
              variant: 'primary',
              onClick: () => connect(provider),
            }),
          ),
          providers === null
            ? button(t('common.retry'), {
                icon: 'refresh',
                size: 'small',
                onClick: () => {
                  providers = undefined;
                  render();
                },
              })
            : null,
          button(t('common.cancel'), {
            size: 'small',
            onClick: () => {
              pendingMode = null;
              chooseAccount = false;
              render();
            },
          }),
        ),
      );
    }
    return h('div', { class: 'sync-form' }, ...parts.filter(Boolean));
  }

  function render() {
    const sync = state.sync;
    const shown = pendingMode || sync.mode || 'off';
    Object.entries(radios).forEach(([value, input]) => {
      input.checked = value === shown;
    });
    const { tone, text } = describeSync(sync);
    statusLine.className = `github-status ${tone === 'ok' ? 'is-ok' : tone === 'error' ? 'is-error' : 'muted'}`;
    statusLine.replaceChildren(
      tone === 'ok' ? uiIcon('check', 16) : tone === 'error' ? uiIcon('x', 16) : uiIcon('cloud', 16),
      h('span', {}, text),
    );
    const parts = [];
    if (sync.notice === 'gist-retired') parts.push(gistRetiredNotice());
    if (pendingMode === 'cloud') parts.push(cloudForm());
    else if (sync.mode === 'cloud') {
      parts.push(
        h(
          'div',
          { class: 'row row--wrap' },
          sync.errorCode === 'signin'
            ? button(t('sync.signInAgainWith', { provider: PROVIDER_NAMES[sync.provider] || t('sync.theAccount') }), {
                icon: 'user',
                size: 'small',
                variant: 'primary',
                onClick: () => {
                  pendingMode = 'cloud';
                  chooseAccount = false;
                  connect(sync.provider);
                },
              })
            : button(t('sync.now'), {
                icon: 'refresh',
                size: 'small',
                disabled: sync.state === 'syncing',
                onClick: () =>
                  guarded(async () => {
                    state.sync = await api.sync.now();
                  }),
              }),
          button(t('sync.changeAccount'), { icon: 'user', size: 'small', onClick: () => choose('cloud-change') }),
        ),
      );
      if (sync.errorCode !== 'signin') parts.push(identitiesBlock(sync));
    } else if (sync.mode === 'folder') {
      parts.push(
        h(
          'div',
          { class: 'row row--wrap' },
          button(t('sync.changeFolder'), { icon: 'folder', size: 'small', onClick: () => choose('folder-change') }),
          button(t('data.openFolder'), { icon: 'external', size: 'small', onClick: () => api.openDataFolder() }),
        ),
      );
    }
    body.replaceChildren(...parts.filter(Boolean));
  }

  /** Message pour les postes qui utilisaient le mode Gist, retiré en 0.7.0. */
  function gistRetiredNotice() {
    return h(
      'div',
      { class: 'callout callout--warning' },
      uiIcon('cloud', 20),
      h('div', {}, h('strong', {}, t('sync.gist.title')), h('p', {}, t('sync.gist.message'))),
      button(t('sync.gist.dismiss'), {
        size: 'small',
        onClick: async () => {
          state.sync = await api.sync.dismissNotice();
          render();
        },
      }),
    );
  }

  cleanups.push(on('sync', () => render()));
  const card = h(
    'section',
    { class: 'card' },
    h(
      'div',
      { class: 'card-head' },
      uiIcon('cloud', 20),
      h('div', {}, h('h2', {}, t('sync.title')), h('p', { class: 'muted' }, t('sync.subtitle'))),
    ),
    h(
      'div',
      { class: 'radio-group radio-group--3' },
      modeRadio('cloud', t('sync.mode.cloud'), t('sync.mode.cloudHint')),
      modeRadio('folder', t('sync.mode.folder'), t('sync.mode.folderHint')),
      modeRadio('off', t('sync.mode.off'), t('sync.mode.offHint')),
    ),
    body,
    statusLine,
  );
  render();
  return card;
}

/* ------------------------------------------------------------------ */
/* Raccourcis                                                         */
/* ------------------------------------------------------------------ */

const SHORTCUT_PLACES = {
  desktop: { icon: 'monitor', where: t('shortcut.onDesktop') },
  startMenu: { icon: 'menu', where: t('shortcut.inStartMenu') },
};

/** Phrase d'état d'un emplacement et sa tonalité (ok, warning ou neutre). */
export function describeShortcut(location) {
  const name = t('common.quoted', { text: location.name || 'CV Studio.lnk' });
  const target = location.currentTarget ? ` (${location.currentTarget})` : '';
  switch (location.status) {
    case 'ok':
      return { tone: 'ok', text: t('shortcut.status.ok', { name }) };
    case 'other-name':
      return { tone: 'ok', text: t('shortcut.status.otherName', { name }) };
    case 'outdated':
      return {
        tone: 'warning',
        text: t('shortcut.status.outdated', { name, target }),
      };
    case 'broken':
      return { tone: 'warning', text: t('shortcut.status.broken', { name, target }) };
    case 'foreign':
      return {
        tone: 'warning',
        text: location.currentTarget
          ? t('shortcut.status.foreign', { name, target })
          : t('shortcut.status.unreadable', { name }),
      };
    default:
      return { tone: 'muted', text: t('shortcut.status.none') };
  }
}

/** Message affiché après une création, une réparation ou un remplacement. */
export function describeShortcutResult(result, label) {
  const where = SHORTCUT_PLACES[result.location?.id]?.where || label;
  switch (result.outcome) {
    case 'created':
      return { type: 'info', text: t('shortcut.result.created', { where }) };
    case 'repaired':
      return {
        type: 'info',
        text: t('shortcut.result.repaired', { where }),
      };
    case 'replaced':
      return {
        type: 'info',
        text: t('shortcut.result.replaced', { where }),
      };
    case 'already':
      return {
        type: 'info',
        text: t('shortcut.result.already', { where, name: result.location.name }),
      };
    case 'removed':
      return { type: 'info', text: t('shortcut.result.removed', { where }) };
    case 'missing':
      return { type: 'info', text: t('shortcut.result.missing', { where }) };
    default:
      return { type: 'error', text: t('shortcut.result.failed', { where }) };
  }
}

/** Carte « Raccourcis » : création, réparation et suppression des raccourcis Windows. */
function createShortcutsCard(cleanups) {
  const list = h('div', { class: 'shortcut-list' }, h('p', { class: 'muted' }, t('shortcut.searching')));
  const footer = h('p', { class: 'field-hint' });
  const rows = new Map();
  let busy = false;

  function renderRow(location) {
    const place = SHORTCUT_PLACES[location.id] || { icon: 'shortcut' };
    const { tone, text } = describeShortcut(location);
    const actions = [];
    if (location.action === 'create')
      actions.push(
        button(t('shortcut.create'), {
          icon: 'plus',
          size: 'small',
          variant: 'primary',
          onClick: () => run(location, 'create'),
        }),
      );
    if (location.action === 'repair')
      actions.push(
        button(t('shortcut.repair'), {
          icon: 'refresh',
          size: 'small',
          variant: 'primary',
          onClick: () => run(location, 'create'),
        }),
      );
    if (location.action === 'replace')
      actions.push(
        button(t('shortcut.replace'), { icon: 'refresh', size: 'small', onClick: () => run(location, 'create') }),
      );
    if (location.file)
      actions.push(
        button('', {
          icon: 'folder',
          size: 'small',
          variant: 'ghost',
          title: t('shortcut.reveal'),
          onClick: () => api.shortcuts.reveal(location.id),
        }),
      );
    if (location.removable)
      actions.push(
        button('', {
          icon: 'trash',
          size: 'small',
          variant: 'ghost-danger',
          title: t('shortcut.delete'),
          onClick: () => run(location, 'remove'),
        }),
      );

    const others = location.others?.length
      ? h(
          'span',
          { class: 'shortcut-extra muted' },
          t('shortcut.others', {
            count: location.others.length,
            names: location.others.map((name) => t('common.quoted', { text: name })).join(', '),
          }),
        )
      : null;

    const row = h(
      'div',
      { class: `shortcut-row is-${tone}` },
      uiIcon(place.icon, 18),
      h(
        'div',
        { class: 'shortcut-text' },
        h('strong', {}, location.label),
        h('span', { class: 'shortcut-state' }, tone === 'ok' ? uiIcon('check', 14) : null, h('span', {}, text)),
        others,
        h('span', { class: 'shortcut-dir muted', title: location.dir }, location.dir),
      ),
      h('div', { class: 'row' }, actions),
    );
    const previous = rows.get(location.id);
    if (previous?.isConnected) previous.replaceWith(row);
    else list.append(row);
    rows.set(location.id, row);
  }

  async function run(location, kind) {
    if (busy) return;
    busy = true;
    try {
      let result;
      if (kind === 'remove') {
        const ok = await confirmDialog({
          title: t('shortcut.deleteConfirm.title'),
          message: t('shortcut.deleteConfirm.message', { name: location.name, label: location.label }),
          confirmLabel: t('common.delete'),
          danger: true,
        });
        if (!ok) return;
        result = await api.shortcuts.remove(location.id);
      } else {
        result = await api.shortcuts.create(location.id);
        if (result.outcome === 'conflict') {
          renderRow(result.location);
          const ok = await confirmDialog({
            title: t('shortcut.replaceConfirm.title'),
            message: `${describeShortcut(result.location).text} ${t('shortcut.replaceConfirm.message')}`,
            confirmLabel: t('form.replace'),
            danger: true,
          });
          if (!ok) {
            toast(t('shortcut.kept'));
            return;
          }
          result = await api.shortcuts.create(location.id, { confirmReplace: true });
        }
      }
      renderRow(result.location);
      const message = describeShortcutResult(result, location.label);
      toast(message.text, { type: message.type, duration: 5000 });
    } catch (error) {
      toast(t('shortcut.failed', { error: errorMessage(error) }), { type: 'error', duration: 6000, error });
      refresh();
    } finally {
      busy = false;
    }
  }

  async function refresh() {
    try {
      const status = await api.shortcuts.status();
      if (!status.supported) {
        list.replaceChildren(h('p', { class: 'muted' }, t('shortcut.windowsOnly')));
        return;
      }
      if (!rows.size) list.replaceChildren();
      status.locations.forEach(renderRow);
      footer.textContent = status.packaged ? t('shortcut.footerInstalled') : t('shortcut.footerDev');
    } catch (error) {
      list.replaceChildren(h('p', { class: 'form-error' }, t('shortcut.readFailed', { error: errorMessage(error) })));
    }
  }

  // Un raccourci supprimé ou déplacé depuis l'Explorateur est pris en compte au retour dans l'application.
  const onFocus = () => {
    if (!busy) refresh();
  };
  window.addEventListener('focus', onFocus);
  cleanups.push(() => window.removeEventListener('focus', onFocus));
  refresh();

  return h(
    'section',
    { class: 'card' },
    h(
      'div',
      { class: 'card-head' },
      uiIcon('shortcut', 20),
      h('div', {}, h('h2', {}, t('shortcut.title')), h('p', { class: 'muted' }, t('shortcut.subtitle'))),
    ),
    list,
    h(
      'div',
      { class: 'row row--wrap' },
      button(t('library.releases.refresh'), { icon: 'refresh', size: 'small', onClick: refresh }),
    ),
    footer,
  );
}
