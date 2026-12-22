// Carte « Synchronisation » : aucune, compte GitHub ou Google, ou dossier synchronisé.

import { useEffect, useRef, useState } from 'react';

import type { CloudAccount, CloudIdentity, SyncProvider, SyncStatus } from '../../../shared/api';
import { formatDate, t } from '../../../shared/i18n';
import { api, emit, refreshSupport, state, useAppState } from '../../lib/state';
import { Button } from '../../ui/Button';
import { confirmDialog } from '../../ui/dialog';
import { errorMessage } from '../../ui/errors';
import { Icon } from '../../ui/Icon';
import { toast } from '../../ui/toast';

const PROVIDER_NAMES: Record<string, string> = { github: 'GitHub', google: 'Google' };

/** Phrase d'état de la synchronisation et sa tonalité. */
export function describeSync(sync: SyncStatus | null | undefined): { tone: 'ok' | 'error' | 'muted'; text: string } {
  const time = sync?.lastSync ? formatDate(sync.lastSync, { hour: '2-digit', minute: '2-digit' }) : null;
  if (sync?.state === 'error') return { tone: 'error', text: t('sync.status.error', { error: sync.error }) };
  if (sync?.mode === 'cloud') {
    if (sync.state === 'syncing') return { tone: 'muted', text: t('sync.status.syncing') };
    const account = t('sync.account', {
      provider: (sync.provider && PROVIDER_NAMES[sync.provider]) || '',
      login: sync.login || '',
    })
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

/** Nouvel état de la synchronisation, connu de toute l'interface. */
function setSync(next: SyncStatus) {
  state.sync = next;
  emit('sync', next);
}

const cancelled = (error: unknown) => /connexion annulée/.test(errorMessage(error));

type Choice = 'cloud' | 'cloud-change' | 'folder' | 'folder-change' | 'off';

export function SyncCard() {
  const sync = useAppState((s) => s.sync, ['sync']);
  /** « cloud » choisi mais pas encore connecté (choix du compte). */
  const [pendingMode, setPendingMode] = useState<'cloud' | null>(null);
  /** « Changer de compte » : le fournisseur propose de choisir le compte. */
  const chooseAccount = useRef(false);
  const busy = useRef(false);
  const [, setBusyView] = useState(false);
  /** Fournisseur dont la page de connexion est ouverte dans le navigateur. */
  const [signingIn, setSigningIn] = useState<SyncProvider | null>(null);
  /** Fournisseurs proposés par le service : undefined (pas encore lus), null (injoignable). */
  const [providers, setProviders] = useState<SyncProvider[] | null | undefined>(undefined);
  /** Compte du service (identités) : undefined (pas encore lu), null (illisible). */
  const [account, setAccount] = useState<CloudAccount | null | undefined>(undefined);
  /** Fournisseur en cours d'ajout au compte (page ouverte dans le navigateur). */
  const [linking, setLinking] = useState<SyncProvider | null>(null);

  async function guarded(task: () => Promise<void>) {
    if (busy.current) return;
    if (state.dirtyGuards.size) {
      toast(t('data.saveFirst'), { type: 'error' });
      return;
    }
    busy.current = true;
    setBusyView(true);
    try {
      await task();
    } catch (error) {
      toast(t('sync.errorToast', { error: errorMessage(error) }), { type: 'error', duration: 7000, error });
    } finally {
      busy.current = false;
      setBusyView(false);
    }
  }

  async function choose(mode: Choice) {
    const current = state.sync.mode;
    if (mode === current) {
      setPendingMode(null);
      return;
    }
    if (mode === 'cloud' || mode === 'cloud-change') {
      setPendingMode('cloud');
      chooseAccount.current = mode === 'cloud-change';
      return;
    }
    setPendingMode(null);
    if (mode === 'folder' || mode === 'folder-change') {
      // « Changer de dossier » repasse par le même choix.
      await guarded(async () => {
        const result = await api.sync.chooseFolder();
        if (result.canceled) return;
        setSync(result.status);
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
    if (!ok) return;
    await guarded(async () => {
      setSync(await api.sync.disable());
      setAccount(undefined);
      toast(t('sync.disabled'));
    });
  }

  async function connect(provider: SyncProvider) {
    await guarded(async () => {
      setSigningIn(provider);
      let next: SyncStatus;
      try {
        next = await api.sync.enableCloud(provider, { choose: chooseAccount.current });
      } catch (error) {
        if (cancelled(error)) return;
        throw error;
      } finally {
        setSigningIn(null);
      }
      setSync(next);
      setPendingMode(null);
      chooseAccount.current = false;
      setAccount(undefined);
      if (next.state === 'error')
        toast(t('sync.errorToast', { error: next.error }), { type: 'error', duration: 7000, error: next.error });
      else toast(t('sync.connected', { provider: PROVIDER_NAMES[provider], login: next.login || '' }).trim());
    });
  }

  async function link(provider: SyncProvider) {
    await guarded(async () => {
      setLinking(provider);
      try {
        setAccount(await api.sync.link(provider));
        void refreshSupport();
      } catch (error) {
        if (cancelled(error)) return;
        throw error;
      } finally {
        setLinking(null);
      }
      toast(t('sync.linked', { provider: PROVIDER_NAMES[provider] }));
    });
  }

  async function unlink(identity: CloudIdentity) {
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
      setAccount(await api.sync.unlink(identity.id));
      void refreshSupport();
      toast(t('sync.unlinked', { provider: PROVIDER_NAMES[identity.provider] || '' }).replace(/\s+/g, ' '));
    });
  }

  // Lus quand ils sont utiles : fournisseurs (formulaire de connexion, comptes liés) et compte.
  const showsIdentities = !pendingMode && sync.mode === 'cloud' && sync.errorCode !== 'signin';
  const needsProviders = pendingMode === 'cloud' || showsIdentities;
  useEffect(() => {
    if (!needsProviders || providers !== undefined) return;
    let stale = false;
    api.sync
      .providers()
      .catch(() => null)
      .then((list) => {
        if (!stale) setProviders(list);
      });
    return () => {
      stale = true;
    };
  }, [needsProviders, providers]);
  useEffect(() => {
    if (!showsIdentities || account !== undefined) return;
    let stale = false;
    api.sync
      .account()
      .catch(() => null)
      .then((value) => {
        if (!stale) setAccount(value);
      });
    return () => {
      stale = true;
    };
  }, [showsIdentities, account]);

  const shown = pendingMode || sync.mode || 'off';
  const { tone, text } = describeSync(sync);

  const radio = (value: 'cloud' | 'folder' | 'off', label: string, description: string) => (
    <label className="radio-card">
      <input type="radio" name="sync-mode" value={value} checked={value === shown} onChange={() => choose(value)} />
      <span>
        <strong>{label}</strong>
        <span className="muted">{description}</span>
      </span>
    </label>
  );

  function cloudForm() {
    if (signingIn)
      return (
        <div className="sync-form">
          <p className="field-hint">{t('sync.signInPageOpen', { provider: PROVIDER_NAMES[signingIn] })}</p>
          <div className="row row--wrap">
            <Button size="small" onClick={() => api.sync.cancelSignIn()}>
              {t('sync.cancelSignIn')}
            </Button>
          </div>
        </div>
      );
    const offered = providers || [];
    return (
      <div className="sync-form">
        <p className="field-hint">
          {t('sync.cloudHint1')} {t('sync.cloudHint2')}
        </p>
        {providers === undefined ? (
          <p className="muted">{t('sync.findingService')}</p>
        ) : providers === null ? (
          <p className="muted">{t('sync.serviceUnreachable')}</p>
        ) : !offered.length ? (
          <p className="muted">{t('sync.serviceNotOpen')}</p>
        ) : null}
        <div className="row row--wrap">
          {offered.map((provider) => (
            <Button key={provider} icon="user" size="small" variant="primary" onClick={() => connect(provider)}>
              {t('sync.signInWith', { provider: PROVIDER_NAMES[provider] })}
            </Button>
          ))}
          {providers === null ? (
            <Button icon="refresh" size="small" onClick={() => setProviders(undefined)}>
              {t('common.retry')}
            </Button>
          ) : null}
          <Button
            size="small"
            onClick={() => {
              setPendingMode(null);
              chooseAccount.current = false;
            }}
          >
            {t('common.cancel')}
          </Button>
        </div>
      </div>
    );
  }

  /** Comptes GitHub et Google qui mènent au compte de synchronisation, et ajout d'un autre. */
  function identities() {
    if (!account) return null;
    const list = account.identities || [];
    const missing = (providers || []).filter((provider) => !list.some((i) => i.provider === provider));
    return (
      <div className="sync-form">
        <strong>{t('sync.identities.title')}</strong>
        <p className="field-hint">{list.length > 1 ? t('sync.identities.several') : t('sync.identities.one')}</p>
        {list.map((identity) => {
          const here = identity.provider === sync.provider && identity.name === sync.login;
          return (
            <div key={identity.id} className="identity-row">
              <Icon name="user" size={16} />
              <span className="identity-name">
                <strong>{PROVIDER_NAMES[identity.provider] || identity.provider}</strong>
                {` ${identity.name}`}
                {here ? <span className="muted">{` · ${t('sync.usedHere')}`}</span> : null}
              </span>
              {list.length > 1 ? (
                <Button icon="trash" size="small" onClick={() => unlink(identity)}>
                  {t('form.remove')}
                </Button>
              ) : null}
            </div>
          );
        })}
        {linking ? (
          <>
            <p className="field-hint">{t('sync.linkPageOpen', { provider: PROVIDER_NAMES[linking] })}</p>
            <div className="row row--wrap">
              <Button size="small" onClick={() => api.sync.cancelSignIn()}>
                {t('common.cancel')}
              </Button>
            </div>
          </>
        ) : missing.length ? (
          <div className="row row--wrap">
            {missing.map((provider) => (
              <Button key={provider} icon="plus" size="small" onClick={() => link(provider)}>
                {t('sync.addAccount', { provider: PROVIDER_NAMES[provider] })}
              </Button>
            ))}
          </div>
        ) : null}
      </div>
    );
  }

  let body = null;
  if (pendingMode === 'cloud') body = cloudForm();
  else if (sync.mode === 'cloud')
    body = (
      <>
        <div className="row row--wrap">
          {sync.errorCode === 'signin' ? (
            <Button
              icon="user"
              size="small"
              variant="primary"
              onClick={() => {
                setPendingMode('cloud');
                chooseAccount.current = false;
                if (sync.provider) connect(sync.provider);
              }}
            >
              {t('sync.signInAgainWith', {
                provider: (sync.provider && PROVIDER_NAMES[sync.provider]) || t('sync.theAccount'),
              })}
            </Button>
          ) : (
            <Button
              icon="refresh"
              size="small"
              disabled={sync.state === 'syncing'}
              onClick={() =>
                guarded(async () => {
                  setSync(await api.sync.now());
                })
              }
            >
              {t('sync.now')}
            </Button>
          )}
          <Button icon="user" size="small" onClick={() => choose('cloud-change')}>
            {t('sync.changeAccount')}
          </Button>
        </div>
        {showsIdentities ? identities() : null}
      </>
    );
  else if (sync.mode === 'folder')
    body = (
      <div className="row row--wrap">
        <Button icon="folder" size="small" onClick={() => choose('folder-change')}>
          {t('sync.changeFolder')}
        </Button>
        <Button icon="external" size="small" onClick={() => api.openDataFolder()}>
          {t('data.openFolder')}
        </Button>
      </div>
    );

  return (
    <section className="card">
      <div className="card-head">
        <Icon name="cloud" size={20} />
        <div>
          <h2>{t('sync.title')}</h2>
          <p className="muted">{t('sync.subtitle')}</p>
        </div>
      </div>
      <div className="radio-group radio-group--3">
        {radio('cloud', t('sync.mode.cloud'), t('sync.mode.cloudHint'))}
        {radio('folder', t('sync.mode.folder'), t('sync.mode.folderHint'))}
        {radio('off', t('sync.mode.off'), t('sync.mode.offHint'))}
      </div>
      <div className="sync-body">
        {sync.notice === 'gist-retired' ? (
          // Message pour les postes qui utilisaient le mode Gist, retiré en 0.7.0.
          <div className="callout callout--warning">
            <Icon name="cloud" size={20} />
            <div>
              <strong>{t('sync.gist.title')}</strong>
              <p>{t('sync.gist.message')}</p>
            </div>
            <Button size="small" onClick={async () => setSync(await api.sync.dismissNotice())}>
              {t('sync.gist.dismiss')}
            </Button>
          </div>
        ) : null}
        {body}
      </div>
      <div className={`github-status ${tone === 'ok' ? 'is-ok' : tone === 'error' ? 'is-error' : 'muted'}`}>
        <Icon name={tone === 'ok' ? 'check' : tone === 'error' ? 'x' : 'cloud'} size={16} />
        <span>{text}</span>
      </div>
    </section>
  );
}
