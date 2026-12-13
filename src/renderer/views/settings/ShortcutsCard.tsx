// Carte « Raccourcis » : création, réparation et suppression des raccourcis Windows.

import { useCallback, useEffect, useRef, useState } from 'react';

import type { ShortcutLocation, ShortcutResult } from '../../../shared/api';
import { t } from '../../../shared/i18n';
import { api } from '../../lib/state';
import { Button } from '../../ui/Button';
import { confirmDialog } from '../../ui/dialog';
import { errorMessage } from '../../ui/errors';
import { Icon } from '../../ui/Icon';
import type { UiIconName } from '../../ui/icons';
import { toast } from '../../ui/toast';

const SHORTCUT_PLACES: Record<string, { icon: UiIconName; where: string }> = {
  desktop: { icon: 'monitor', where: t('shortcut.onDesktop') },
  startMenu: { icon: 'menu', where: t('shortcut.inStartMenu') },
};

/** Phrase d'état d'un emplacement et sa tonalité (ok, warning ou neutre). */
export function describeShortcut(location: ShortcutLocation): { tone: 'ok' | 'warning' | 'muted'; text: string } {
  const name = t('common.quoted', { text: location.name || 'CV Studio.lnk' });
  const target = location.currentTarget ? ` (${location.currentTarget})` : '';
  switch (location.status) {
    case 'ok':
      return { tone: 'ok', text: t('shortcut.status.ok', { name }) };
    case 'other-name':
      return { tone: 'ok', text: t('shortcut.status.otherName', { name }) };
    case 'outdated':
      return { tone: 'warning', text: t('shortcut.status.outdated', { name, target }) };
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
export function describeShortcutResult(
  result: ShortcutResult,
  label: string,
): { type: 'info' | 'error'; text: string } {
  const where = SHORTCUT_PLACES[result.location?.id]?.where || label;
  switch (result.outcome) {
    case 'created':
      return { type: 'info', text: t('shortcut.result.created', { where }) };
    case 'repaired':
      return { type: 'info', text: t('shortcut.result.repaired', { where }) };
    case 'replaced':
      return { type: 'info', text: t('shortcut.result.replaced', { where }) };
    case 'already':
      return { type: 'info', text: t('shortcut.result.already', { where, name: result.location.name }) };
    case 'removed':
      return { type: 'info', text: t('shortcut.result.removed', { where }) };
    case 'missing':
      return { type: 'info', text: t('shortcut.result.missing', { where }) };
    default:
      return { type: 'error', text: t('shortcut.result.failed', { where }) };
  }
}

type ListState =
  | { kind: 'searching' }
  | { kind: 'unsupported' }
  | { kind: 'failed'; error: string }
  | { kind: 'ready'; locations: ShortcutLocation[] };

export function ShortcutsCard() {
  const [list, setList] = useState<ListState>({ kind: 'searching' });
  const [footer, setFooter] = useState('');
  const busy = useRef(false);

  /** Met à jour une ligne (ou l'ajoute), sans toucher aux autres. */
  const showLocation = (location: ShortcutLocation) =>
    setList((current) => {
      const locations = current.kind === 'ready' ? current.locations : [];
      const index = locations.findIndex((item) => item.id === location.id);
      const next = index >= 0 ? locations.with(index, location) : [...locations, location];
      return { kind: 'ready', locations: next };
    });

  const refresh = useCallback(async () => {
    try {
      const status = await api.shortcuts.status();
      if (!status.supported) {
        setList({ kind: 'unsupported' });
        return;
      }
      setList({ kind: 'ready', locations: status.locations });
      setFooter(status.packaged ? t('shortcut.footerInstalled') : t('shortcut.footerDev'));
    } catch (error) {
      setList({ kind: 'failed', error: errorMessage(error) });
    }
  }, []);

  useEffect(() => {
    refresh();
    // Un raccourci supprimé ou déplacé depuis l'Explorateur est pris en compte au retour dans l'application.
    const onFocus = () => {
      if (!busy.current) refresh();
    };
    window.addEventListener('focus', onFocus);
    return () => window.removeEventListener('focus', onFocus);
  }, [refresh]);

  async function run(location: ShortcutLocation, kind: 'create' | 'remove') {
    if (busy.current) return;
    busy.current = true;
    try {
      let result: ShortcutResult;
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
          showLocation(result.location);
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
      showLocation(result.location);
      const message = describeShortcutResult(result, location.label);
      toast(message.text, { type: message.type, duration: 5000 });
    } catch (error) {
      toast(t('shortcut.failed', { error: errorMessage(error) }), { type: 'error', duration: 6000, error });
      refresh();
    } finally {
      busy.current = false;
    }
  }

  function row(location: ShortcutLocation) {
    const place = SHORTCUT_PLACES[location.id] || { icon: 'shortcut' };
    const { tone, text } = describeShortcut(location);
    return (
      <div key={location.id} className={`shortcut-row is-${tone}`}>
        <Icon name={place.icon} size={18} />
        <div className="shortcut-text">
          <strong>{location.label}</strong>
          <span className="shortcut-state">
            {tone === 'ok' ? <Icon name="check" size={14} /> : null}
            <span>{text}</span>
          </span>
          {location.others?.length ? (
            <span className="shortcut-extra muted">
              {t('shortcut.others', {
                count: location.others.length,
                names: location.others.map((name) => t('common.quoted', { text: name })).join(', '),
              })}
            </span>
          ) : null}
          <span className="shortcut-dir muted" title={location.dir}>
            {location.dir}
          </span>
        </div>
        <div className="row">
          {location.action === 'create' ? (
            <Button icon="plus" size="small" variant="primary" onClick={() => run(location, 'create')}>
              {t('shortcut.create')}
            </Button>
          ) : null}
          {location.action === 'repair' ? (
            <Button icon="refresh" size="small" variant="primary" onClick={() => run(location, 'create')}>
              {t('shortcut.repair')}
            </Button>
          ) : null}
          {location.action === 'replace' ? (
            <Button icon="refresh" size="small" onClick={() => run(location, 'create')}>
              {t('shortcut.replace')}
            </Button>
          ) : null}
          {location.file ? (
            <Button
              icon="folder"
              size="small"
              variant="ghost"
              title={t('shortcut.reveal')}
              onClick={() => api.shortcuts.reveal(location.id)}
            />
          ) : null}
          {location.removable ? (
            <Button
              icon="trash"
              size="small"
              variant="ghost-danger"
              title={t('shortcut.delete')}
              onClick={() => run(location, 'remove')}
            />
          ) : null}
        </div>
      </div>
    );
  }

  return (
    <section className="card">
      <div className="card-head">
        <Icon name="shortcut" size={20} />
        <div>
          <h2>{t('shortcut.title')}</h2>
          <p className="muted">{t('shortcut.subtitle')}</p>
        </div>
      </div>
      <div className="shortcut-list">
        {list.kind === 'searching' ? <p className="muted">{t('shortcut.searching')}</p> : null}
        {list.kind === 'unsupported' ? <p className="muted">{t('shortcut.windowsOnly')}</p> : null}
        {list.kind === 'failed' ? (
          <p className="form-error">{t('shortcut.readFailed', { error: list.error })}</p>
        ) : null}
        {list.kind === 'ready' ? list.locations.map(row) : null}
      </div>
      <div className="row row--wrap">
        <Button icon="refresh" size="small" onClick={refresh}>
          {t('library.releases.refresh')}
        </Button>
      </div>
      <p className="field-hint">{footer}</p>
    </section>
  );
}
