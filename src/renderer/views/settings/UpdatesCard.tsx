// Paramètres › Mises à jour : une option par étape, toutes activées par défaut.

import type { UpdateSettings } from '../../../shared/api';
import { t } from '../../../shared/i18n';
import { UPDATE_INTERVALS } from '../../../shared/updates';
import { api, saveSettings, state, useAppState } from '../../lib/state';
import { describeUpdate } from '../../lib/update';
import { Button } from '../../ui/Button';
import { CardHead } from './CardHead';

type UpdateSwitch = 'autoCheck' | 'autoDownload' | 'installOnQuit' | 'showNotes';

function intervalLabel(minutes: number): string {
  if (minutes < 60) return t('update.interval.minutes', { count: minutes });
  return t('update.interval.hours', { count: minutes / 60 });
}

export function UpdatesCard() {
  const status = useAppState((s) => s.update, ['update']);
  const { updates } = useAppState((s) => s.settings, ['settings']);
  const save = (patch: Partial<UpdateSettings>) => saveSettings({ updates: patch });

  const option = (key: UpdateSwitch, label: string, hint?: string) => (
    <div className="setting">
      <label className="field field--inline">
        <input
          type="checkbox"
          className="switch"
          checked={updates[key]}
          onChange={(event) => save({ [key]: event.target.checked })}
        />
        <span className="field-label">{label}</span>
      </label>
      {hint ? <p className="field-hint">{hint}</p> : null}
    </div>
  );

  return (
    <section className="card" id="settings-updates">
      <CardHead
        icon="refresh"
        title={t('update.title')}
        subtitle={t('update.installed', { version: state.info.version })}
      />
      {option('autoCheck', t('update.autoCheck'), t('update.autoCheckHint'))}
      <label className="field">
        <span className="field-label">{t('update.interval')}</span>
        <select
          className="input input--setting"
          value={updates.intervalMinutes}
          disabled={!updates.autoCheck}
          onChange={(event) => save({ intervalMinutes: Number(event.target.value) })}
        >
          {UPDATE_INTERVALS.map((minutes) => (
            <option key={minutes} value={minutes}>
              {intervalLabel(minutes)}
            </option>
          ))}
        </select>
      </label>
      {option('autoDownload', t('update.autoDownload'), t('update.autoDownloadHint'))}
      {option('installOnQuit', t('update.installOnQuit'), t('update.installOnQuitHint'))}
      {option('showNotes', t('update.showNotes'))}
      <div className="row row--wrap">
        <Button icon="search" size="small" onClick={() => api.checkForUpdates()}>
          {t('update.checkNow')}
        </Button>
        <Button
          icon="download"
          variant="primary"
          size="small"
          hidden={status.state !== 'available' || !status.manual}
          onClick={() => api.downloadUpdate()}
        >
          {t('update.download')}
        </Button>
        <Button
          icon="refresh"
          variant="primary"
          size="small"
          hidden={status.state !== 'downloaded'}
          onClick={() => api.installUpdate()}
        >
          {t('update.restartAndInstall')}
        </Button>
      </div>
      <p className="muted">{describeUpdate(status, updates)}</p>
    </section>
  );
}
