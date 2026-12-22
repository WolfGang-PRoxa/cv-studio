// Coque de l'application : barre latérale, bandeau de mise à jour, vue affichée.

import { useCallback, useEffect, useRef, useState, type ComponentType } from 'react';

import { getLanguage, LANGUAGE_NAMES, LANGUAGES, t, type Language } from '../shared/i18n';
import type { AppShortcut } from '../shared/keys';
import iconUrl from './assets/icon.png';
import { reportProblemDialog } from './components/ReportDialog';
import { whatsNewDialog } from './components/WhatsNewDialog';
import { api, loadAll, on, setAppLanguage, setDirty, state, useAppState } from './lib/state';
import { describeUpdate } from './lib/update';
import { Button } from './ui/Button';
import { confirmDialog, openDialog } from './ui/dialog';
import { appContext, errorMessage, logEntry } from './ui/errors';
import { Icon } from './ui/Icon';
import type { UiIconName } from './ui/icons';
import { toast } from './ui/toast';
import { Editor } from './views/Editor';
import { Generator } from './views/Generator';
import { Library } from './views/Library';
import { Settings } from './views/Settings';

export type ViewName = 'library' | 'editor' | 'settings' | 'generator';
export type ViewParams = Record<string, unknown>;
export type Navigate = (view: ViewName, params?: ViewParams) => Promise<void>;

/** Ce que chaque vue reçoit de la coque. */
export interface ViewProps {
  params: ViewParams;
  navigate: Navigate;
  setDirty: (dirty: boolean) => void;
}

interface ViewDef {
  /** Entrée de la barre latérale (absente : vue ouverte depuis une autre). */
  nav?: { label: string; icon: UiIconName };
  /** Entrée de la barre latérale mise en valeur pendant cette vue. */
  parent?: ViewName;
  component: ComponentType<ViewProps>;
}

const VIEWS: Record<ViewName, ViewDef> = {
  library: { nav: { label: t('nav.library'), icon: 'files' }, component: Library },
  editor: { nav: { label: t('nav.editor'), icon: 'edit' }, component: Editor },
  settings: { nav: { label: t('nav.settings'), icon: 'settings' }, component: Settings },
  generator: { parent: 'library', component: Generator },
};

const isView = (name: unknown): name is ViewName => typeof name === 'string' && name in VIEWS;

interface CurrentView {
  name: ViewName;
  params: ViewParams;
  /** Change à chaque navigation : la vue repart de zéro, même si c'est la même. */
  key: number;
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
function chooseLanguage(): Promise<Language | null> {
  return openDialog<Language>((close) => (
    <div className="dialog-body language-setup">
      <h2>{`${LANGUAGE_NAMES.en} · ${LANGUAGE_NAMES.fr}`}</h2>
      <p>
        {t('language.setup.message', {}, 'en')}
        <br />
        {t('language.setup.message', {}, 'fr')}
      </p>
      <div className="choice-list">
        {LANGUAGES.map((lang) => (
          <button
            key={lang}
            type="button"
            className={`choice${lang === getLanguage() ? ' is-suggested' : ''}`}
            data-autofocus={lang === getLanguage() ? '' : undefined}
            lang={lang}
            onClick={() => close(lang)}
          >
            <strong>{LANGUAGE_NAMES[lang]}</strong>
            <span>{t('language.setup.hint', {}, lang)}</span>
          </button>
        ))}
      </div>
    </div>
  ));
}

/* -- Vues -------------------------------------------------------------- */

function UpdateBanner() {
  const status = useAppState((s) => s.update, ['update']);
  const settings = useAppState((s) => s.settings, ['settings']);
  const visible = ['available', 'downloading', 'downloaded'].includes(status?.state);
  return (
    <div id="update-banner" className="update-banner" role="status" hidden={!visible}>
      {visible ? (
        <>
          <Icon name="refresh" size={16} />
          <span>{describeUpdate(status, settings.updates)}</span>
          {status.state === 'available' && status.manual ? (
            <button type="button" className="btn btn--primary btn--small" onClick={() => api.downloadUpdate()}>
              {t('update.download')}
            </button>
          ) : null}
          {status.state === 'downloaded' ? (
            <button type="button" className="btn btn--primary btn--small" onClick={() => api.installUpdate()}>
              {t('update.restartAndInstall')}
            </button>
          ) : null}
        </>
      ) : null}
    </div>
  );
}

/** Soutenir le développeur : absent tant que son état n'est pas lu, ou si le propriétaire l'a masqué. */
function SupportButton() {
  const support = useAppState((s) => s.support, ['support']);
  if (!support || support.hidden) return null;
  return (
    <button
      type="button"
      className="nav-item nav-item--support"
      title={t('support.tooltip')}
      onClick={() => api.support.open()}
    >
      <Icon name="coffee" size={18} />
      <span>{t('support.button')}</span>
    </button>
  );
}

function LoadError({ error }: { error: unknown }) {
  return (
    <div id="view" className="view">
      <div className="empty empty--large">
        <p>{t('app.loadFailed', { error: errorMessage(error) })}</p>
        <p className="row row--wrap">
          <Button icon="doc" size="small" onClick={() => api.openLog()}>
            {t('error.openLog')}
          </Button>
          <Button icon="help" size="small" onClick={() => reportProblemDialog()}>
            {t('report.button')}
          </Button>
        </p>
      </div>
    </div>
  );
}

export function App() {
  const [phase, setPhase] = useState<{ step: 'loading' | 'ready' | 'failed'; error?: unknown }>({ step: 'loading' });
  const [current, setCurrent] = useState<CurrentView | null>(null);
  const currentRef = useRef<CurrentView | null>(null);
  /** Vue quittée pour une autre : Ctrl + virgule (ou F1) y revient depuis les paramètres. */
  const previousRef = useRef<CurrentView | null>(null);
  const dirty = useAppState((s) => s.dirtyGuards, ['dirty']);

  const navigate = useCallback<Navigate>(async (name, params = {}) => {
    const from = currentRef.current;
    if (from && state.dirtyGuards.has(from.name) && from.name !== name) {
      const ok = await confirmDialog({
        title: t('app.leave.title'),
        message: t('app.leave.message'),
        confirmLabel: t('app.leave.confirm'),
        danger: true,
      });
      if (!ok) return;
      setDirty(from.name, false);
    }
    const next = { name, params, key: (from?.key ?? 0) + 1 };
    if (from && from.name !== name) previousRef.current = from;
    currentRef.current = next;
    setCurrent(next);
  }, []);

  /**
   * Raccourcis de toute la fenêtre, reconnus par le processus principal. Rien derrière une fenêtre de
   * dialogue, qui garde la main. Ctrl + virgule ouvre les paramètres ou revient à la vue d'avant ; F1 les
   * ouvre sur la carte Aide, et revient de même s'ils ont été ouverts par F1.
   */
  const runShortcut = useCallback(
    async (shortcut: AppShortcut) => {
      if (document.querySelector('dialog[open]')) return;
      if (shortcut === 'close') {
        await api.closeWindow();
        return;
      }
      const from = currentRef.current;
      const back = from?.name === 'settings' && (shortcut === 'settings' || from.params.section === 'help');
      if (back) {
        const previous = previousRef.current;
        await navigate(previous?.name ?? 'library', previous?.params);
      } else await navigate('settings', shortcut === 'help' ? { section: 'help' } : {});
    },
    [navigate],
  );

  useEffect(() => {
    let cancelled = false;
    const offs: (() => void)[] = [];
    (async () => {
      document.documentElement.lang = getLanguage();
      try {
        await loadAll();
      } catch (error) {
        logEntry('error', 'loading', (error as Error)?.stack || error);
        setPhase({ step: 'failed', error });
        return;
      }
      if (cancelled) return;
      appContext.version = state.info.version;
      applyAppTheme();
      offs.push(on('settings', applyAppTheme));
      offs.push(
        on('update', (status) => {
          if (status.state === 'downloaded') toast(t('update.downloadedToast', { version: status.version }));
        }),
      );
      offs.push(api.onShortcut((shortcut) => void runShortcut(shortcut)));
      setPhase({ step: 'ready' });
      const initial = new URLSearchParams(location.search).get('view');
      await navigate(isView(initial) ? initial : 'library');
      if (state.sync.notice === 'gist-retired') toast(t('app.gistRetired'), { duration: 9000 });
      if (!LANGUAGES.includes(state.settings.language as Language)) {
        const choice = await chooseLanguage();
        const view = currentRef.current?.name;
        await setAppLanguage(choice || getLanguage(), view && VIEWS[view].nav ? view : 'library');
      }
      window.cvStudio = { navigate: (view, params) => navigate(view as ViewName, params) };
      const news = await api.getWhatsNew().catch(() => null);
      if (news && !cancelled) {
        await whatsNewDialog(news);
        await api.whatsNewSeen();
      }
    })();
    return () => {
      cancelled = true;
      offs.forEach((off) => off());
    };
  }, [navigate, runShortcut]);

  const activeNav = current ? VIEWS[current.name].parent || current.name : null;
  const view = current ? VIEWS[current.name] : null;
  const viewProps: ViewProps | null = current
    ? { params: current.params, navigate, setDirty: (value) => setDirty(current.name, value) }
    : null;
  const className = current ? `view view--${current.name}` : 'view';

  let content;
  if (phase.step === 'failed') content = <LoadError error={phase.error} />;
  else if (!current || !view || !viewProps || phase.step !== 'ready') content = <div id="view" className="view" />;
  else {
    const Component = view.component;
    content = (
      <div key={current.key} id="view" className={className}>
        <Component {...viewProps} />
      </div>
    );
  }

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand">
          <img className="brand-mark" src={iconUrl} alt="" />
          <div>
            <strong>CV Studio</strong>
            <span id="app-version">{phase.step === 'ready' ? `v${state.info.version}` : ''}</span>
          </div>
        </div>
        <nav id="nav" className="nav" aria-label={t('nav.label')}>
          {phase.step === 'ready'
            ? (Object.entries(VIEWS) as [ViewName, ViewDef][])
                .flatMap(([name, def]) => (def.nav ? [[name, def.nav] as const] : []))
                .map(([name, nav]) => (
                  <button
                    key={name}
                    type="button"
                    className={['nav-item', dirty.has(name) ? 'has-changes' : '', activeNav === name ? 'is-active' : '']
                      .filter(Boolean)
                      .join(' ')}
                    data-view={name}
                    onClick={() => navigate(name)}
                  >
                    <Icon name={nav.icon} size={18} />
                    <span>{nav.label}</span>
                    <span className="nav-dot" title={t('app.unsavedChanges')} />
                  </button>
                ))
            : null}
        </nav>
        <SupportButton />
      </aside>
      <main className="main">
        <UpdateBanner />
        {content}
      </main>
    </div>
  );
}
