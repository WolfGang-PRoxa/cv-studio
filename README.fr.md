[English](README.md)

# CV Studio

Application de bureau Windows pour tenir à jour un **CV de référence** et en générer des **variantes** : chaque CV généré reprend la base en masquant certains éléments (une rubrique, une expérience, une coordonnée, une fenêtre détaillée…). Les CV s'exportent en PDF ou en page HTML autonome, avec les animations et le mode jour / nuit.

L'interface est en anglais, avec le français toujours proposé (Paramètres › Langue).

<img src="build/icon.png" alt="Icône de CV Studio" width="512">

## Fonctionnalités

### Mes CV

- Liste des CV générés, avec aperçu en direct.
- Export en **PDF** (format A4, mise en page d'impression) ou en **page HTML** autonome, ouverture dans le navigateur.
- Renommage, duplication, suppression.
- **Publication sur GitHub** : le bouton « Publier » crée une release GitHub contenant le PDF et la page HTML du CV, avec un titre, un tag (`cv-<nom>-v<n>`, proposé automatiquement) et une description facultative. Les publications de chaque CV sont listées avec leurs fichiers, peuvent être relues depuis GitHub (« Actualiser ») ou supprimées. Un badge signale un CV modifié depuis sa dernière publication.
- Signalement des CV créés avant une modification de la base, et mise à jour en un clic : le contenu de la base est repris, les éléments masqués et les textes modifiés dans le CV sont conservés.

### Nouveau CV

- Nom et notes personnelles (destinataire, offre visée…).
- Arbre de tous les éléments du CV de référence : une case décochée masque l'élément et tout ce qu'il contient.
- Le crayon à côté d'un élément ouvre ses textes (titres, dates, descriptions…), modifiables dans ce CV seulement : le CV de référence ne change pas, et « Reprendre le texte de référence » rétablit l'original.
- Filtre de recherche dans l'arbre et aperçu instantané du résultat.

### CV de référence (éditeur)

- **Structure** : en-tête, puis trois zones (haut de page, colonne principale, colonne latérale). Les blocs se déplacent par glisser-déposer, y compris d'une zone à l'autre. Ils s'ajoutent, se dupliquent et se suppriment.
- **Types de blocs** : rubrique chronologique (formations, expériences), encadré libre, carte lien, encadré de certification, bandeau.
- **Contenu** : formulaires générés pour chaque bloc. Les listes d'entrées se réordonnent par glisser-déposer. Le sélecteur d'icônes et le choix d'image sont intégrés.
- **Fenêtres détaillées** : chaque encadré peut ouvrir une fenêtre détaillée, composée librement (projets, tuiles avec logo, panneaux d'information, cartes avec frise ou sous-cartes, score, image, notes…).
- **Animations** : arrivée de la carte, apparition des rubriques (fondu, zoom, glissement ou aucune), durées, inclinaison 3D selon la souris, effets de survol, ouverture des fenêtres détaillées. Chaque bloc peut choisir sa propre animation d'apparition.
- **Aperçu** : rendu à la largeur d'un vrai écran (grand écran, portable, tablette, mobile), en mode jour ou nuit. Le mode « Sélectionner » ouvre directement dans le formulaire l'élément cliqué dans l'aperçu.
- Annuler / rétablir (Ctrl+Z, Ctrl+Y) et enregistrement (Ctrl+S). Chaque enregistrement crée une nouvelle version de la base.

### Mise en forme du texte

Dans les champs de texte long :

- `**texte**` affiche le texte en gras ;
- un retour à la ligne est conservé dans le CV.

### Paramètres

- **Mises à jour**, une option par étape, toutes activées par défaut :
  - _Rechercher automatiquement les mises à jour_ : au lancement, puis toutes les heures (de 30 minutes à 24 heures) tant que l'application est ouverte, même dans la zone de notification ;
  - _Télécharger les mises à jour en arrière-plan_ : désactivé, un bouton « Télécharger » apparaît quand une version est trouvée ;
  - _Installer à la fermeture de l'application_ : désactivé, la version téléchargée ne s'installe qu'avec « Redémarrer et installer » ;
  - _Afficher les nouveautés après une mise à jour_ : une fenêtre résume, une seule fois, les changements depuis la version précédente.

  « Rechercher maintenant » et « Redémarrer et installer » restent toujours disponibles. Un poste où les mises à jour automatiques étaient désactivées avant la version 0.13.0 garde tout désactivé.

- **Synchronisation entre postes** : le CV de référence et les CV générés se retrouvent automatiquement sur chacun de ses ordinateurs. Trois choix :
  - _Désactivée_ (par défaut) : les données restent sur le poste ;
  - _Compte GitHub ou Google_ : connexion dans le navigateur avec un compte GitHub ou Google au service de synchronisation de CV Studio (`cv.romainpiau.dev`, un Worker Cloudflare : voir [cloudflare/README.fr.md](cloudflare/README.fr.md)). Le service ne lit que l'identité du compte, puis révoque aussitôt l'accès obtenu ; aucun accès aux dépôts, aux e-mails ou aux fichiers n'est demandé. Un compte GitHub et un compte Google peuvent mener au même compte de synchronisation (« Ajouter un compte Google », ou GitHub, dans la même carte). Le poste reçoit sa propre clé, gardée chiffrée par Windows. Envoi trois secondes après chaque enregistrement, récupération au lancement, au retour sur la fenêtre et toutes les dix minutes. Le service refuse un envoi qui écraserait une version arrivée entre-temps d'un autre poste : l'application refait alors la fusion. Les données sont gardées par le service sans chiffrement de bout en bout. Un CV modifié sur deux postes entre deux synchronisations est conservé en deux exemplaires ; pour le CV de référence, l'application demande quelle version garder et enregistre l'autre dans le dossier de l'application ;
  - _Dossier synchronisé_ : les données sont enregistrées dans un dossier choisi (OneDrive, Dropbox, Google Drive…), que ce service synchronise. Un dossier qui contient déjà des données (créées sur un autre poste) est utilisé tel quel ; sinon les données du poste y sont copiées. Une modification faite ailleurs est rechargée aussitôt ;

  Les paramètres (fenêtre, thème, jeton) restent propres à chaque poste. Le mode « GitHub, chiffré » (Gist secret, versions 0.5 et 0.6) a été retiré en 0.7.0 : un poste qui l'utilisait passe en « Désactivée », garde ses données et affiche un message qui l'invite à se connecter à un compte.

- **Raccourcis** : création d'un raccourci « CV Studio » sur le Bureau et dans le menu Démarrer. Pour chaque emplacement, l'application indique ce qu'elle trouve et agit en conséquence :
  - aucun raccourci : bouton « Créer le raccourci » ;
  - raccourci valide (y compris sous un autre nom, ou dans un sous-dossier du menu Démarrer) : il est signalé et rien n'est recréé ; il peut être affiché dans l'Explorateur ou mis à la corbeille ;
  - raccourci cassé ou vers une ancienne copie de l'application : bouton « Réparer », qui le fait pointer vers l'installation actuelle ;
  - fichier « CV Studio.lnk » qui ouvre un autre programme : remplacement uniquement après confirmation.

  Les raccourcis portent le nom de ceux de l'installeur : la désinstallation les retire aussi. L'état est relu à chaque retour dans l'application (raccourci supprimé depuis l'Explorateur, par exemple).

- **Fenêtre** : **Garder CV Studio dans la zone de notification quand la fenêtre est fermée** (désactivé par défaut). Désactivé, fermer la fenêtre quitte l'application. Activé, la fenêtre se cache et CV Studio reste prêt dans la zone de notification, en bas à droite de l'écran : un clic sur son icône rouvre la fenêtre, son menu (clic droit) propose **Ouvrir CV Studio** et **Quitter CV Studio**. La première fois que la fenêtre se cache, une notification signale que CV Studio tourne encore. L'icône n'existe que tant que l'option est activée.

  **Au lancement** : grande fenêtre (agrandie, par défaut) ou taille et position personnalisées. Le réglage personnalisé se fait dans un cadre qui représente les écrans à l'échelle : le rectangle de la fenêtre s'y déplace et s'y redimensionne à la souris (ou au clavier : flèches, Maj pour un pas plus grand, Alt pour redimensionner). Quatre champs (largeur, hauteur, position X, position Y) permettent un réglage précis. Si l'emplacement enregistré n'est plus visible (écran débranché), la fenêtre s'ouvre agrandie.

- **Publication sur GitHub** : dépôt cible (par défaut, celui de l'application) et connexion. L'application utilise le jeton personnel enregistré (chiffré par Windows, jamais transmis à l'interface), sinon celui de GitHub CLI (`gh auth login`). Un jeton à accès précis limité au dépôt, avec la permission « Contents » en lecture et écriture, suffit.
- **Langue** : anglais ou français, modifiable à tout moment. Une nouvelle installation la demande au premier lancement, en suggérant celle du système ; un poste qui utilisait déjà CV Studio avant la version 0.10.0 reste en français sans rien demander. En anglais, les dates suivent le format britannique (jour/mois), et le journal des erreurs est écrit dans la langue choisie. Le contenu des CV n'est jamais traduit ; les textes fixes d'un CV (boutons de copie et de téléchargement, mode jour/nuit, fenêtre détaillée) suivent sa propre « Langue du document ».
- **Apparence** : thème de l'application (selon Windows, clair ou sombre) et taille de l'interface, de 80 à 200 %. Les CV exportés ne dépendent ni de l'un ni de l'autre.
- **Données** : ouverture du dossier de données, export et import de la base en JSON, restauration de la base d'origine.
- **Aide** : les raccourcis clavier (ci-dessous), le **Guide d'utilisation** (cette page), ouverture du journal des erreurs ou de son dossier, et « Signaler un problème », qui ouvre une issue déjà remplie sur ce dépôt (voir « Journal des erreurs » ci-dessous). `F1` ouvre les paramètres sur cette carte.

### Raccourcis clavier

| Touche       | Action                                                                             |
| ------------ | ---------------------------------------------------------------------------------- |
| `F1`         | Afficher l'aide (**Paramètres → Aide**) ; un second appui revient en arrière       |
| `Ctrl` + `,` | Ouvrir ou fermer les paramètres (retour à la vue d'avant)                          |
| `Ctrl` + `W` | Fermer la fenêtre (quitte l'application, ou la cache dans la zone de notification) |
| `Ctrl` + `=` | Agrandir l'interface (jusqu'à 200 %)                                               |
| `Ctrl` + `-` | Réduire l'interface (jusqu'à 80 %)                                                 |
| `Ctrl` + `0` | Interface à 100 %                                                                  |
| `Ctrl` + `S` | Enregistrer le CV de référence                                                     |
| `Ctrl` + `Z` | Annuler (CV de référence)                                                          |
| `Ctrl` + `Y` | Rétablir (CV de référence)                                                         |

`F1`, `Ctrl` + `,` et `Ctrl` + `W` marchent dans toutes les vues, aussi quand le focus est dans l'aperçu du CV, mais pas derrière une fenêtre de dialogue. Quitter l'éditeur avec des modifications non enregistrées demande d'abord confirmation, comme avec la barre latérale. Les raccourcis de taille marchent partout, pavé numérique compris ; la taille est mémorisée.

### Soutien

« Offrir un café », en bas de la barre latérale, ouvre la page [Buy Me a Coffee](https://buymeacoffee.com/wolfgang_proxa) du développeur dans le navigateur.

## Installation

1. Télécharger `CV-Studio-Setup-<version>.exe` depuis la page [Releases](https://github.com/WolfGang-PRoxa/cv-studio/releases/latest).
2. Lancer l'installeur. L'application n'étant pas signée, Windows SmartScreen affiche un avertissement : choisir « Informations complémentaires » puis « Exécuter quand même ».

L'installation se fait pour l'utilisateur courant, sans droits administrateur.

## Mise à jour

Au lancement, puis toutes les heures, l'application vérifie les releases GitHub, télécharge la nouvelle version en arrière-plan et l'installe à la fermeture (ou tout de suite avec « Redémarrer et installer »), puis affiche les nouveautés. Chaque étape se désactive dans les paramètres ; il suffit alors de télécharger et lancer le nouvel installeur depuis la page [Releases](https://github.com/WolfGang-PRoxa/cv-studio/releases/latest). Les nouveautés de chaque version sont décrites dans le [CHANGELOG](CHANGELOG.fr.md).

## Données

Les données sont enregistrées dans `%APPDATA%\CV Studio` (la base et les CV peuvent être placés dans un dossier synchronisé, voir « Synchronisation entre postes ») :

| Fichier           | Contenu                                                                                                      |
| ----------------- | ------------------------------------------------------------------------------------------------------------ |
| `base.json`       | CV de référence (avec son numéro de version)                                                                 |
| `cvs/<id>.json`   | CV générés : nom, notes, éléments masqués, textes modifiés et instantané de la base au moment de la création |
| `settings.json`   | Paramètres de l'application (propres au poste)                                                               |
| `sync-state.json` | État de la dernière synchronisation distante (empreintes des éléments)                                       |

Au premier lancement, la base est initialisée avec un CV d'exemple fictif (Camille Martin) livré dans l'application, dans la langue choisie à ce lancement. Pour partir de son propre CV, utiliser « Importer une base (JSON) » dans les paramètres. Aucune donnée personnelle n'est livrée dans l'application ni dans ce dépôt public. La désinstallation conserve ce dossier.

Un CV généré conserve une copie de la base au moment de sa création : modifier la base ne change pas un CV déjà envoyé. La mise à jour depuis la base se fait sur demande, CV par CV.

### Journal des erreurs

L'application écrit son journal dans `%APPDATA%\CV Studio\logs\cv-studio.log`, jamais dans le dossier synchronisé. Chaque ligne indique la date, le niveau (`ERROR`, `WARN`, `INFO`), la version de l'application et la partie concernée, par exemple `2026-12-06 14:05:09 ERROR v0.9.0 [commande export:pdf] …`. Au-delà de 1 Mo, `cv-studio.log` devient `cv-studio.1.log`, puis `cv-studio.2.log` ; les lignes plus anciennes sont supprimées. Les jetons, en-têtes d'autorisation, valeurs chiffrées (`enc:…`), paramètres sensibles des adresses (`code`, `state`, `token`…) et le dossier personnel de l'utilisateur (remplacé par `%USERPROFILE%`) sont masqués avant toute écriture.

Les messages d'erreur d'un vrai échec proposent « Copier les détails » et « Ouvrir le journal ». « Signaler un problème », dans Paramètres › Aide, ouvre la page « New issue » de ce dépôt sur GitHub, déjà remplie avec la version, Windows, la description et, si la case est cochée, les 50 dernières lignes du journal : il reste à la relire et à la valider.

## Développement

Prérequis : Node.js 22 ou plus récent.

```bash
npm ci             # dépendances, sans modifier package-lock.json
npm run dev        # lance l'application en mode développement (la fenêtre se recharge à chaque modification)
npm start          # construit l'application dans out/ et la lance telle qu'elle sera installée
npm run build      # construit processus principal, préchargement et interface dans out/ (electron-vite)
npm run format     # met en forme tout le code avec Prettier
npm run lint       # analyse le code avec ESLint
npm run check      # Prettier (vérification) et ESLint
npm run typecheck  # TypeScript, sans construire
npm test           # tests unitaires (vitest, dossier test/) : rendu, identifiants, masquage, synchro, langues…
npm run test:layout  # tests de mise en page dans la vraie fenêtre, de 960 à 2560 px (Linux sans écran : xvfb-run -a)
npm run dist       # construit l'installeur dans dist/ sans le publier
```

La CI GitHub (`.github/workflows/ci.yml`) lance `npm run check`, `npm test` et, dans un job à part sous xvfb, `npm run test:layout` à chaque push et sur chaque pull request. Les releases ont leur propre workflow (voir plus bas).

### Publication d'une version

Les releases sont construites et publiées par GitHub Actions (`.github/workflows/release.yml`) à l'envoi d'un tag `vX.Y.Z`. Rien n'est construit sur le PC, et la publication d'une version ne demande ni jeton GitHub ni GitHub CLI.

1. Augmenter `version` dans `package.json` (format `X.Y.Z`, seule source du numéro : les mises à jour automatiques le comparent).
2. Déplacer les entrées de `[Unreleased]` vers une nouvelle section `## [X.Y.Z] - AAAA-MM-JJ` dans `CHANGELOG.md` et `CHANGELOG.fr.md`.
3. Committer et envoyer sur `main`.
4. Lancer le script de publication :

   ```bash
   npm ci             # seulement si les dépendances ont changé depuis la dernière installation
   npm run release
   ```

5. Suivre le workflow « Release » dans l'[onglet Actions](https://github.com/WolfGang-PRoxa/cv-studio/actions/workflows/release.yml) du dépôt.

`npm run release` (`scripts/release.mjs`) ne construit rien : il vérifie que la branche est `main`, qu'il ne reste aucune modification locale et que `main` n'a ni retard ni avance sur GitHub, que la version est au format `X.Y.Z`, que les deux journaux des modifications ont une entrée pour elle, et que le tag `vX.Y.Z` n'existe ni en local ni sur GitHub. Il lance ensuite `npm run check` et `npm test`, crée le tag annoté `vX.Y.Z`, l'envoie et affiche le lien vers le workflow.

Le workflow, ensuite :

- vérifie que le tag correspond à `package.json` et pointe sur un commit de `main`, puis lance `npm ci`, `npm run check` et `npm test` sous Windows ;
- tire les notes de version des deux journaux des modifications (`scripts/changelog-notes.mjs` : anglais, puis français) ;
- construit l'installeur avec electron-builder, sans le publier ;
- dans un job séparé, le seul autorisé à écrire dans le dépôt, crée la release `vX.Y.Z` en brouillon avec l'installeur, sa carte de blocs (`.blockmap`, pour les mises à jour différentielles) et `latest.yml`, que les applications installées consultent, puis la publie et la marque « Latest » ;
- vérifie que les trois fichiers sont présents dans la release et non vides.

`npm run dist` construit toujours un installeur dans `dist/` pour le tester sur le PC. Sans PC sous la main, le workflow **Test installer** (Actions › Test installer › Run workflow) construit le même installeur depuis n'importe quelle branche et le garde 7 jours en artefact, sans rien publier.

En cas d'échec du workflow :

1. Corriger le problème, committer et envoyer sur `main`.
2. Supprimer le tag sur GitHub et en local :

   ```bash
   git push --delete origin vX.Y.Z
   git tag -d vX.Y.Z
   ```

3. Si une release `vX.Y.Z` en brouillon a été créée, la supprimer depuis la page Releases du dépôt.
4. Relancer `npm run release`.

### Releases des CV et mises à jour de l'application

Les CV sont publiés dans le même dépôt que l'application. Les mises à jour automatiques lisent la release marquée « Latest » sur GitHub ; pour qu'une release de CV ne la remplace jamais :

- les tags des CV commencent par `cv-` (jamais `v<version>`) ;
- chaque release de CV est créée avec `make_latest: false`. Elle est d'abord créée en brouillon, les fichiers y sont joints, puis elle est publiée ; en cas d'échec, le brouillon est supprimé.

Une nouvelle version de l'application publiée par le workflow de release redevient « Latest » comme d'habitude. La description de chaque release de CV contient un repère invisible (`<!-- cv-studio {"cvId":…} -->`) qui la relie au CV de l'application.

### Structure du projet

```
src/
  main/                 Processus principal Electron (TypeScript)
    main.ts             Fenêtre, communication avec l'interface
    ipc.ts              Gestionnaires IPC typés (contrat dans shared/api.ts)
    storage.ts          Lecture et écriture des données
    exporter.ts         Exports PDF, HTML, JSON
    updater.ts          Mises à jour automatiques (electron-updater, testé)
    whats-new.ts        Nouveautés après une mise à jour, tirées des journaux livrés avec l'application
    support.ts          Bouton Buy Me a Coffee, que seul le propriétaire des applications peut masquer
    logger.ts           Journal d'erreurs (%APPDATA%\CV Studio\logs)
    log-core.ts         Lignes du journal, rotation et masquage des secrets (testé)
    github.ts           Publication des CV en releases GitHub
    sync.ts             Synchronisation entre ordinateurs (compte ou dossier)
    sync-service.ts     Client du service de synchronisation et connexion par le navigateur (testé)
    window-bounds.ts    Taille et position de la fenêtre au lancement
    tray.ts             Icône de la zone de notification (option « Garder CV Studio dans la zone de notification »)
    shortcuts.ts        Raccourcis du Bureau et du menu Démarrer
    shortcut-rules.ts   Détection d'un raccourci existant (vérifiée par les tests)
  preload/index.ts      Pont sécurisé vers l'interface (window.studio, construit en CommonJS)
  renderer/             Interface de l'application (React)
    App.tsx             Menu latéral et navigation entre les vues
    views/              Mes CV, génération, éditeur, paramètres
    components/         Aperçu, formulaires, cadre de position de la fenêtre, signalement
    ui/                 Boutons, icônes, notifications, dialogues
    lib/                État partagé de l'interface, messages de mise à jour
  locales/              en.json et fr.json, les textes de l'interface (mêmes clés, vérifiées par les tests)
  shared/api.ts         Contrat entre l'interface et le processus principal (types)
  shared/i18n.ts        Langue de l'interface : t(), pluriels, dates (testé)
  shared/keys.ts        Raccourcis clavier de toute la fenêtre : F1, Ctrl + virgule, Ctrl + W, zoom (testé)
  shared/zoom.ts        Tailles de l'interface (testé)
  shared/updates.ts     Réglages des mises à jour et moment de la prochaine recherche (testé)
  shared/changelog.ts   Lecture des journaux des modifications (testé)
  shared/github-tags.ts Règles des tags des releases de CV
  shared/report.ts      Issue GitHub préremplie pour « Signaler un problème » (testé)
  shared/sync-merge.ts  Fusion à trois versions pour la synchronisation (vérifiée par les tests)
  shared/cv/            Moteur des CV, partagé par l'interface et les exports
    types.ts            Types d'un CV, de ses blocs et composants
    schema.ts           Types de blocs et de composants, champs modifiables
    render.ts           Génération du HTML d'un CV
    icons.ts            Bibliothèque d'icônes et de logos
    cv-text.ts          Textes fixes d'un CV, dans la langue du CV
    sample-cv.json      CV d'exemple fictif livré avec l'application (français ; sample-cv.en.json en anglais)
    template/           Feuille de style et script intégrés à chaque CV (cv-runtime.ts, compilé à la construction)
electron.vite.config.ts Construction des trois parties (electron-vite)
cloudflare/             Service de synchronisation cv.romainpiau.dev (Worker Cloudflare, voir son README)
scripts/release.mjs     Publication d'une version : vérifications, puis envoi du tag vX.Y.Z
scripts/changelog-notes.mjs  Notes de version tirées des deux changelogs
scripts/cv-runtime-plugin.ts Compile le script des CV en JavaScript autonome (import avec ?script)
test/                   Tests unitaires (vitest)
test-ui/                Tests dans la vraie fenêtre : mise en page et utilisation de chaque vue (Playwright)
build/                  Icône de l'application
.github/workflows/      CI (vérifications et tests à chaque push) et release (tags vX.Y.Z)
```

### Fonctionnement du moteur de CV

Le CV est décrit par des données (voir `sample-cv.json`) : un en-tête, puis des blocs répartis dans trois zones. Chaque élément masquable porte un identifiant unique. `render.ts` produit une page HTML autonome, en retirant les éléments masqués. Le schéma (`schema.ts`) décrit chaque type de bloc et de composant ; l'éditeur en déduit automatiquement ses formulaires, et le générateur son arbre d'éléments. Ajouter un type de bloc consiste donc à le déclarer dans le schéma et à écrire son rendu.

## Licence

CV Studio est distribué sous licence [MIT](LICENSE).

## Crédits

Les logos d'IntelliJ IDEA et de GIMP proviennent de [Simple Icons](https://simpleicons.org) (licence CC0). Les autres logos de logiciels sont des dessins simplifiés. Les marques citées appartiennent à leurs détenteurs respectifs.
