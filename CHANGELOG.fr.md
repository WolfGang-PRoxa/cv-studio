[English](CHANGELOG.md)

# Journal des modifications

Toutes les modifications notables de CV Studio sont décrites dans ce fichier.

Le format suit [Keep a Changelog](https://keepachangelog.com/fr/1.1.0/), et le projet respecte le [versionnage sémantique](https://semver.org/lang/fr/spec/v2.0.0.html). Le numéro de version se trouve uniquement dans `package.json`, et chaque release porte le tag `vX.Y.Z`.

## [Unreleased]

## [0.13.0] - 2026-12-22

### Ajouts

- **Paramètres → Mises à jour** a une option par étape, toutes activées par défaut : rechercher automatiquement, télécharger en arrière-plan, installer à la fermeture, afficher les nouveautés. L'application cherche maintenant au lancement, puis toutes les heures (de 30 minutes à 24 heures), et plus seulement au lancement. Si le téléchargement automatique est désactivé, un bouton « Télécharger » apparaît quand une version est trouvée.
- Après une mise à jour, une fenêtre montre une seule fois ce qui a changé depuis la version précédente, dans la langue de l'interface.
- Taille de l'interface, de 80 à 200 % : `Ctrl` + `=`, `Ctrl` + `-` et `Ctrl` + `0`, ou **Paramètres → Apparence**. Elle est mémorisée et ne change pas les CV exportés.
- Bouton « Offrir un café » en bas de la barre latérale, pour soutenir le développeur.

### Modifications

- L'interrupteur unique des mises à jour automatiques est remplacé par ces options. Là où il était désactivé, elles le sont toutes au départ.

## [0.12.0] - 2026-12-21

### Ajouts

- Des raccourcis clavier pour toute la fenêtre, comme dans les autres applications de bureau de WolfGang-PRoxa : `F1` affiche l'aide (la carte **Aide** des paramètres), `Ctrl` + `,` ouvre ou ferme les paramètres, `Ctrl` + `W` ferme la fenêtre. Ils marchent aussi quand le focus est dans l'aperçu du CV, et ne font rien derrière une fenêtre de dialogue.
- **Paramètres → Aide** liste les raccourcis clavier et mène au guide d'utilisation (ce README, dans la langue de l'interface).
- **Paramètres → Fenêtre → Garder CV Studio dans la zone de notification quand la fenêtre est fermée** (désactivé par défaut) : fermer la fenêtre la cache alors, et CV Studio reste prêt dans la zone de notification, en bas à droite de l'écran. Un clic sur son icône rouvre la fenêtre, son menu (clic droit) ouvre ou quitte l'application. Option désactivée, fermer la fenêtre quitte l'application, comme avant.

## [0.11.0] - 2026-12-13

### Modifications

- L'application est réécrite en TypeScript, avec une interface React construite par electron-vite. Elle a le même aspect et fonctionne comme avant : mêmes vues, mêmes données, mêmes paramètres, même synchronisation et mêmes mises à jour. Le code est désormais vérifié par le compilateur TypeScript, et l'interface a des tests d'utilisation pour chaque vue, lancés dans la vraie fenêtre.

### Corrections

- Nouveau CV : le libellé lu pour la case d'un élément (« Afficher : … ») était en français dans l'interface anglaise.
- Le bouton Annuler des dialogues de choix était en français dans l'interface anglaise.

## [0.10.0] - 2026-12-12

### Ajouts

- Interface en anglais, avec le français toujours proposé : Paramètres › Langue passe de l'une à l'autre à tout moment. Une nouvelle installation demande la langue au premier lancement (celle du système est suggérée) ; un poste qui utilisait déjà CV Studio reste en français sans rien demander. En anglais, les dates suivent le format britannique (jour/mois). Le journal des erreurs est écrit dans la langue choisie.
- CV d'exemple en anglais pour une nouvelle installation en anglais.
- Service de synchronisation 1.2.0 : page d'accueil et règles de confidentialité en anglais, avec leur version française sous `/fr` et `/fr/privacy` ; pages de connexion et messages d'erreur en anglais.
- Les textes fixes d'un CV (boutons de copie et de téléchargement, mode jour/nuit, fenêtre détaillée, libellés d'accessibilité) suivent la langue du CV lui-même (son champ « Langue du document »), pas celle de l'application : un CV en anglais reste entièrement en anglais.

### Modifications

- La mise en page s'adapte à la fenêtre sur toutes les tailles d'écran, sans largeur figée : les paramètres rangent leurs cartes en autant de colonnes que la largeur le permet (trois sur un écran 1440p), la liste des CV, la structure du CV de référence et le menu latéral s'élargissent avec la fenêtre, et rien ne déborde à la taille minimale de la fenêtre. Des tests automatiques de mise en page (`npm run test:layout`) vérifient chaque vue, de la fenêtre minimale à 2560 px.
- Barres de défilement assorties à l'application : curseur fin et arrondi à ses couleurs, sans flèches, en thème clair et sombre. Les zones qui défilent gardent la place de la barre en permanence : le contenu ne se décale plus quand une barre apparaît.
- Les CV (aperçu et page exportée) n'affichent plus aucune barre de défilement ; on défile toujours à la molette, au clavier ou au toucher.
- Le dépôt s'appelle maintenant `WolfGang-PRoxa/cv-studio` (anciennement `cv`) : mises à jour, « Signaler un problème » et liens du service de synchronisation y mènent. Les copies installées continuent de se mettre à jour, GitHub redirigeant l'ancien nom. Un poste qui publie ses CV dans `WolfGang-PRoxa/cv` passe tout seul au nouveau nom.
- Le journal des erreurs s'appelle maintenant `cv-studio.log` (`cv-studio.1.log`, `cv-studio.2.log`) ; les anciens fichiers `cv.log` sont renommés au premier lancement, leur historique est gardé.

### Corrections

- Aperçu : le bouton jour / nuit de la barre d'outils de l'aperçu et celui de la page du CV restent accordés ; basculer sur la page met à jour la barre d'outils, et l'aperçu suivant garde ce choix.

## [0.9.0] - 2026-12-06

### Ajouts

- Journal des erreurs : `%APPDATA%\CV Studio\logs\cv.log`, une ligne par événement avec la date, le niveau et la version de l'application, rotation à 1 Mo sur 3 fichiers (`cv.log`, `cv.1.log`, `cv.2.log`). Il note le lancement, les erreurs non prévues du processus principal et de la fenêtre, chaque commande en échec (enregistrement, export, synchronisation, publication GitHub, mises à jour) et chaque message d'erreur affiché. Les jetons, en-têtes d'autorisation, valeurs chiffrées, paramètres sensibles des adresses et le dossier personnel de l'utilisateur sont masqués avant l'écriture. Le journal reste toujours sur le poste, même quand les données sont dans un dossier synchronisé.
- Les messages d'erreur d'un vrai échec proposent « Copier les détails » (message, version, date, détail technique) et « Ouvrir le journal ». Une erreur non prévue affiche un message simple avec les mêmes boutons au lieu d'une boîte technique ; si la fenêtre plante, l'application propose de la recharger.
- Paramètres › Aide : ouverture du journal ou de son dossier, et « Signaler un problème », qui ouvre une issue GitHub déjà remplie (version, Windows, description et, au choix, les 50 dernières lignes du journal). Aucun compte n'est nécessaire dans l'application.

## [0.8.0] - 2026-12-05

### Ajouts

- Un seul compte de synchronisation pour GitHub et Google : dans Paramètres › Synchronisation entre postes, « Ajouter un compte Google » (ou GitHub) relie l'autre compte au même compte de synchronisation, et chacun des deux connecte alors aux mêmes données sur n'importe quel poste. Un compte relié peut être retiré (jamais le dernier). Un compte qui mène déjà à un autre compte de synchronisation contenant des données ne peut pas être ajouté.

## [0.7.0] - 2026-12-05

### Ajouts

- Synchronisation avec un compte GitHub ou Google : nouveau choix « Compte GitHub ou Google » dans Paramètres › Synchronisation entre postes. La connexion se fait dans le navigateur ; le CV de référence et les CV générés passent ensuite par le service de synchronisation de CV Studio (`cv.romainpiau.dev`), sans mot de passe à retenir. Le service ne lit que l'identité du compte et refuse un envoi qui écraserait une version arrivée entre-temps d'un autre poste. « Changer de compte » et « Se reconnecter » sont proposés dans la même carte. Le mode « Dossier synchronisé » reste disponible.
- Textes modifiables dans un CV généré : dans « Nouveau CV » et « Modifier le contenu », le crayon à côté d'un élément ouvre ses textes (titres, dates, descriptions…), modifiés dans ce CV seulement. Le CV de référence ne change pas, un élément modifié porte la mention « modifié », « Reprendre le texte de référence » rétablit l'original, et « Mettre à jour depuis la base » garde les textes modifiés.
- Dossier `cloudflare/` : le Worker du service de synchronisation (comptes GitHub et Google, contenus dans R2, liste des éléments dans D1, 100 Mo par compte, administration), avec ses tests.

### Suppressions

- Synchronisation « GitHub, chiffré » (Gist secret protégé par un mot de passe). Un poste qui l'utilisait passe en « Désactivée », garde toutes ses données et affiche un message, dans les paramètres et au lancement, qui l'invite à se connecter avec un compte GitHub ou Google. Le Gist n'est pas supprimé du compte GitHub.

## [0.6.1] - 2026-12-05

### Améliorations

- Les images ajoutées à un CV (photo et autres champs image) peuvent désormais peser jusqu'à 10 Mo au lieu de 4 Mo.

### Corrections

- Sans photo, l'en-tête du CV ne tasse plus le nom dans la colonne de la photo : les coordonnées restaient dans la colonne du milieu et chevauchaient le nom. L'en-tête retire désormais la colonne de la photo, à l'écran, sur petit écran et à l'impression.

## [0.6.0] - 2026-11-27

### Ajouts

- Licence MIT.
- README en anglais (`README.md`), avec la version française dans `README.fr.md`.
- Journal des modifications en anglais (`CHANGELOG.md`) et en français (`CHANGELOG.fr.md`).
- Prettier et ESLint, lancés par `npm run check` avant les vérifications existantes ; scripts `npm run format` et `npm run lint`.
- Tests unitaires (`npm test`, `node --test`) pour la détection des raccourcis, les tags des releases de CV et la fusion de la synchronisation.
- CI GitHub qui lance `npm run check` et `npm test` à chaque push et sur chaque pull request.
- Les releases sont construites et publiées par GitHub Actions à l'envoi d'un tag `vX.Y.Z` (`.github/workflows/release.yml`), avec des notes de version tirées des deux journaux des modifications (`scripts/changelog-notes.mjs`).

### Améliorations

- Tout le code est mis en forme avec Prettier.
- Les erreurs réseau renvoyées par la publication GitHub et la synchronisation conservent l'erreur d'origine comme cause.
- `npm run release` ne construit plus l'installeur et n'a plus besoin de GitHub CLI : il vérifie la version, les deux journaux des modifications et le tag, lance les vérifications et les tests, puis crée et envoie le tag `vX.Y.Z`.
- Prettier accepte les fins de ligne Windows (`endOfLine: auto`) : `npm run check` passe sur une copie du dépôt sous Windows.

### Suppressions

- Code inutilisé dans le rendu des CV.

## [0.5.0] - 2026-11-09

Première version décrite dans ce journal : elle résume ce que fait l'application à ce stade.

### Ajouts

- Éditeur du CV de référence : en-tête et trois zones (haut de page, colonne principale, colonne latérale), blocs déplacés par glisser-déposer, types de blocs (rubrique chronologique, encadré libre, carte lien, encadré de certification, bandeau), formulaires générés, fenêtres détaillées, animations, aperçu à la largeur de vrais écrans en mode jour ou nuit, annuler / rétablir et enregistrements versionnés.
- CV générés : arbre des éléments de la base à masquer, notes, aperçu en direct, mise à jour depuis une base plus récente en conservant les éléments masqués.
- Exports PDF (A4) et page HTML autonome.
- Publication d'un CV en release GitHub (PDF et page HTML, tags `cv-<nom>-v<n>`, jamais marquée « Latest »).
- Synchronisation entre postes, au choix dans les paramètres : dossier synchronisé (OneDrive, Dropbox…) ou Gist GitHub secret chiffré par un mot de passe (AES-256-GCM, scrypt), avec fusion à trois versions.
- Raccourcis Bureau et menu Démarrer : détection, création, réparation et remplacement.
- Taille et position de la fenêtre au lancement, réglées dans un cadre des écrans à l'échelle.
- Mises à jour automatiques depuis les releases GitHub (electron-updater), et script `npm run release` qui publie et vérifie une release.
- CV d'exemple fictif (Camille Martin) livré avec l'application : aucune donnée personnelle n'est livrée dans l'application ni dans le dépôt.
