// Carte « Publication sur GitHub » : dépôt cible et connexion (jeton ou GitHub CLI).

import { useCallback, useEffect, useRef, useState } from 'react';

import type { GithubStatus } from '../../../shared/api';
import { t } from '../../../shared/i18n';
import { api, saveSettings, state } from '../../lib/state';
import { Button } from '../../ui/Button';
import { confirmDialog } from '../../ui/dialog';
import { errorMessage } from '../../ui/errors';
import { Icon } from '../../ui/Icon';
import { toast } from '../../ui/toast';

type Status = Partial<GithubStatus> & { connected: boolean; error: string | null };

export function GithubCard() {
  // null : vérification en cours.
  const [status, setStatus] = useState<Status | null>(null);
  const last = useRef<Status | null>(null);
  const tokenInput = useRef<HTMLInputElement>(null);

  const show = (next: Status) => {
    last.current = next;
    setStatus(next);
  };

  const refresh = useCallback(async () => {
    setStatus(null);
    let next: Status;
    try {
      next = await api.github.status();
    } catch (error) {
      next = { ...(last.current || {}), connected: false, error: errorMessage(error) };
    }
    last.current = next;
    setStatus(next);
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  // Événement « change » du champ (validation par Entrée ou en quittant le champ).
  const repoInput = useRef<HTMLInputElement>(null);
  const commitRepo = useRef<(value: string) => void>(() => {});
  commitRepo.current = async (raw: string) => {
    const value = raw.trim();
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
  };
  useEffect(() => {
    const input = repoInput.current;
    if (!input) return;
    const onChange = () => commitRepo.current(input.value);
    input.addEventListener('change', onChange);
    return () => input.removeEventListener('change', onChange);
  }, []);

  async function saveToken() {
    const input = tokenInput.current!;
    const value = input.value.trim();
    if (!value) {
      toast(t('github.pasteToken'), { type: 'error' });
      return;
    }
    input.value = '';
    show(await api.github.saveToken(value));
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
    show(await api.github.saveToken(''));
    toast(t('github.tokenDeleted'));
  }

  const shown = status ?? last.current;
  const ok = Boolean(status?.connected && status.canPush);
  const source = status?.source === 'gh' ? 'GitHub CLI' : status?.source === 'token' ? t('github.savedToken') : null;

  return (
    <section className="card">
      <div className="card-head">
        <Icon name="upload" size={20} />
        <div>
          <h2>{t('github.title')}</h2>
          <p className="muted">{t('github.subtitle')}</p>
        </div>
      </div>
      <label className="field">
        <span className="field-label">{t('github.repo')}</span>
        <input
          ref={repoInput}
          className="input"
          type="text"
          defaultValue={state.settings.github?.repo || ''}
          placeholder={
            shown?.defaultRepo ? t('github.defaultRepo', { repo: shown.defaultRepo }) : t('github.repoPlaceholder')
          }
          spellCheck={false}
        />
      </label>
      <p className="field-hint">{t('github.repoHint')}</p>
      <label className="field">
        <span className="field-label">{t('github.token')}</span>
        <input
          ref={tokenInput}
          className="input"
          type="password"
          placeholder="github_pat_…"
          autoComplete="off"
          spellCheck={false}
        />
      </label>
      <p className="field-hint">
        {t('github.tokenHint')}{' '}
        <a href="https://github.com/settings/personal-access-tokens/new" target="_blank" rel="noopener">
          {t('github.createToken')}
        </a>
        {t('github.tokenHintEnd')}
      </p>
      <div className="row row--wrap">
        {shown ? (
          <>
            <Button icon="save" size="small" variant="primary" onClick={saveToken}>
              {t('github.saveToken')}
            </Button>
            {shown.hasToken ? (
              <Button icon="trash" size="small" variant="ghost-danger" onClick={removeToken}>
                {t('github.deleteToken.button')}
              </Button>
            ) : null}
            <Button icon="refresh" size="small" onClick={refresh}>
              {t('github.test')}
            </Button>
          </>
        ) : null}
      </div>
      {status ? (
        <div className={`github-status ${ok ? 'is-ok' : 'is-error'}`}>
          <Icon name={ok ? 'check' : 'x'} size={16} />
          <span>
            {ok
              ? t('github.connected', { repo: status.repo, login: status.login, source })
              : t('github.cannotPublish', { error: status.error })}
          </span>
        </div>
      ) : (
        <div className="github-status muted">{t('github.checking')}</div>
      )}
    </section>
  );
}
