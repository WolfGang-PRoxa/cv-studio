// Client du service de synchronisation de CV Studio (Worker Cloudflare, cv.romainpiau.dev ; code dans cloudflare/).
// Aucune dépendance à Electron : testable seul.
//
// Connexion : CV Studio ouvre un petit serveur local (127.0.0.1, port libre) le temps de la connexion, puis ouvre
// dans le navigateur la page de connexion du service, qui renvoie vers GitHub ou Google. Le service revient sur ce
// serveur local avec un code à usage unique et le nonce de la demande ; le code est échangé contre la clé du poste.

import crypto from 'node:crypto';
import http from 'node:http';
import type { AddressInfo } from 'node:net';
import { getLanguage, t } from '../shared/i18n';
import type { CloudAccount, SyncProvider } from '../shared/api';

export const DEFAULT_SERVICE = 'https://cv.romainpiau.dev';
export const PROVIDERS: Record<SyncProvider, string> = { github: 'GitHub', google: 'Google' };

export const isProvider = (value: unknown): value is SyncProvider =>
  typeof value === 'string' && Object.hasOwn(PROVIDERS, value);
const LOCAL_PATH = '/cv-studio/retour';
const SIGN_IN_TIMEOUT = 10 * 60 * 1000;

/** Erreur du service. `code` : 'offline', 'signin' (poste déconnecté), 'conflict', 'blocked', 'quota', 'size'… */
export class ServiceError extends Error {
  status: number;
  code: string;

  constructor(
    message: string,
    { status = 0, code = '', cause }: { status?: number; code?: string; cause?: unknown } = {},
  ) {
    super(message, cause ? { cause } : undefined);
    this.name = 'ServiceError';
    this.status = status;
    this.code = code;
  }
}

/** Empreinte SHA-256 d'un texte (celle d'un élément : son JSON, comme hashValue). */
export const sha256 = (text: string): string => crypto.createHash('sha256').update(text).digest('hex');

/** Réponse d'un échange de code (connexion) : clé du poste, ou identité ajoutée au compte. */
export interface SignInResult {
  token?: string;
  linked?: boolean;
  account?: { id: string; identity?: string; provider?: SyncProvider; name?: string };
  device?: { id: string; name: string };
  identities?: CloudAccount['identities'];
}

export interface ServiceItem {
  key: string;
  hash: string;
  size: number;
  version: number;
  modified: string;
}

export type ServiceClient = ReturnType<typeof createClient>;

export function createClient({
  base = DEFAULT_SERVICE,
  token = '',
  userAgent = 'CV-Studio',
  fetchImpl = fetch,
}: { base?: string; token?: string; userAgent?: string; fetchImpl?: typeof fetch } = {}) {
  async function call(
    method: string,
    path: string,
    { json, body, text = false }: { json?: unknown; body?: string; text?: boolean } = {},
    // eslint-disable-next-line @typescript-eslint/no-explicit-any -- réponse JSON du service, typée par chaque méthode
  ): Promise<any> {
    const headers: Record<string, string> = { 'User-Agent': userAgent, Accept: text ? '*/*' : 'application/json' };
    if (token) headers.Authorization = `Bearer ${token}`;
    if (json !== undefined) headers['Content-Type'] = 'application/json';
    else if (body !== undefined) headers['Content-Type'] = 'application/json; charset=utf-8';
    let response;
    try {
      response = await fetchImpl(`${base}${path}`, {
        method,
        headers,
        body: json !== undefined ? JSON.stringify(json) : body,
      });
    } catch (error) {
      throw new ServiceError(t('syncService.offline'), {
        code: 'offline',
        cause: error,
      });
    }
    if (response.ok) return text ? response.text() : response.json();
    const answer = await response.json().catch(() => ({}));
    const code = answer.code || (response.status === 401 ? 'signin' : response.status === 409 ? 'conflict' : '') || '';
    // Erreurs à code : message de l'application, dans sa langue ; sinon celui du service, avec son statut.
    const known = ['signin', 'blocked', 'identity-used', 'last-identity', 'conflict', 'size', 'quota'];
    const message = known.includes(code)
      ? t(`cloud.error.${code}`)
      : answer.error
        ? t('syncService.errorWith', { status: response.status, message: String(answer.error).replace(/\.$/, '') })
        : t('syncService.error', { status: response.status });
    // Même forme que les autres messages de l'application (« Synchronisation impossible : … »).
    const lower = /^\p{Lu}(\p{Ll}|['’])/u.test(message) ? message.charAt(0).toLowerCase() + message.slice(1) : message;
    throw new ServiceError(lower, {
      status: response.status,
      code,
    });
  }

  return {
    health: (): Promise<{ version?: string; providers?: string[] }> => call('GET', '/v1/health'),
    exchange: (code: string, nonce: string): Promise<SignInResult> =>
      call('POST', '/v1/auth/exchange', { json: { code, nonce } }),
    /** Compte : { account, identities: [{ id, provider, name }], quota, used, devices }. */
    account: (): Promise<CloudAccount> => call('GET', '/v1/account'),
    /** Page de connexion qui ajoute une autre identité (GitHub ou Google) au compte : { url }. */
    linkStart: (request: {
      provider: SyncProvider;
      port: number;
      nonce: string;
      device: string;
    }): Promise<{ url: string }> => call('POST', '/v1/auth/link', { json: request }),
    unlink: (id: string): Promise<CloudAccount> => call('DELETE', `/v1/identities/${encodeURIComponent(id)}`),
    logout: (): Promise<unknown> => call('POST', '/v1/auth/logout'),
    removeDevice: (id: string): Promise<unknown> => call('DELETE', `/v1/devices/${encodeURIComponent(id)}`),
    /** Éléments du compte : { version, items: [{ key, hash, size, version, modified }] }. */
    items: (): Promise<{ version: number; items: ServiceItem[] }> => call('GET', '/v1/items'),
    /** Valeur d'un élément, vérifiée par son empreinte. */
    async read(hash: string | undefined): Promise<unknown> {
      const text: string = await call('GET', `/v1/blobs/${hash}`, { text: true });
      if (sha256(text) !== hash) throw new ServiceError(t('syncService.corrupt'));
      return JSON.parse(text);
    },
    /** Envoie un élément ; `base` : empreinte actuelle sur le service selon ce poste ('' : absent). Renvoie l'empreinte. */
    async write(key: string, base: string, value: unknown): Promise<string> {
      const text = JSON.stringify(value);
      const hash = sha256(text);
      const query = new URLSearchParams({ key, base: base || '', hash });
      await call('PUT', `/v1/items?${query}`, { body: text });
      return hash;
    },
    remove: (key: string, base: string): Promise<unknown> =>
      call('DELETE', `/v1/items?${new URLSearchParams({ key, base })}`),
  };
}

function resultPage(ok: boolean, text: string): string {
  const title = ok ? t('syncService.page.ok') : t('syncService.page.failed');
  const entities: Record<string, string> = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' };
  const escape = (s: string) => s.replace(/[&<>"]/g, (c) => entities[c]);
  return `<!doctype html><html lang="${getLanguage()}"><meta charset="utf-8"><meta name="viewport" content="width=device-width">
<title>CV Studio</title><style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#eef3f8;color:#17263a;
font:16px system-ui,'Segoe UI',sans-serif}main{max-width:32rem;margin:24px;padding:28px 32px;border-radius:18px;background:#fff;
box-shadow:0 12px 40px rgba(21,59,120,.12)}h1{margin:0 0 12px;color:${ok ? '#153b78' : '#b42318'};font-size:1.3rem}
p{margin:0;line-height:1.5}</style><main><h1>${title}</h1><p>${escape(text)}</p></main></html>`;
}

/**
 * Connexion avec GitHub ou Google. `openUrl(url)` ouvre la page de connexion dans le navigateur.
 * Renvoie { token, account: { id, identity, provider, name }, device: { id, name } }. `signal` permet d'abandonner.
 * Avec `token` (clé d'un poste déjà connecté), le compte GitHub ou Google choisi est ajouté au compte de ce poste :
 * renvoie alors { linked: true, account, identities }.
 */
export function signIn({
  base = DEFAULT_SERVICE,
  provider,
  device,
  choose = false,
  token = '',
  openUrl,
  signal,
  fetchImpl,
}: {
  base?: string;
  provider: string;
  device: string;
  choose?: boolean;
  token?: string;
  openUrl: (url: string) => unknown;
  signal?: AbortSignal;
  fetchImpl?: typeof fetch;
}): Promise<SignInResult> {
  if (!isProvider(provider)) return Promise.reject(new ServiceError(t('syncService.unknownProvider')));
  const nonce = crypto.randomBytes(24).toString('base64url');
  return new Promise((resolve, reject) => {
    let settled = false;
    let timer: NodeJS.Timeout | null = null;
    const server = http.createServer((req, res) => {
      const url = new URL(req.url ?? '/', 'http://127.0.0.1');
      if (url.pathname !== LOCAL_PATH) {
        res.writeHead(404).end();
        return;
      }
      const received = url.searchParams.get('nonce');
      const sameNonce =
        received?.length === nonce.length && crypto.timingSafeEqual(Buffer.from(received), Buffer.from(nonce));
      const code = url.searchParams.get('code');
      if (!sameNonce || !code || settled) {
        res.writeHead(400, { 'Content-Type': 'text/html; charset=utf-8' });
        res.end(resultPage(false, t('syncService.page.foreign')));
        return;
      }
      createClient({ base, token, fetchImpl })
        .exchange(code, nonce)
        .then((result) => {
          const who = `${PROVIDERS[provider]} ${result.account?.name || ''}`.trim();
          res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
          res.end(
            resultPage(
              true,
              result.linked ? t('syncService.page.linked', { who }) : t('syncService.page.connected', { who }),
            ),
          );
          finish(null, result);
        })
        .catch((error) => {
          res.writeHead(400, { 'Content-Type': 'text/html; charset=utf-8' });
          res.end(resultPage(false, t('syncService.page.error', { error: error.message })));
          finish(error);
        });
    });

    function finish(error: unknown, result?: SignInResult): void {
      if (settled) return;
      settled = true;
      if (timer) clearTimeout(timer);
      signal?.removeEventListener('abort', onAbort);
      // Laisse partir la page de résultat avant de fermer le serveur.
      setTimeout(() => server.close(), 1000).unref?.();
      if (error) reject(error);
      else resolve(result as SignInResult);
    }
    const onAbort = () => finish(new ServiceError(t('syncService.cancelled'), { code: 'cancelled' }));
    if (signal?.aborted) {
      onAbort();
      return;
    }
    signal?.addEventListener('abort', onAbort);
    timer = setTimeout(
      () => finish(new ServiceError(t('syncService.expired'), { code: 'cancelled' })),
      SIGN_IN_TIMEOUT,
    );
    timer.unref?.();

    server.on('error', (error) => finish(new ServiceError(t('syncService.connectFailed', { error: error.message }))));
    server.listen(0, '127.0.0.1', async () => {
      const { port } = server.address() as AddressInfo;
      let url: string;
      if (token) {
        try {
          ({ url } = await createClient({ base, token, fetchImpl }).linkStart({ provider, port, nonce, device }));
        } catch (error) {
          finish(error);
          return;
        }
      } else {
        const query = new URLSearchParams({ provider, port: String(port), nonce, device });
        if (choose) query.set('choose', '1');
        url = `${base}/v1/auth/login?${query}`;
      }
      try {
        await openUrl(url);
      } catch (error) {
        finish(new ServiceError(t('syncService.browserFailed', { error: (error as Error).message })));
      }
    });
  });
}
