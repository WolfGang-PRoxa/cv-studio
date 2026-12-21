// Vue « Paramètres » : mises à jour, publication, synchronisation, raccourcis, fenêtre au lancement, apparence, données, aide.

import { useEffect, useRef, useState } from 'react';

import type { AppTheme, Bounds, DisplayInfo } from '../../shared/api';
import { normalizeCv } from '../../shared/cv/schema';
import type { Cv } from '../../shared/cv/types';
import { getLanguage, LANGUAGE_NAMES, LANGUAGES, t, type Language } from '../../shared/i18n';
import { reportProblemDialog } from '../components/ReportDialog';
import { WindowFrame, type WindowFrameHandle } from '../components/WindowFrame';
import { api, saveBase, saveSettings, setAppLanguage, state, useAppState } from '../lib/state';
import { describeUpdate } from '../lib/update';
import { Button } from '../ui/Button';
import { debounce } from '../ui/debounce';
import { confirmDialog } from '../ui/dialog';
import { Icon } from '../ui/Icon';
import type { UiIconName } from '../ui/icons';
import { toast } from '../ui/toast';
import type { ViewProps } from '../App';
import { GithubCard } from './settings/GithubCard';
import { ShortcutsCard } from './settings/ShortcutsCard';
import { SyncCard } from './settings/SyncCard';

const MIN = { width: 960, height: 640 };

function CardHead({ icon, title, subtitle }: { icon: UiIconName; title: string; subtitle?: string }) {
  return (
    <div className="card-head">
      <Icon name={icon} size={20} />
      <div>
        <h2>{title}</h2>
        {subtitle !== undefined ? <p className="muted">{subtitle}</p> : null}
      </div>
    </div>
  );
}

/* -- Mises à jour --------------------------------------------------- */
function UpdatesCard() {
  const update = useAppState((s) => s.update, ['update']);
  const settings = useAppState((s) => s.settings, ['settings']);
  return (
    <section className="card">
      <CardHead
        icon="refresh"
        title={t('update.title')}
        subtitle={t('update.installed', { version: state.info.version })}
      />
      <label className="field field--inline">
        <input
          type="checkbox"
          className="switch"
          checked={settings.autoUpdate}
          onChange={async (event) => {
            const on = event.target.checked;
            await saveSettings({ autoUpdate: on });
            toast(on ? t('update.autoOn') : t('update.autoOff'));
          }}
        />
        <span className="field-label">{t('update.auto')}</span>
      </label>
      <p className="field-hint">{t('update.autoHint')}</p>
      <div className="row">
        <Button icon="search" size="small" onClick={() => api.checkForUpdates()}>
          {t('update.checkNow')}
        </Button>
        <Button
          icon="refresh"
          variant="primary"
          size="small"
          hidden={update.state !== 'downloaded'}
          onClick={() => api.installUpdate()}
        >
          {t('update.restartAndInstall')}
        </Button>
      </div>
      <p className="muted">{describeUpdate(update)}</p>
    </section>
  );
}

/* -- Fenêtre au lancement ------------------------------------------ */
const BOUND_KEYS = ['width', 'height', 'x', 'y'] as const;

function WindowCard() {
  const [mode, setMode] = useState(state.settings.window.mode);
  const [displays, setDisplays] = useState<DisplayInfo[] | null>(null);
  const frame = useRef<WindowFrameHandle>(null);
  const inputs = useRef<Partial<Record<(typeof BOUND_KEYS)[number], HTMLInputElement | null>>>({});
  const [persistBounds] = useState(() =>
    debounce((bounds: Bounds) => saveSettings({ window: { mode: 'custom', bounds } }), 250),
  );

  /** Champs remis aux dimensions du cadre, sauf celui en cours de saisie. */
  const syncInputs = (bounds: Bounds) => {
    for (const key of BOUND_KEYS) {
      const input = inputs.current[key];
      if (input && document.activeElement !== input) input.value = String(bounds[key]);
    }
  };

  useEffect(() => {
    if (mode !== 'custom' || displays) return;
    let stale = false;
    api.getDisplays().then((list) => {
      if (!stale) setDisplays(list);
    });
    return () => {
      stale = true;
    };
  }, [mode, displays]);

  useEffect(() => () => persistBounds.cancel(), [persistBounds]);

  // Cadre affiché : les champs prennent ses dimensions (ramenées dans les limites des écrans).
  useEffect(() => {
    if (displays && frame.current) syncInputs(frame.current.getBounds());
  }, [displays]);

  const modeRadio = (value: 'maximized' | 'custom', label: string, description: string) => (
    <label className="radio-card">
      <input
        type="radio"
        name="window-mode"
        value={value}
        checked={mode === value}
        onChange={async () => {
          setMode(value);
          await saveSettings({ window: { mode: value } });
        }}
      />
      <span>
        <strong>{label}</strong>
        <span className="muted">{description}</span>
      </span>
    </label>
  );

  const numberInput = (key: (typeof BOUND_KEYS)[number], label: string) => (
    <label className="field">
      <span className="field-label">{label}</span>
      <div className="input-with-unit">
        <input
          ref={(element) => {
            inputs.current[key] = element;
          }}
          className="input input--number"
          type="number"
          step={1}
          defaultValue={state.settings.window.bounds[key]}
          onInput={(event) => {
            const value = Number.parseInt(event.currentTarget.value, 10);
            if (!Number.isFinite(value) || !frame.current) return;
            persistBounds(frame.current.setBounds({ [key]: value }));
          }}
          onBlur={() => frame.current && syncInputs(frame.current.getBounds())}
        />
        <span className="unit">px</span>
      </div>
    </label>
  );

  return (
    <section className="card">
      <CardHead icon="monitor" title={t('window.title')} subtitle={t('window.subtitle')} />
      <label className="field field--inline">
        <input
          type="checkbox"
          className="switch"
          checked={state.settings.window.closeToTray}
          onChange={async (event) => {
            const on = event.target.checked;
            await saveSettings({ window: { closeToTray: on } });
            toast(on ? t('window.closeToTrayOn') : t('window.closeToTrayOff'));
          }}
        />
        <span className="field-label">{t('window.closeToTray')}</span>
      </label>
      <p className="field-hint">{t('window.closeToTrayHint')}</p>
      <h3 className="card-subtitle">{t('window.atLaunch')}</h3>
      <div className="radio-group">
        {modeRadio('maximized', t('window.maximized'), t('window.maximizedHint'))}
        {modeRadio('custom', t('window.custom'), t('window.customDescription'))}
      </div>
      <div className="custom-window" hidden={mode !== 'custom'}>
        <p className="muted">{t('window.customHint')}</p>
        <div className="frame-host">
          {displays ? (
            <WindowFrame
              ref={frame}
              displays={displays}
              bounds={state.settings.window.bounds}
              min={MIN}
              onChange={syncInputs}
              onCommit={(bounds) => persistBounds(bounds)}
            />
          ) : null}
        </div>
        <div className="grid-4">
          {numberInput('width', t('window.width'))}
          {numberInput('height', t('window.height'))}
          {numberInput('x', t('window.x'))}
          {numberInput('y', t('window.y'))}
        </div>
        <div className="row">
          <Button
            icon="window"
            size="small"
            onClick={async () => {
              const bounds = await api.getWindowBounds();
              if (!bounds || !frame.current) return;
              const applied = frame.current.setBounds(bounds);
              syncInputs(applied);
              await saveSettings({ window: { mode: 'custom', bounds: applied } });
              toast(t('window.currentSaved'));
            }}
          >
            {t('window.useCurrent')}
          </Button>
        </div>
      </div>
    </section>
  );
}

/* -- Données -------------------------------------------------------- */
async function importBase() {
  if (state.dirtyGuards.size) {
    toast(t('data.saveFirst'), { type: 'error' });
    return;
  }
  const result = await api.importBaseJson();
  if (result.canceled) return;
  const data = result.data as Partial<Cv> | null;
  if (!data?.zones || !data?.hero) {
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
  await saveBase(normalizeCv(data));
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

function DataCard() {
  const sync = useAppState((s) => s.sync, ['sync']);
  const dataDir = sync?.mode === 'folder' && sync.folder && sync.state !== 'error' ? sync.folder : state.info.dataDir;
  return (
    <section className="card">
      <CardHead icon="folder" title={t('data.title')} subtitle={dataDir} />
      <p className="muted">{t('data.hint')}</p>
      <div className="row row--wrap">
        <Button icon="folder" size="small" onClick={() => api.openDataFolder()}>
          {t('data.openFolder')}
        </Button>
        <Button
          icon="download"
          size="small"
          onClick={async () => {
            const result = await api.exportBaseJson(state.base, 'cv-reference');
            if (!result.canceled) toast(t('data.exported', { path: result.filePath }));
          }}
        >
          {t('data.export')}
        </Button>
        <Button icon="upload" size="small" onClick={importBase}>
          {t('data.import')}
        </Button>
        <Button icon="refresh" size="small" variant="ghost-danger" onClick={restoreBundled}>
          {t('data.restore')}
        </Button>
      </div>
    </section>
  );
}

/* -- Aide : journal et signalement --------------------------------- */
/** Raccourcis clavier de l'application, listés dans la carte Aide (touches, puis action). */
const KEYBOARD_SHORTCUTS: [string[], string][] = [
  [['F1'], t('help.keys.help')],
  [['Ctrl', ','], t('help.keys.settings')],
  [['Ctrl', 'W'], t('help.keys.close')],
  [['Ctrl', 'S'], t('help.keys.save')],
  [['Ctrl', 'Z'], t('help.keys.undo')],
  [['Ctrl', 'Y'], t('help.keys.redo')],
];

const GUIDE_URL = {
  en: 'https://github.com/WolfGang-PRoxa/cv-studio#readme',
  fr: 'https://github.com/WolfGang-PRoxa/cv-studio/blob/main/README.fr.md',
};

function HelpCard({ focused }: { focused: boolean }) {
  const [logPath, setLogPath] = useState('');
  const card = useRef<HTMLElement>(null);
  useEffect(() => {
    api
      .getLogPath()
      .then(setLogPath)
      .catch(() => {});
  }, []);
  // Ouverte par F1 : la carte vient à l'écran et le signale d'un halo.
  useEffect(() => {
    if (!focused || !card.current) return;
    card.current.scrollIntoView({ block: 'start' });
    card.current.focus({ preventScroll: true });
    card.current.classList.add('flash');
  }, [focused]);
  return (
    <section ref={card} className="card" id="settings-help" tabIndex={-1}>
      <CardHead icon="help" title={t('help.title')} subtitle={logPath} />
      <h3 className="card-subtitle">{t('help.keys.title')}</h3>
      <dl className="key-list">
        {KEYBOARD_SHORTCUTS.map(([keys, label]) => (
          <div key={label} className="key-row">
            <dt>
              {keys.map((key, index) => (
                <span key={key}>
                  {index > 0 ? ' + ' : null}
                  <kbd>{key}</kbd>
                </span>
              ))}
            </dt>
            <dd>{label}</dd>
          </div>
        ))}
      </dl>
      <div className="row row--wrap">
        <Button icon="external" size="small" onClick={() => api.github.open(GUIDE_URL[getLanguage()])}>
          {t('help.guide')}
        </Button>
      </div>
      <h3 className="card-subtitle">{t('help.problems')}</h3>
      <p className="muted">{t('help.hint')}</p>
      <div className="row row--wrap">
        <Button icon="doc" size="small" onClick={() => api.openLog()}>
          {t('error.openLog')}
        </Button>
        <Button icon="folder" size="small" onClick={() => api.openLogFolder()}>
          {t('help.openLogFolder')}
        </Button>
        <Button icon="help" size="small" onClick={() => reportProblemDialog()}>
          {t('report.button')}
        </Button>
      </div>
    </section>
  );
}

export function Settings({ params }: ViewProps) {
  const settings = useAppState((s) => s.settings, ['settings']);
  return (
    <>
      <header className="view-header">
        <div>
          <h1>{t('nav.settings')}</h1>
          <p className="muted">{t('settings.subtitle')}</p>
        </div>
      </header>
      <div className="settings">
        <UpdatesCard />
        <SyncCard />
        <GithubCard />
        <ShortcutsCard />
        <WindowCard />
        {/* Langue : le choix est enregistré, puis la fenêtre se recharge sur cette page dans la nouvelle langue. */}
        <section className="card">
          <CardHead icon="globe" title={t('language.title')} subtitle={t('language.subtitle')} />
          <label className="field">
            <span className="field-label">{t('language.label')}</span>
            <select
              className="input input--setting"
              defaultValue={getLanguage()}
              onChange={(event) => setAppLanguage(event.target.value as Language, 'settings')}
            >
              {LANGUAGES.map((lang) => (
                <option key={lang} value={lang} lang={lang}>
                  {LANGUAGE_NAMES[lang]}
                </option>
              ))}
            </select>
          </label>
        </section>
        <section className="card">
          <CardHead icon="sun" title={t('appearance.title')} subtitle={t('appearance.subtitle')} />
          <label className="field">
            <span className="field-label">{t('appearance.theme')}</span>
            <select
              className="input input--setting"
              value={settings.appTheme}
              onChange={(event) => saveSettings({ appTheme: event.target.value as AppTheme })}
            >
              <option value="system">{t('appearance.system')}</option>
              <option value="light">{t('appearance.light')}</option>
              <option value="dark">{t('appearance.dark')}</option>
            </select>
          </label>
        </section>
        <DataCard />
        <HelpCard focused={params.section === 'help'} />
      </div>
    </>
  );
}
