[Français](CHANGELOG.fr.md)

# Changelog

All notable changes to CV Studio are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project uses [Semantic Versioning](https://semver.org/spec/v2.0.0.html). The version number lives in `package.json` only, and each release is tagged `vX.Y.Z`.

## [Unreleased]

## [0.13.0] - 2026-12-22

### Added

- **Settings → Updates** has one option per step, all on by default: check automatically, download in the background, install when the app closes, show what’s new. The app now checks at launch, then every hour (from every 30 minutes to every 24 hours), instead of at launch only. With the automatic download off, a “Download” button appears when a version is found.
- After an update, a window shows what changed since the previous version, once, in the interface language.
- Interface size, from 80% to 200%: `Ctrl` + `=`, `Ctrl` + `-` and `Ctrl` + `0`, or **Settings → Appearance**. It is remembered, and does not change exported CVs.
- “Buy me a coffee” button at the bottom of the sidebar, to support the developer.

### Changed

- The single automatic updates switch is replaced by these options. Where it was off, they all start off.

## [0.12.0] - 2026-12-21

### Added

- Keyboard shortcuts for the whole window, as in the other WolfGang-PRoxa desktop apps: `F1` shows the help (the **Help** card of the settings), `Ctrl` + `,` opens or closes the settings, `Ctrl` + `W` closes the window. They also work with the focus in the CV preview, and do nothing behind a dialog.
- **Settings → Help** lists the keyboard shortcuts and links to the user guide (this README, in the interface language).
- **Settings → Window → Keep CV Studio in the notification area when the window is closed** (off by default): closing the window then hides it, and CV Studio stays ready in the notification area, at the bottom right of the screen. A click on its icon reopens the window, its menu (right-click) opens or quits the app. With the option off, closing the window quits the app, as before.

## [0.11.0] - 2026-12-13

### Changed

- The app is rewritten in TypeScript, with a React interface built by electron-vite. It looks and works as before: same views, same data, same settings, same sync and updates. The code is now checked by the TypeScript compiler, and the interface has usage tests for each view, run in the real window.

### Fixed

- New CV: the label read aloud for an element's checkbox (“Show: …”) was in French in the English interface.
- The Cancel button of the choice dialogs was in French in the English interface.

## [0.10.0] - 2026-12-12

### Added

- English interface, with French always available: Settings › Language switches between them at any time. A new install asks for the language at the first launch (the system language is suggested); a computer that already used CV Studio stays in French without being asked. Dates follow the British format in English (day/month). The error log is written in the chosen language.
- English sample CV for a new install in English.
- Sync service 1.2.0: home page and privacy policy in English, with French versions at `/fr` and `/fr/privacy`; sign-in pages and error messages in English.
- The fixed texts of a CV (copy and download buttons, day/night mode, detail window, accessibility labels) follow the CV's own language (its “Document language” field), not the app's: an English CV stays fully in English.

### Changed

- Layout adapts to the window on every screen size, with no fixed widths: Settings lay out their cards in as many columns as the width allows (three on a 1440p screen), the CV list, the reference CV's structure and the side menu widen with the window, and nothing overflows at the minimum window size. Automated layout tests (`npm run test:layout`) check every view from the minimum window to 2560 px.
- Scrollbars match the app: thin rounded thumb in the app's colours, no arrows, light and dark themes. Scrolling areas keep the bar's room at all times, so content no longer shifts when a bar appears.
- CVs (preview and exported page) show no scrollbar at all; scrolling with the wheel, keyboard or touch still works.
- The repository is now `WolfGang-PRoxa/cv-studio` (formerly `cv`): updates, “Report a problem” and the links of the sync service point to it. Installed copies keep updating, since GitHub redirects the old name. A computer that publishes CVs to `WolfGang-PRoxa/cv` switches to the new name by itself.
- The error log is now `cv-studio.log` (`cv-studio.1.log`, `cv-studio.2.log`); the previous `cv.log` files are renamed at the first launch, so their history is kept.

### Fixed

- Preview: the day/night button of the preview toolbar and the one on the CV page now stay in step; switching on the page updates the toolbar, and the next preview keeps that choice.

## [0.9.0] - 2026-12-06

### Added

- Error log: `%APPDATA%\CV Studio\logs\cv.log`, one line per event with date, level and app version, rotated at 1 MB over 3 files (`cv.log`, `cv.1.log`, `cv.2.log`). It records the launch, unexpected errors of the main process and of the window, every failed command (save, export, sync, GitHub publishing, updates) and every error message shown. Tokens, authorization headers, encrypted values, sensitive URL parameters and the user's home folder are masked before writing. The log always stays on the computer, even when data lives in a synced folder.
- Error messages for a real failure now offer “Copier les détails” (copy details: message, version, date, technical detail) and “Ouvrir le journal” (open the log). An unexpected error shows a plain message with the same buttons instead of a technical dialog; if the window crashes, the app offers to reload it.
- Settings › Help: open the log or its folder, and “Signaler un problème” (report a problem), which opens a pre-filled GitHub issue (version, Windows, description and, if chosen, the last 50 log lines). No account is needed in the app.

## [0.8.0] - 2026-12-05

### Added

- One sync account for GitHub and Google: in Settings › Sync between computers, “Add a Google account” (or GitHub) links the other account to the same sync account, so either one signs in to the same data on any computer. A linked account can be removed (never the last one). An account that already leads to another sync account holding data cannot be added.

## [0.7.0] - 2026-12-05

### Added

- Sync with a GitHub or Google account: new “GitHub or Google account” choice in Settings › Sync between computers. Sign-in happens in the browser; the reference CV and generated CVs then go through the CV Studio sync service (`cv.romainpiau.dev`), with no password to remember. The service only reads the account identity and refuses an upload that would overwrite a version sent meanwhile by another computer. “Change account” and “Sign in again” are offered in the same card. The “Synced folder” mode stays available.
- Edit texts in a generated CV: in New CV and Edit content, the pencil next to an element opens its texts (titles, dates, descriptions…), changed in that CV only. The reference CV does not change, an edited element is marked “edited”, “Use the reference text” brings the original back, and “Update from the base” keeps the edited texts.
- `cloudflare/` folder: the sync service Worker (GitHub and Google accounts, contents in R2, item list in D1, 100 MB per account, administration), with its tests.

### Removed

- “GitHub, encrypted” sync (secret Gist protected by a password). A computer that used it switches to “Off”, keeps all its data and shows a message, in Settings and at launch, inviting it to sign in with a GitHub or Google account. The Gist is not deleted from the GitHub account.

## [0.6.1] - 2026-12-05

### Changed

- Images added to a CV (photo and other image fields) can now weigh up to 10 MB instead of 4 MB.

### Fixed

- Without a photo, the CV header no longer squeezes the name into the photo column: the contact details stayed in the middle column and overlapped the name. The header now drops the photo column, on screen, on small screens and in print.

## [0.6.0] - 2026-11-27

### Added

- MIT license.
- English README (`README.md`), with the French version in `README.fr.md`.
- Changelog in English (`CHANGELOG.md`) and French (`CHANGELOG.fr.md`).
- Prettier and ESLint, run by `npm run check` before the existing checks; `npm run format` and `npm run lint` scripts.
- Unit tests (`npm test`, `node --test`) for shortcut detection, CV release tags and the sync merge.
- GitHub CI running `npm run check` and `npm test` on every push and pull request.
- Releases are built and published by GitHub Actions when a `vX.Y.Z` tag is pushed (`.github/workflows/release.yml`), with release notes taken from both changelogs (`scripts/changelog-notes.mjs`).

### Changed

- All the code is formatted with Prettier.
- Network errors re-thrown by GitHub publishing and sync keep the original error as their cause.
- `npm run release` no longer builds the installer nor needs GitHub CLI: it checks the version, both changelogs and the tag, runs the checks and tests, then creates and pushes the `vX.Y.Z` tag.
- Prettier accepts Windows line endings (`endOfLine: auto`), so `npm run check` passes on a Windows checkout.

### Removed

- Unused code in the CV renderer.

## [0.5.0] - 2026-11-09

First version described in this changelog: it sums up what the app does at this point.

### Added

- Reference CV editor: header and three zones (top, main column, side column), blocks moved by drag and drop, block types (timeline section, free box, link card, certification box, banner), generated forms, detail windows, animations, preview at real screen widths in light or dark mode, undo / redo and versioned saves.
- Generated CVs: tree of the base’s elements to hide, notes, live preview, update from a newer base while keeping hidden elements.
- PDF (A4) and standalone HTML exports.
- Publishing a CV as a GitHub release (PDF and HTML page, `cv-<name>-v<n>` tags, never marked “Latest”).
- Sync between computers, chosen in the settings: synced folder (OneDrive, Dropbox…) or secret GitHub Gist encrypted with a password (AES-256-GCM, scrypt), with a three-way merge.
- Desktop and Start menu shortcuts: detection, creation, repair and replacement.
- Window size and position at launch, set in a to-scale frame of the screens.
- Automatic updates from GitHub releases (electron-updater), and a `npm run release` script that publishes and verifies a release.
- Fictional sample CV (Camille Martin) shipped with the app: no personal data ships in the app or the repository.
