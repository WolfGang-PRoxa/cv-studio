// Pages publiques du service : accueil (GET /) et « Règles de confidentialité » (GET /privacy), en anglais, avec
// leur version française sous /fr et /fr/privacy. La page de confidentialité est demandée par Google pour publier
// l'écran de consentement ; elle décrit ce que fait réellement le service : la garder à jour quand il change.

const UPDATED = '2026-12-05';
const CONTACT = 'https://github.com/WolfGang-PRoxa/cv-studio/issues';

const FR = `
<h1>Règles de confidentialité</h1>
<p class="muted">Service de synchronisation de CV Studio (cv.romainpiau.dev) · mise à jour le ${UPDATED}</p>
<p>CV Studio est une application de bureau gratuite et open source (<a href="https://github.com/WolfGang-PRoxa/cv-studio">github.com/WolfGang-PRoxa/cv-studio</a>). Ce service ne sert qu'à une chose : retrouver vos CV sur chacun de vos ordinateurs, si vous activez la synchronisation par compte dans l'application.</p>
<h2>Ce qui est conservé</h2>
<ul>
<li><strong>Votre identité de connexion</strong> : l'identifiant de votre compte GitHub ou Google, et son nom (login GitHub ou adresse e-mail Google), pour reconnaître votre compte.</li>
<li><strong>Vos ordinateurs connectés</strong> : le nom de chaque ordinateur et une empreinte de la clé qui lui est remise.</li>
<li><strong>Vos données CV Studio</strong> : le CV de référence et les CV générés, tels que l'application les envoie (photo comprise), avec leur taille et leur date.</li>
</ul>
<h2>Ce qui n'est pas fait</h2>
<ul>
<li>L'accès obtenu auprès de GitHub ou de Google ne sert qu'une fois, à lire votre identité ; il est révoqué aussitôt. Aucun accès à vos dépôts, à vos e-mails ou à vos fichiers n'est demandé.</li>
<li>Vos données ne sont ni vendues, ni partagées, ni utilisées pour de la publicité ou des statistiques. Aucun cookie n'est déposé.</li>
</ul>
<h2>Où et combien de temps</h2>
<p>Les données sont hébergées par Cloudflare (Workers, R2, D1), chiffrées au repos par Cloudflare, sans chiffrement de bout en bout. Une donnée supprimée dans l'application est effacée du service après 30 jours. Cloudflare garde des journaux techniques des requêtes pendant une durée limitée.</p>
<h2>Vos choix</h2>
<p>Vous pouvez à tout moment désactiver la synchronisation ou déconnecter un ordinateur dans les paramètres de CV Studio : les données restent sur vos ordinateurs. Pour faire supprimer votre compte et toutes ses données du service, ou pour toute question : <a href="${CONTACT}">${CONTACT}</a>.</p>
`;

const EN = `
<h1>Privacy policy</h1>
<p class="muted">CV Studio sync service (cv.romainpiau.dev) · updated ${UPDATED}</p>
<p>CV Studio is a free, open source desktop app (<a href="https://github.com/WolfGang-PRoxa/cv-studio">github.com/WolfGang-PRoxa/cv-studio</a>). This service has one purpose: finding your CVs on each of your computers, if you turn on account sync in the app.</p>
<h2>What is stored</h2>
<ul>
<li><strong>Your sign-in identity</strong>: the ID of your GitHub or Google account and its name (GitHub login or Google email address), to recognize your account.</li>
<li><strong>Your connected computers</strong>: each computer's name and a hash of the key given to it.</li>
<li><strong>Your CV Studio data</strong>: the reference CV and generated CVs as the app sends them (photo included), with their size and date.</li>
</ul>
<h2>What is not done</h2>
<ul>
<li>The access obtained from GitHub or Google is used once, to read your identity, then revoked at once. No access to your repositories, emails or files is requested.</li>
<li>Your data is not sold, shared, or used for advertising or analytics. No cookies are set.</li>
</ul>
<h2>Where and for how long</h2>
<p>Data is hosted by Cloudflare (Workers, R2, D1), encrypted at rest by Cloudflare, without end-to-end encryption. Data deleted in the app is erased from the service after 30 days. Cloudflare keeps technical request logs for a limited time.</p>
<h2>Your choices</h2>
<p>You can turn sync off or disconnect a computer at any time in CV Studio's settings: the data stays on your computers. To have your account and all its data deleted from the service, or for any question: <a href="${CONTACT}">${CONTACT}</a>.</p>
`;

type Lang = 'en' | 'fr';

const HOME = {
  en: `
<h1>CV Studio sync service</h1>
<p>This service lets <a href="https://github.com/WolfGang-PRoxa/cv-studio">CV Studio</a>, a free, open source desktop app for writing CVs, find your reference CV and your generated CVs on each of your computers. You sign in from the app with a GitHub or Google account; there is nothing to do on this page.</p>
<p><a href="/privacy">Privacy policy</a> · <a href="https://github.com/WolfGang-PRoxa/cv-studio">Source code</a></p>`,
  fr: `
<h1>Service de synchronisation de CV Studio</h1>
<p>Ce service permet à <a href="https://github.com/WolfGang-PRoxa/cv-studio">CV Studio</a>, une application de bureau gratuite et open source pour rédiger ses CV, de retrouver votre CV de référence et vos CV générés sur chacun de vos ordinateurs. La connexion se fait depuis l'application, avec un compte GitHub ou Google : il n'y a rien à faire sur cette page.</p>
<p><a href="/fr/privacy">Règles de confidentialité</a> · <a href="https://github.com/WolfGang-PRoxa/cv-studio">Code source</a></p>`,
};

const TITLES = {
  home: { en: 'CV Studio sync service', fr: 'Service de synchronisation de CV Studio' },
  privacy: { en: 'CV Studio · Privacy policy', fr: 'CV Studio · Règles de confidentialité' },
};

/** Lien vers la même page dans l'autre langue. */
const SWITCH = {
  home: {
    en: '<a href="/fr" lang="fr" hreflang="fr">Français</a>',
    fr: '<a href="/" lang="en" hreflang="en">English</a>',
  },
  privacy: {
    en: '<a href="/fr/privacy" lang="fr" hreflang="fr">Français</a>',
    fr: '<a href="/privacy" lang="en" hreflang="en">English</a>',
  },
};

function htmlPage(kind: 'home' | 'privacy', lang: Lang, body: string): Response {
  const html = `<!doctype html><html lang="${lang}"><meta charset="utf-8"><meta name="viewport" content="width=device-width">
<title>${TITLES[kind][lang]}</title>
<style>body{margin:0;background:#eef3f8;color:#17263a;font:16px/1.55 system-ui,'Segoe UI',sans-serif}
main{max-width:46rem;margin:32px auto;padding:32px 40px;border-radius:18px;background:#fff;box-shadow:0 12px 40px rgba(21,59,120,.12)}
h1{margin:0 0 4px;color:#153b78;font-size:1.5rem}h2{margin:24px 0 6px;font-size:1.05rem}a{color:#1d5fc4}
.muted{margin-top:0;color:#5b6b80;font-size:.9rem}nav{text-align:right;font-size:.9rem}</style>
<main><nav>${SWITCH[kind][lang]}</nav>${body}</main></html>`;
  return new Response(html, {
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
      'Content-Language': lang,
      'Content-Security-Policy': "default-src 'none'; style-src 'unsafe-inline'",
    },
  });
}

export const privacyPage = (lang: Lang = 'en'): Response => htmlPage('privacy', lang, lang === 'fr' ? FR : EN);
export const homePage = (lang: Lang = 'en'): Response => htmlPage('home', lang, HOME[lang]);
