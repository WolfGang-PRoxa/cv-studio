[Français](README.fr.md)

# CV Studio

Windows desktop app to maintain a **reference CV** and generate **variants** of it: each generated CV reuses the base while hiding some elements (a section, a job, a contact detail, a detail window…). CVs export to PDF or to a standalone HTML page, with animations and light / dark mode.

The interface is in English, with French always available (Settings › Language).

<img src="build/icon.png" alt="CV Studio icon" width="512">

## Features

### My CVs

- List of generated CVs, with a live preview.
- Export to **PDF** (A4, print layout) or to a standalone **HTML page**, opened in the browser.
- Rename, duplicate, delete.
- **Publish to GitHub**: the “Publish” button creates a GitHub release holding the CV’s PDF and HTML page, with a title, a tag (`cv-<name>-v<n>`, suggested automatically) and an optional description. Each CV’s releases are listed with their files, can be reloaded from GitHub (“Refresh”) or deleted. A badge flags a CV changed since its last release.
- CVs created before a change to the base are flagged and can be updated in one click: the base content is taken over, and hidden elements and texts edited in the CV are kept.

### New CV

- Name and personal notes (recipient, job offer…).
- Tree of every element of the reference CV: an unchecked box hides the element and everything inside it.
- The pencil next to an element opens its texts (titles, dates, descriptions…), which can be changed in this CV only: the reference CV does not change, and “Use the reference text” brings the original back.
- Search filter in the tree and instant preview of the result.

### Reference CV (editor)

- **Structure**: header, then three zones (top of page, main column, side column). Blocks move by drag and drop, including from one zone to another. They can be added, duplicated and deleted.
- **Block types**: timeline section (education, experience), free box, link card, certification box, banner.
- **Content**: forms generated for each block. Entry lists are reordered by drag and drop. Icon picker and image chooser are built in.
- **Detail windows**: each box can open a detail window, freely composed (projects, logo tiles, information panels, cards with a timeline or sub-cards, score, image, notes…).
- **Animations**: card entrance, section reveal (fade, zoom, slide or none), durations, 3D tilt following the mouse, hover effects, opening of detail windows. Each block can choose its own reveal animation.
- **Preview**: rendered at the width of a real screen (desktop, laptop, tablet, mobile), in light or dark mode. “Select” mode opens the element clicked in the preview directly in the form.
- Undo / redo (Ctrl+Z, Ctrl+Y) and save (Ctrl+S). Each save creates a new version of the base.

### Text formatting

In long text fields:

- `**text**` shows the text in bold;
- a line break is kept in the CV.

### Settings

- **Updates**, one option per step, all on by default:
  - _Check for updates automatically_: at launch, then every hour (from every 30 minutes to every 24 hours) while the app is open, notification area included;
  - _Download updates in the background_: off, a “Download” button appears when a version is found;
  - _Install when the app closes_: off, the downloaded version is only installed with “Restart and install”;
  - _Show what’s new after an update_: a window sums up the changes since the previous version, once.

  “Check now” and “Restart and install” are always available. A computer where automatic updates were turned off before version 0.13.0 keeps everything off.

- **Sync between computers**: the reference CV and generated CVs show up automatically on each of your computers. Three choices:
  - _Off_ (default): data stays on the computer;
  - _GitHub or Google account_: sign-in in the browser with a GitHub or Google account to the CV Studio sync service (`cv.romainpiau.dev`, a Cloudflare Worker: see [cloudflare/README.md](cloudflare/README.md)). The service only reads the account identity, then revokes the access it got at once; no access to repositories, emails or files is requested. A GitHub account and a Google account can lead to the same sync account (“Add a Google account”, or GitHub, in the same card). The computer gets its own key, kept encrypted by Windows. Upload three seconds after each save, download at launch, when returning to the window and every ten minutes. The service refuses an upload that would overwrite a version sent meanwhile by another computer: the app then merges again. Data is kept by the service without end-to-end encryption. A CV changed on two computers between two syncs is kept twice; for the reference CV, the app asks which version to keep and saves the other one in the app folder;
  - _Synced folder_: data is saved in a chosen folder (OneDrive, Dropbox, Google Drive…) that this service syncs. A folder that already holds data (created on another computer) is used as is; otherwise the computer’s data is copied into it. A change made elsewhere is reloaded at once;

  Settings (window, theme, token) stay specific to each computer. The “GitHub, encrypted” mode (secret Gist, versions 0.5 and 0.6) was removed in 0.7.0: a computer that used it switches to “Off”, keeps its data and shows a message inviting it to sign in to an account.

- **Shortcuts**: creates a “CV Studio” shortcut on the Desktop and in the Start menu. For each location, the app shows what it finds and acts accordingly:
  - no shortcut: “Create the shortcut” button;
  - valid shortcut (including under another name, or in a Start menu subfolder): it is reported and nothing is recreated; it can be shown in Explorer or moved to the Recycle Bin;
  - broken shortcut, or one pointing to an old copy of the app: “Repair” button, which points it to the current install;
  - a “CV Studio.lnk” file that opens another program: replaced only after confirmation.

  Shortcuts use the installer’s names, so uninstalling removes them too. Their state is read again each time you come back to the app (shortcut deleted from Explorer, for example).

- **Window**: **Keep CV Studio in the notification area when the window is closed** (off by default). Off, closing the window quits the app. On, the window hides and CV Studio stays ready in the notification area, at the bottom right of the screen: a click on its icon reopens the window, its menu (right-click) has **Open CV Studio** and **Quit CV Studio**. The first time the window hides, a notification says that CV Studio is still running. The icon only exists while the option is on.

  **At launch**: large window (maximized, default) or custom size and position. The custom setting is made in a frame that shows the screens to scale: the window rectangle moves and resizes there with the mouse (or the keyboard: arrows, Shift for a bigger step, Alt to resize). Four fields (width, height, X, Y) allow precise values. If the saved position is no longer visible (screen unplugged), the window opens maximized.

- **Publish to GitHub**: target repository (the app’s own by default) and sign-in. The app uses the saved personal token (encrypted by Windows, never sent to the interface), otherwise GitHub CLI’s (`gh auth login`). A fine-grained token limited to the repository, with the “Contents” permission in read and write, is enough.
- **Language**: English or French, switched at any time. A new install asks at the first launch, suggesting the system language; a computer that already used CV Studio before version 0.10.0 stays in French without being asked. Dates follow the British format in English (day/month), and the error log is written in the chosen language. The content of your CVs is never translated; the fixed texts of a CV (copy and download buttons, day/night mode, detail window) follow the CV's own “Document language”.
- **Appearance**: app theme (follow Windows, light or dark) and interface size, from 80% to 200%. Exported CVs do not depend on either.
- **Data**: open the data folder, export and import the base as JSON, restore the original base.
- **Help**: the keyboard shortcuts (below), the **User guide** (this page), open the error log or its folder, and “Report a problem”, which opens a pre-filled issue on this repository (see “Error log” below). `F1` opens the settings on this card.

### Keyboard shortcuts

| Key          | Action                                                                 |
| ------------ | ---------------------------------------------------------------------- |
| `F1`         | Show the help (**Settings → Help**); press again to go back            |
| `Ctrl` + `,` | Open or close the settings (back to the previous view)                 |
| `Ctrl` + `W` | Close the window (quits the app, or hides it in the notification area) |
| `Ctrl` + `=` | Make the interface larger (up to 200%)                                 |
| `Ctrl` + `-` | Make the interface smaller (down to 80%)                               |
| `Ctrl` + `0` | Interface at 100%                                                      |
| `Ctrl` + `S` | Save the reference CV                                                  |
| `Ctrl` + `Z` | Undo (reference CV)                                                    |
| `Ctrl` + `Y` | Redo (reference CV)                                                    |

`F1`, `Ctrl` + `,` and `Ctrl` + `W` work in every view, also with the focus in the CV preview, but not behind a dialog. Leaving the editor with unsaved changes asks first, as with the sidebar. The interface size shortcuts work everywhere, numeric keypad included; the size is remembered.

### Support

“Buy me a coffee”, at the bottom of the sidebar, opens the developer’s [Buy Me a Coffee](https://buymeacoffee.com/wolfgang_proxa) page in the browser.

## Installation

1. Download `CV-Studio-Setup-<version>.exe` from the [Releases](https://github.com/WolfGang-PRoxa/cv-studio/releases/latest) page.
2. Run the installer. Since the app is not signed, Windows SmartScreen shows a warning: choose “More info” then “Run anyway”.

The app is installed for the current user, without administrator rights.

## Updating

At launch, then every hour, the app checks GitHub releases, downloads the new version in the background and installs it on exit (or right away with “Restart and install”), then shows what’s new. Each step can be turned off in the settings; you then just download and run the new installer from the [Releases](https://github.com/WolfGang-PRoxa/cv-studio/releases/latest) page. What changed in each version is described in the [CHANGELOG](CHANGELOG.md).

## Data

Data is saved in `%APPDATA%\CV Studio` (the base and CVs can be placed in a synced folder, see “Sync between computers”):

| File              | Content                                                                              |
| ----------------- | ------------------------------------------------------------------------------------ |
| `base.json`       | Reference CV (with its version number)                                               |
| `cvs/<id>.json`   | Generated CVs: name, notes, hidden elements, edited texts and a snapshot of the base |
| `settings.json`   | App settings (specific to the computer)                                              |
| `sync-state.json` | State of the last remote sync (fingerprints of the elements)                         |

On first launch, the base is initialized with a fictional sample CV (Camille Martin) shipped with the app, in the language chosen at that launch. To start from your own CV, use “Import a base (JSON)” in the settings. No personal data ships in the app or in this public repository. Uninstalling keeps this folder.

A generated CV keeps a copy of the base as it was when it was created: changing the base does not change a CV already sent. Updating from the base is done on request, CV by CV.

### Error log

The app writes its log to `%APPDATA%\CV Studio\logs\cv-studio.log`, never to the synced folder. Each line holds the date, the level (`ERROR`, `WARN`, `INFO`), the app version and the part of the app concerned, for example `2026-12-06 14:05:09 ERROR v0.9.0 [commande export:pdf] …`. Past 1 MB, `cv-studio.log` becomes `cv-studio.1.log`, then `cv-studio.2.log`; older lines are deleted. Tokens, authorization headers, encrypted values (`enc:…`), sensitive URL parameters (`code`, `state`, `token`…) and the user's home folder (replaced by `%USERPROFILE%`) are masked before anything is written.

Error messages for a real failure offer “Copy details” and “Open log”. “Report a problem” in Settings › Help opens the GitHub “New issue” page of this repository, pre-filled with the version, Windows, the description and, if the box is ticked, the last 50 lines of the log: it only remains to review and submit it.

## Development

Requirements: Node.js 22 or later.

```bash
npm ci             # dependencies, without changing package-lock.json
npm run dev        # runs the app in development mode (the window reloads on each change)
npm start          # builds the app into out/ and runs it as it will be installed
npm run build      # builds main process, preload and interface into out/ (electron-vite)
npm run format     # formats all the code with Prettier
npm run lint       # analyzes the code with ESLint
npm run check      # Prettier (check) and ESLint
npm run typecheck  # TypeScript, without building
npm test           # unit tests (vitest, test/ folder): rendering, ids, hiding, sync, i18n…
npm run test:layout  # layout tests in the real window, at 960 to 2560 px (Linux without a screen: xvfb-run -a)
npm run dist       # builds the installer in dist/ without publishing it
```

GitHub CI (`.github/workflows/ci.yml`) runs `npm run check`, `npm test` and, in a separate job under xvfb, `npm run test:layout` on every push and on every pull request. Releases have their own workflow (see below).

### Publishing a version

Releases are built and published by GitHub Actions (`.github/workflows/release.yml`) when a `vX.Y.Z` tag is pushed. Nothing is built on the PC, and publishing a version needs neither a GitHub token nor GitHub CLI.

1. Bump `version` in `package.json` (`X.Y.Z` format, the only source of the number: automatic updates compare it).
2. Move the `[Unreleased]` entries to a new `## [X.Y.Z] - YYYY-MM-DD` section in `CHANGELOG.md` and `CHANGELOG.fr.md`.
3. Commit and push to `main`.
4. Run the release script:

   ```bash
   npm ci             # only if dependencies changed since the last install
   npm run release
   ```

5. Follow the “Release” workflow in the repository’s [Actions tab](https://github.com/WolfGang-PRoxa/cv-studio/actions/workflows/release.yml).

`npm run release` (`scripts/release.mjs`) builds nothing: it checks that the branch is `main`, that there are no local changes and that `main` is neither behind nor ahead of GitHub, that the version is in `X.Y.Z` format, that both changelogs have an entry for it, and that the `vX.Y.Z` tag exists neither locally nor on GitHub. It then runs `npm run check` and `npm test`, creates the annotated `vX.Y.Z` tag, pushes it and prints the link to the workflow.

The workflow then:

- checks that the tag matches `package.json` and points to a commit of `main`, then runs `npm ci`, `npm run check` and `npm test` on Windows;
- takes the release notes from both changelogs (`scripts/changelog-notes.mjs`: English, then French);
- builds the installer with electron-builder, without publishing it;
- in a separate job, the only one allowed to write to the repository, creates the `vX.Y.Z` release as a draft with the installer, its block map (`.blockmap`, for differential updates) and `latest.yml`, which installed apps read, then publishes it and marks it “Latest”;
- checks that the three files are on the release and not empty.

`npm run dist` still builds an installer in `dist/` to test it on the PC. Without a PC at hand, the **Test installer** workflow (Actions › Test installer › Run workflow) builds the same installer from any branch and keeps it 7 days as a workflow artifact, without publishing anything.

If the workflow fails:

1. Fix the problem, commit and push to `main`.
2. Delete the tag on GitHub and locally:

   ```bash
   git push --delete origin vX.Y.Z
   git tag -d vX.Y.Z
   ```

3. If a draft release `vX.Y.Z` was created, delete it on the repository’s Releases page.
4. Run `npm run release` again.

### CV releases and app updates

CVs are published in the same repository as the app. Automatic updates read the release marked “Latest” on GitHub; so that a CV release never replaces it:

- CV tags start with `cv-` (never `v<version>`);
- each CV release is created with `make_latest: false`. It is first created as a draft, the files are attached, then it is published; if something fails, the draft is deleted.

A new app version published by the release workflow becomes “Latest” again as usual. Each CV release description holds an invisible marker (`<!-- cv-studio {"cvId":…} -->`) that links it to the CV in the app.

### Project structure

```
src/
  main/                 Electron main process (TypeScript)
    main.ts             Window, communication with the interface
    ipc.ts              Typed IPC handlers (contract in shared/api.ts)
    storage.ts          Reading and writing data
    exporter.ts         PDF, HTML, JSON exports
    updater.ts          Automatic updates (electron-updater, tested)
    whats-new.ts        What's new after an update, from the changelogs shipped with the app
    support.ts          Buy Me a Coffee button, which only the owner of the apps can hide
    logger.ts           Error log (%APPDATA%\CV Studio\logs)
    log-core.ts         Log lines, rotation and masking of secrets (tested)
    github.ts           Publishing CVs as GitHub releases
    sync.ts             Sync between computers (account or folder)
    sync-service.ts     Sync service client and browser sign-in (tested)
    window-bounds.ts    Window size and position at launch
    tray.ts             Notification area icon (option “Keep CV Studio in the notification area”)
    shortcuts.ts        Desktop and Start menu shortcuts
    shortcut-rules.ts   Detection of an existing shortcut (checked by the tests)
  preload/index.ts      Secure bridge to the interface (window.studio, built as CommonJS)
  renderer/             App interface (React)
    App.tsx             Side menu and navigation between views
    views/              My CVs, generation, editor, settings
    components/         Preview, forms, window position frame, report dialog
    ui/                 Buttons, icons, toasts, dialogs
    lib/                Shared state of the interface, update messages
  locales/              en.json and fr.json, the interface texts (same keys, checked by tests)
  shared/api.ts         Contract between the interface and the main process (types)
  shared/i18n.ts        Interface language: t(), plurals, dates (tested)
  shared/keys.ts        Keyboard shortcuts of the whole window: F1, Ctrl + comma, Ctrl + W, zoom (tested)
  shared/zoom.ts        Interface sizes (tested)
  shared/updates.ts     Update settings and when to check again (tested)
  shared/changelog.ts   Reading the changelogs (tested)
  shared/github-tags.ts Rules for CV release tags
  shared/report.ts      Pre-filled GitHub issue for “Report a problem” (tested)
  shared/sync-merge.ts  Three-way merge for sync (checked by the tests)
  shared/cv/            CV engine, shared by the interface and the exports
    types.ts            Types of a CV, its blocks and components
    schema.ts           Block and component types, editable fields
    render.ts           HTML generation for a CV
    icons.ts            Icon and logo library
    cv-text.ts          Fixed texts of a CV, in the CV's own language
    sample-cv.json      Fictional sample CV shipped with the app (French; sample-cv.en.json in English)
    template/           Stylesheet and script embedded in each CV (cv-runtime.ts, compiled at build time)
electron.vite.config.ts Build of the three parts (electron-vite)
cloudflare/             cv.romainpiau.dev sync service (Cloudflare Worker, see its README)
scripts/release.mjs     Publishing a version: checks, then pushes the vX.Y.Z tag
scripts/changelog-notes.mjs  Release notes taken from both changelogs
scripts/cv-runtime-plugin.ts Compiles the CV script into standalone JavaScript (import with ?script)
test/                   Unit tests (vitest)
test-ui/                Tests in the real window: layout and use of each view (Playwright)
build/                  App icon
.github/workflows/      CI (checks and tests on every push) and release (vX.Y.Z tags)
```

### How the CV engine works

A CV is described by data (see `sample-cv.json`): a header, then blocks spread over three zones. Each element that can be hidden has a unique id. `render.ts` produces a standalone HTML page, leaving out hidden elements. The schema (`schema.ts`) describes each block and component type; the editor derives its forms from it automatically, and the generator its element tree. Adding a block type therefore means declaring it in the schema and writing its rendering.

## License

CV Studio is released under the [MIT](LICENSE) license.

## Credits

The IntelliJ IDEA and GIMP logos come from [Simple Icons](https://simpleicons.org) (CC0 license). Other software logos are simplified drawings. Trademarks belong to their respective owners.
