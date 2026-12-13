// \0rolldown/runtime.js
var __defProp = Object.defineProperty;
var __exportAll = (all, flags) => {
	let target = Object.setPrototypeOf({}, null);
	for (var name in all) __defProp(target, name, {
		get: all[name],
		enumerable: true
	});
	if (!(flags & 1)) __defProp(target, Symbol.toStringTag, { value: "Module" });
	return flags & 2 ? target : Object.preventExtensions(target);
};
// src/locales/en.json
var en_default = {
	"app.gistRetired": "Gist sync no longer exists: connect this computer to your account in the settings.",
	"app.leave.confirm": "Leave without saving",
	"app.leave.message": "Your current changes will be lost.",
	"app.leave.title": "Leave without saving?",
	"app.loadFailed": "Could not load: {error}",
	"app.unsavedChanges": "Unsaved changes",
	"appearance.dark": "Dark",
	"appearance.light": "Light",
	"appearance.subtitle": "App theme (CVs keep their own theme).",
	"appearance.system": "Same as Windows",
	"appearance.theme": "Theme",
	"appearance.title": "Appearance",
	"cloud.error.blocked": "this account can no longer use sync.",
	"cloud.error.conflict": "this element changed on the service since this computer last synced.",
	"cloud.error.identity-used": "this account already leads to another CV Studio account that contains data: it cannot be added to this one.",
	"cloud.error.last-identity": "this is the only way to sign in to this account: it cannot be removed.",
	"cloud.error.quota": "the sync space of this account is full.",
	"cloud.error.signin": "this computer was disconnected from the sync service: sign in again in the settings.",
	"cloud.error.size": "element too large for the sync service.",
	"common.cancel": "Cancel",
	"common.close": "Close",
	"common.confirm": "Confirm",
	"common.continue": "Continue",
	"common.delete": "Delete",
	"common.duplicate": "Duplicate",
	"common.edit": "Edit",
	"common.ok": "OK",
	"common.quoted": "“{text}”",
	"common.rename": "Rename",
	"common.retry": "Try again",
	"common.save": "Save",
	"common.untitled": "(untitled)",
	"data.export": "Export the base (JSON)",
	"data.exported": "Base exported: {path}",
	"data.hint": "The reference CV and generated CVs are saved in this folder. Nothing is sent elsewhere, except by sync when it is on, or when a CV is published.",
	"data.import": "Import a base (JSON)",
	"data.importConfirm.message": "The current base will be replaced by the imported file. Generated CVs keep their content.",
	"data.importConfirm.title": "Replace the reference CV?",
	"data.imported": "Base imported",
	"data.invalidFile": "This file does not contain a valid CV.",
	"data.openFolder": "Open the folder",
	"data.restore": "Restore the original base",
	"data.restoreConfirm.confirm": "Restore",
	"data.restoreConfirm.message": "The reference CV goes back to the one shipped with the app. Generated CVs keep their content.",
	"data.restoreConfirm.title": "Restore the original base?",
	"data.restored": "Original base restored",
	"data.saveFirst": "Save or discard the current changes first.",
	"data.title": "Data",
	"date.at": "{date}, {time}",
	"editor.actions": "Page buttons",
	"editor.actionsSub": "Floating buttons next to the CV card.",
	"editor.addBlock": "Add a block",
	"editor.animationsHint": "While editing, the preview shows no entrance animation, to stay readable. The button below replays the full opening of the CV.",
	"editor.animationsSub": "Settings applied to the whole CV. Each block can also choose its own reveal animation.",
	"editor.blockZone": "Block area",
	"editor.changedElsewhere": "The reference CV was changed on another computer. Saving here will replace that version.",
	"editor.deleteBlock.message": "“{label}” and all its content will be removed from the base (Ctrl+Z undoes it while the editor is open).",
	"editor.deleteBlock.title": "Delete the block?",
	"editor.detail": "Detail window",
	"editor.detailTitle": "Open the detail window of this block in the preview",
	"editor.document": "Document",
	"editor.documentSub": "Information of the generated page.",
	"editor.dragBlock": "Drag to move (also to another area)",
	"editor.heroSub": "Photo, name, subtitle and contact details.",
	"editor.nav.animations": "Animations",
	"editor.nav.animationsSub": "Arrival, reveal, 3D tilt",
	"editor.nav.document": "Document and buttons",
	"editor.nav.documentSub": "Title, footer, actions",
	"editor.nav.hero": "Header",
	"editor.noBlock": "No block. Drop a block here or add one.",
	"editor.redo": "Redo (Ctrl+Y)",
	"editor.replay": "Replay the animations in the preview",
	"editor.revert": "Discard",
	"editor.revertConfirm.message": "The reference CV goes back to its last saved version.",
	"editor.revertConfirm.title": "Discard the changes?",
	"editor.revertTitle": "Go back to the last saved version",
	"editor.saveFailed": "Could not save: {error}",
	"editor.saveTitle": "Save (Ctrl+S)",
	"editor.saved": "Reference CV saved (version {version})",
	"editor.savedVersion": "Saved · version {version}",
	"editor.structure": "CV structure",
	"editor.subtitle": "Content, layout and animations of the base shared by all generated CVs.",
	"editor.thisBlock": "this block",
	"editor.undo": "Undo (Ctrl+Z)",
	"editor.updatedElsewhere": "Reference CV updated from another computer",
	"editor.zone": "Area",
	"editor.zoneIs": "Area: {zone}",
	"error.copyDetails": "Copy details",
	"error.copyFailed": "Copy failed",
	"error.details.message": "Message: {message}",
	"error.details.technical": "Technical details:",
	"error.detailsCopied": "Details copied",
	"error.openLog": "Open log",
	"error.unexpected": "An unexpected problem occurred. It has been recorded in the log.",
	"error.unknown": "unknown error",
	"export.baseTitle": "Export the reference CV",
	"export.htmlTitle": "Export the CV as HTML",
	"export.importTitle": "Import a reference CV",
	"export.jsonData": "JSON data",
	"export.pdfDocument": "PDF document",
	"export.pdfTitle": "Export the CV as PDF",
	"export.webPage": "Web page",
	"form.addComponent": "Add the component",
	"form.addItem": "Add: {item}",
	"form.change": "Change",
	"form.chooseImage": "Choose an image",
	"form.componentType": "Type of component to add",
	"form.customSvg": "Custom SVG",
	"form.dragToMove": "Drag to move",
	"form.imageTooLarge": "Image too large (10 MB maximum).",
	"form.noSettings": "This component has no settings.",
	"form.none": "None",
	"form.pasteSvg": "Or paste a custom SVG",
	"form.remove": "Remove",
	"form.replace": "Replace",
	"form.richHint": "**text** for bold · Enter for a new line",
	"form.sizeKb": "{size} KB",
	"form.svgMustStart": "The code must start with <svg",
	"generator.boldHint": "**text** for bold",
	"generator.closeTexts": "Close the texts",
	"generator.collapse": "Collapse",
	"generator.collapseAll": "Collapse all",
	"generator.contentTitle": "Content · {name}",
	"generator.create": "Create the CV",
	"generator.created": "CV created",
	"generator.editTexts": "Edit the texts of this element in this CV",
	"generator.edited": "changed",
	"generator.editedCount.one": "{count} text changed",
	"generator.editedCount.other": "{count} texts changed",
	"generator.editedOnlyHere": "Changed in this CV only: the reference CV does not change.",
	"generator.editedTitle": "Texts changed in this CV",
	"generator.elements": "CV elements",
	"generator.expand": "Expand",
	"generator.filterPlaceholder": "Filter elements…",
	"generator.heroLocked": "The header is always shown",
	"generator.hiddenCount.one": "{count} hidden",
	"generator.hiddenCount.other": "{count} hidden",
	"generator.introExisting": "Unticked boxes hide the element (and everything in it) in this CV. The pencil edits its texts in this CV only.",
	"generator.introNew": "The CV is generated from the saved reference CV. Unticked boxes hide the element and everything in it; the pencil edits its texts in this CV only, without changing the reference CV.",
	"generator.name": "CV name",
	"generator.namePlaceholder": "E.g.: Summer job application — shop",
	"generator.nameRequired": "A name is needed to save the CV.",
	"generator.nameTaken.confirm": "Create anyway",
	"generator.nameTaken.message": "A CV named “{name}” already exists. Create a second CV with this name anyway?",
	"generator.nameTaken.title": "Name already used",
	"generator.notes": "Notes",
	"generator.notesPlaceholder": "Personal notes (optional): recipient, job offer…",
	"generator.referenceText": "Text of the reference CV",
	"generator.referenceTextIs": "Text of the reference CV: {text}",
	"generator.saved": "CV saved",
	"generator.showAll": "Show all",
	"generator.useReference": "Use the reference text",
	"github.cannotPublish": "Cannot publish: {error}",
	"github.checking": "Checking the connection…",
	"github.connected": "Connected to {repo} as {login}, via {source}.",
	"github.createToken": "Create a token on GitHub",
	"github.defaultRepo": "{repo} (app repository)",
	"github.deleteToken.button": "Delete the token",
	"github.deleteToken.message": "The saved token is erased from this computer. GitHub CLI will be used if it is signed in.",
	"github.deleteToken.title": "Delete the token?",
	"github.invalidRepo": "Invalid repository: enter “owner/name”.",
	"github.pasteToken": "Paste a token first.",
	"github.repo": "Repository",
	"github.repoDefault": "App repository used for publishing",
	"github.repoHint": "Empty: the app repository. CV releases have “cv-…” tags and are never marked “Latest”, so app updates are not affected. If the repository is public, published CVs are public too.",
	"github.repoPlaceholder": "owner/repository",
	"github.repoSet": "Publishing repository: {repo}",
	"github.saveToken": "Save the token",
	"github.savedToken": "the saved token",
	"github.subtitle": "Publish generated CVs as GitHub releases, with their PDF and HTML page.",
	"github.test": "Test the connection",
	"github.title": "Publishing on GitHub",
	"github.token": "Personal token (optional if GitHub CLI is signed in)",
	"github.tokenDeleted": "Token deleted",
	"github.tokenHint": "Fine-grained token limited to the repository, with the “Contents” permission in read and write. It is encrypted by Windows and never leaves this computer.",
	"github.tokenHintEnd": ". Without a token, the app uses the one of GitHub CLI (gh auth login).",
	"github.tokenSaved": "Token saved",
	"githubApi.colon": ": ",
	"githubApi.http401": "GitHub token refused (expired or invalid).",
	"githubApi.http403": "access denied by GitHub.",
	"githubApi.http403With": "access denied by GitHub: {message}.",
	"githubApi.http404": "repository not found, or token without access to this repository.",
	"githubApi.httpOther": "GitHub answered {status}.",
	"githubApi.invalidRepo": "invalid repository: enter “owner/name”.",
	"githubApi.invalidRepoSettings": "Invalid GitHub repository: enter “owner/name” in the settings.",
	"githubApi.noFile": "no file to publish.",
	"githubApi.noPush": "the account {login} is not allowed to publish in {repo}.",
	"githubApi.noToken": "no GitHub token configured.",
	"githubApi.noTokenHint": "no token: paste a personal token, or sign in with GitHub CLI (gh auth login).",
	"githubApi.noTokenSettings": "no GitHub token configured (see Settings › Publishing on GitHub).",
	"githubApi.onlyCvReleases": "only CV releases can be deleted here.",
	"githubApi.tagTaken": "a release already has this tag: choose another one.",
	"help.hint": "Errors are recorded in this log, without tokens or passwords. If something goes wrong, it helps to understand what happened: “Report a problem” opens a GitHub issue already filled in.",
	"help.openLogFolder": "Open the logs folder",
	"help.title": "Help",
	"icon.arrow-up-right": "Diagonal arrow",
	"icon.award": "Award",
	"icon.ball": "Ball / sport",
	"icon.book": "Book",
	"icon.briefcase": "Briefcase",
	"icon.calendar-check": "Calendar",
	"icon.camera": "Camera",
	"icon.car": "Car",
	"icon.code": "Code",
	"icon.cube": "Cube / package",
	"icon.download": "Download",
	"icon.external": "External link",
	"icon.eye-off": "Crossed-out eye",
	"icon.folder": "Folder",
	"icon.github": "GitHub",
	"icon.globe": "Globe / languages",
	"icon.graduation": "Degree",
	"icon.heart": "Heart",
	"icon.info": "Information",
	"icon.license": "Validation / licence",
	"icon.link": "Link",
	"icon.mail": "Email",
	"icon.monitor": "Screen",
	"icon.music": "Music",
	"icon.phone": "Phone",
	"icon.pin": "Location",
	"icon.star": "Star",
	"icon.tool": "Tool",
	"icon.user-plus": "Volunteering / add person",
	"icon.users": "People",
	"language.label": "Interface language",
	"language.setup.hint": "Use CV Studio in English",
	"language.setup.message": "Choose the language of CV Studio. You can change it at any time in the settings.",
	"language.subtitle": "Language of CV Studio. The content of your CVs is never translated.",
	"language.title": "Language",
	"library.baseChangedBadge": "Base changed since",
	"library.baseSubtitle": "Shared base of all generated CVs.",
	"library.copyName": "{name} (copy)",
	"library.createFirst": "Create a first CV",
	"library.dates": "Created on {created} · changed on {updated}",
	"library.delete.message": "“{name}” will be deleted for good. The reference CV is not affected.",
	"library.delete.title": "Delete this CV?",
	"library.deleted": "CV deleted",
	"library.duplicated": "CV duplicated",
	"library.editBase": "Edit the reference CV",
	"library.editContent": "Edit content",
	"library.editContentTitle": "Elements shown and texts of this CV",
	"library.empty": "No generated CV yet.",
	"library.emptyHint": "Generated CVs will appear here.",
	"library.exportFailed": "Export failed: {error}",
	"library.exportHtmlTitle": "Export as a standalone HTML page",
	"library.exportPdf": "Export as PDF",
	"library.exported": "CV exported: {path}",
	"library.hiddenCount.one": "{count} hidden element",
	"library.hiddenCount.other": "{count} hidden elements",
	"library.newCv": "New CV",
	"library.openFailed": "Could not open: {error}",
	"library.openInBrowser": "Open in the browser",
	"library.outdated.message": "This CV keeps the content of the base as it was when it was created. Updating takes the current content of the base, keeping the hidden elements and the texts changed in this CV; new elements of the base will be shown.",
	"library.outdated.title": "The reference CV has changed since this CV was created.",
	"library.outdated.update": "Update from the base",
	"library.publish": "Publish",
	"library.publish.chooseFile": "choose at least one file.",
	"library.publish.defaultName": "{name} (version {number})",
	"library.publish.failed": "Publishing failed: {error}",
	"library.publish.files": "File names",
	"library.publish.htmlPage": "HTML page",
	"library.publish.intro": "A release is created in the configured repository, with the chosen files. It is never marked “Latest”, so that it does not interfere with app updates.",
	"library.publish.invalid": "Cannot publish: {problem}",
	"library.publish.name": "Release title",
	"library.publish.notesPlaceholder": "Optional: who this CV is for, what changed…",
	"library.publish.step.files": "Preparing the files…",
	"library.publish.step.publish": "Publishing…",
	"library.publish.step.release": "Creating the release…",
	"library.publish.step.upload": "Uploading {name} ({index}/{total})…",
	"library.publish.tag": "Tag",
	"library.publish.tagTaken": "a release already has this tag.",
	"library.publish.title": "Publish on GitHub",
	"library.publish.unreachable.message": "The list of releases could not be read ({error}). Check the connection in Settings › Publishing on GitHub. Continue anyway?",
	"library.publish.unreachable.title": "GitHub unreachable",
	"library.publishTitle": "Publish this CV as a GitHub release (PDF and HTML)",
	"library.published": "CV published: {tag}",
	"library.releases.changed": "Changed since the last release",
	"library.releases.delete.message": "“{name}” ({tag}) and its files will be deleted from GitHub. Links already sent will stop working.",
	"library.releases.delete.title": "Delete this release?",
	"library.releases.deleteFailed": "Could not delete: {error}",
	"library.releases.deleteTitle": "Delete this release on GitHub",
	"library.releases.deleted": "Release deleted",
	"library.releases.download": "Download {name}",
	"library.releases.found.one": "{count} release found on GitHub",
	"library.releases.found.other": "{count} releases found on GitHub",
	"library.releases.none": "This CV has not been published yet. The “Publish” button creates a release with its PDF and its HTML page.",
	"library.releases.notFound": "No release of this CV on GitHub",
	"library.releases.readFailed": "Could not read the releases: {error}",
	"library.releases.refresh": "Refresh",
	"library.releases.refreshTitle": "Read the releases of this CV on GitHub again",
	"library.releases.title": "GitHub releases ({count})",
	"library.rename.label": "Name",
	"library.rename.title": "Rename the CV",
	"library.renamed": "CV renamed",
	"library.selectHint": "Select a CV in the list to show it.",
	"library.subtitle": "Variants generated from the reference CV by hiding some elements.",
	"library.updatedFromBase": "CV updated from the base",
	"log.captureStepFailed": "Step failed:",
	"log.processGone": "{type} stopped: {reason}",
	"log.reportOpened": "“New issue” page opened on GitHub",
	"log.startDev": "CV Studio {version} started (development)",
	"log.startInstalled": "CV Studio {version} started (installed)",
	"log.updateAvailable": "Version {version} available",
	"log.updateDownloaded": "Version {version} downloaded",
	"log.windowGone": "The window stopped: {reason} (code {code})",
	"main.crash.detail": "The problem has been recorded in the log. Changes already saved are not lost.",
	"main.crash.message": "The CV Studio window stopped unexpectedly.",
	"main.crash.reload": "Reload",
	"main.unsaved.detail": "They will be lost if the app is closed now.",
	"main.unsaved.message": "The reference CV has unsaved changes.",
	"nav.editor": "Reference CV",
	"nav.label": "Main navigation",
	"nav.library": "My CVs",
	"nav.settings": "Settings",
	"preview.day": "Day",
	"preview.device.laptop": "Laptop",
	"preview.device.mobile": "Mobile",
	"preview.device.tablet": "Tablet",
	"preview.device.wide": "Large screen",
	"preview.deviceTitle": "Simulated screen width",
	"preview.frameTitle": "CV preview",
	"preview.night": "Night",
	"preview.replay": "Animations",
	"preview.replayTitle": "Replay the opening animations",
	"preview.select": "Select",
	"preview.selectTitle": "Click an element of the preview to edit it",
	"preview.themeTitle": "Switch day / night in the preview",
	"report.button": "Report a problem",
	"report.description": "Description",
	"report.descriptionPlaceholder": "What happened, what you expected, and how to reproduce it.",
	"report.includeLog": "Attach the last 50 lines of the log (without tokens or personal paths)",
	"report.intro": "The “New issue” page of the CV Studio repository opens in the browser, already filled in: read it over and submit it with a GitHub account.",
	"report.openFailed": "Could not open GitHub: {error}",
	"report.opened": "GitHub page opened: confirm the issue in the browser.",
	"report.submit": "Open GitHub",
	"report.title": "Title",
	"report.titlePlaceholder": "E.g.: PDF export fails",
	"schema.banner": "Banner",
	"schema.bannerHint": "Highlighted message (availability, goal…).",
	"schema.bannerText": "Banner text",
	"schema.blue": "Blue",
	"schema.box": "Box",
	"schema.boxContent": "Box content",
	"schema.boxHint": "Free box (lists, tags, lines…) with an optional detail window.",
	"schema.boxTitle": "Box title",
	"schema.bullet": "Bullet",
	"schema.bulletCount.one": "{count} bullet",
	"schema.bulletCount.other": "{count} bullets",
	"schema.bulletItems": "Bullets",
	"schema.bullets": "Bulleted list",
	"schema.card": "Card",
	"schema.cardArrive": "Card arrival when opened",
	"schema.cardArriveDuration": "Arrival duration",
	"schema.cardItems": "Cards",
	"schema.cards": "Description cards",
	"schema.category": "Category",
	"schema.certification": "Certification box",
	"schema.certificationHint": "Title, score and picture (certification, degree…).",
	"schema.chip": "Chip",
	"schema.chips": "Chips",
	"schema.contact": "Contact detail",
	"schema.contact.email": "Email (copied on click)",
	"schema.contact.location": "Location (opens Google Maps)",
	"schema.contact.phone": "Phone (copied on click)",
	"schema.contact.text": "Plain text",
	"schema.contactUrl": "Link or Google Maps search (optional)",
	"schema.contacts": "Contact details",
	"schema.cvSetting": "General CV setting",
	"schema.date": "Date (line breaks allowed)",
	"schema.day": "Day",
	"schema.depth": "In depth",
	"schema.detail": "Detail window",
	"schema.detailContent": "Window content",
	"schema.detailEnabled": "Open a detail window on click",
	"schema.detailItem": "Detail",
	"schema.details": "Details",
	"schema.displayedText": "Displayed text",
	"schema.divider": "Divider",
	"schema.documentLanguage": "Document language",
	"schema.element": "Element",
	"schema.empty": "(empty)",
	"schema.english": "English",
	"schema.entries": "Entries",
	"schema.entry": "Entry",
	"schema.fade": "Fade",
	"schema.fadeUp": "Fade upwards",
	"schema.firstName": "First name (first line of the title)",
	"schema.firstNameDefault": "First name",
	"schema.footerLeft": "Footer: text on the left (optional)",
	"schema.footerRight": "Footer: text on the right (optional)",
	"schema.french": "French",
	"schema.fullWidth": "Full width",
	"schema.heading": "Heading",
	"schema.hero": "Header",
	"schema.hover": "Hover effects (cards and buttons lift)",
	"schema.icon": "Icon",
	"schema.iconColor": "Icon colour",
	"schema.imageAlt": "Image description (accessibility)",
	"schema.infoPanels": "Information panels",
	"schema.instant": "Instant",
	"schema.keyvalues": "Label / value lines",
	"schema.kicker": "Kicker",
	"schema.label": "Label",
	"schema.lastName": "Last name (second line of the title)",
	"schema.lead": "Bold start (optional)",
	"schema.leadPlaceholder": "E.g.: Sports:",
	"schema.line": "Line",
	"schema.lines": "Lines",
	"schema.link": "Link",
	"schema.linkCard": "Link card",
	"schema.linkCardHint": "Coloured card with an icon (GitHub profile, portfolio…).",
	"schema.linkLabel": "Link text",
	"schema.linkNoDetail": "Link (used if there is no detail window)",
	"schema.logoTiles": "Logo tiles",
	"schema.mainText": "Main text",
	"schema.meta": "Place / details",
	"schema.metaDescription": "Description (metadata)",
	"schema.modal": "Opening of detail windows",
	"schema.name": "Name",
	"schema.nameArrow": "Name ↗",
	"schema.newBox": "New box",
	"schema.newBullet": "New bullet",
	"schema.newCard": "New card",
	"schema.newContact": "New contact detail",
	"schema.newEntry": "New entry",
	"schema.newPanel": "New panel",
	"schema.newParagraph": "New paragraph",
	"schema.newProject": "New project",
	"schema.newSection": "New section",
	"schema.newSoftware": "New software",
	"schema.newSubcard": "New sub-card",
	"schema.night": "Night",
	"schema.noneF": "None",
	"schema.note": "Subtle note",
	"schema.openProfile": "Open the profile",
	"schema.openingTheme": "Theme when opened",
	"schema.optionalNote": "Note (optional)",
	"schema.pageTitle": "Page title (browser tab)",
	"schema.panel": "Panel",
	"schema.panels": "Panels",
	"schema.paragraph": "Paragraph",
	"schema.period": "Period",
	"schema.photoAlt": "Photo description (accessibility)",
	"schema.picture": "Picture",
	"schema.pictureAlt": "Picture description (accessibility)",
	"schema.profile": "Profile",
	"schema.profileBanner": "Profile banner",
	"schema.profileName": "Profile name",
	"schema.project": "Project",
	"schema.projects": "Projects",
	"schema.publicProfile": "Public profile",
	"schema.reveal": "Sections appear on scroll",
	"schema.revealAnimation": "Reveal animation",
	"schema.revealDuration": "Reveal duration",
	"schema.revealStagger": "Delay between neighbouring sections",
	"schema.score": "Highlighted score",
	"schema.scoreMention": "Score / grade",
	"schema.sectionLabel": "Section label",
	"schema.sectionTitle": "Section title",
	"schema.showDownload": "Show the “Download / Print” button",
	"schema.showTheme": "Show the “Day / night mode” button",
	"schema.slide": "Slide from the left",
	"schema.smallHeading": "Small heading",
	"schema.subcard": "Sub-card",
	"schema.subcards": "Sub-cards",
	"schema.subtitle": "Subtitle",
	"schema.tag": "Tag",
	"schema.tags": "Tags",
	"schema.text": "Text",
	"schema.tile": "Tile",
	"schema.tiles": "Tiles",
	"schema.tilt": "3D tilt of the card following the mouse",
	"schema.tiltX": "Maximum tilt up / down",
	"schema.tiltY": "Maximum tilt left / right",
	"schema.timeline": "Timeline (period + heading)",
	"schema.timelineBlock": "Timeline section",
	"schema.timelineBlockHint": "Education, experience… with dates and headings.",
	"schema.title": "Title",
	"schema.untitled": "(untitled)",
	"schema.value": "Value",
	"schema.viewRepository": "View the repository",
	"schema.year": "Year",
	"schema.zone.main": "Main column",
	"schema.zone.mainHint": "Wide column, on the left",
	"schema.zone.side": "Side column",
	"schema.zone.sideHint": "Narrow column, on the right",
	"schema.zone.top": "Top of page",
	"schema.zone.topHint": "Full width, below the header",
	"settings.subtitle": "App settings.",
	"shortcut.create": "Create the shortcut",
	"shortcut.delete": "Delete the shortcut",
	"shortcut.deleteConfirm.message": "“{name}” ({label}) will be moved to the Recycle Bin. The app is not uninstalled.",
	"shortcut.deleteConfirm.title": "Delete the shortcut?",
	"shortcut.description": "Edit the reference CV and generate CVs",
	"shortcut.error.check": "The shortcut was written, but it does not open the app.",
	"shortcut.error.unknownPlace": "Unknown shortcut location.",
	"shortcut.error.write": "Windows could not write the shortcut in {dir}.",
	"shortcut.failed": "Shortcut: {error}",
	"shortcut.footerDev": "Development version: the shortcut launches Electron with this project.",
	"shortcut.footerInstalled": "Shortcuts have the same name as the installer’s: uninstalling removes them too.",
	"shortcut.inStartMenu": "in the Start menu",
	"shortcut.kept": "The existing file was kept.",
	"shortcut.onDesktop": "on the Desktop",
	"shortcut.others.one": "Other shortcut to the app: {names}.",
	"shortcut.others.other": "Other shortcuts to the app: {names}.",
	"shortcut.place.desktop": "Desktop",
	"shortcut.place.startMenu": "Start menu",
	"shortcut.readFailed": "Could not read the shortcuts: {error}",
	"shortcut.repair": "Repair",
	"shortcut.replace": "Replace…",
	"shortcut.replaceConfirm.message": "Replace it with a shortcut to CV Studio? The old file will be overwritten.",
	"shortcut.replaceConfirm.title": "Replace the existing file?",
	"shortcut.result.already": "A shortcut already exists {where} (“{name}”): nothing was changed.",
	"shortcut.result.created": "Shortcut created {where}.",
	"shortcut.result.failed": "Operation failed {where}.",
	"shortcut.result.missing": "There is already no shortcut {where}.",
	"shortcut.result.removed": "Shortcut moved to the Recycle Bin ({where}).",
	"shortcut.result.repaired": "The existing shortcut {where} has been repaired: it now opens this installation.",
	"shortcut.result.replaced": "The old “CV Studio.lnk” file {where} has been replaced by a shortcut to CV Studio.",
	"shortcut.reveal": "Show in File Explorer",
	"shortcut.searching": "Looking for shortcuts…",
	"shortcut.status.broken": "{name} no longer works: the program it opens no longer exists{target}.",
	"shortcut.status.foreign": "A file {name} already exists, but it opens another program{target}.",
	"shortcut.status.none": "No shortcut.",
	"shortcut.status.ok": "Shortcut present: {name}.",
	"shortcut.status.otherName": "A shortcut to the app already exists under another name: {name}.",
	"shortcut.status.outdated": "{name} opens another copy of the app{target}. It can be repaired to open this installation.",
	"shortcut.status.unreadable": "A file {name} already exists, but it is not a readable shortcut.",
	"shortcut.subtitle": "Open CV Studio from the Desktop or the Start menu.",
	"shortcut.title": "Shortcuts",
	"shortcut.windowsOnly": "Shortcuts are only available on Windows.",
	"storage.cvWithoutId": "CV without an identifier",
	"sync.account": "{provider} account {login}",
	"sync.addAccount": "Add a {provider} account",
	"sync.cancelSignIn": "Cancel sign-in",
	"sync.changeAccount": "Change account…",
	"sync.changeFolder": "Change folder…",
	"sync.cloudHint1": "Connect this computer with the same account on each of your computers: the reference CV and generated CVs are sent and retrieved automatically, through the CV Studio sync service (cv.romainpiau.dev).",
	"sync.cloudHint2": "The service only reads the account identity (its name); no access to your repositories, emails or files is requested. If data is already on the service, it is merged with the data of this computer.",
	"sync.connected": "This computer is connected with the {provider} account {login}",
	"sync.disable.cloudMessage": "This computer is disconnected from the sync service: it will no longer send its changes or receive those of other computers. The data stays on this computer and on the service, for your other computers.",
	"sync.disable.confirm": "Turn off",
	"sync.disable.folderMessage": "The data of the synced folder is copied back to this computer, then the app saves it again in its own folder.",
	"sync.disable.title": "Turn off sync?",
	"sync.disabled": "Sync turned off",
	"sync.errorToast": "Sync: {error}",
	"sync.findingService": "Looking for the sync service…",
	"sync.folderAdopted": "Data from the synced folder used",
	"sync.folderCopied": "Data copied to the synced folder",
	"sync.gist.dismiss": "Don’t show again",
	"sync.gist.message": "Since version 0.7.0, connect this computer to your GitHub or Google account (“GitHub or Google account” choice) to find your data on your other computers. Your data is still on this computer, and the Gist stays in your GitHub account.",
	"sync.gist.title": "Encrypted Gist sync no longer exists",
	"sync.identities.one": "Add another account to be able to sign in with it too: it will lead to the same data.",
	"sync.identities.several": "Each of these accounts gives access to the same data, on any computer.",
	"sync.identities.title": "Sign-in to this account",
	"sync.linkPageOpen": "{provider} sign-in page opened in the browser: choose the account to add, then come back here.",
	"sync.linked": "{provider} account added: it can now sign in to this account",
	"sync.mode.cloud": "GitHub or Google account",
	"sync.mode.cloudHint": "Sign in with your account: data goes through the CV Studio sync service.",
	"sync.mode.folder": "Synced folder",
	"sync.mode.folderHint": "Data is saved in a OneDrive, Dropbox or Google Drive folder, which that service syncs.",
	"sync.mode.off": "Off",
	"sync.mode.offHint": "Data stays only on this computer.",
	"sync.now": "Sync now",
	"sync.questionMark": "?",
	"sync.serviceNotOpen": "Sign-in to the sync service is not open yet.",
	"sync.serviceUnreachable": "Sync service unreachable: check the Internet connection, then try again.",
	"sync.signInAgainWith": "Sign in again with {provider}",
	"sync.signInPageOpen": "{provider} sign-in page opened in the browser: finish signing in, then come back here.",
	"sync.signInWith": "Sign in with {provider}",
	"sync.status.active": "Sync active with the {account}.",
	"sync.status.error": "Sync failed: {error}",
	"sync.status.folder": "Data saved in {folder}.",
	"sync.status.off": "Data stays on this computer.",
	"sync.status.syncedAt": "Synced with the {account} at {time}.",
	"sync.status.syncing": "Syncing…",
	"sync.subtitle": "Find the reference CV and generated CVs automatically on each of your computers.",
	"sync.theAccount": "the account",
	"sync.title": "Sync between computers",
	"sync.unlink.message": "{name} will no longer sign in to this sync account. Computers already connected stay connected, and the data does not change.",
	"sync.unlink.title": "Remove the {provider} account?",
	"sync.unlinked": "{provider} account removed",
	"sync.usedHere": "used by this computer",
	"syncMain.baseConflict.detail": "This computer: version {localVersion}, saved on {localDate}.\nOther computer: version {remoteVersion}, saved on {remoteDate}.\n\nThe discarded version is saved in the app folder (discarded-base-….json).",
	"syncMain.baseConflict.keepLocal": "Keep the version of this computer",
	"syncMain.baseConflict.keepRemote": "Keep the version of the other computer",
	"syncMain.baseConflict.message": "The reference CV was changed on this computer and on another one since the last sync.",
	"syncMain.baseConflict.title": "Reference CV changed on two computers",
	"syncMain.busy": "the data is changing at the same time on another computer: trying again at the next sync.",
	"syncMain.chooseFolder.button": "Use this folder",
	"syncMain.chooseFolder.title": "Synced data folder",
	"syncMain.conflictCopy": "{name} (copy from {computer})",
	"syncMain.existing.detail": "The app will use it. The current data of this computer stays in the app folder and comes back if sync is turned off.",
	"syncMain.existing.message": "This folder already contains CV Studio data, probably from another computer.",
	"syncMain.existing.title": "Data already there",
	"syncMain.existing.use": "Use the data of the folder",
	"syncMain.folderMissing": "folder not found: {folder}. The data of this computer is used meanwhile.",
	"syncMain.keyMissing": "sync key missing: turn sync on again.",
	"syncMain.notConnected": "this computer is not connected to the service.",
	"syncMain.unknownDate": "unknown date",
	"syncService.browserFailed": "could not open the browser: {error}",
	"syncService.cancelled": "sign-in cancelled.",
	"syncService.connectFailed": "sign-in failed: {error}",
	"syncService.corrupt": "received content altered: try again later.",
	"syncService.error": "the sync service answered {status}.",
	"syncService.errorWith": "sync service error ({status}): {message}.",
	"syncService.expired": "sign-in expired: start it again.",
	"syncService.offline": "sync service unreachable (no Internet connection?).",
	"syncService.page.connected": "This computer is connected with the {who} account. You can close this tab and go back to CV Studio.",
	"syncService.page.error": "Sign-in failed: {error}",
	"syncService.page.failed": "Sign-in failed",
	"syncService.page.foreign": "This sign-in does not come from CV Studio, or it has expired: start it again.",
	"syncService.page.linked": "The {who} account can now also sign in to your CV Studio account. You can close this tab and go back to CV Studio.",
	"syncService.page.ok": "Signed in",
	"syncService.unknownProvider": "unknown sign-in provider.",
	"tag.characters": "the tag can only contain unaccented letters, digits, dots and hyphens.",
	"tag.invalid": "invalid tag.",
	"tag.prefix": "the tag must start with “{prefix}”.",
	"update.auto": "Check for and install updates automatically at launch",
	"update.autoHint": "The new version is downloaded in the background, then installed when the app closes.",
	"update.autoOff": "Automatic updates turned off",
	"update.autoOn": "Automatic updates turned on",
	"update.checkNow": "Check now",
	"update.devOnly": "Updates only apply to the installed version of the app.",
	"update.downloadedToast": "Update {version} downloaded",
	"update.error.noRelease": "no published version was found on GitHub.",
	"update.error.offline": "could not connect to GitHub.",
	"update.installed": "Installed version: {version}",
	"update.restartAndInstall": "Restart and install",
	"update.status.available": "Version {version} available: downloading…",
	"update.status.checking": "Checking for an update…",
	"update.status.downloaded": "Version {version} ready: it will be installed when the app closes.",
	"update.status.downloading": "Downloading the update: {percent}%",
	"update.status.error": "Update check failed: {message}",
	"update.status.idle": "No check since launch.",
	"update.status.upToDate": "The app is up to date.",
	"update.title": "Updates",
	"window.currentSaved": "Size and position of the current window saved",
	"window.custom": "Custom size and position",
	"window.customDescription": "The window opens exactly where chosen below.",
	"window.customHint": "Move the blue frame to choose the position, drag its edges or corners to choose the size. Values are in Windows pixels (scaling included).",
	"window.height": "Height",
	"window.maximized": "Large window",
	"window.maximizedHint": "The window opens maximized on the main screen (default).",
	"window.subtitle": "Size and position of the window the next times it opens.",
	"window.title": "Window at launch",
	"window.useCurrent": "Use the current window",
	"window.width": "Width",
	"window.x": "X position",
	"window.y": "Y position",
	"windowFrame.label": "App window (move or resize)",
	"windowFrame.primaryScreen": "Screen {index} (main)",
	"windowFrame.screen": "Screen {index}"
};
// src/shared/i18n.js
var DICTIONARIES = {
	en: en_default,
	fr: {
		"app.gistRetired": "La synchronisation par Gist n’existe plus : connectez ce poste à votre compte dans les paramètres.",
		"app.leave.confirm": "Quitter sans enregistrer",
		"app.leave.message": "Les modifications en cours seront perdues.",
		"app.leave.title": "Quitter sans enregistrer ?",
		"app.loadFailed": "Chargement impossible : {error}",
		"app.unsavedChanges": "Modifications non enregistrées",
		"appearance.dark": "Sombre",
		"appearance.light": "Clair",
		"appearance.subtitle": "Thème de l’application (les CV gardent leur propre thème).",
		"appearance.system": "Selon Windows",
		"appearance.theme": "Thème",
		"appearance.title": "Apparence",
		"cloud.error.blocked": "ce compte ne peut plus utiliser la synchronisation.",
		"cloud.error.conflict": "cet élément a changé sur le service depuis la dernière synchronisation de ce poste.",
		"cloud.error.identity-used": "ce compte mène déjà à un autre compte CV Studio qui contient des données : il ne peut pas être ajouté à celui-ci.",
		"cloud.error.last-identity": "c’est la seule façon de se connecter à ce compte : elle ne peut pas être retirée.",
		"cloud.error.quota": "l’espace de synchronisation de ce compte est plein.",
		"cloud.error.signin": "ce poste a été déconnecté du service de synchronisation : se reconnecter dans les paramètres.",
		"cloud.error.size": "élément trop lourd pour le service de synchronisation.",
		"common.cancel": "Annuler",
		"common.close": "Fermer",
		"common.confirm": "Confirmer",
		"common.continue": "Continuer",
		"common.delete": "Supprimer",
		"common.duplicate": "Dupliquer",
		"common.edit": "Modifier",
		"common.ok": "Valider",
		"common.quoted": "« {text} »",
		"common.rename": "Renommer",
		"common.retry": "Réessayer",
		"common.save": "Enregistrer",
		"common.untitled": "(sans titre)",
		"data.export": "Exporter la base (JSON)",
		"data.exported": "Base exportée : {path}",
		"data.hint": "Le CV de référence et les CV générés sont enregistrés dans ce dossier. Rien n’est envoyé ailleurs, sauf par la synchronisation si elle est activée, ou quand un CV est publié.",
		"data.import": "Importer une base (JSON)",
		"data.importConfirm.message": "La base actuelle sera remplacée par le fichier importé. Les CV générés conservent leur contenu.",
		"data.importConfirm.title": "Remplacer le CV de référence ?",
		"data.imported": "Base importée",
		"data.invalidFile": "Ce fichier ne contient pas un CV valide.",
		"data.openFolder": "Ouvrir le dossier",
		"data.restore": "Restaurer la base d’origine",
		"data.restoreConfirm.confirm": "Restaurer",
		"data.restoreConfirm.message": "Le CV de référence revient à celui livré avec l’application. Les CV générés conservent leur contenu.",
		"data.restoreConfirm.title": "Restaurer la base d’origine ?",
		"data.restored": "Base d’origine restaurée",
		"data.saveFirst": "Enregistrer ou abandonner d’abord les modifications en cours.",
		"data.title": "Données",
		"date.at": "{date} à {time}",
		"editor.actions": "Boutons de la page",
		"editor.actionsSub": "Boutons flottants à côté de la carte du CV.",
		"editor.addBlock": "Ajouter un bloc",
		"editor.animationsHint": "Pendant l’édition, l’aperçu s’affiche sans animation d’entrée pour rester lisible. Le bouton ci-dessous rejoue l’ouverture complète du CV.",
		"editor.animationsSub": "Réglages appliqués à tout le CV. Chaque bloc peut aussi choisir sa propre animation d’apparition.",
		"editor.blockZone": "Zone du bloc",
		"editor.changedElsewhere": "Le CV de référence a été modifié sur un autre poste. Enregistrer ici remplacera cette version.",
		"editor.deleteBlock.message": "« {label} » et tout son contenu seront retirés de la base (annulable avec Ctrl+Z tant que l’éditeur est ouvert).",
		"editor.deleteBlock.title": "Supprimer le bloc ?",
		"editor.detail": "Fenêtre détaillée",
		"editor.detailTitle": "Ouvrir la fenêtre détaillée de ce bloc dans l’aperçu",
		"editor.document": "Document",
		"editor.documentSub": "Informations de la page générée.",
		"editor.dragBlock": "Glisser pour déplacer (y compris vers une autre zone)",
		"editor.heroSub": "Photo, nom, sous-titre et coordonnées.",
		"editor.nav.animations": "Animations",
		"editor.nav.animationsSub": "Arrivée, apparition, inclinaison 3D",
		"editor.nav.document": "Document et boutons",
		"editor.nav.documentSub": "Titre, pied de page, actions",
		"editor.nav.hero": "En-tête",
		"editor.noBlock": "Aucun bloc. Déposer un bloc ici ou en ajouter un.",
		"editor.redo": "Rétablir (Ctrl+Y)",
		"editor.replay": "Rejouer les animations dans l’aperçu",
		"editor.revert": "Abandonner",
		"editor.revertConfirm.message": "Le CV de référence revient à sa dernière version enregistrée.",
		"editor.revertConfirm.title": "Abandonner les modifications ?",
		"editor.revertTitle": "Revenir à la dernière version enregistrée",
		"editor.saveFailed": "Enregistrement impossible : {error}",
		"editor.saveTitle": "Enregistrer (Ctrl+S)",
		"editor.saved": "CV de référence enregistré (version {version})",
		"editor.savedVersion": "Enregistré · version {version}",
		"editor.structure": "Structure du CV",
		"editor.subtitle": "Contenu, organisation et animations de la base commune à tous les CV générés.",
		"editor.thisBlock": "ce bloc",
		"editor.undo": "Annuler (Ctrl+Z)",
		"editor.updatedElsewhere": "CV de référence mis à jour depuis un autre poste",
		"editor.zone": "Zone",
		"editor.zoneIs": "Zone : {zone}",
		"error.copyDetails": "Copier les détails",
		"error.copyFailed": "Copie impossible",
		"error.details.message": "Message : {message}",
		"error.details.technical": "Détail technique :",
		"error.detailsCopied": "Détails copiés",
		"error.openLog": "Ouvrir le journal",
		"error.unexpected": "Un problème inattendu est survenu. Il a été noté dans le journal.",
		"error.unknown": "erreur inconnue",
		"export.baseTitle": "Exporter le CV de référence",
		"export.htmlTitle": "Exporter le CV en HTML",
		"export.importTitle": "Importer un CV de référence",
		"export.jsonData": "Données JSON",
		"export.pdfDocument": "Document PDF",
		"export.pdfTitle": "Exporter le CV en PDF",
		"export.webPage": "Page web",
		"form.addComponent": "Ajouter le composant",
		"form.addItem": "Ajouter : {item}",
		"form.change": "Changer",
		"form.chooseImage": "Choisir une image",
		"form.componentType": "Type de composant à ajouter",
		"form.customSvg": "SVG personnalisé",
		"form.dragToMove": "Glisser pour déplacer",
		"form.imageTooLarge": "Image trop lourde (10 Mo maximum).",
		"form.noSettings": "Ce composant n’a pas de réglage.",
		"form.none": "Aucune",
		"form.pasteSvg": "Ou coller un SVG personnalisé",
		"form.remove": "Retirer",
		"form.replace": "Remplacer",
		"form.richHint": "**texte** pour mettre en gras · Entrée pour revenir à la ligne",
		"form.sizeKb": "{size} Ko",
		"form.svgMustStart": "Le code doit commencer par <svg",
		"generator.boldHint": "**texte** pour mettre en gras",
		"generator.closeTexts": "Fermer les textes",
		"generator.collapse": "Replier",
		"generator.collapseAll": "Tout replier",
		"generator.contentTitle": "Contenu · {name}",
		"generator.create": "Créer le CV",
		"generator.created": "CV créé",
		"generator.editTexts": "Modifier les textes de cet élément dans ce CV",
		"generator.edited": "modifié",
		"generator.editedCount.one": "{count} texte modifié",
		"generator.editedCount.other": "{count} textes modifiés",
		"generator.editedOnlyHere": "Modifié dans ce CV seulement : le CV de référence ne change pas.",
		"generator.editedTitle": "Textes modifiés dans ce CV",
		"generator.elements": "Éléments du CV",
		"generator.expand": "Déplier",
		"generator.filterPlaceholder": "Filtrer les éléments…",
		"generator.heroLocked": "L’en-tête reste toujours affiché",
		"generator.hiddenCount.one": "{count} masqué",
		"generator.hiddenCount.other": "{count} masqués",
		"generator.introExisting": "Les cases décochées masquent l’élément (et tout ce qu’il contient) dans ce CV. Le crayon modifie ses textes dans ce CV seulement.",
		"generator.introNew": "Le CV est généré à partir du CV de référence enregistré. Les cases décochées masquent l’élément et tout ce qu’il contient ; le crayon modifie ses textes dans ce CV seulement, sans toucher au CV de référence.",
		"generator.name": "Nom du CV",
		"generator.namePlaceholder": "Ex. : Candidature job d’été — magasin",
		"generator.nameRequired": "Un nom est nécessaire pour enregistrer le CV.",
		"generator.nameTaken.confirm": "Créer quand même",
		"generator.nameTaken.message": "Un CV nommé « {name} » existe déjà. Créer quand même un second CV avec ce nom ?",
		"generator.nameTaken.title": "Nom déjà utilisé",
		"generator.notes": "Notes",
		"generator.notesPlaceholder": "Notes personnelles (facultatif) : destinataire, offre…",
		"generator.referenceText": "Texte du CV de référence",
		"generator.referenceTextIs": "Texte du CV de référence : {text}",
		"generator.saved": "CV enregistré",
		"generator.showAll": "Tout afficher",
		"generator.useReference": "Reprendre le texte de référence",
		"github.cannotPublish": "Publication impossible : {error}",
		"github.checking": "Vérification de la connexion…",
		"github.connected": "Connecté à {repo} en tant que {login}, via {source}.",
		"github.createToken": "Créer un jeton sur GitHub",
		"github.defaultRepo": "{repo} (dépôt de l’application)",
		"github.deleteToken.button": "Supprimer le jeton",
		"github.deleteToken.message": "Le jeton enregistré est effacé de cet ordinateur. GitHub CLI sera utilisé s’il est connecté.",
		"github.deleteToken.title": "Supprimer le jeton ?",
		"github.invalidRepo": "Dépôt invalide : indiquer « propriétaire/nom ».",
		"github.pasteToken": "Coller d’abord un jeton.",
		"github.repo": "Dépôt",
		"github.repoDefault": "Dépôt de l’application utilisé pour les publications",
		"github.repoHint": "Vide : dépôt de l’application. Les releases de CV ont des tags « cv-… » et ne sont jamais marquées « Latest », les mises à jour de l’application ne sont donc pas affectées. Si le dépôt est public, les CV publiés le sont aussi.",
		"github.repoPlaceholder": "propriétaire/dépôt",
		"github.repoSet": "Dépôt de publication : {repo}",
		"github.saveToken": "Enregistrer le jeton",
		"github.savedToken": "le jeton enregistré",
		"github.subtitle": "Publier les CV générés en releases GitHub, avec leur PDF et leur page HTML.",
		"github.test": "Tester la connexion",
		"github.title": "Publication sur GitHub",
		"github.token": "Jeton personnel (facultatif si GitHub CLI est connecté)",
		"github.tokenDeleted": "Jeton supprimé",
		"github.tokenHint": "Jeton à accès précis limité au dépôt, avec la permission « Contents » en lecture et écriture. Il est chiffré par Windows et ne quitte pas cet ordinateur.",
		"github.tokenHintEnd": ". Sans jeton, l’application utilise celui de GitHub CLI (gh auth login).",
		"github.tokenSaved": "Jeton enregistré",
		"githubApi.colon": " : ",
		"githubApi.http401": "jeton GitHub refusé (expiré ou invalide).",
		"githubApi.http403": "accès refusé par GitHub.",
		"githubApi.http403With": "accès refusé par GitHub : {message}.",
		"githubApi.http404": "dépôt introuvable, ou jeton sans accès à ce dépôt.",
		"githubApi.httpOther": "GitHub a répondu {status}.",
		"githubApi.invalidRepo": "dépôt invalide : indiquer « propriétaire/nom ».",
		"githubApi.invalidRepoSettings": "Dépôt GitHub invalide : indiquer « propriétaire/nom » dans les paramètres.",
		"githubApi.noFile": "aucun fichier à publier.",
		"githubApi.noPush": "le compte {login} n’a pas le droit de publier dans {repo}.",
		"githubApi.noToken": "aucun jeton GitHub configuré.",
		"githubApi.noTokenHint": "aucun jeton : coller un jeton personnel, ou se connecter avec GitHub CLI (gh auth login).",
		"githubApi.noTokenSettings": "aucun jeton GitHub configuré (voir Paramètres › Publication sur GitHub).",
		"githubApi.onlyCvReleases": "seules les releases de CV peuvent être supprimées ici.",
		"githubApi.tagTaken": "une release porte déjà ce tag : en choisir un autre.",
		"help.hint": "Les erreurs sont notées dans ce journal, sans jeton ni mot de passe. En cas de problème, il aide à comprendre ce qui s’est passé : « Signaler un problème » ouvre une issue GitHub déjà remplie.",
		"help.openLogFolder": "Ouvrir le dossier des journaux",
		"help.title": "Aide",
		"icon.arrow-up-right": "Flèche diagonale",
		"icon.award": "Récompense",
		"icon.ball": "Ballon / sport",
		"icon.book": "Livre",
		"icon.briefcase": "Mallette",
		"icon.calendar-check": "Calendrier",
		"icon.camera": "Appareil photo",
		"icon.car": "Voiture",
		"icon.code": "Code",
		"icon.cube": "Cube / paquet",
		"icon.download": "Téléchargement",
		"icon.external": "Lien externe",
		"icon.eye-off": "Œil barré",
		"icon.folder": "Dossier",
		"icon.github": "GitHub",
		"icon.globe": "Globe / langues",
		"icon.graduation": "Diplôme",
		"icon.heart": "Cœur",
		"icon.info": "Information",
		"icon.license": "Validation / permis",
		"icon.link": "Lien",
		"icon.mail": "E-mail",
		"icon.monitor": "Écran",
		"icon.music": "Musique",
		"icon.phone": "Téléphone",
		"icon.pin": "Localisation",
		"icon.star": "Étoile",
		"icon.tool": "Outil",
		"icon.user-plus": "Bénévolat / ajout de personne",
		"icon.users": "Personnes",
		"language.label": "Langue de l’interface",
		"language.setup.hint": "Utiliser CV Studio en français",
		"language.setup.message": "Choisissez la langue de CV Studio. Vous pourrez la changer à tout moment dans les paramètres.",
		"language.subtitle": "Langue de CV Studio. Le contenu de vos CV n’est jamais traduit.",
		"language.title": "Langue",
		"library.baseChangedBadge": "Base modifiée depuis",
		"library.baseSubtitle": "Base commune à tous les CV générés.",
		"library.copyName": "{name} (copie)",
		"library.createFirst": "Créer un premier CV",
		"library.dates": "Créé le {created} · modifié le {updated}",
		"library.delete.message": "« {name} » sera supprimé définitivement. Le CV de référence n’est pas affecté.",
		"library.delete.title": "Supprimer ce CV ?",
		"library.deleted": "CV supprimé",
		"library.duplicated": "CV dupliqué",
		"library.editBase": "Modifier le CV de référence",
		"library.editContent": "Modifier le contenu",
		"library.editContentTitle": "Éléments affichés et textes de ce CV",
		"library.empty": "Aucun CV généré pour l’instant.",
		"library.emptyHint": "Les CV générés apparaîtront ici.",
		"library.exportFailed": "Export impossible : {error}",
		"library.exportHtmlTitle": "Exporter en page HTML autonome",
		"library.exportPdf": "Exporter en PDF",
		"library.exported": "CV exporté : {path}",
		"library.hiddenCount.one": "{count} élément masqué",
		"library.hiddenCount.other": "{count} éléments masqués",
		"library.newCv": "Nouveau CV",
		"library.openFailed": "Ouverture impossible : {error}",
		"library.openInBrowser": "Ouvrir dans le navigateur",
		"library.outdated.message": "Ce CV conserve le contenu de la base au moment de sa création. La mise à jour reprend le contenu actuel de la base, en gardant les éléments masqués et les textes modifiés dans ce CV ; les nouveaux éléments de la base seront affichés.",
		"library.outdated.title": "Le CV de référence a été modifié depuis la création de ce CV.",
		"library.outdated.update": "Mettre à jour depuis la base",
		"library.publish": "Publier",
		"library.publish.chooseFile": "choisir au moins un fichier.",
		"library.publish.defaultName": "{name} (version {number})",
		"library.publish.failed": "Publication impossible : {error}",
		"library.publish.files": "Nom des fichiers",
		"library.publish.htmlPage": "Page HTML",
		"library.publish.intro": "Une release est créée dans le dépôt configuré, avec les fichiers choisis. Elle n’est jamais marquée « Latest », pour ne pas gêner les mises à jour de l’application.",
		"library.publish.invalid": "Impossible de publier : {problem}",
		"library.publish.name": "Titre de la release",
		"library.publish.notesPlaceholder": "Facultatif : à qui ce CV est destiné, ce qui a changé…",
		"library.publish.step.files": "Préparation des fichiers…",
		"library.publish.step.publish": "Publication…",
		"library.publish.step.release": "Création de la release…",
		"library.publish.step.upload": "Envoi de {name} ({index}/{total})…",
		"library.publish.tag": "Tag",
		"library.publish.tagTaken": "une release porte déjà ce tag.",
		"library.publish.title": "Publier sur GitHub",
		"library.publish.unreachable.message": "La liste des releases n’a pas pu être lue ({error}). Vérifier la connexion dans Paramètres › Publication sur GitHub. Continuer quand même ?",
		"library.publish.unreachable.title": "GitHub injoignable",
		"library.publishTitle": "Publier ce CV en release GitHub (PDF et HTML)",
		"library.published": "CV publié : {tag}",
		"library.releases.changed": "Modifié depuis la dernière publication",
		"library.releases.delete.message": "« {name} » ({tag}) et ses fichiers seront supprimés de GitHub. Les liens déjà envoyés ne fonctionneront plus.",
		"library.releases.delete.title": "Supprimer cette release ?",
		"library.releases.deleteFailed": "Suppression impossible : {error}",
		"library.releases.deleteTitle": "Supprimer cette release sur GitHub",
		"library.releases.deleted": "Release supprimée",
		"library.releases.download": "Télécharger {name}",
		"library.releases.found.one": "{count} publication trouvée sur GitHub",
		"library.releases.found.other": "{count} publications trouvées sur GitHub",
		"library.releases.none": "Ce CV n’a pas encore été publié. Le bouton « Publier » crée une release avec son PDF et sa page HTML.",
		"library.releases.notFound": "Aucune publication de ce CV sur GitHub",
		"library.releases.readFailed": "Lecture des releases impossible : {error}",
		"library.releases.refresh": "Actualiser",
		"library.releases.refreshTitle": "Relire les releases de ce CV sur GitHub",
		"library.releases.title": "Publications GitHub ({count})",
		"library.rename.label": "Nom",
		"library.rename.title": "Renommer le CV",
		"library.renamed": "CV renommé",
		"library.selectHint": "Sélectionner un CV dans la liste pour l’afficher.",
		"library.subtitle": "Variantes générées à partir du CV de référence, en masquant certains éléments.",
		"library.updatedFromBase": "CV mis à jour depuis la base",
		"log.captureStepFailed": "Étape en échec :",
		"log.processGone": "{type} arrêté : {reason}",
		"log.reportOpened": "Page « New issue » ouverte sur GitHub",
		"log.startDev": "Démarrage de CV Studio {version} (développement)",
		"log.startInstalled": "Démarrage de CV Studio {version} (installée)",
		"log.updateAvailable": "Version {version} disponible",
		"log.updateDownloaded": "Version {version} téléchargée",
		"log.windowGone": "La fenêtre s’est arrêtée : {reason} (code {code})",
		"main.crash.detail": "Le problème a été noté dans le journal. Les modifications déjà enregistrées ne sont pas perdues.",
		"main.crash.message": "La fenêtre de CV Studio s’est arrêtée de façon inattendue.",
		"main.crash.reload": "Recharger",
		"main.unsaved.detail": "Elles seront perdues si l’application est fermée maintenant.",
		"main.unsaved.message": "Le CV de référence contient des modifications non enregistrées.",
		"nav.editor": "CV de référence",
		"nav.label": "Navigation principale",
		"nav.library": "Mes CV",
		"nav.settings": "Paramètres",
		"preview.day": "Jour",
		"preview.device.laptop": "Portable",
		"preview.device.mobile": "Mobile",
		"preview.device.tablet": "Tablette",
		"preview.device.wide": "Grand écran",
		"preview.deviceTitle": "Largeur d’écran simulée",
		"preview.frameTitle": "Aperçu du CV",
		"preview.night": "Nuit",
		"preview.replay": "Animations",
		"preview.replayTitle": "Rejouer les animations d’ouverture",
		"preview.select": "Sélectionner",
		"preview.selectTitle": "Cliquer sur un élément de l’aperçu pour le modifier",
		"preview.themeTitle": "Basculer jour / nuit dans l’aperçu",
		"report.button": "Signaler un problème",
		"report.description": "Description",
		"report.descriptionPlaceholder": "Ce qui s’est passé, ce qui était attendu, et comment le reproduire.",
		"report.includeLog": "Joindre les 50 dernières lignes du journal (sans jetons ni chemin personnel)",
		"report.intro": "La page « New issue » du dépôt de CV Studio s’ouvre dans le navigateur, déjà remplie : il reste à la relire et à la valider avec un compte GitHub.",
		"report.openFailed": "Ouverture de GitHub impossible : {error}",
		"report.opened": "Page GitHub ouverte : il reste à valider l’issue dans le navigateur.",
		"report.submit": "Ouvrir GitHub",
		"report.title": "Titre",
		"report.titlePlaceholder": "Ex. : l’export PDF échoue",
		"schema.banner": "Bandeau",
		"schema.bannerHint": "Message mis en avant (disponibilité, objectif…).",
		"schema.bannerText": "Texte du bandeau",
		"schema.blue": "Bleu",
		"schema.box": "Encadré",
		"schema.boxContent": "Contenu de l’encadré",
		"schema.boxHint": "Encadré libre (listes, étiquettes, lignes…) avec fenêtre détaillée facultative.",
		"schema.boxTitle": "Titre de l’encadré",
		"schema.bullet": "Puce",
		"schema.bulletCount.one": "{count} puce",
		"schema.bulletCount.other": "{count} puces",
		"schema.bulletItems": "Puces",
		"schema.bullets": "Liste à puces",
		"schema.card": "Carte",
		"schema.cardArrive": "Arrivée de la carte à l’ouverture",
		"schema.cardArriveDuration": "Durée de l’arrivée",
		"schema.cardItems": "Cartes",
		"schema.cards": "Cartes descriptives",
		"schema.category": "Catégorie",
		"schema.certification": "Encadré certification",
		"schema.certificationHint": "Titre, score et visuel (certification, diplôme…).",
		"schema.chip": "Pastille",
		"schema.chips": "Pastilles",
		"schema.contact": "Coordonnée",
		"schema.contact.email": "E-mail (copie au clic)",
		"schema.contact.location": "Localisation (ouvre Google Maps)",
		"schema.contact.phone": "Téléphone (copie au clic)",
		"schema.contact.text": "Texte simple",
		"schema.contactUrl": "Lien ou recherche Google Maps (facultatif)",
		"schema.contacts": "Coordonnées",
		"schema.cvSetting": "Réglage général du CV",
		"schema.date": "Date (retour à la ligne possible)",
		"schema.day": "Jour",
		"schema.depth": "En profondeur",
		"schema.detail": "Fenêtre détaillée",
		"schema.detailContent": "Contenu de la fenêtre",
		"schema.detailEnabled": "Ouvrir une fenêtre détaillée au clic",
		"schema.detailItem": "Détail",
		"schema.details": "Détails",
		"schema.displayedText": "Texte affiché",
		"schema.divider": "Séparateur",
		"schema.documentLanguage": "Langue du document",
		"schema.element": "Élément",
		"schema.empty": "(vide)",
		"schema.english": "Anglais",
		"schema.entries": "Entrées",
		"schema.entry": "Entrée",
		"schema.fade": "Fondu",
		"schema.fadeUp": "Fondu vers le haut",
		"schema.firstName": "Prénom (première ligne du titre)",
		"schema.firstNameDefault": "Prénom",
		"schema.footerLeft": "Pied de page : texte à gauche (facultatif)",
		"schema.footerRight": "Pied de page : texte à droite (facultatif)",
		"schema.french": "Français",
		"schema.fullWidth": "Pleine largeur",
		"schema.heading": "Intitulé",
		"schema.hero": "En-tête",
		"schema.hover": "Effets de survol (soulèvement des cartes et boutons)",
		"schema.icon": "Icône",
		"schema.iconColor": "Couleur de l’icône",
		"schema.imageAlt": "Description de l’image (accessibilité)",
		"schema.infoPanels": "Panneaux d’information",
		"schema.instant": "Instantanée",
		"schema.keyvalues": "Lignes libellé / valeur",
		"schema.kicker": "Surtitre",
		"schema.label": "Libellé",
		"schema.lastName": "Nom (deuxième ligne du titre)",
		"schema.lead": "Début en gras (facultatif)",
		"schema.leadPlaceholder": "Ex. : Sports :",
		"schema.line": "Ligne",
		"schema.lines": "Lignes",
		"schema.link": "Lien",
		"schema.linkCard": "Carte lien",
		"schema.linkCardHint": "Carte colorée avec icône (profil GitHub, portfolio…).",
		"schema.linkLabel": "Texte du lien",
		"schema.linkNoDetail": "Lien (utilisé si aucune fenêtre détaillée)",
		"schema.logoTiles": "Tuiles avec logo",
		"schema.mainText": "Texte principal",
		"schema.meta": "Lieu / précisions",
		"schema.metaDescription": "Description (métadonnée)",
		"schema.modal": "Ouverture des fenêtres détaillées",
		"schema.name": "Nom",
		"schema.nameArrow": "Nom ↗",
		"schema.newBox": "Nouvel encadré",
		"schema.newBullet": "Nouvelle puce",
		"schema.newCard": "Nouvelle carte",
		"schema.newContact": "Nouvelle coordonnée",
		"schema.newEntry": "Nouvelle entrée",
		"schema.newPanel": "Nouveau panneau",
		"schema.newParagraph": "Nouveau paragraphe",
		"schema.newProject": "Nouveau projet",
		"schema.newSection": "Nouvelle rubrique",
		"schema.newSoftware": "Nouveau logiciel",
		"schema.newSubcard": "Nouvelle sous-carte",
		"schema.night": "Nuit",
		"schema.noneF": "Aucune",
		"schema.note": "Note discrète",
		"schema.openProfile": "Ouvrir le profil",
		"schema.openingTheme": "Thème à l’ouverture",
		"schema.optionalNote": "Note (facultative)",
		"schema.pageTitle": "Titre de la page (onglet du navigateur)",
		"schema.panel": "Panneau",
		"schema.panels": "Panneaux",
		"schema.paragraph": "Paragraphe",
		"schema.period": "Période",
		"schema.photoAlt": "Description de la photo (accessibilité)",
		"schema.picture": "Visuel",
		"schema.pictureAlt": "Description du visuel (accessibilité)",
		"schema.profile": "Profil",
		"schema.profileBanner": "Bandeau de profil",
		"schema.profileName": "Nom du profil",
		"schema.project": "Projet",
		"schema.projects": "Projets",
		"schema.publicProfile": "Profil public",
		"schema.reveal": "Apparition des rubriques au défilement",
		"schema.revealAnimation": "Animation d’apparition",
		"schema.revealDuration": "Durée de l’apparition",
		"schema.revealStagger": "Décalage entre rubriques voisines",
		"schema.score": "Score mis en avant",
		"schema.scoreMention": "Score / mention",
		"schema.sectionLabel": "Intitulé de section",
		"schema.sectionTitle": "Titre de la rubrique",
		"schema.showDownload": "Afficher le bouton « Télécharger / Imprimer »",
		"schema.showTheme": "Afficher le bouton « Mode jour / nuit »",
		"schema.slide": "Glissement depuis la gauche",
		"schema.smallHeading": "Petit intitulé",
		"schema.subcard": "Sous-carte",
		"schema.subcards": "Sous-cartes",
		"schema.subtitle": "Sous-titre",
		"schema.tag": "Étiquette",
		"schema.tags": "Étiquettes",
		"schema.text": "Texte",
		"schema.tile": "Tuile",
		"schema.tiles": "Tuiles",
		"schema.tilt": "Inclinaison 3D de la carte selon la souris",
		"schema.tiltX": "Inclinaison maximale haut / bas",
		"schema.tiltY": "Inclinaison maximale gauche / droite",
		"schema.timeline": "Frise (période + intitulé)",
		"schema.timelineBlock": "Rubrique chronologique",
		"schema.timelineBlockHint": "Formations, expériences… avec dates et intitulés.",
		"schema.title": "Titre",
		"schema.untitled": "(sans titre)",
		"schema.value": "Valeur",
		"schema.viewRepository": "Voir le dépôt",
		"schema.year": "Année",
		"schema.zone.main": "Colonne principale",
		"schema.zone.mainHint": "Colonne large, à gauche",
		"schema.zone.side": "Colonne latérale",
		"schema.zone.sideHint": "Colonne étroite, à droite",
		"schema.zone.top": "Haut de page",
		"schema.zone.topHint": "Pleine largeur, sous l’en-tête",
		"settings.subtitle": "Réglages de l’application.",
		"shortcut.create": "Créer le raccourci",
		"shortcut.delete": "Supprimer le raccourci",
		"shortcut.deleteConfirm.message": "« {name} » ({label}) sera mis à la corbeille. L’application n’est pas désinstallée.",
		"shortcut.deleteConfirm.title": "Supprimer le raccourci ?",
		"shortcut.description": "Éditer le CV de référence et générer des CV",
		"shortcut.error.check": "Le raccourci a été écrit, mais il n’ouvre pas l’application.",
		"shortcut.error.unknownPlace": "Emplacement de raccourci inconnu.",
		"shortcut.error.write": "Windows n’a pas pu écrire le raccourci dans {dir}.",
		"shortcut.failed": "Raccourci : {error}",
		"shortcut.footerDev": "Version de développement : le raccourci lance Electron avec ce projet.",
		"shortcut.footerInstalled": "Les raccourcis portent le même nom que ceux de l’installeur : la désinstallation les retire aussi.",
		"shortcut.inStartMenu": "dans le menu Démarrer",
		"shortcut.kept": "Le fichier existant a été conservé.",
		"shortcut.onDesktop": "sur le Bureau",
		"shortcut.others.one": "Autre raccourci vers l’application : {names}.",
		"shortcut.others.other": "Autres raccourcis vers l’application : {names}.",
		"shortcut.place.desktop": "Bureau",
		"shortcut.place.startMenu": "Menu Démarrer",
		"shortcut.readFailed": "Lecture des raccourcis impossible : {error}",
		"shortcut.repair": "Réparer",
		"shortcut.replace": "Remplacer…",
		"shortcut.replaceConfirm.message": "Le remplacer par un raccourci vers CV Studio ? L’ancien fichier sera écrasé.",
		"shortcut.replaceConfirm.title": "Remplacer le fichier existant ?",
		"shortcut.result.already": "Un raccourci existe déjà {where} (« {name} ») : rien n’a été modifié.",
		"shortcut.result.created": "Raccourci créé {where}.",
		"shortcut.result.failed": "Opération impossible {where}.",
		"shortcut.result.missing": "Il n’y a déjà plus de raccourci {where}.",
		"shortcut.result.removed": "Raccourci mis à la corbeille ({where}).",
		"shortcut.result.repaired": "Le raccourci existant {where} a été réparé : il ouvre maintenant cette installation.",
		"shortcut.result.replaced": "L’ancien fichier « CV Studio.lnk » {where} a été remplacé par un raccourci vers CV Studio.",
		"shortcut.reveal": "Afficher dans l’Explorateur",
		"shortcut.searching": "Recherche des raccourcis…",
		"shortcut.status.broken": "{name} ne fonctionne plus : le programme qu’il ouvre n’existe plus{target}.",
		"shortcut.status.foreign": "Un fichier {name} existe déjà, mais il ouvre un autre programme{target}.",
		"shortcut.status.none": "Aucun raccourci.",
		"shortcut.status.ok": "Raccourci présent : {name}.",
		"shortcut.status.otherName": "Un raccourci vers l’application existe déjà sous un autre nom : {name}.",
		"shortcut.status.outdated": "{name} ouvre une autre copie de l’application{target}. Il peut être réparé pour ouvrir cette installation.",
		"shortcut.status.unreadable": "Un fichier {name} existe déjà, mais ce n’est pas un raccourci lisible.",
		"shortcut.subtitle": "Ouvrir CV Studio depuis le Bureau ou le menu Démarrer.",
		"shortcut.title": "Raccourcis",
		"shortcut.windowsOnly": "Les raccourcis ne sont disponibles que sous Windows.",
		"storage.cvWithoutId": "CV sans identifiant",
		"sync.account": "compte {provider} {login}",
		"sync.addAccount": "Ajouter un compte {provider}",
		"sync.cancelSignIn": "Annuler la connexion",
		"sync.changeAccount": "Changer de compte…",
		"sync.changeFolder": "Changer de dossier…",
		"sync.cloudHint1": "Connectez ce poste avec le même compte sur chacun de vos ordinateurs : le CV de référence et les CV générés y sont envoyés et récupérés automatiquement, par le service de synchronisation de CV Studio (cv.romainpiau.dev).",
		"sync.cloudHint2": "Le service ne lit que l’identité du compte (son nom) ; aucun accès à vos dépôts, à vos e-mails ou à vos fichiers n’est demandé. Si des données sont déjà sur le service, elles sont fusionnées avec celles de ce poste.",
		"sync.connected": "Ce poste est connecté avec le compte {provider} {login}",
		"sync.disable.cloudMessage": "Ce poste est déconnecté du service de synchronisation : il n’enverra plus ses modifications et ne recevra plus celles des autres postes. Les données restent sur ce poste et sur le service, pour vos autres postes.",
		"sync.disable.confirm": "Désactiver",
		"sync.disable.folderMessage": "Les données du dossier synchronisé sont recopiées sur ce poste, puis l’application les enregistre de nouveau dans son propre dossier.",
		"sync.disable.title": "Désactiver la synchronisation ?",
		"sync.disabled": "Synchronisation désactivée",
		"sync.errorToast": "Synchronisation : {error}",
		"sync.findingService": "Recherche du service de synchronisation…",
		"sync.folderAdopted": "Données du dossier synchronisé utilisées",
		"sync.folderCopied": "Données copiées dans le dossier synchronisé",
		"sync.gist.dismiss": "Ne plus afficher",
		"sync.gist.message": "Depuis la version 0.7.0, connectez ce poste à votre compte GitHub ou Google (choix « Compte GitHub ou Google ») pour retrouver vos données sur vos autres postes. Vos données sont toujours sur ce poste, et le Gist reste dans votre compte GitHub.",
		"sync.gist.title": "La synchronisation par Gist chiffré n’existe plus",
		"sync.identities.one": "Ajoutez un autre compte pour pouvoir vous connecter avec lui aussi : il mènera aux mêmes données.",
		"sync.identities.several": "Chacun de ces comptes donne accès aux mêmes données, sur n’importe quel poste.",
		"sync.identities.title": "Connexion à ce compte",
		"sync.linkPageOpen": "Page de connexion {provider} ouverte dans le navigateur : choisissez le compte à ajouter, puis revenez ici.",
		"sync.linked": "Compte {provider} ajouté : il permet maintenant de se connecter à ce compte",
		"sync.mode.cloud": "Compte GitHub ou Google",
		"sync.mode.cloudHint": "Connexion avec votre compte : les données passent par le service de synchronisation de CV Studio.",
		"sync.mode.folder": "Dossier synchronisé",
		"sync.mode.folderHint": "Les données sont enregistrées dans un dossier de OneDrive, Dropbox ou Google Drive, que ce service synchronise.",
		"sync.mode.off": "Désactivée",
		"sync.mode.offHint": "Les données restent uniquement sur ce poste.",
		"sync.now": "Synchroniser maintenant",
		"sync.questionMark": " ?",
		"sync.serviceNotOpen": "La connexion au service de synchronisation n’est pas encore ouverte.",
		"sync.serviceUnreachable": "Service de synchronisation injoignable : vérifier la connexion Internet, puis réessayer.",
		"sync.signInAgainWith": "Se reconnecter avec {provider}",
		"sync.signInPageOpen": "Page de connexion {provider} ouverte dans le navigateur : terminez la connexion, puis revenez ici.",
		"sync.signInWith": "Se connecter avec {provider}",
		"sync.status.active": "Synchronisation active avec le {account}.",
		"sync.status.error": "Synchronisation impossible : {error}",
		"sync.status.folder": "Données enregistrées dans {folder}.",
		"sync.status.off": "Les données restent sur ce poste.",
		"sync.status.syncedAt": "Synchronisé avec le {account} à {time}.",
		"sync.status.syncing": "Synchronisation en cours…",
		"sync.subtitle": "Retrouver automatiquement le CV de référence et les CV générés sur chacun de vos ordinateurs.",
		"sync.theAccount": "le compte",
		"sync.title": "Synchronisation entre postes",
		"sync.unlink.message": "{name} ne permettra plus de se connecter à ce compte de synchronisation. Les postes déjà connectés restent connectés, et les données ne changent pas.",
		"sync.unlink.title": "Retirer le compte {provider} ?",
		"sync.unlinked": "Compte {provider} retiré",
		"sync.usedHere": "utilisé par ce poste",
		"syncMain.baseConflict.detail": "Ce poste : version {localVersion}, enregistrée le {localDate}.\nAutre poste : version {remoteVersion}, enregistrée le {remoteDate}.\n\nLa version écartée est enregistrée dans le dossier de l’application (discarded-base-….json).",
		"syncMain.baseConflict.keepLocal": "Garder la version de ce poste",
		"syncMain.baseConflict.keepRemote": "Garder la version de l’autre poste",
		"syncMain.baseConflict.message": "Le CV de référence a été modifié sur ce poste et sur un autre depuis la dernière synchronisation.",
		"syncMain.baseConflict.title": "CV de référence modifié sur deux postes",
		"syncMain.busy": "les données changent en même temps sur un autre poste : nouvel essai à la prochaine synchronisation.",
		"syncMain.chooseFolder.button": "Utiliser ce dossier",
		"syncMain.chooseFolder.title": "Dossier de données synchronisé",
		"syncMain.conflictCopy": "{name} (copie de {computer})",
		"syncMain.existing.detail": "L’application les utilisera. Les données actuelles de ce poste restent dans le dossier de l’application et réapparaissent si la synchronisation est désactivée.",
		"syncMain.existing.message": "Ce dossier contient déjà des données CV Studio, sans doute venues d’un autre poste.",
		"syncMain.existing.title": "Données déjà présentes",
		"syncMain.existing.use": "Utiliser les données du dossier",
		"syncMain.folderMissing": "dossier introuvable : {folder}. Les données de ce poste sont utilisées en attendant.",
		"syncMain.keyMissing": "clé de synchronisation absente : réactiver la synchronisation.",
		"syncMain.notConnected": "ce poste n’est pas connecté au service.",
		"syncMain.unknownDate": "date inconnue",
		"syncService.browserFailed": "impossible d’ouvrir le navigateur : {error}",
		"syncService.cancelled": "connexion annulée.",
		"syncService.connectFailed": "connexion impossible : {error}",
		"syncService.corrupt": "contenu reçu altéré : réessayer plus tard.",
		"syncService.error": "le service de synchronisation a répondu {status}.",
		"syncService.errorWith": "erreur du service de synchronisation ({status}) : {message}.",
		"syncService.expired": "connexion expirée : relancer la connexion.",
		"syncService.offline": "service de synchronisation injoignable (pas de connexion Internet ?).",
		"syncService.page.connected": "Ce poste est connecté avec le compte {who}. Vous pouvez fermer cet onglet et revenir dans CV Studio.",
		"syncService.page.error": "La connexion a échoué : {error}",
		"syncService.page.failed": "Connexion impossible",
		"syncService.page.foreign": "Cette connexion ne vient pas de CV Studio, ou elle a expiré : relancez-la.",
		"syncService.page.linked": "Le compte {who} permet maintenant lui aussi de se connecter à votre compte CV Studio. Vous pouvez fermer cet onglet et revenir dans CV Studio.",
		"syncService.page.ok": "Connexion réussie",
		"syncService.unknownProvider": "fournisseur de connexion inconnu.",
		"tag.characters": "le tag ne peut contenir que des lettres sans accent, des chiffres, des points et des tirets.",
		"tag.invalid": "tag invalide.",
		"tag.prefix": "le tag doit commencer par « {prefix} ».",
		"update.auto": "Rechercher et installer automatiquement les mises à jour au lancement",
		"update.autoHint": "La nouvelle version est téléchargée en arrière-plan puis installée à la fermeture de l’application.",
		"update.autoOff": "Mises à jour automatiques désactivées",
		"update.autoOn": "Mises à jour automatiques activées",
		"update.checkNow": "Rechercher maintenant",
		"update.devOnly": "Les mises à jour ne concernent que la version installée de l’application.",
		"update.downloadedToast": "Mise à jour {version} téléchargée",
		"update.error.noRelease": "aucune version publiée n’a été trouvée sur GitHub.",
		"update.error.offline": "connexion à GitHub impossible.",
		"update.installed": "Version installée : {version}",
		"update.restartAndInstall": "Redémarrer et installer",
		"update.status.available": "Version {version} disponible : téléchargement en cours…",
		"update.status.checking": "Recherche d’une mise à jour…",
		"update.status.downloaded": "Version {version} prête : installation à la fermeture de l’application.",
		"update.status.downloading": "Téléchargement de la mise à jour : {percent} %",
		"update.status.error": "Échec de la recherche de mise à jour : {message}",
		"update.status.idle": "Aucune recherche effectuée depuis le lancement.",
		"update.status.upToDate": "L’application est à jour.",
		"update.title": "Mises à jour",
		"window.currentSaved": "Taille et position de la fenêtre actuelle enregistrées",
		"window.custom": "Taille et position personnalisées",
		"window.customDescription": "La fenêtre s’ouvre exactement à l’endroit choisi ci-dessous.",
		"window.customHint": "Déplacer le cadre bleu pour choisir la position, tirer ses bords ou ses coins pour choisir la taille. Les valeurs sont exprimées en pixels Windows (mise à l’échelle comprise).",
		"window.height": "Hauteur",
		"window.maximized": "Grande fenêtre",
		"window.maximizedHint": "La fenêtre s’ouvre agrandie sur l’écran principal (réglage par défaut).",
		"window.subtitle": "Taille et position de la fenêtre lors des prochaines ouvertures.",
		"window.title": "Fenêtre au lancement",
		"window.useCurrent": "Reprendre la fenêtre actuelle",
		"window.width": "Largeur",
		"window.x": "Position X",
		"window.y": "Position Y",
		"windowFrame.label": "Fenêtre de l’application (déplacer ou redimensionner)",
		"windowFrame.primaryScreen": "Écran {index} (principal)",
		"windowFrame.screen": "Écran {index}"
	}
};
var LANGUAGES = ["en", "fr"];
/** Noms des langues, chacun dans sa propre langue (menu Langue, fenêtre de choix). */
var LANGUAGE_NAMES = {
	en: "English",
	fr: "Français"
};
/** Formats de date : anglais britannique (jour/mois), français. */
var LOCALES = {
	en: "en-GB",
	fr: "fr-FR"
};
var isLanguage = (value) => LANGUAGES.includes(value);
var initial = globalThis.studio?.language;
var current$1 = isLanguage(initial) ? initial : "en";
var getLanguage = () => current$1;
var getLocale = (lang = current$1) => LOCALES[lang] || LOCALES.en;
var pluralRules = {};
function pluralKey(key, count, lang) {
	pluralRules[lang] ||= new Intl.PluralRules(LOCALES[lang] || LOCALES.en);
	return `${key}.${pluralRules[lang].select(count) === "one" ? "one" : "other"}`;
}
/**
* Texte de la clé `key` dans la langue `lang` (par défaut la langue actuelle), avec ses variables
* {nom} remplacées. Avec une variable `count`, la clé `.one` ou `.other` est choisie. Clé inconnue :
* le texte anglais, sinon la clé elle-même.
*/
function t(key, vars = {}, lang = current$1) {
	const dict = DICTIONARIES[lang] || en_default;
	let id = key;
	if (typeof vars.count === "number" && !(key in dict) && !(key in en_default)) id = pluralKey(key, vars.count, lang);
	return (dict[id] ?? en_default[id] ?? id).replace(/\{(\w+)\}/g, (match, name) => name in vars ? String(vars[name]) : match);
}
/** Date et heure dans le format de la langue (ex. « 12 December 2026, 10:44 » / « 12 décembre 2026 à 10:44 »). */
function formatDate$1(value, options, lang = current$1) {
	return new Date(value).toLocaleString(getLocale(lang), options);
}
// src/renderer/lib/dom.js
/**
* Crée un élément DOM.
* h('button', { class: 'btn', onClick: fn }, 'Libellé')
*/
function h(tag, props = {}, ...children) {
	const element = document.createElement(tag);
	for (const [key, value] of Object.entries(props || {})) {
		if (value === null || value === void 0 || value === false) continue;
		if (key === "class") element.className = value;
		else if (key === "style" && typeof value === "object") Object.assign(element.style, value);
		else if (key === "dataset") Object.assign(element.dataset, value);
		else if (key === "html") element.innerHTML = value;
		else if (key.startsWith("on") && typeof value === "function") element.addEventListener(key.slice(2).toLowerCase(), value);
		else if ([
			"value",
			"checked",
			"disabled",
			"selected",
			"indeterminate",
			"open"
		].includes(key)) element[key] = value;
		else if (value === true) element.setAttribute(key, "");
		else element.setAttribute(key, String(value));
	}
	append(element, children);
	return element;
}
function append(parent, children) {
	for (const child of children.flat(1e400)) {
		if (child === null || child === void 0 || child === false) continue;
		parent.append(child instanceof Node ? child : document.createTextNode(String(child)));
	}
}
var UI_ICONS = {
	plus: "<path d=\"M12 5v14M5 12h14\"/>",
	trash: "<path d=\"M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2m3 0-1 14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2L4 6\"/><path d=\"M10 11v6M14 11v6\"/>",
	copy: "<rect x=\"9\" y=\"9\" width=\"13\" height=\"13\" rx=\"2\"/><path d=\"M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1\"/>",
	grip: "<circle cx=\"9\" cy=\"6\" r=\"1.2\"/><circle cx=\"15\" cy=\"6\" r=\"1.2\"/><circle cx=\"9\" cy=\"12\" r=\"1.2\"/><circle cx=\"15\" cy=\"12\" r=\"1.2\"/><circle cx=\"9\" cy=\"18\" r=\"1.2\"/><circle cx=\"15\" cy=\"18\" r=\"1.2\"/>",
	chevron: "<path d=\"m9 6 6 6-6 6\"/>",
	eye: "<path d=\"M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/>",
	eyeOff: "<path d=\"M3 3l18 18\"/><path d=\"M10.6 5.1A10.6 10.6 0 0 1 12 5c6.4 0 10 7 10 7a17.6 17.6 0 0 1-3.2 4.1M6.6 6.6A17.4 17.4 0 0 0 2 12s3.6 7 10 7a10.4 10.4 0 0 0 5.4-1.6\"/><path d=\"M9.9 9.9a3 3 0 0 0 4.2 4.2\"/>",
	undo: "<path d=\"M9 14 4 9l5-5\"/><path d=\"M4 9h11a5 5 0 0 1 0 10h-3\"/>",
	redo: "<path d=\"m15 14 5-5-5-5\"/><path d=\"M20 9H9a5 5 0 0 0 0 10h3\"/>",
	save: "<path d=\"M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2Z\"/><path d=\"M17 21v-8H7v8M7 3v5h8\"/>",
	settings: "<circle cx=\"12\" cy=\"12\" r=\"3\"/><path d=\"M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1Z\"/>",
	files: "<path d=\"M15 2H8a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7Z\"/><path d=\"M15 2v5h5\"/><path d=\"M4 6v14a2 2 0 0 0 2 2h10\"/>",
	edit: "<path d=\"M12 20h9\"/><path d=\"M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z\"/>",
	refresh: "<path d=\"M21 12a9 9 0 0 1-15.5 6.3L3 16\"/><path d=\"M3 12A9 9 0 0 1 18.5 5.7L21 8\"/><path d=\"M21 3v5h-5M3 21v-5h5\"/>",
	pointer: "<path d=\"m4 4 7 17 2.5-7.5L21 11Z\"/>",
	sun: "<circle cx=\"12\" cy=\"12\" r=\"4\"/><path d=\"M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42\"/>",
	moon: "<path d=\"M20.8 14.1A8.7 8.7 0 0 1 9.9 3.2 8.8 8.8 0 1 0 20.8 14.1Z\"/>",
	play: "<path d=\"M6 4v16l14-8Z\"/>",
	download: "<path d=\"M12 3v12m0 0 4-4m-4 4-4-4\"/><path d=\"M5 16v3a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-3\"/>",
	external: "<path d=\"M14 4h6v6m-11 4L20 4\"/><path d=\"M20 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h4\"/>",
	window: "<rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"2\"/><path d=\"M3 9h18\"/>",
	layers: "<path d=\"m12 2 10 5-10 5L2 7Z\"/><path d=\"m2 17 10 5 10-5M2 12l10 5 10-5\"/>",
	sparkles: "<path d=\"M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8Z\"/><path d=\"M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8Z\"/>",
	user: "<circle cx=\"12\" cy=\"8\" r=\"4\"/><path d=\"M4 21a8 8 0 0 1 16 0\"/>",
	doc: "<path d=\"M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z\"/><path d=\"M14 2v6h6M8 13h8M8 17h5\"/>",
	folder: "<path d=\"M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2Z\"/>",
	check: "<path d=\"M20 6 9 17l-5-5\"/>",
	help: "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M9.5 9a2.5 2.5 0 0 1 4.9.7c0 1.7-2.4 2.3-2.4 3.8M12 17h.01\"/>",
	x: "<path d=\"M18 6 6 18M6 6l12 12\"/>",
	globe: "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18\"/>",
	search: "<circle cx=\"11\" cy=\"11\" r=\"7\"/><path d=\"m21 21-4.3-4.3\"/>",
	monitor: "<rect x=\"2\" y=\"3\" width=\"20\" height=\"14\" rx=\"2\"/><path d=\"M8 21h8M12 17v4\"/>",
	upload: "<path d=\"M12 21V9m0 0 4 4m-4-4-4 4\"/><path d=\"M5 8V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v3\"/>",
	arrowLeft: "<path d=\"M19 12H5m7 7-7-7 7-7\"/>",
	shortcut: "<rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"3\"/><path d=\"M9 15V12a3 3 0 0 1 3-3h4m-2.5-2.5L16 9l-2.5 2.5\"/>",
	cloud: "<path d=\"M17.5 19H7a5 5 0 1 1 1.1-9.9A6.5 6.5 0 0 1 20.6 11 4 4 0 0 1 17.5 19Z\"/>",
	lock: "<rect x=\"4\" y=\"11\" width=\"16\" height=\"10\" rx=\"2\"/><path d=\"M8 11V7a4 4 0 0 1 8 0v4\"/>",
	menu: "<rect x=\"3\" y=\"3\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"14\" y=\"3\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"3\" y=\"14\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"14\" y=\"14\" width=\"7\" height=\"7\" rx=\"1.5\"/>"
};
function uiIcon(name, size = 18) {
	const span = document.createElement("span");
	span.className = "ui-icon";
	span.setAttribute("aria-hidden", "true");
	span.innerHTML = `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${UI_ICONS[name] || ""}</svg>`;
	return span;
}
/** Bouton avec icône et libellé facultatif. */
function button(label, { icon, variant = "secondary", onClick, title, disabled, size } = {}) {
	return h("button", {
		type: "button",
		class: [
			"btn",
			`btn--${variant}`,
			size ? `btn--${size}` : "",
			!label ? "btn--icon" : ""
		].filter(Boolean).join(" "),
		title: title || (!label ? void 0 : null),
		"aria-label": !label ? title : null,
		disabled,
		onClick
	}, icon ? uiIcon(icon, size === "small" ? 15 : 17) : null, label ? h("span", {}, label) : null);
}
/** Version affichée dans les détails copiés (renseignée au démarrage de l'interface). */
var appContext = { version: "" };
/** Note une ligne dans le journal de l'application (sans jamais faire échouer l'appelant). */
function logEntry(level, scope, message) {
	try {
		window.studio?.log?.(level, scope, String(message)).catch(() => {});
	} catch {}
}
/** Texte de « Copier les détails » : message, version, date et détail technique. */
function errorDetails(message, error) {
	const date = /* @__PURE__ */ new Date();
	const lines = [`CV Studio ${appContext.version ? `v${appContext.version}` : ""} — ${formatDate$1(date)}`.trim(), t("error.details.message", { message })];
	if (error) {
		const technical = typeof error === "string" ? error : error.stack || errorMessage(error);
		lines.push("", t("error.details.technical"), technical);
	}
	return lines.join("\n");
}
/**
* Notification. Une erreur est notée dans le journal ; si `error` est fourni (échec réel, pas une
* simple saisie à corriger), elle propose « Copier les détails » et « Ouvrir le journal » et reste
* affichée plus longtemps (tant que la souris est dessus). `logged` : déjà noté par l'appelant.
*/
function toast(message, { type = "info", duration = 3200, error = null, logged = false } = {}) {
	let host = document.getElementById("toasts");
	if (!host) {
		host = h("div", {
			id: "toasts",
			class: "toasts",
			role: "status",
			"aria-live": "polite"
		});
		document.body.append(host);
	}
	if (type === "error" && !logged) logEntry(error ? "error" : "warn", "message", error ? errorDetails(message, error) : message);
	const withActions = type === "error" && Boolean(error);
	let timer = null;
	const dismiss = () => {
		clearTimeout(timer);
		item.classList.remove("is-visible");
		setTimeout(() => item.remove(), 300);
	};
	const schedule = () => {
		clearTimeout(timer);
		timer = setTimeout(dismiss, withActions ? Math.max(duration, 12e3) : duration);
	};
	const actionButton = (label, icon, onClick) => h("button", {
		type: "button",
		class: "toast-action",
		onClick
	}, uiIcon(icon, 14), h("span", {}, label));
	const copy = actionButton(t("error.copyDetails"), "copy", async (event) => {
		const label = event.currentTarget.querySelector("span");
		try {
			await window.studio.copyText(errorDetails(message, error));
			label.textContent = t("error.detailsCopied");
		} catch {
			label.textContent = t("error.copyFailed");
		}
	});
	const item = h("div", { class: [
		"toast",
		`toast--${type}`,
		withActions ? "toast--actions" : ""
	].filter(Boolean).join(" ") }, uiIcon(type === "error" ? "x" : "check", 16), h("div", { class: "toast-content" }, h("span", {}, message), withActions ? h("div", { class: "toast-actions" }, copy, actionButton(t("error.openLog"), "doc", () => window.studio.openLog())) : null), withActions ? h("button", {
		type: "button",
		class: "toast-close",
		"aria-label": t("common.close"),
		onClick: dismiss
	}, uiIcon("x", 14)) : null);
	if (withActions) {
		item.addEventListener("mouseenter", () => clearTimeout(timer));
		item.addEventListener("mouseleave", schedule);
	}
	host.append(item);
	requestAnimationFrame(() => item.classList.add("is-visible"));
	schedule();
}
/** Erreur non prévue (fenêtre ou processus principal) : déjà notée dans le journal par l'appelant. */
function unexpectedErrorToast(detail) {
	toast(t("error.unexpected"), {
		type: "error",
		error: detail || t("error.unknown"),
		logged: true
	});
}
function openDialog(build) {
	return new Promise((resolve) => {
		const dialog = h("dialog", { class: "app-dialog" });
		const close = (value) => {
			dialog.close();
			dialog.remove();
			resolve(value);
		};
		dialog.append(build(close));
		dialog.addEventListener("cancel", (event) => {
			event.preventDefault();
			close(null);
		});
		document.body.append(dialog);
		dialog.showModal();
		(dialog.querySelector("[autofocus]") || dialog.querySelector("input, textarea, select, .btn--primary, .btn--danger"))?.focus();
	});
}
function confirmDialog({ title, message, confirmLabel = t("common.confirm"), cancelLabel = t("common.cancel"), danger = false }) {
	return openDialog((close) => h("form", {
		method: "dialog",
		class: "dialog-body",
		onSubmit: (event) => {
			event.preventDefault();
			close(true);
		}
	}, h("h2", {}, title), message ? h("p", {}, message) : null, h("div", { class: "dialog-actions" }, button(cancelLabel, { onClick: () => close(false) }), h("button", {
		type: "submit",
		class: `btn ${danger ? "btn--danger" : "btn--primary"}`
	}, confirmLabel)))).then(Boolean);
}
function promptDialog({ title, label, value = "", confirmLabel = t("common.ok"), multiline = false }) {
	return openDialog((close) => {
		const input = multiline ? h("textarea", {
			class: "input",
			rows: 3,
			value,
			autofocus: true
		}) : h("input", {
			class: "input",
			type: "text",
			value,
			autofocus: true
		});
		return h("form", {
			method: "dialog",
			class: "dialog-body",
			onSubmit: (event) => {
				event.preventDefault();
				close(input.value.trim() || null);
			}
		}, h("h2", {}, title), h("label", { class: "field" }, h("span", { class: "field-label" }, label), input), h("div", { class: "dialog-actions" }, button(t("common.cancel"), { onClick: () => close(null) }), h("button", {
			type: "submit",
			class: "btn btn--primary"
		}, confirmLabel)));
	});
}
/** Choix parmi plusieurs options présentées en cartes. */
function choiceDialog({ title, message, choices }) {
	return openDialog((close) => h("div", { class: "dialog-body" }, h("h2", {}, title), message ? h("p", {}, message) : null, h("div", { class: "choice-list" }, choices.map((choice) => h("button", {
		type: "button",
		class: "choice",
		onClick: () => close(choice.value)
	}, h("strong", {}, choice.label), choice.description ? h("span", {}, choice.description) : null))), h("div", { class: "dialog-actions" }, button("Annuler", { onClick: () => close(null) }))));
}
function debounce(fn, delay) {
	let timer = null;
	const debounced = (...args) => {
		clearTimeout(timer);
		timer = setTimeout(() => fn(...args), delay);
	};
	debounced.flush = (...args) => {
		clearTimeout(timer);
		fn(...args);
	};
	debounced.cancel = () => clearTimeout(timer);
	return debounced;
}
/** Message d'une erreur renvoyée par le processus principal, sans le préfixe d'Electron. */
function errorMessage(error) {
	return String(error?.message || error || t("error.unknown")).replace(/^Error invoking remote method '[^']+':\s*(Error:\s*)?/, "");
}
function formatDate(iso) {
	if (!iso) return "";
	const date = new Date(iso);
	return t("date.at", {
		date: formatDate$1(date, {
			day: "numeric",
			month: "long",
			year: "numeric"
		}),
		time: formatDate$1(date, {
			hour: "2-digit",
			minute: "2-digit"
		})
	});
}
function readFileAsDataUrl(file) {
	return new Promise((resolve, reject) => {
		const reader = new FileReader();
		reader.onload = () => resolve(reader.result);
		reader.onerror = () => reject(reader.error);
		reader.readAsDataURL(file);
	});
}
// src/renderer/components/report-dialog.js
function reportProblemDialog() {
	return openDialog((close) => {
		const title = h("input", {
			class: "input",
			type: "text",
			maxlength: 200,
			placeholder: t("report.titlePlaceholder"),
			autofocus: true
		});
		const description = h("textarea", {
			class: "input",
			rows: 5,
			maxlength: 3e3,
			placeholder: t("report.descriptionPlaceholder")
		});
		const includeLog = h("input", {
			type: "checkbox",
			checked: true
		});
		return h("form", {
			method: "dialog",
			class: "dialog-body",
			onSubmit: async (event) => {
				event.preventDefault();
				try {
					await window.studio.openReport({
						title: title.value,
						description: description.value,
						includeLog: includeLog.checked
					});
					close(true);
					toast(t("report.opened"), { duration: 6e3 });
				} catch (error) {
					toast(t("report.openFailed", { error: errorMessage(error) }), {
						type: "error",
						error
					});
				}
			}
		}, h("h2", {}, t("report.button")), h("p", {}, t("report.intro")), h("label", { class: "field" }, h("span", { class: "field-label" }, t("report.title")), title), h("label", { class: "field" }, h("span", { class: "field-label" }, t("report.description")), description), h("label", { class: "field field--inline" }, includeLog, h("span", { class: "field-label" }, t("report.includeLog"))), h("div", { class: "dialog-actions" }, button(t("common.cancel"), { onClick: () => close(false) }), h("button", {
			type: "submit",
			class: "btn btn--primary"
		}, t("report.submit"))));
	});
}
// src/shared/cv/icons.js
var ICONS = {
	phone: {
		label: "Téléphone",
		kind: "stroke",
		body: "<path d=\"M6.6 3.8 9 3l2.1 5-2 1.6a15 15 0 0 0 5.3 5.3l1.6-2 5 2.1-.8 2.4a3 3 0 0 1-3.2 2.1A17 17 0 0 1 4.5 7a3 3 0 0 1 2.1-3.2Z\"/>"
	},
	pin: {
		label: "Localisation",
		kind: "stroke",
		body: "<path d=\"M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z\"/><circle cx=\"12\" cy=\"10\" r=\"2.5\"/>"
	},
	mail: {
		label: "E-mail",
		kind: "stroke",
		body: "<rect x=\"3\" y=\"5\" width=\"18\" height=\"14\" rx=\"2\"/><path d=\"m3 7 9 6 9-6\"/>"
	},
	license: {
		label: "Validation / permis",
		kind: "stroke",
		body: "<path d=\"M4 12.5 9 17l11-11\"/><path d=\"M12 3h7a2 2 0 0 1 2 2v7\"/>"
	},
	"calendar-check": {
		label: "Calendrier",
		kind: "stroke",
		body: "<rect x=\"3\" y=\"5\" width=\"18\" height=\"16\" rx=\"2\"/><path d=\"M16 3v4M8 3v4M3 10h18\"/><path d=\"m9 15 2 2 4-4\"/>"
	},
	download: {
		label: "Téléchargement",
		kind: "stroke",
		body: "<path d=\"M12 3v12m0 0 4-4m-4 4-4-4\"/><path d=\"M5 16v3a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-3\"/>"
	},
	external: {
		label: "Lien externe",
		kind: "stroke",
		body: "<path d=\"M14 4h6v6m-11 4L20 4\"/><path d=\"M18 13v6a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h6\"/>"
	},
	cube: {
		label: "Cube / paquet",
		kind: "stroke",
		body: "<path d=\"m12 2 9 5v10l-9 5-9-5V7l9-5Z\"/><path d=\"m3 7 9 5 9-5M12 12v10\"/><path d=\"m7.5 4.5 9 5\" opacity=\".8\"/>"
	},
	"arrow-up-right": {
		label: "Flèche diagonale",
		kind: "stroke",
		body: "<path d=\"M7 17 17 7M7 7h10v10\"/>"
	},
	"eye-off": {
		label: "Œil barré",
		kind: "stroke",
		body: "<path d=\"M3 11.5S6.2 6 12 6s9 5.5 9 5.5-3.2 5.5-9 5.5-9-5.5-9-5.5Z\"/><circle cx=\"12\" cy=\"11.5\" r=\"2.7\"/><path d=\"M4 4 20 20\" opacity=\".75\"/>"
	},
	users: {
		label: "Personnes",
		kind: "stroke",
		body: "<path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\"/><circle cx=\"9\" cy=\"7\" r=\"4\"/><path d=\"M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75\"/>"
	},
	book: {
		label: "Livre",
		kind: "stroke",
		body: "<path d=\"M2 4.5h6a4 4 0 0 1 4 4V20a3 3 0 0 0-3-3H2Z\"/><path d=\"M22 4.5h-6a4 4 0 0 0-4 4V20a3 3 0 0 1 3-3h7Z\"/>"
	},
	ball: {
		label: "Ballon / sport",
		kind: "stroke",
		body: "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"m8 4 4 4 5-1 2 5-4 4 1 4M4 9l5 1 2 5-3 4\"/>"
	},
	code: {
		label: "Code",
		kind: "stroke",
		body: "<rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"2\"/><path d=\"m8 9-3 3 3 3m8-6 3 3-3 3m-3-7-2 8\"/>"
	},
	"user-plus": {
		label: "Bénévolat / ajout de personne",
		kind: "stroke",
		body: "<path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\"/><circle cx=\"9\" cy=\"7\" r=\"4\"/><path d=\"M19 8v6m-3-3h6\"/>"
	},
	briefcase: {
		label: "Mallette",
		kind: "stroke",
		body: "<rect x=\"2\" y=\"7\" width=\"20\" height=\"14\" rx=\"2\"/><path d=\"M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16\"/>"
	},
	graduation: {
		label: "Diplôme",
		kind: "stroke",
		body: "<path d=\"M22 10 12 5 2 10l10 5 10-5Z\"/><path d=\"M6 12v5c3 3 9 3 12 0v-5\"/>"
	},
	star: {
		label: "Étoile",
		kind: "stroke",
		body: "<path d=\"m12 2 3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2Z\"/>"
	},
	heart: {
		label: "Cœur",
		kind: "stroke",
		body: "<path d=\"M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78Z\"/>"
	},
	globe: {
		label: "Globe / langues",
		kind: "stroke",
		body: "<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10Z\"/>"
	},
	award: {
		label: "Récompense",
		kind: "stroke",
		body: "<circle cx=\"12\" cy=\"8\" r=\"7\"/><path d=\"M8.21 13.89 7 23l5-3 5 3-1.21-9.12\"/>"
	},
	link: {
		label: "Lien",
		kind: "stroke",
		body: "<path d=\"M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71\"/><path d=\"M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71\"/>"
	},
	info: {
		label: "Information",
		kind: "stroke",
		body: "<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M12 16v-4M12 8h.01\"/>"
	},
	car: {
		label: "Voiture",
		kind: "stroke",
		body: "<path d=\"M5 17H3v-5l2-5h14l2 5v5h-2\"/><circle cx=\"7.5\" cy=\"17\" r=\"2\"/><circle cx=\"16.5\" cy=\"17\" r=\"2\"/><path d=\"M9.5 17h5M3 12h18\"/>"
	},
	music: {
		label: "Musique",
		kind: "stroke",
		body: "<path d=\"M9 18V5l12-2v13\"/><circle cx=\"6\" cy=\"18\" r=\"3\"/><circle cx=\"18\" cy=\"16\" r=\"3\"/>"
	},
	camera: {
		label: "Appareil photo",
		kind: "stroke",
		body: "<path d=\"M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2Z\"/><circle cx=\"12\" cy=\"13\" r=\"4\"/>"
	},
	folder: {
		label: "Dossier",
		kind: "stroke",
		body: "<path d=\"M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2Z\"/>"
	},
	tool: {
		label: "Outil",
		kind: "stroke",
		body: "<path d=\"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76Z\"/>"
	},
	monitor: {
		label: "Écran",
		kind: "stroke",
		body: "<rect x=\"2\" y=\"3\" width=\"20\" height=\"14\" rx=\"2\"/><path d=\"M8 21h8M12 17v4\"/>"
	},
	github: {
		label: "GitHub",
		kind: "fill",
		body: "<path d=\"M12 .8a11.2 11.2 0 0 0-3.54 21.83c.56.1.76-.24.76-.54v-2.1c-3.1.67-3.76-1.31-3.76-1.31-.5-1.28-1.24-1.62-1.24-1.62-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 .1.77 2.05 3.4 1.45.1-.72.39-1.21.7-1.49-2.48-.28-5.08-1.24-5.08-5.53 0-1.22.44-2.21 1.15-2.99-.12-.28-.5-1.42.11-2.95 0 0 .94-.3 3.08 1.14a10.7 10.7 0 0 1 5.6 0c2.14-1.44 3.08-1.14 3.08-1.14.61 1.53.23 2.67.11 2.95.72.78 1.15 1.77 1.15 2.99 0 4.3-2.6 5.25-5.09 5.53.4.35.75 1.03.75 2.08v3.07c0 .3.2.65.77.54A11.2 11.2 0 0 0 12 .8Z\"/>"
	},
	excel: {
		label: "Microsoft Excel",
		kind: "logo",
		svg: "<svg viewBox=\"0 0 64 64\"><defs><clipPath id=\"sw-excel-doc\"><rect x=\"17\" y=\"5\" width=\"43\" height=\"54\" rx=\"7\"/></clipPath></defs><g clip-path=\"url(#sw-excel-doc)\"><rect x=\"17\" y=\"5\" width=\"43\" height=\"27\" fill=\"#21A366\"/><rect x=\"38.5\" y=\"5\" width=\"21.5\" height=\"27\" fill=\"#33C481\"/><rect x=\"17\" y=\"32\" width=\"43\" height=\"27\" fill=\"#107C41\"/><rect x=\"38.5\" y=\"32\" width=\"21.5\" height=\"27\" fill=\"#185C37\"/></g><rect x=\"4\" y=\"18\" width=\"31\" height=\"29\" rx=\"5\" fill=\"#107C41\"/><path d=\"m13.5 26 12 13m0-13-12 13\" fill=\"none\" stroke=\"#fff\" stroke-width=\"3.6\" stroke-linecap=\"round\"/></svg>"
	},
	word: {
		label: "Microsoft Word",
		kind: "logo",
		svg: "<svg viewBox=\"0 0 64 64\"><defs><clipPath id=\"sw-word-doc\"><rect x=\"17\" y=\"5\" width=\"43\" height=\"54\" rx=\"7\"/></clipPath></defs><g clip-path=\"url(#sw-word-doc)\"><rect x=\"17\" y=\"5\" width=\"43\" height=\"14\" fill=\"#41A5EE\"/><rect x=\"17\" y=\"19\" width=\"43\" height=\"13\" fill=\"#2B7CD3\"/><rect x=\"17\" y=\"32\" width=\"43\" height=\"14\" fill=\"#185ABD\"/><rect x=\"17\" y=\"46\" width=\"43\" height=\"13\" fill=\"#103F91\"/></g><rect x=\"4\" y=\"18\" width=\"31\" height=\"29\" rx=\"5\" fill=\"#185ABD\"/><path d=\"m10.5 26 3.6 13 5.4-10.5 5.4 10.5 3.6-13\" fill=\"none\" stroke=\"#fff\" stroke-width=\"3.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>"
	},
	powerpoint: {
		label: "Microsoft PowerPoint",
		kind: "logo",
		svg: "<svg viewBox=\"0 0 64 64\"><circle cx=\"37\" cy=\"32\" r=\"25\" fill=\"#ED6C47\"/><path d=\"M37 7a25 25 0 0 1 25 25H37Z\" fill=\"#FF8F6B\"/><path d=\"M12 32a25 25 0 0 1 25-25v25Z\" fill=\"#D35230\"/><rect x=\"4\" y=\"18\" width=\"31\" height=\"29\" rx=\"5\" fill=\"#C43E1C\"/><path d=\"M14.5 40V25h6.2c3.7 0 5.8 1.8 5.8 4.9s-2.1 4.9-5.8 4.9h-2.6V40Zm3.6-8.1h2.4c1.7 0 2.5-.7 2.5-2s-.8-2-2.5-2h-2.4Z\" fill=\"#fff\"/></svg>"
	},
	vscode: {
		label: "Visual Studio Code",
		kind: "logo",
		svg: "<svg viewBox=\"0 0 100 100\"><path d=\"M70.9 99.3a6.2 6.2 0 0 0 5-.2l20.6-9.9A6.2 6.2 0 0 0 100 83.6V16.4a6.2 6.2 0 0 0-3.5-5.6L75.9.9a6.2 6.2 0 0 0-7.1 1.2L29.4 38 12.2 25a4.2 4.2 0 0 0-5.3.2l-5.5 5a4.2 4.2 0 0 0 0 6.2L16.2 50 1.4 63.6a4.2 4.2 0 0 0 0 6.2l5.5 5a4.2 4.2 0 0 0 5.3.2l17.2-13 39.4 35.9c.6.6 1.4 1.1 2.1 1.4ZM75 27.3 45.1 50 75 72.7Z\" fill=\"#0065A9\"/><path d=\"M96.5 10.8 75.9.9a6.2 6.2 0 0 0-7.1 1.2L1.4 63.6a4.2 4.2 0 0 0 0 6.2l5.5 5a4.2 4.2 0 0 0 5.3.2L93.4 13.4c2.7-2.1 6.6-.1 6.6 3.3v-.3a6.2 6.2 0 0 0-3.5-5.6Z\" fill=\"#007ACC\"/><path d=\"M75.9 99.1a6.2 6.2 0 0 1-7.1-1.2c2.3 2.3 6.2.7 6.2-2.6V4.7c0-3.3-3.9-4.9-6.2-2.6A6.2 6.2 0 0 1 75.9.9l20.6 9.9a6.2 6.2 0 0 1 3.5 5.6v67.2a6.2 6.2 0 0 1-3.5 5.6Z\" fill=\"#1F9CF0\"/></svg>"
	},
	intellij: {
		label: "IntelliJ IDEA",
		kind: "logo",
		svg: "<svg viewBox=\"0 0 64 64\"><defs><linearGradient id=\"sw-idea-grad\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#FE315D\"/><stop offset=\".5\" stop-color=\"#F97A12\"/><stop offset=\"1\" stop-color=\"#087CFA\"/></linearGradient></defs><path d=\"M6 4h44l10 20-6 36H8L4 34Z\" fill=\"url(#sw-idea-grad)\"/><g transform=\"translate(14 14) scale(1.5)\"><path d=\"M0 0v24h24V0zm3.723 3.111h5v1.834h-1.39v6.277h1.39v1.834h-5v-1.834h1.444V4.945H3.723zm11.055 0H17v6.5c0 .612-.055 1.111-.222 1.556-.167.444-.39.777-.723 1.11-.277.279-.666.557-1.11.668a3.933 3.933 0 0 1-1.445.278c-.778 0-1.444-.167-1.944-.445a4.81 4.81 0 0 1-1.279-1.056l1.39-1.555c.277.334.555.555.833.722.277.167.611.278.945.278.389 0 .721-.111 1-.389.221-.278.333-.667.333-1.278zM2.222 19.5h9V21h-9z\" fill=\"#000\"/></g></svg>"
	},
	gimp: {
		label: "GIMP",
		kind: "logo",
		svg: "<svg viewBox=\"-1.5 -1.5 27 27\"><path fill=\"#5C5543\" d=\"M19.848 1.636c-.106-.016-.228.107-.324.397-.157.47-1.073 3.203-5.504 4.326.596.512.976 1.242.976 2.059 0 1.547-1.344 2.8-3 2.8-1.655 0-2.997-1.254-2.998-2.8 0-.603.208-1.158.555-1.616-3.135-.322-4.490-3.123-4.490-3.123l-.096 4.163c-.025.564-.009 1.111-.27 1.636a3.335 2.365 54.527 0 0-.05-.072 3.335 2.365 54.527 0 0-2.849-1.654 3.335 2.365 54.527 0 0-1.013.334 3.335 2.365 54.527 0 0 .029 4.095 3.335 2.365 54.527 0 0 3.291 1.59c2.997 2.22 8.482 4.148 12.231 1.885l-2.025-1.629c-1.064.345-2.604.34-4.397-.295 2.9.582 4.47-.053 5.334-.722-.228-.296-.71-.526-.71-.526s.563.107.93.496c.147.155.198.387.218.653.553.298 1.183.656 1.875 1.062 2.06-2.06 3.253-5.933 2.52-12.617-.035-.269-.127-.425-.233-.442zM6.855 7.096c1.051-.001 1.903.795 1.903 1.777 0 .98-.853 1.776-1.903 1.775-1.05 0-1.9-.795-1.9-1.775 0-.981.85-1.777 1.9-1.778zm5.776.482a1.325 1.325 0 1 0-.002 2.65 1.325 1.325 0 0 0 .002-2.65zm-10.942.639a.964.947 0 0 1 .002 0 .964.947 0 0 1 .021 0 .964.947 0 0 1 .965.949.964.947 0 0 1-.965.947.964.947 0 0 1-.962-.947.964.947 0 0 1 .94-.95zm5.559.123a.84.84 0 1 0 .02 1.68.84.84 0 0 0-.02-1.68zm8.26 4.964c-.043.053-.103.099-.156.147l.21.115c-.017-.1-.033-.21-.054-.262zm-.55.1l-.733.361.06.05.198.157 1.994 1.606.015.012a81.760 81.760 0 0 0 1.952 1.513.543.543 0 0 0-.008.127l.26-.04.103.152 2.317 1.472c-.12.41-.065.953.207 1.457.79 1.465 2.677 2.094 2.677 2.094-.771-1.968-.209-3.569-1.73-4.133-.242-.09-.453-.093-.629-.033l-2.047-1.895-.174-.052-.025-.262a.839.839 0 0 0-.12.059c-.306-.26-.687-.537-1.09-.815-1.364-.835-2.257-1.3-3.228-1.83z\"/></svg>"
	}
};
/** Liste des icônes proposées dans l'éditeur, triées par libellé. */
function iconChoices({ logos = true } = {}) {
	return Object.entries(ICONS).filter(([, icon]) => logos || icon.kind !== "logo").map(([value, icon]) => ({
		value,
		label: icon.kind === "logo" ? icon.label : t(`icon.${value}`),
		kind: icon.kind
	})).sort((a, b) => a.label.localeCompare(b.label, getLocale()));
}
/**
* Renvoie le SVG d'une icône.
* `name` est soit le nom d'une icône de la bibliothèque, soit un SVG personnalisé (« <svg… »).
*/
function iconSvg(name, { strokeWidth = 2, className = "", ariaHidden = false } = {}) {
	const extraAttrs = (className ? ` class="${className}"` : "") + (ariaHidden ? " aria-hidden=\"true\"" : "");
	if (typeof name === "string" && name.trim().startsWith("<svg")) return extraAttrs ? name.trim().replace(/^<svg/, `<svg${extraAttrs}`) : name.trim();
	const icon = ICONS[name];
	if (!icon) return "";
	if (icon.kind === "logo") return extraAttrs ? icon.svg.replace(/^<svg/, `<svg${extraAttrs}`) : icon.svg;
	if (icon.kind === "fill") return `<svg${extraAttrs} viewBox="0 0 24 24">${icon.body}</svg>`;
	return `<svg${extraAttrs} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round">${icon.body}</svg>`;
}
// src/shared/cv/markup.js
function escapeHtml(value) {
	return String(value ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
var escapeAttr = escapeHtml;
/** Texte enrichi : gras (**…**) et retours à la ligne. */
function rich(value) {
	return escapeHtml(value).replace(/\*\*(.+?)\*\*/gs, "<strong>$1</strong>").replace(/\r?\n/g, "<br>");
}
/** Texte brut sur une ligne (les retours à la ligne deviennent des espaces). */
function plain(value) {
	return escapeHtml(String(value ?? "").replace(/\s*\r?\n\s*/g, " "));
}
/** Version texte (sans balisage) pour les libellés d'accessibilité et l'éditeur. */
function textOnly(value) {
	return String(value ?? "").replace(/\*\*(.+?)\*\*/gs, "$1").replace(/\s*\r?\n\s*/g, " ").trim();
}
// src/shared/cv/ids.js
function newId(prefix = "el") {
	const random = Math.random().toString(36).slice(2, 8);
	return `${prefix}-${Date.now().toString(36).slice(-4)}${random}`;
}
/** Copie profonde d'une valeur JSON. */
function clone(value) {
	return value === void 0 ? void 0 : JSON.parse(JSON.stringify(value));
}
/**
* Copie profonde qui attribue de nouveaux identifiants à tous les éléments copiés
* (utile pour dupliquer un bloc sans créer de doublons d'identifiants).
*/
function cloneWithNewIds(value) {
	const copy = clone(value);
	const visit = (node) => {
		if (Array.isArray(node)) {
			node.forEach(visit);
			return;
		}
		if (!node || typeof node !== "object") return;
		if (typeof node.id === "string") node.id = newId(node.id.includes("-") ? node.id.slice(0, node.id.indexOf("-")) : "el");
		Object.values(node).forEach(visit);
	};
	visit(copy);
	return copy;
}
var REVEAL_OPTIONS = [
	{
		value: "fade-up",
		label: t("schema.fadeUp")
	},
	{
		value: "fade",
		label: t("schema.fade")
	},
	{
		value: "zoom",
		label: "Zoom"
	},
	{
		value: "slide",
		label: t("schema.slide")
	},
	{
		value: "none",
		label: t("schema.noneF")
	}
];
var BLOCK_ANIMATION_FIELD = {
	key: "animation",
	label: t("schema.revealAnimation"),
	type: "select",
	options: [{
		value: "inherit",
		label: t("schema.cvSetting")
	}, ...REVEAL_OPTIONS],
	default: "inherit"
};
var ZONES = [
	{
		key: "top",
		label: t("schema.zone.top"),
		hint: t("schema.zone.topHint")
	},
	{
		key: "main",
		label: t("schema.zone.main"),
		hint: t("schema.zone.mainHint")
	},
	{
		key: "side",
		label: t("schema.zone.side"),
		hint: t("schema.zone.sideHint")
	}
];
var textList = (key, label, itemLabel = t("schema.element")) => ({
	key,
	label,
	type: "list",
	compact: true,
	itemLabel,
	fields: [{
		key: "text",
		label: t("schema.text"),
		type: "text"
	}],
	create: () => ({
		id: newId("t"),
		text: ""
	}),
	describe: (item) => textOnly(item.text) || t("schema.empty")
});
var keyValueList = (key, label) => ({
	key,
	label,
	type: "list",
	itemLabel: t("schema.line"),
	fields: [{
		key: "key",
		label: t("schema.label"),
		type: "text"
	}, {
		key: "value",
		label: t("schema.value"),
		type: "text"
	}],
	create: () => ({
		id: newId("kv"),
		key: t("schema.label"),
		value: t("schema.value")
	}),
	describe: (item) => [textOnly(item.key), textOnly(item.value)].filter(Boolean).join(" : ") || t("schema.empty")
});
var COMPONENT_TYPES = {
	bullets: {
		label: t("schema.bullets"),
		contexts: ["summary", "detail"],
		fields: [{
			key: "items",
			label: t("schema.bulletItems"),
			type: "list",
			itemLabel: t("schema.bullet"),
			fields: [{
				key: "lead",
				label: t("schema.lead"),
				type: "text",
				placeholder: t("schema.leadPlaceholder")
			}, {
				key: "text",
				label: t("schema.text"),
				type: "rich"
			}],
			create: () => ({
				id: newId("b"),
				lead: "",
				text: t("schema.newBullet")
			}),
			describe: (item) => [textOnly(item.lead), textOnly(item.text)].filter(Boolean).join(" ") || t("schema.empty")
		}],
		create: () => ({
			id: newId("c"),
			type: "bullets",
			items: [{
				id: newId("b"),
				lead: "",
				text: t("schema.newBullet")
			}]
		}),
		describe: (c) => t("schema.bulletCount", { count: c.items?.length || 0 })
	},
	keyvalues: {
		label: t("schema.keyvalues"),
		contexts: ["summary", "detail"],
		fields: [keyValueList("items", t("schema.lines"))],
		create: () => ({
			id: newId("c"),
			type: "keyvalues",
			items: [{
				id: newId("kv"),
				key: t("schema.label"),
				value: t("schema.value")
			}]
		}),
		describe: (c) => (c.items || []).map((i) => textOnly(i.key)).join(", ")
	},
	tags: {
		label: t("schema.tags"),
		contexts: ["summary", "detail"],
		fields: [textList("items", t("schema.tags"), t("schema.tag"))],
		create: () => ({
			id: newId("c"),
			type: "tags",
			items: [{
				id: newId("t"),
				text: t("schema.tag")
			}]
		}),
		describe: (c) => (c.items || []).map((i) => textOnly(i.text)).join(", ")
	},
	subheading: {
		label: t("schema.subtitle"),
		contexts: ["summary"],
		fields: [{
			key: "text",
			label: t("schema.text"),
			type: "text"
		}],
		create: () => ({
			id: newId("c"),
			type: "subheading",
			text: t("schema.subtitle")
		}),
		describe: (c) => textOnly(c.text)
	},
	divider: {
		label: t("schema.divider"),
		contexts: ["summary"],
		fields: [],
		create: () => ({
			id: newId("c"),
			type: "divider"
		}),
		describe: () => ""
	},
	paragraph: {
		label: t("schema.paragraph"),
		contexts: ["summary", "detail"],
		fields: [{
			key: "text",
			label: t("schema.text"),
			type: "rich"
		}],
		create: () => ({
			id: newId("c"),
			type: "paragraph",
			text: t("schema.newParagraph")
		}),
		describe: (c) => textOnly(c.text).slice(0, 60)
	},
	image: {
		label: "Image",
		contexts: ["summary", "detail"],
		fields: [{
			key: "src",
			label: "Image",
			type: "image"
		}, {
			key: "alt",
			label: t("schema.imageAlt"),
			type: "text"
		}],
		create: () => ({
			id: newId("c"),
			type: "image",
			src: "",
			alt: ""
		}),
		describe: (c) => textOnly(c.alt)
	},
	label: {
		label: t("schema.sectionLabel"),
		contexts: ["detail"],
		fields: [{
			key: "text",
			label: t("schema.text"),
			type: "text"
		}],
		create: () => ({
			id: newId("c"),
			type: "label",
			text: t("schema.heading")
		}),
		describe: (c) => textOnly(c.text)
	},
	note: {
		label: t("schema.note"),
		contexts: ["detail"],
		fields: [{
			key: "text",
			label: t("schema.text"),
			type: "rich"
		}],
		create: () => ({
			id: newId("c"),
			type: "note",
			text: "Note"
		}),
		describe: (c) => textOnly(c.text).slice(0, 60)
	},
	profile: {
		label: t("schema.profileBanner"),
		contexts: ["detail"],
		fields: [
			{
				key: "icon",
				label: t("schema.icon"),
				type: "icon"
			},
			{
				key: "name",
				label: t("schema.name"),
				type: "text"
			},
			{
				key: "subtitle",
				label: t("schema.subtitle"),
				type: "text"
			},
			{
				key: "url",
				label: t("schema.link"),
				type: "url"
			},
			{
				key: "linkLabel",
				label: t("schema.linkLabel"),
				type: "text"
			}
		],
		create: () => ({
			id: newId("c"),
			type: "profile",
			icon: "github",
			name: t("schema.profileName"),
			subtitle: t("schema.publicProfile"),
			url: "https://",
			linkLabel: t("schema.openProfile")
		}),
		describe: (c) => textOnly(c.name)
	},
	projects: {
		label: t("schema.projects"),
		contexts: ["detail"],
		fields: [{
			key: "items",
			label: t("schema.projects"),
			type: "list",
			itemLabel: t("schema.project"),
			fields: [
				{
					key: "icon",
					label: t("schema.icon"),
					type: "icon",
					logos: false
				},
				{
					key: "accent",
					label: t("schema.iconColor"),
					type: "select",
					options: [{
						value: "blue",
						label: t("schema.blue")
					}, {
						value: "violet",
						label: "Violet"
					}],
					default: "blue"
				},
				{
					key: "kind",
					label: t("schema.category"),
					type: "text"
				},
				{
					key: "title",
					label: t("schema.title"),
					type: "text"
				},
				{
					key: "text",
					label: "Description",
					type: "rich"
				},
				textList("tags", t("schema.tags"), t("schema.tag")),
				{
					key: "url",
					label: t("schema.link"),
					type: "url"
				},
				{
					key: "linkLabel",
					label: t("schema.linkLabel"),
					type: "text"
				}
			],
			create: () => ({
				id: newId("p"),
				icon: "cube",
				accent: "blue",
				kind: t("schema.category"),
				title: t("schema.newProject"),
				text: "",
				tags: [],
				url: "",
				linkLabel: t("schema.viewRepository")
			}),
			describe: (item) => textOnly(item.title) || t("schema.untitled")
		}],
		create: () => ({
			id: newId("c"),
			type: "projects",
			items: []
		}),
		describe: (c) => (c.items || []).map((i) => textOnly(i.title)).join(", ")
	},
	tiles: {
		label: t("schema.logoTiles"),
		contexts: ["detail"],
		fields: [{
			key: "items",
			label: t("schema.tiles"),
			type: "list",
			itemLabel: t("schema.tile"),
			fields: [
				{
					key: "logo",
					label: "Logo",
					type: "icon",
					logos: true
				},
				{
					key: "title",
					label: t("schema.title"),
					type: "text"
				},
				{
					key: "subtitle",
					label: t("schema.subtitle"),
					type: "text"
				}
			],
			create: () => ({
				id: newId("tile"),
				logo: "monitor",
				title: t("schema.newSoftware"),
				subtitle: ""
			}),
			describe: (item) => textOnly(item.title) || t("schema.untitled")
		}],
		create: () => ({
			id: newId("c"),
			type: "tiles",
			items: []
		}),
		describe: (c) => (c.items || []).map((i) => textOnly(i.title)).join(", ")
	},
	infopanels: {
		label: t("schema.infoPanels"),
		contexts: ["detail"],
		fields: [{
			key: "items",
			label: t("schema.panels"),
			type: "list",
			itemLabel: t("schema.panel"),
			fields: [
				{
					key: "icon",
					label: t("schema.icon"),
					type: "icon",
					logos: false
				},
				{
					key: "title",
					label: t("schema.title"),
					type: "text"
				},
				textList("chips", t("schema.chips"), t("schema.chip")),
				keyValueList("lines", t("schema.keyvalues")),
				{
					key: "note",
					label: t("schema.optionalNote"),
					type: "rich"
				}
			],
			create: () => ({
				id: newId("ip"),
				icon: "info",
				title: t("schema.newPanel"),
				chips: [],
				lines: [],
				note: ""
			}),
			describe: (item) => textOnly(item.title) || t("schema.untitled")
		}],
		create: () => ({
			id: newId("c"),
			type: "infopanels",
			items: []
		}),
		describe: (c) => (c.items || []).map((i) => textOnly(i.title)).join(", ")
	},
	cards: {
		label: t("schema.cards"),
		contexts: ["detail"],
		fields: [{
			key: "items",
			label: t("schema.cardItems"),
			type: "list",
			itemLabel: t("schema.card"),
			fields: [
				{
					key: "icon",
					label: t("schema.icon"),
					type: "icon",
					logos: false
				},
				{
					key: "title",
					label: t("schema.title"),
					type: "text"
				},
				{
					key: "text",
					label: t("schema.text"),
					type: "rich"
				},
				{
					key: "wide",
					label: t("schema.fullWidth"),
					type: "checkbox"
				},
				{
					key: "timeline",
					label: t("schema.timeline"),
					type: "list",
					itemLabel: t("schema.period"),
					fields: [{
						key: "period",
						label: t("schema.period"),
						type: "text"
					}, {
						key: "label",
						label: t("schema.heading"),
						type: "text"
					}],
					create: () => ({
						id: newId("tl"),
						period: "2020 – 2021",
						label: t("schema.heading")
					}),
					describe: (item) => [item.period, item.label].filter(Boolean).join(" · ")
				},
				textList("pills", t("schema.chips"), t("schema.chip")),
				{
					key: "entries",
					label: t("schema.subcards"),
					type: "list",
					itemLabel: t("schema.subcard"),
					fields: [
						{
							key: "title",
							label: t("schema.title"),
							type: "text"
						},
						{
							key: "badge",
							label: "Badge",
							type: "text"
						},
						{
							key: "text",
							label: t("schema.text"),
							type: "rich"
						},
						textList("pills", t("schema.chips"), t("schema.chip"))
					],
					create: () => ({
						id: newId("ent"),
						title: t("schema.newSubcard"),
						badge: "",
						text: "",
						pills: []
					}),
					describe: (item) => textOnly(item.title) || t("schema.untitled")
				}
			],
			create: () => ({
				id: newId("card"),
				icon: "star",
				title: t("schema.newCard"),
				text: "",
				wide: false,
				timeline: [],
				pills: [],
				entries: []
			}),
			describe: (item) => textOnly(item.title) || t("schema.untitled")
		}],
		create: () => ({
			id: newId("c"),
			type: "cards",
			items: []
		}),
		describe: (c) => (c.items || []).map((i) => textOnly(i.title)).join(", ")
	},
	score: {
		label: t("schema.score"),
		contexts: ["detail"],
		fields: [{
			key: "label",
			label: t("schema.label"),
			type: "text"
		}, {
			key: "value",
			label: t("schema.value"),
			type: "text"
		}],
		create: () => ({
			id: newId("c"),
			type: "score",
			label: "Score",
			value: "100"
		}),
		describe: (c) => [c.label, c.value].filter(Boolean).join(" ")
	}
};
function componentChoices(context) {
	return Object.entries(COMPONENT_TYPES).filter(([, def]) => def.contexts.includes(context)).map(([value, def]) => ({
		value,
		label: def.label
	}));
}
var DETAIL_FIELD = {
	key: "detail",
	label: t("schema.detail"),
	type: "group",
	hideable: true,
	fields: [
		{
			key: "enabled",
			label: t("schema.detailEnabled"),
			type: "checkbox"
		},
		{
			key: "kicker",
			label: t("schema.kicker"),
			type: "text"
		},
		{
			key: "title",
			label: t("schema.title"),
			type: "text"
		},
		{
			key: "subtitle",
			label: t("schema.subtitle"),
			type: "text"
		},
		{
			key: "components",
			label: t("schema.detailContent"),
			type: "components",
			context: "detail"
		}
	]
};
var newDetail = (title) => ({
	id: newId("detail"),
	enabled: false,
	kicker: "",
	title,
	subtitle: "",
	components: []
});
var BLOCK_TYPES = {
	timeline: {
		label: t("schema.timelineBlock"),
		description: t("schema.timelineBlockHint"),
		fields: [
			{
				key: "title",
				label: t("schema.sectionTitle"),
				type: "text"
			},
			{
				key: "items",
				label: t("schema.entries"),
				type: "list",
				itemLabel: t("schema.entry"),
				fields: [
					{
						key: "date",
						label: t("schema.date"),
						type: "textarea",
						rows: 2
					},
					{
						key: "title",
						label: t("schema.heading"),
						type: "text"
					},
					{
						key: "meta",
						label: t("schema.meta"),
						type: "text"
					},
					textList("details", t("schema.details"), t("schema.detailItem"))
				],
				create: () => ({
					id: newId("item"),
					date: t("schema.year"),
					title: t("schema.newEntry"),
					meta: "",
					details: []
				}),
				describe: (item) => [textOnly(item.date), textOnly(item.title)].filter(Boolean).join(" · ") || t("schema.empty")
			},
			BLOCK_ANIMATION_FIELD
		],
		create: () => ({
			id: newId("blk"),
			type: "timeline",
			title: t("schema.newSection"),
			items: [],
			animation: "inherit"
		}),
		describe: (b) => textOnly(b.title)
	},
	panel: {
		label: t("schema.box"),
		description: t("schema.boxHint"),
		fields: [
			{
				key: "title",
				label: t("schema.boxTitle"),
				type: "text"
			},
			{
				key: "components",
				label: t("schema.boxContent"),
				type: "components",
				context: "summary"
			},
			DETAIL_FIELD,
			BLOCK_ANIMATION_FIELD
		],
		create: () => ({
			id: newId("blk"),
			type: "panel",
			title: t("schema.newBox"),
			components: [],
			detail: newDetail(t("schema.newBox")),
			animation: "inherit"
		}),
		describe: (b) => textOnly(b.title)
	},
	linkcard: {
		label: t("schema.linkCard"),
		description: t("schema.linkCardHint"),
		fields: [
			{
				key: "kicker",
				label: t("schema.smallHeading"),
				type: "text"
			},
			{
				key: "label",
				label: t("schema.mainText"),
				type: "text"
			},
			{
				key: "icon",
				label: t("schema.icon"),
				type: "icon",
				logos: false
			},
			{
				key: "url",
				label: t("schema.linkNoDetail"),
				type: "url"
			},
			DETAIL_FIELD,
			BLOCK_ANIMATION_FIELD
		],
		create: () => ({
			id: newId("blk"),
			type: "linkcard",
			kicker: t("schema.profile"),
			label: t("schema.nameArrow"),
			icon: "link",
			url: "",
			detail: newDetail(t("schema.profile")),
			animation: "inherit"
		}),
		describe: (b) => [textOnly(b.kicker), textOnly(b.label)].filter(Boolean).join(" · ")
	},
	score: {
		label: t("schema.certification"),
		description: t("schema.certificationHint"),
		fields: [
			{
				key: "title",
				label: t("schema.title"),
				type: "text"
			},
			{
				key: "score",
				label: t("schema.scoreMention"),
				type: "text"
			},
			{
				key: "image",
				label: t("schema.picture"),
				type: "image"
			},
			{
				key: "imageAlt",
				label: t("schema.pictureAlt"),
				type: "text"
			},
			DETAIL_FIELD,
			BLOCK_ANIMATION_FIELD
		],
		create: () => ({
			id: newId("blk"),
			type: "score",
			title: "Certification",
			score: "",
			image: "",
			imageAlt: "",
			detail: newDetail("Certification"),
			animation: "inherit"
		}),
		describe: (b) => [textOnly(b.title), textOnly(b.score)].filter(Boolean).join(" · ")
	},
	banner: {
		label: t("schema.banner"),
		description: t("schema.bannerHint"),
		fields: [
			{
				key: "icon",
				label: t("schema.icon"),
				type: "icon",
				logos: false
			},
			{
				key: "label",
				label: t("schema.heading"),
				type: "text"
			},
			{
				key: "text",
				label: t("schema.text"),
				type: "rich"
			},
			BLOCK_ANIMATION_FIELD
		],
		create: () => ({
			id: newId("blk"),
			type: "banner",
			icon: "info",
			label: t("schema.heading"),
			text: t("schema.bannerText"),
			animation: "inherit"
		}),
		describe: (b) => textOnly(b.text).slice(0, 60)
	}
};
function blockChoices() {
	return Object.entries(BLOCK_TYPES).map(([value, def]) => ({
		value,
		label: def.label,
		description: def.description
	}));
}
var CONTACT_TYPES = [
	{
		value: "phone",
		label: t("schema.contact.phone"),
		icon: "phone"
	},
	{
		value: "email",
		label: t("schema.contact.email"),
		icon: "mail"
	},
	{
		value: "location",
		label: t("schema.contact.location"),
		icon: "pin"
	},
	{
		value: "link",
		label: t("schema.link"),
		icon: "link"
	},
	{
		value: "text",
		label: t("schema.contact.text"),
		icon: "license"
	}
];
var HERO_FIELDS = [
	{
		key: "photo",
		label: "Photo",
		type: "image"
	},
	{
		key: "photoAlt",
		label: t("schema.photoAlt"),
		type: "text"
	},
	{
		key: "firstName",
		label: t("schema.firstName"),
		type: "text"
	},
	{
		key: "lastName",
		label: t("schema.lastName"),
		type: "text"
	},
	{
		key: "subtitle",
		label: t("schema.subtitle"),
		type: "text"
	},
	{
		key: "contacts",
		label: t("schema.contacts"),
		type: "list",
		itemLabel: t("schema.contact"),
		fields: [
			{
				key: "type",
				label: "Type",
				type: "select",
				options: CONTACT_TYPES.map(({ value, label }) => ({
					value,
					label
				}))
			},
			{
				key: "value",
				label: t("schema.displayedText"),
				type: "text"
			},
			{
				key: "url",
				label: t("schema.contactUrl"),
				type: "text",
				showIf: (item) => item.type === "link" || item.type === "location"
			},
			{
				key: "icon",
				label: t("schema.icon"),
				type: "icon",
				logos: false
			}
		],
		create: () => ({
			id: newId("contact"),
			type: "text",
			value: t("schema.newContact"),
			url: "",
			icon: "info"
		}),
		describe: (item) => textOnly(item.value) || t("schema.empty")
	}
];
var DOCUMENT_FIELDS = [
	{
		key: "title",
		label: t("schema.pageTitle"),
		type: "text"
	},
	{
		key: "description",
		label: t("schema.metaDescription"),
		type: "textarea",
		rows: 2
	},
	{
		key: "lang",
		label: t("schema.documentLanguage"),
		type: "select",
		options: [{
			value: "fr",
			label: t("schema.french")
		}, {
			value: "en",
			label: t("schema.english")
		}]
	},
	{
		key: "footerLeft",
		label: t("schema.footerLeft"),
		type: "text"
	},
	{
		key: "footerRight",
		label: t("schema.footerRight"),
		type: "text"
	}
];
var ACTION_FIELDS = [
	{
		key: "download",
		label: t("schema.showDownload"),
		type: "checkbox"
	},
	{
		key: "theme",
		label: t("schema.showTheme"),
		type: "checkbox"
	},
	{
		key: "defaultTheme",
		label: t("schema.openingTheme"),
		type: "select",
		options: [{
			value: "light",
			label: t("schema.day")
		}, {
			value: "dark",
			label: t("schema.night")
		}]
	}
];
var ANIMATION_FIELDS = [
	{
		key: "cardArrive",
		label: t("schema.cardArrive"),
		type: "checkbox"
	},
	{
		key: "cardArriveDuration",
		label: t("schema.cardArriveDuration"),
		type: "number",
		min: 100,
		max: 3e3,
		step: 50,
		unit: "ms",
		showIf: (a) => a.cardArrive
	},
	{
		key: "reveal",
		label: t("schema.reveal"),
		type: "select",
		options: REVEAL_OPTIONS
	},
	{
		key: "revealDuration",
		label: t("schema.revealDuration"),
		type: "number",
		min: 100,
		max: 3e3,
		step: 50,
		unit: "ms",
		showIf: (a) => a.reveal !== "none"
	},
	{
		key: "revealStagger",
		label: t("schema.revealStagger"),
		type: "number",
		min: 0,
		max: 500,
		step: 5,
		unit: "ms",
		showIf: (a) => a.reveal !== "none"
	},
	{
		key: "tilt",
		label: t("schema.tilt"),
		type: "checkbox"
	},
	{
		key: "tiltX",
		label: t("schema.tiltX"),
		type: "number",
		min: 0,
		max: 10,
		step: .1,
		unit: "°",
		showIf: (a) => a.tilt
	},
	{
		key: "tiltY",
		label: t("schema.tiltY"),
		type: "number",
		min: 0,
		max: 10,
		step: .1,
		unit: "°",
		showIf: (a) => a.tilt
	},
	{
		key: "hover",
		label: t("schema.hover"),
		type: "checkbox"
	},
	{
		key: "modal",
		label: t("schema.modal"),
		type: "select",
		options: [
			{
				value: "depth",
				label: t("schema.depth")
			},
			{
				value: "fade",
				label: t("schema.fade")
			},
			{
				value: "none",
				label: t("schema.instant")
			}
		]
	}
];
var DEFAULT_ANIMATIONS = {
	cardArrive: true,
	cardArriveDuration: 850,
	reveal: "fade-up",
	revealDuration: 650,
	revealStagger: 65,
	tilt: true,
	tiltX: 1.6,
	tiltY: 2.2,
	hover: true,
	modal: "depth"
};
var DEFAULT_ACTIONS = {
	download: true,
	theme: true,
	defaultTheme: "light"
};
/** CV vide, point de départ d'une nouvelle base. */
function createEmptyCv() {
	return {
		schemaVersion: 1,
		revision: 1,
		document: {
			title: "CV",
			description: "",
			lang: getLanguage(),
			footerLeft: "",
			footerRight: ""
		},
		animations: { ...DEFAULT_ANIMATIONS },
		actions: { ...DEFAULT_ACTIONS },
		hero: {
			id: "hero",
			photo: "",
			photoAlt: "",
			firstName: t("schema.firstNameDefault"),
			lastName: t("schema.name"),
			subtitle: "",
			contacts: []
		},
		zones: {
			top: [],
			main: [],
			side: []
		}
	};
}
/** Complète un CV chargé avec les valeurs par défaut manquantes. */
function normalizeCv(cv) {
	const base = createEmptyCv();
	const result = {
		...base,
		...cv
	};
	result.document = {
		...base.document,
		...cv.document || {}
	};
	result.animations = {
		...DEFAULT_ANIMATIONS,
		...cv.animations || {}
	};
	result.actions = {
		...DEFAULT_ACTIONS,
		...cv.actions || {}
	};
	result.hero = {
		...base.hero,
		...cv.hero || {}
	};
	result.zones = {
		top: [],
		main: [],
		side: [],
		...cv.zones || {}
	};
	return result;
}
/**
* Construit l'arbre des éléments identifiés du CV.
* Chaque nœud : { id, label, kind, path, fields, children } ; `fields` : champs du schéma de l'objet.
* `path` désigne l'objet dans le CV (suite de clés), ce qui permet de l'éditer.
*/
function buildTree(cv) {
	const nodes = [];
	const listChildren = (fields, owner, path) => {
		const children = [];
		for (const field of fields || []) {
			const value = owner?.[field.key];
			if (field.type === "list" && Array.isArray(value)) value.forEach((item, index) => {
				if (!item?.id) return;
				children.push({
					id: item.id,
					label: field.describe ? field.describe(item) : field.itemLabel,
					kind: field.itemLabel,
					path: [
						...path,
						field.key,
						index
					],
					fields: field.compact ? [{
						key: "text",
						label: field.itemLabel,
						type: "text"
					}] : field.fields || [],
					children: listChildren(field.fields, item, [
						...path,
						field.key,
						index
					])
				});
			});
			else if (field.type === "components" && Array.isArray(value)) value.forEach((component, index) => {
				const def = COMPONENT_TYPES[component.type];
				if (!def || !component.id) return;
				const componentPath = [
					...path,
					field.key,
					index
				];
				children.push({
					id: component.id,
					label: def.describe(component) || def.label,
					kind: def.label,
					path: componentPath,
					fields: def.fields || [],
					children: listChildren(def.fields, component, componentPath)
				});
			});
			else if (field.type === "group" && value && typeof value === "object") {
				const groupPath = [...path, field.key];
				const groupChildren = listChildren(field.fields, value, groupPath);
				if (field.hideable && value.id) {
					if (value.enabled === false) continue;
					children.push({
						id: value.id,
						label: value.title || field.label,
						kind: field.label,
						path: groupPath,
						fields: field.fields || [],
						children: groupChildren
					});
				} else children.push(...groupChildren);
			}
		}
		return children;
	};
	nodes.push({
		id: cv.hero.id || "hero",
		label: [cv.hero.firstName, cv.hero.lastName].filter(Boolean).join(" ") || t("schema.hero"),
		kind: t("schema.hero"),
		locked: true,
		path: ["hero"],
		fields: HERO_FIELDS,
		children: listChildren(HERO_FIELDS, cv.hero, ["hero"])
	});
	for (const zone of ZONES) (cv.zones[zone.key] || []).forEach((block, index) => {
		const def = BLOCK_TYPES[block.type];
		if (!def) return;
		const path = [
			"zones",
			zone.key,
			index
		];
		nodes.push({
			id: block.id,
			label: def.describe(block) || def.label,
			kind: def.label,
			zone: zone.key,
			path,
			fields: def.fields || [],
			children: listChildren(def.fields, block, path)
		});
	});
	return nodes;
}
/** Index id → nœud de l'arbre (avec parent). */
function indexTree(nodes) {
	const index = /* @__PURE__ */ new Map();
	const visit = (node, parent) => {
		index.set(node.id, {
			...node,
			parent: parent?.id || null
		});
		node.children.forEach((child) => visit(child, node));
	};
	nodes.forEach((node) => visit(node, null));
	return index;
}
/** Lit la valeur désignée par un chemin. */
function getAtPath(object, path) {
	return path.reduce((value, key) => value == null ? void 0 : value[key], object);
}
/** Recherche le chemin d'un élément à partir de son identifiant. */
function findPathById(cv, id) {
	let found = null;
	const visit = (node, path) => {
		if (found || !node || typeof node !== "object") return;
		if (!Array.isArray(node) && node.id === id) {
			found = path;
			return;
		}
		for (const [key, value] of Object.entries(node)) if (value && typeof value === "object") visit(value, [...path, Array.isArray(node) ? Number(key) : key]);
	};
	visit(cv, []);
	return found;
}
// src/shared/cv/cv-text.js
var TEXTS = {
	en: {
		actions: "Page actions",
		back: "Back to the CV",
		clickToCopy: "Click to copy",
		closeDetail: "Close the detail window",
		contactDetails: "Contact details",
		copied: "Copied!",
		copiedToClipboard: "Copied to the clipboard",
		copyEmail: "Copy the email address",
		copyFailed: "Copy failed",
		copyPhone: "Copy the phone number",
		copyUnavailable: "Copy unavailable",
		darkMode: "Dark mode",
		detailKicker: "Detailed view",
		details: "Details",
		download: "Download / Print",
		information: "Information",
		lightMode: "Light mode",
		mapsLocation: "Open {place} in Google Maps",
		mapsOpen: "Open in Google Maps",
		moreInformation: "More information",
		open: "Open",
		openDetail: "Open the details: {title}",
		sideColumn: "Skills and further information",
		switchToDark: "Switch to dark mode",
		switchToLight: "Switch to light mode",
		viewProject: "View the project"
	},
	fr: {
		actions: "Actions de la page",
		back: "Retour au CV",
		clickToCopy: "Cliquer pour copier",
		closeDetail: "Fermer la fenêtre de détail",
		contactDetails: "Coordonnées",
		copied: "Copié !",
		copiedToClipboard: "Information copiée dans le presse-papiers",
		copyEmail: "Copier l’adresse e-mail",
		copyFailed: "Copie impossible",
		copyPhone: "Copier le numéro de téléphone",
		copyUnavailable: "Copie indisponible",
		darkMode: "Mode nuit",
		detailKicker: "Vue détaillée",
		details: "Détails",
		download: "Télécharger / Imprimer",
		information: "Information",
		lightMode: "Mode jour",
		mapsLocation: "Ouvrir la localisation de {place} dans Google Maps",
		mapsOpen: "Ouvrir dans Google Maps",
		moreInformation: "Informations complémentaires",
		open: "Ouvrir",
		openDetail: "Ouvrir le détail : {title}",
		sideColumn: "Compétences et informations complémentaires",
		switchToDark: "Activer le mode nuit",
		switchToLight: "Activer le mode jour",
		viewProject: "Voir le projet"
	}
};
/** Textes dont le script de la page a besoin une fois la page ouverte. */
var RUNTIME_KEYS = [
	"copied",
	"copiedToClipboard",
	"copyFailed",
	"copyUnavailable",
	"darkMode",
	"lightMode",
	"switchToDark",
	"switchToLight"
];
Object.keys(TEXTS);
/** Langue des textes fixes pour l'étiquette de langue d'un CV (`fr`, `fr-CA`, `en`…) : français ou anglais. */
function cvTextLanguage(lang) {
	return /^fr\b/i.test(String(lang || "")) ? "fr" : "en";
}
/** Texte fixe d'un CV, avec `{nom}` remplacé par `vars.nom`. */
function cvText(lang, key, vars = {}) {
	return (TEXTS[cvTextLanguage(lang)][key] ?? TEXTS.en[key] ?? key).replace(/\{(\w+)\}/g, (match, name) => name in vars ? String(vars[name]) : match);
}
/** Textes du script de la page, pour le bloc JSON intégré à la page. */
function runtimeTexts(lang) {
	return Object.fromEntries(RUNTIME_KEYS.map((key) => [key, cvText(lang, key)]));
}
// src/shared/cv/render.js
/**
* Renvoie une copie du CV sans les éléments masqués.
* Une fenêtre détaillée masquée est simplement désactivée.
*/
function pruneHidden(cv, hiddenIds = []) {
	const hidden = hiddenIds instanceof Set ? hiddenIds : new Set(hiddenIds);
	const copy = clone(cv);
	if (!hidden.size) return copy;
	const visit = (node) => {
		if (Array.isArray(node)) {
			for (let i = node.length - 1; i >= 0; i -= 1) {
				const item = node[i];
				if (item && typeof item === "object" && hidden.has(item.id)) node.splice(i, 1);
				else visit(item);
			}
			return;
		}
		if (!node || typeof node !== "object") return;
		for (const [key, value] of Object.entries(node)) if (value && typeof value === "object" && !Array.isArray(value) && hidden.has(value.id)) {
			if (key === "detail") node.detail = {
				...value,
				enabled: false
			};
			else if (key !== "hero") delete node[key];
		} else visit(value);
	};
	visit(copy);
	return copy;
}
function createContext(options) {
	const preview = options.preview || null;
	return {
		preview,
		lang: cvTextLanguage(options.lang),
		/** Texte fixe du CV, dans la langue du CV. */
		text: (key, vars) => cvText(options.lang, key, vars),
		instant: Boolean(options.instant || preview?.instant),
		/** Attribut d'identification, seulement dans l'aperçu de l'éditeur. */
		mark: (id) => preview && id ? ` data-cv-id="${escapeAttr(id)}"` : ""
	};
}
var join = (parts) => parts.filter(Boolean).join("\n");
function revealAttr(block, cv) {
	const value = block.animation && block.animation !== "inherit" ? block.animation : cv.animations.reveal;
	return value && value !== "fade-up" ? ` data-reveal="${escapeAttr(value)}"` : "";
}
function renderContact(contact, ctx) {
	const icon = `<span class="contact-icon" aria-hidden="true">${iconSvg(contact.icon, { strokeWidth: 2 })}</span>`;
	const value = plain(contact.value);
	const mark = ctx.mark(contact.id);
	switch (contact.type) {
		case "phone":
		case "email": {
			const label = ctx.text(contact.type === "phone" ? "copyPhone" : "copyEmail");
			return `<button class="contact-item copy-button" type="button" data-copy="${escapeAttr(textOnly(contact.value))}" aria-label="${escapeAttr(label)}" title="${escapeAttr(ctx.text("clickToCopy"))}"${mark}>
            ${icon}
            <span class="contact-value">${value}</span>
            <span class="copy-feedback" aria-hidden="true">${escapeHtml(ctx.text("copied"))}</span>
          </button>`;
		}
		case "location": {
			const query = contact.url?.trim() || `${textOnly(contact.value)}, France`;
			return `<a class="contact-item location-link" href="${escapeAttr(/^https?:\/\//i.test(query) ? query : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`)}" target="_blank" rel="noopener noreferrer" aria-label="${escapeAttr(ctx.text("mapsLocation", { place: textOnly(contact.value) }))}" title="${escapeAttr(ctx.text("mapsOpen"))}"${mark}>
            ${icon}
            <span class="contact-value">${value}</span>
            <span class="location-arrow" aria-hidden="true">↗</span>
          </a>`;
		}
		case "link": return `<a class="contact-item location-link" href="${escapeAttr(contact.url || "#")}" target="_blank" rel="noopener noreferrer"${mark}>
            ${icon}
            <span class="contact-value">${value}</span>
            <span class="location-arrow" aria-hidden="true">↗</span>
          </a>`;
		default: return `<div class="contact-item"${mark}>
            ${icon}
            <span>${value}</span>
          </div>`;
	}
}
function renderHero(cv, ctx) {
	const hero = cv.hero;
	const contacts = hero.contacts || [];
	const photo = hero.photo ? `<div class="portrait-wrap">
          <img class="portrait" src="${escapeAttr(hero.photo)}" alt="${escapeAttr(hero.photoAlt || "")}">
        </div>` : "";
	return `<header class="hero${photo ? "" : " hero--no-photo"}"${ctx.mark(hero.id)}>
        ${photo}
        <div class="identity">
          <h1 id="cv-name">${plain(hero.firstName)}${hero.firstName && hero.lastName ? "<br>" : ""}${plain(hero.lastName)}</h1>
          ${hero.subtitle ? `<p class="subtitle">${plain(hero.subtitle)}</p>` : ""}
        </div>
        ${contacts.length ? `<nav class="contact-grid" aria-label="${escapeAttr(ctx.text("contactDetails"))}">
          ${contacts.map((c) => renderContact(c, ctx)).join("\n          ")}
        </nav>` : ""}
      </header>`;
}
function renderSummaryComponent(component, ctx) {
	const mark = ctx.mark(component.id);
	switch (component.type) {
		case "bullets": return `<ul class="plain-list${(component.items || []).some((item) => item.lead) ? " interests-list" : ""}"${mark}>
              ${(component.items || []).map((item) => `<li${ctx.mark(item.id)}>${item.lead ? `<strong>${plain(item.lead)}</strong> ` : ""}${rich(item.text)}</li>`).join("\n              ")}
            </ul>`;
		case "subheading": return `<h3 class="section-heading"${mark}><span class="heading-mark"></span>${plain(component.text)}</h3>`;
		case "divider": return `<div class="panel-divider"${mark}></div>`;
		case "keyvalues": return (component.items || []).map((item) => `<div class="language-line"${ctx.mark(item.id)}><strong>${plain(item.key)}</strong><span>${plain(item.value)}</span></div>`).join("\n            ");
		case "tags": return `<div class="software"${mark}>${(component.items || []).map((item) => `<span${ctx.mark(item.id)}>${plain(item.text)}</span>`).join("")}</div>`;
		case "paragraph": return `<p class="panel-text"${mark}>${rich(component.text)}</p>`;
		case "image": return component.src ? `<img class="pix-image" src="${escapeAttr(component.src)}" alt="${escapeAttr(component.alt || "")}"${mark}>` : "";
		default: return "";
	}
}
function renderPills(items, ctx) {
	if (!items?.length) return "";
	return `<div class="interest-pills">${items.map((item) => `<span${ctx.mark(item.id)}>${plain(item.text)}</span>`).join("")}</div>`;
}
function renderDetailComponent(component, ctx) {
	const mark = ctx.mark(component.id);
	switch (component.type) {
		case "bullets": return `<ul class="plain-list${(component.items || []).some((i) => i.lead) ? " interests-list" : ""}"${mark}>
        ${(component.items || []).map((item) => `<li${ctx.mark(item.id)}>${item.lead ? `<strong>${plain(item.lead)}</strong> ` : ""}${rich(item.text)}</li>`).join("\n        ")}
      </ul>`;
		case "keyvalues": return `<div class="language-detail"${mark}>
        ${(component.items || []).map((item) => `<div class="language-detail-item"${ctx.mark(item.id)}><strong>${plain(item.key)}</strong><span>${plain(item.value)}</span></div>`).join("\n        ")}
      </div>`;
		case "tags": return `<div class="interest-pills"${mark}>${(component.items || []).map((item) => `<span${ctx.mark(item.id)}>${plain(item.text)}</span>`).join("")}</div>`;
		case "paragraph": return `<p class="detail-paragraph"${mark}>${rich(component.text)}</p>`;
		case "note": return `<p class="detail-note"${mark}>${rich(component.text)}</p>`;
		case "label": return `<h3 class="detail-section-label"${mark}>${plain(component.text)}</h3>`;
		case "image": return component.src ? `<div class="detail-image-wrap"${mark}><img class="pix-detail-image" src="${escapeAttr(component.src)}" alt="${escapeAttr(component.alt || "")}"></div>` : "";
		case "score": return `<div class="pix-detail-score"${mark}>${plain(component.label)} <strong>${plain(component.value)}</strong></div>`;
		case "profile": return `<div class="detail-profile-strip"${mark}>
        <span class="detail-profile-mark" aria-hidden="true">
          ${iconSvg(component.icon, { strokeWidth: 1.8 })}
        </span>
        <div class="detail-profile-name"><strong>${plain(component.name)}</strong><span>${plain(component.subtitle)}</span></div>
        ${component.url ? `<a class="detail-external-link" href="${escapeAttr(component.url)}" target="_blank" rel="noopener noreferrer">${plain(component.linkLabel || ctx.text("open"))} ${iconSvg("external", { strokeWidth: 2 })}</a>` : ""}
      </div>`;
		case "projects": return `<div class="detail-projects"${mark}>
        ${(component.items || []).map((project) => `<article class="detail-project"${ctx.mark(project.id)}>
          <div class="project-top">
            <span class="project-mark${project.accent === "violet" ? " project-mark--undercover" : ""}" aria-hidden="true">
              ${iconSvg(project.icon, { strokeWidth: 1.75 })}
            </span>
            <div>${project.kind ? `<span class="project-kind">${plain(project.kind)}</span>` : ""}<h3 class="project-title">${plain(project.title)}</h3></div>
          </div>
          ${project.text ? `<p>${rich(project.text)}</p>` : ""}
          ${project.tags?.length ? `<div class="project-tags">${project.tags.map((tag) => `<span${ctx.mark(tag.id)}>${plain(tag.text)}</span>`).join("")}</div>` : ""}
          ${project.url ? `<a class="project-link" href="${escapeAttr(project.url)}" target="_blank" rel="noopener noreferrer">${plain(project.linkLabel || ctx.text("viewProject"))} ${iconSvg("arrow-up-right", { strokeWidth: 2 })}</a>` : ""}
        </article>`).join("\n        ")}
      </div>`;
		case "tiles": return `<div class="software-grid"${mark}>
        ${(component.items || []).map((tile) => `<article class="software-tile"${ctx.mark(tile.id)}>
          <span class="software-logo" aria-hidden="true">
            ${iconSvg(tile.logo, { strokeWidth: 1.8 })}
          </span>
          <div class="software-copy"><strong>${plain(tile.title)}</strong>${tile.subtitle ? `<span>${plain(tile.subtitle)}</span>` : ""}</div>
        </article>`).join("\n        ")}
      </div>`;
		case "infopanels": return `<div class="skills-detail-grid"${mark}>
        ${(component.items || []).map((panel) => `<section class="detail-info-panel"${ctx.mark(panel.id)}>
          <h3>${iconSvg(panel.icon, { strokeWidth: 1.9 })}${plain(panel.title)}</h3>
          ${panel.chips?.length ? `<div class="skill-chip-list">
            ${panel.chips.map((chip) => `<span class="skill-chip"${ctx.mark(chip.id)}>${plain(chip.text)}</span>`).join("")}
          </div>` : ""}
          ${panel.lines?.length ? `<div class="language-detail">
            ${panel.lines.map((line) => `<div class="language-detail-item"${ctx.mark(line.id)}><strong>${plain(line.key)}</strong><span>${plain(line.value)}</span></div>`).join("\n            ")}
          </div>` : ""}
          ${panel.note ? `<p class="detail-context">${rich(panel.note)}</p>` : ""}
        </section>`).join("\n        ")}
      </div>`;
		case "cards": return `<div class="interest-detail-grid"${mark}>
        ${(component.items || []).map((card) => `<article class="interest-detail-card${card.wide ? " interest-detail-card--wide" : ""}"${ctx.mark(card.id)}>
          <span class="interest-icon" aria-hidden="true">${iconSvg(card.icon, { strokeWidth: 1.8 })}</span>
          <h3>${plain(card.title)}</h3>
          ${card.text ? `<p>${rich(card.text)}</p>` : ""}
          ${card.timeline?.length ? `<ol class="interest-timeline">
            ${card.timeline.map((step) => `<li${ctx.mark(step.id)}><span class="interest-years">${plain(step.period)}</span><strong>${plain(step.label)}</strong></li>`).join("\n            ")}
          </ol>` : ""}
          ${renderPills(card.pills, ctx)}
          ${card.entries?.length ? `<div class="volunteer-list">
            ${card.entries.map((entry) => `<div class="volunteer-item"${ctx.mark(entry.id)}>
              <div class="volunteer-head"><strong>${plain(entry.title)}</strong>${entry.badge ? `<span class="volunteer-badge">${plain(entry.badge)}</span>` : ""}</div>
              ${entry.text ? `<p>${rich(entry.text)}</p>` : ""}
              ${renderPills(entry.pills, ctx)}
            </div>`).join("\n            ")}
          </div>` : ""}
        </article>`).join("\n        ")}
      </div>`;
		default: return "";
	}
}
function hasDetail(block) {
	return Boolean(block.detail && block.detail.enabled !== false && block.detail.components?.length);
}
function interactiveAttrs(block, labelText, ctx) {
	if (!hasDetail(block)) return "";
	const title = textOnly(block.detail.title || labelText);
	return ` role="button" tabindex="0" aria-haspopup="dialog" aria-controls="detail-modal" aria-expanded="false" aria-label="${escapeAttr(ctx.text("openDetail", { title }))}" data-detail="${escapeAttr(block.id)}"`;
}
function renderBlock(block, cv, ctx) {
	const mark = ctx.mark(block.id);
	const reveal = revealAttr(block, cv);
	const interactive = hasDetail(block);
	switch (block.type) {
		case "banner": return `<section class="availability reveal"${reveal} aria-label="${escapeAttr(textOnly(block.label) || ctx.text("information"))}"${mark}>
        <div class="availability-icon" aria-hidden="true">${iconSvg(block.icon, { strokeWidth: 2 })}</div>
        <div>${block.label ? `<span class="availability-label">${plain(block.label)}</span>` : ""}<p>${rich(block.text)}</p></div>
      </section>`;
		case "timeline": return `<section class="section reveal"${reveal} aria-labelledby="${block.id}-title"${mark}>
            <h2 class="section-heading" id="${block.id}-title"><span class="heading-mark"></span>${plain(block.title)}</h2>
            <div class="timeline">
              ${(block.items || []).map((item) => `<article class="timeline-item"${ctx.mark(item.id)}>
                <div class="date">${rich(item.date)}</div>
                <div class="item-body">
                  <h3 class="item-title">${plain(item.title)}</h3>
                  ${item.meta ? `<p class="item-meta">${plain(item.meta)}</p>` : ""}
                  ${item.details?.length ? `<div class="item-extra">${item.details.map((d) => `<p${ctx.mark(d.id)}>${rich(d.text)}</p>`).join("")}</div>` : ""}
                </div>
              </article>`).join("\n              ")}
            </div>
          </section>`;
		case "panel": return `<section class="side-panel reveal${interactive ? " interactive-box" : ""}"${reveal}${interactiveAttrs(block, block.title, ctx)} aria-labelledby="${block.id}-title"${mark}>
            <h2 class="section-heading" id="${block.id}-title"><span class="heading-mark"></span>${plain(block.title)}</h2>
            ${(block.components || []).map((c) => renderSummaryComponent(c, ctx)).filter(Boolean).join("\n            ")}
          </section>`;
		case "linkcard": {
			const inner = `
            <span class="github-label">${block.kicker ? `<small>${plain(block.kicker)}</small>` : ""}<strong>${plain(block.label)}</strong></span>
            <span class="github-icon" aria-hidden="true">${iconSvg(block.icon, { strokeWidth: 1.9 })}</span>
          `;
			if (interactive) return `<div class="side-panel github-card reveal interactive-box"${reveal}${interactiveAttrs(block, block.label, ctx)}${mark}>${inner}</div>`;
			if (block.url) return `<a class="side-panel github-card reveal"${reveal} href="${escapeAttr(block.url)}" target="_blank" rel="noopener noreferrer"${mark}>${inner}</a>`;
			return `<div class="side-panel github-card reveal"${reveal}${mark}>${inner}</div>`;
		}
		case "score": return `<section class="side-panel reveal${interactive ? " interactive-box" : ""}"${reveal}${interactiveAttrs(block, block.title, ctx)} aria-labelledby="${block.id}-title"${mark}>
            <div class="pix-head"><h3 id="${block.id}-title">${plain(block.title)}</h3>${block.score ? `<span class="pix-score">${plain(block.score)}</span>` : ""}</div>
            ${block.image ? `<img class="pix-image" src="${escapeAttr(block.image)}" alt="${escapeAttr(block.imageAlt || "")}">` : ""}
          </section>`;
		default: return "";
	}
}
function renderZone(cv, zone, ctx) {
	return (cv.zones[zone] || []).map((block) => renderBlock(block, cv, ctx)).filter(Boolean);
}
function renderTopZone(cv, ctx) {
	const parts = [];
	let group = [];
	const flush = () => {
		if (group.length) parts.push(`<div class="zone-top">\n${group.join("\n")}\n</div>`);
		group = [];
	};
	for (const block of cv.zones.top || []) {
		const html = renderBlock(block, cv, ctx);
		if (!html) continue;
		if (block.type === "banner") {
			flush();
			parts.push(html);
		} else group.push(html);
	}
	flush();
	return parts.join("\n");
}
function renderTemplates(cv, ctx) {
	return [
		...cv.zones.top,
		...cv.zones.main,
		...cv.zones.side
	].filter(hasDetail).map((block) => {
		const detail = block.detail;
		return `<template id="detail-${escapeAttr(block.id)}" data-kicker="${escapeAttr(detail.kicker || "")}" data-title="${escapeAttr(detail.title || "")}" data-subtitle="${escapeAttr(detail.subtitle || "")}">
      ${(detail.components || []).map((c) => renderDetailComponent(c, ctx)).filter(Boolean).join("\n      ")}
    </template>`;
	}).join("\n\n    ");
}
var modal = (ctx) => `<div class="detail-overlay" id="detail-modal" aria-hidden="true">
      <section class="detail-dialog" role="dialog" aria-modal="true" aria-labelledby="detail-title" aria-describedby="detail-subtitle" tabindex="-1">
        <header class="detail-header">
          <div class="detail-heading-copy">
            <span class="detail-kicker" id="detail-kicker">${escapeHtml(ctx.text("detailKicker"))}</span>
            <h2 class="detail-title" id="detail-title">${escapeHtml(ctx.text("details"))}</h2>
            <p class="detail-subtitle" id="detail-subtitle">${escapeHtml(ctx.text("moreInformation"))}</p>
          </div>
          <button class="detail-close" id="detail-close" type="button" aria-label="${escapeAttr(ctx.text("closeDetail"))}">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="m18 6-12 12M6 6l12 12"/></svg>
          </button>
        </header>
        <div class="detail-body" id="detail-body"></div>
        <footer class="detail-footer">
          <span></span>
          <button class="detail-back" id="detail-back" type="button">
            ${escapeHtml(ctx.text("back"))}
          </button>
        </footer>
      </section>
    </div>`;
function renderRail(cv, ctx) {
	const { download, theme } = cv.actions;
	if (!download && !theme) return "";
	return `<aside class="action-rail" aria-label="${escapeAttr(ctx.text("actions"))}">
        ${download ? `<button class="rail-button" id="download-pdf" type="button" title="${escapeAttr(ctx.text("download"))}" aria-label="${escapeAttr(ctx.text("download"))}">
          <span class="rail-label">${escapeHtml(ctx.text("download"))}</span>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12m0 0 4-4m-4 4-4-4"/><path d="M5 16v3a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-3"/></svg>
        </button>` : ""}
        ${theme ? `<button class="rail-button theme-button" id="toggle-theme" type="button" title="${escapeAttr(ctx.text("switchToDark"))}" aria-label="${escapeAttr(ctx.text("switchToDark"))}" aria-pressed="false">
          <span class="rail-label">${escapeHtml(ctx.text("darkMode"))}</span>
          <svg class="moon-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.8 14.1A8.7 8.7 0 0 1 9.9 3.2 8.8 8.8 0 1 0 20.8 14.1Z"/></svg>
          <svg class="sun-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" hidden><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/></svg>
        </button>` : ""}
      </aside>`;
}
function htmlAttributes(cv, ctx) {
	const a = cv.animations;
	const attrs = [`lang="${escapeAttr(cv.document.lang || "fr")}"`];
	const data = {
		reveal: a.reveal,
		"reveal-stagger": a.revealStagger,
		tilt: a.tilt ? null : "off",
		"tilt-x": a.tilt ? a.tiltX : null,
		"tilt-y": a.tilt ? a.tiltY : null,
		"card-arrive": a.cardArrive ? null : "off",
		hover: a.hover ? null : "off",
		"modal-anim": a.modal && a.modal !== "depth" ? a.modal : null
	};
	const theme = ctx.preview?.theme || (cv.actions.defaultTheme === "dark" ? "dark" : null);
	if (theme) data.theme = theme;
	if (ctx.preview) {
		if (ctx.preview.initialScroll) data["initial-scroll"] = Math.round(ctx.preview.initialScroll);
		if (ctx.preview.focusId) data["focus-id"] = ctx.preview.focusId;
		if (ctx.preview.scrollToFocus) data["scroll-to-focus"] = "yes";
	}
	for (const [key, value] of Object.entries(data)) if (value !== null && value !== void 0 && value !== "") attrs.push(`data-${key}="${escapeAttr(value)}"`);
	const classes = [];
	if (ctx.preview) classes.push("cv-preview");
	if (ctx.instant) classes.push("cv-instant");
	if (ctx.preview?.selectMode) classes.push("cv-preview-select");
	if (classes.length) attrs.push(`class="${classes.join(" ")}"`);
	attrs.push(`style="--reveal-duration: ${Number(a.revealDuration) || 650}ms; --card-arrive-duration: ${Number(a.cardArriveDuration) || 850}ms"`);
	return attrs.join(" ");
}
/**
* Produit la page HTML complète d'un CV.
* @param {object} cvInput   Données du CV (base ou instantané d'un CV généré).
* @param {object} options
* @param {string[]} [options.hidden]  Identifiants des éléments à masquer.
* @param {string} options.css         Feuille de style du modèle.
* @param {string} options.runtime     Script du modèle.
* @param {object} [options.preview]   Réglages de l'aperçu dans l'application.
* @param {boolean} [options.instant]  Désactive les animations d'entrée (export PDF).
*/
function renderCvHtml(cvInput, { hidden = [], css = "", runtime = "", preview = null, instant = false } = {}) {
	const cv = pruneHidden(normalizeCv(cvInput), hidden);
	const ctx = createContext({
		preview,
		instant,
		lang: cv.document.lang
	});
	const anyDetail = [
		...cv.zones.top,
		...cv.zones.main,
		...cv.zones.side
	].some(hasDetail);
	const footer = cv.document.footerLeft || cv.document.footerRight ? `<footer class="footer"><span class="footer-mark">${plain(cv.document.footerLeft)}</span><span>${plain(cv.document.footerRight)}</span></footer>` : "";
	return `<!doctype html>
<html ${htmlAttributes(cv, ctx)}>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="color-scheme" content="light dark">
  ${cv.document.description ? `<meta name="description" content="${escapeAttr(cv.document.description)}">` : ""}
  <title>${escapeHtml(cv.document.title || "CV")}</title>
  <style>
${css}
  </style>
</head>
<body>
  <main class="page">
    <div class="cv-layout">
      <article class="resume" aria-labelledby="cv-name">
      ${renderHero(cv, ctx)}

      ${renderTopZone(cv, ctx)}

      <div class="content">
        <div class="main-column">
          ${join(renderZone(cv, "main", ctx))}
        </div>

        <aside class="side-column" aria-label="${escapeAttr(ctx.text("sideColumn"))}">
          ${join(renderZone(cv, "side", ctx))}
        </aside>
      </div>
      ${footer}
      </article>
      ${renderRail(cv, ctx)}
    </div>

    ${anyDetail ? modal(ctx) : ""}

    ${renderTemplates(cv, ctx)}
  </main>
  <script type="application/json" id="cv-texts">${JSON.stringify(runtimeTexts(cv.document.lang)).replace(/</g, "\\u003c")}<\/script>
  <script>
${runtime}
  <\/script>
</body>
</html>
`;
}
// src/renderer/lib/state.js
var api = window.studio;
var state = {
	info: null,
	template: null,
	base: null,
	cvs: [],
	settings: null,
	update: { state: "idle" },
	sync: {
		mode: "off",
		state: "idle"
	},
	dirtyGuards: /* @__PURE__ */ new Set()
};
var listeners = /* @__PURE__ */ new Map();
function on(event, callback) {
	if (!listeners.has(event)) listeners.set(event, /* @__PURE__ */ new Set());
	listeners.get(event).add(callback);
	return () => listeners.get(event).delete(callback);
}
function emit(event, payload) {
	listeners.get(event)?.forEach((callback) => callback(payload));
}
async function loadAll() {
	const [info, template, base, cvs, settings, update, sync] = await Promise.all([
		api.getAppInfo(),
		api.getTemplate(),
		api.getBase(),
		api.listCvs(),
		api.getSettings(),
		api.getUpdateStatus(),
		api.sync.status()
	]);
	Object.assign(state, {
		info,
		template,
		base: normalizeCv(base),
		cvs,
		settings,
		update,
		sync
	});
	api.onUpdateStatus((status) => {
		state.update = status;
		emit("update", status);
	});
	api.sync.onStatus((status) => {
		state.sync = status;
		emit("sync", status);
	});
	api.sync.onDataChanged(() => reloadData());
}
/** Relit la base et les CV (modifiés par la synchronisation depuis un autre poste). */
async function reloadData() {
	const [base, cvs] = await Promise.all([api.getBase(), api.listCvs()]);
	const nextBase = normalizeCv(base);
	if (JSON.stringify(nextBase) !== JSON.stringify(state.base)) {
		state.base = nextBase;
		emit("base", state.base);
	}
	if (JSON.stringify(cvs) !== JSON.stringify(state.cvs)) {
		state.cvs = cvs;
		emit("cvs", state.cvs);
	}
}
async function saveBase(cv) {
	state.base = normalizeCv(await api.saveBase(cv));
	emit("base", state.base);
	return state.base;
}
async function refreshCvs() {
	state.cvs = await api.listCvs();
	emit("cvs", state.cvs);
	return state.cvs;
}
async function saveCv(cv) {
	const saved = await api.saveCv(cv);
	await refreshCvs();
	return saved;
}
async function deleteCv(id) {
	await api.deleteCv(id);
	await refreshCvs();
}
/** Enregistre la langue ; si elle change, la fenêtre se recharge (sur la vue `view`) pour que tous les textes la suivent. */
async function setAppLanguage(lang, view = "library") {
	await saveSettings({ language: lang });
	if (lang !== getLanguage()) location.search = `?view=${view}`;
}
async function saveSettings(partial) {
	state.settings = await api.saveSettings(partial);
	emit("settings", state.settings);
	return state.settings;
}
function renderHtml(cv, options = {}) {
	return renderCvHtml(cv, {
		...options,
		css: state.template.css,
		runtime: state.template.runtime
	});
}
/** Rendu destiné à l'export HTML (page autonome, animations comprises). */
function renderExport(cv, hidden = []) {
	return renderHtml(cv, { hidden });
}
/** Rendu destiné au PDF : animations d'entrée désactivées pour une impression immédiate. */
function renderPdf(cv, hidden = []) {
	return renderHtml(cv, {
		hidden,
		instant: true
	});
}
// src/renderer/components/preview.js
var DEVICES = [
	{
		value: "wide",
		label: t("preview.device.wide"),
		width: 1700
	},
	{
		value: "laptop",
		label: t("preview.device.laptop"),
		width: 1280
	},
	{
		value: "tablet",
		label: t("preview.device.tablet"),
		width: 820
	},
	{
		value: "mobile",
		label: t("preview.device.mobile"),
		width: 400
	}
];
var preferredDevice = "wide";
var preferredTheme = "light";
/**
* @param {object} options
* @param {boolean} [options.selectable]  Affiche le bouton de sélection dans l'aperçu.
* @param {(id: string) => void} [options.onSelect]
*/
function createPreview({ selectable = false, onSelect } = {}) {
	let device = preferredDevice;
	let theme = preferredTheme;
	let selectMode = false;
	let lastScroll = 0;
	let current = null;
	let pendingFocusScroll = false;
	let renderTimer = null;
	let renderCount = 0;
	const iframe = h("iframe", {
		class: "preview-frame",
		title: t("preview.frameTitle"),
		sandbox: "allow-scripts allow-popups allow-popups-to-escape-sandbox allow-modals"
	});
	const stage = h("div", { class: "preview-stage" }, iframe);
	const viewport = h("div", { class: "preview-viewport" }, stage);
	const deviceSelect = h("select", {
		class: "input input--small",
		title: t("preview.deviceTitle"),
		onChange: (event) => {
			device = preferredDevice = event.target.value;
			layout();
		}
	}, DEVICES.map((d) => h("option", {
		value: d.value,
		selected: d.value === device
	}, `${d.label} · ${d.width}px`)));
	const themeButton = h("button", {
		type: "button",
		class: "btn btn--ghost btn--small",
		title: t("preview.themeTitle"),
		onClick: () => {
			theme = preferredTheme = theme === "dark" ? "light" : "dark";
			syncThemeButton();
			post({
				type: "theme",
				theme
			});
		}
	});
	const syncThemeButton = () => themeButton.replaceChildren(uiIcon(theme === "dark" ? "sun" : "moon", 15), h("span", {}, theme === "dark" ? t("preview.day") : t("preview.night")));
	syncThemeButton();
	const replayButton = h("button", {
		type: "button",
		class: "btn btn--ghost btn--small",
		title: t("preview.replayTitle"),
		onClick: () => {
			lastScroll = 0;
			renderNow({ instant: false });
		}
	}, uiIcon("play", 14), h("span", {}, t("preview.replay")));
	const selectButton = selectable ? h("button", {
		type: "button",
		class: "btn btn--ghost btn--small",
		"aria-pressed": "false",
		title: t("preview.selectTitle"),
		onClick: () => setSelectMode(!selectMode)
	}, uiIcon("pointer", 14), h("span", {}, t("preview.select"))) : null;
	const extraSlot = h("div", { class: "preview-extra" });
	const element = h("section", { class: "preview" }, h("div", { class: "preview-toolbar" }, deviceSelect, themeButton, replayButton, selectButton, h("div", { class: "spacer" }), extraSlot), viewport);
	function setSelectMode(enabled) {
		selectMode = enabled;
		selectButton?.setAttribute("aria-pressed", String(enabled));
		selectButton?.classList.toggle("is-active", enabled);
		post({
			type: "select-mode",
			enabled
		});
	}
	function post(message) {
		iframe.contentWindow?.postMessage(message, "*");
	}
	function layout() {
		const width = DEVICES.find((d) => d.value === device)?.width || 1700;
		const available = Math.max(viewport.clientWidth - 2, 50);
		const scale = Math.min(1, available / width);
		const height = Math.max(viewport.clientHeight / scale, 300);
		iframe.style.width = `${width}px`;
		iframe.style.height = `${height}px`;
		iframe.style.transform = `scale(${scale})`;
		stage.style.width = `${width * scale}px`;
		stage.style.height = `${viewport.clientHeight}px`;
	}
	const resizeObserver = new ResizeObserver(() => layout());
	resizeObserver.observe(viewport);
	function onMessage(event) {
		if (event.source !== iframe.contentWindow || event.data?.source !== "cv-preview") return;
		const data = event.data;
		if (data.type === "scroll") lastScroll = data.y;
		if (data.type === "select" && onSelect) onSelect(data.id);
		if (data.type === "theme" && (data.theme === "dark" || data.theme === "light")) {
			theme = preferredTheme = data.theme;
			syncThemeButton();
		}
		if (data.type === "ready" && selectMode) post({
			type: "select-mode",
			enabled: true
		});
	}
	window.addEventListener("message", onMessage);
	function renderNow({ instant = true } = {}) {
		if (!current) return;
		const html = renderHtml(current.cv, {
			hidden: current.hidden,
			preview: {
				instant,
				theme,
				initialScroll: pendingFocusScroll ? 0 : lastScroll,
				focusId: current.focusId,
				scrollToFocus: pendingFocusScroll,
				selectMode
			}
		});
		pendingFocusScroll = false;
		renderCount += 1;
		iframe.srcdoc = `${html}<!-- rendu ${renderCount} -->`;
	}
	return {
		element,
		extraSlot,
		/**
		* Met à jour l'aperçu.
		* @param {object} cv
		* @param {object} [options]  { hidden, focusId, scrollToFocus, immediate }
		*/
		update(cv, { hidden = [], focusId = null, scrollToFocus = false, immediate = false } = {}) {
			current = {
				cv,
				hidden,
				focusId
			};
			if (scrollToFocus) pendingFocusScroll = true;
			clearTimeout(renderTimer);
			if (immediate) renderNow();
			else renderTimer = setTimeout(() => renderNow(), 180);
			requestAnimationFrame(layout);
		},
		openDetail(key) {
			post({
				type: "open-detail",
				key
			});
		},
		replay() {
			lastScroll = 0;
			renderNow({ instant: false });
		},
		setSelectMode,
		destroy() {
			clearTimeout(renderTimer);
			resizeObserver.disconnect();
			window.removeEventListener("message", onMessage);
		}
	};
}
// src/shared/cv/edits.js
/** Types de champs considérés comme des textes. */
var TEXT_TYPES = /* @__PURE__ */ new Set([
	"text",
	"textarea",
	"rich"
]);
/**
* Champs de texte modifiables d'un nœud de l'arbre (buildTree) : ceux de l'objet, et ceux de ses groupes
* qui ne sont pas des éléments à part (sans identifiant).
* @returns {{ key: string, field: object, owner: object }[]}  key : chemin du champ (« a » ou « groupe.a »)
*/
function textFieldsOf(cv, node) {
	const target = getAtPath(cv, node.path);
	const result = [];
	const visit = (fields, owner, prefix) => {
		if (!owner || typeof owner !== "object") return;
		for (const field of fields || []) {
			if (field.showIf && !field.showIf(owner)) continue;
			if (TEXT_TYPES.has(field.type)) result.push({
				key: `${prefix}${field.key}`,
				field,
				owner
			});
			else if (field.type === "group") {
				const value = owner[field.key];
				if (value && typeof value === "object" && !(field.hideable && value.id) && value.enabled !== false) visit(field.fields, value, `${prefix}${field.key}.`);
			}
		}
	};
	visit(node.fields, target, "");
	return result;
}
/** Index id → nœud de tout l'arbre. */
function nodesById(cv) {
	const index = /* @__PURE__ */ new Map();
	const walk = (nodes) => nodes.forEach((node) => {
		index.set(node.id, node);
		walk(node.children);
	});
	walk(buildTree(cv));
	return index;
}
/**
* Applique les textes modifiés à un instantané (modifié sur place, puis renvoyé). Un élément ou un champ
* qui n'existe plus dans l'instantané est ignoré.
*/
function applyEdits(snapshot, edits) {
	if (!edits || typeof edits !== "object") return snapshot;
	const nodes = nodesById(snapshot);
	for (const [id, fields] of Object.entries(edits)) {
		const node = nodes.get(id);
		if (!node || !fields || typeof fields !== "object") continue;
		const available = new Map(textFieldsOf(snapshot, node).map((entry) => [entry.key, entry]));
		for (const [key, value] of Object.entries(fields)) {
			const entry = available.get(key);
			if (entry && typeof value === "string") entry.owner[entry.field.key] = value;
		}
	}
	return snapshot;
}
/** Ne garde que les modifications d'éléments présents dans l'instantané, sans entrée vide. */
function cleanEdits(snapshot, edits) {
	const nodes = nodesById(snapshot);
	const result = {};
	for (const [id, fields] of Object.entries(edits || {})) {
		if (!nodes.has(id) || !fields || typeof fields !== "object") continue;
		const kept = Object.fromEntries(Object.entries(fields).filter(([, value]) => typeof value === "string"));
		if (Object.keys(kept).length) result[id] = kept;
	}
	return result;
}
/** Valeur d'un champ (« a » ou « groupe.a ») de l'élément `id` dans un CV, ou undefined. */
function textValue(cv, id, key) {
	const node = nodesById(cv).get(id);
	if (!node) return void 0;
	const entry = textFieldsOf(cv, node).find((item) => item.key === key);
	return entry ? entry.owner[entry.field.key] : void 0;
}
/** Transforme un nom libre en segment de tag ou de nom de fichier (ASCII, tirets). */
function slugify(text, fallback = "cv") {
	return String(text || "").normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^A-Za-z0-9]+/g, "-").replace(/^-+|-+$/g, "").toLowerCase().slice(0, 60).replace(/-+$/, "") || fallback;
}
/** Message d'erreur si le tag n'est pas un tag de CV valide, sinon null. */
function validateCvTag(tag) {
	const value = String(tag || "").trim();
	if (!value.startsWith("cv-")) return t("tag.prefix", { prefix: "cv-" });
	if (!/^cv-[A-Za-z0-9._-]+$/.test(value)) return t("tag.characters");
	if (/\.\.|\.lock$|\.$/.test(value)) return t("tag.invalid");
	return null;
}
/** Premier tag libre de la forme cv-<nom>-v<n>. */
function suggestTag(name, takenTags = []) {
	const stem = `cv-${slugify(name)}`.replace(/^cv-cv-/, "cv-");
	const taken = new Set(takenTags);
	let n = 1;
	while (taken.has(`${stem}-v${n}`)) n += 1;
	return {
		tag: `${stem}-v${n}`,
		number: n
	};
}
// src/renderer/views/library.js
var library_exports = /* @__PURE__ */ __exportAll({
	mount: () => mount$3,
	refreshFromBase: () => refreshFromBase
});
var selectedId = null;
function isOutdated(cv) {
	return (cv.baseRevision || 0) < (state.base.revision || 0);
}
/**
* Met à jour l'instantané d'un CV à partir de la base actuelle, en conservant les éléments masqués et les
* textes modifiés dans ce CV.
*/
function refreshFromBase(cv) {
	const edits = cleanEdits(state.base, cv.edits);
	const snapshot = applyEdits(clone(state.base), edits);
	const known = indexTree(buildTree(snapshot));
	return {
		...cv,
		snapshot,
		edits,
		baseRevision: state.base.revision,
		hidden: (cv.hidden || []).filter((id) => known.has(id))
	};
}
function mount$3(container, params, { navigate }) {
	if (params?.cvId) selectedId = params.cvId;
	const preview = createPreview();
	const listEl = h("div", { class: "cv-list" });
	const detailHead = h("div", { class: "cv-detail-head" });
	const detailEl = h("div", { class: "cv-detail" }, detailHead, preview.element);
	const header = h("header", { class: "view-header" }, h("div", {}, h("h1", {}, t("nav.library")), h("p", { class: "muted" }, t("library.subtitle"))), h("div", { class: "view-actions" }, button(t("library.editBase"), {
		icon: "edit",
		onClick: () => navigate("editor")
	}), button(t("library.newCv"), {
		icon: "plus",
		variant: "primary",
		onClick: () => navigate("generator")
	})));
	container.append(header, h("div", { class: "library" }, h("aside", { class: "library-list" }, listEl), detailEl));
	function renderList() {
		listEl.replaceChildren();
		const base = state.base;
		listEl.append(h("button", {
			type: "button",
			class: `cv-card cv-card--base${selectedId === "base" ? " is-selected" : ""}`,
			onClick: () => select("base")
		}, h("span", { class: "cv-card-icon" }, uiIcon("layers", 18)), h("span", { class: "cv-card-body" }, h("strong", {}, t("nav.editor")), h("span", {}, `Version ${base.revision || 1}${base.savedAt ? ` · ${formatDate(base.savedAt)}` : ""}`))));
		if (!state.cvs.length) {
			listEl.append(h("div", { class: "empty" }, uiIcon("files", 28), h("p", {}, t("library.empty")), button(t("library.createFirst"), {
				icon: "plus",
				variant: "primary",
				size: "small",
				onClick: () => navigate("generator")
			})));
			return;
		}
		for (const cv of state.cvs) listEl.append(h("button", {
			type: "button",
			class: `cv-card${selectedId === cv.id ? " is-selected" : ""}`,
			onClick: () => select(cv.id)
		}, h("span", { class: "cv-card-icon" }, uiIcon("doc", 18)), h("span", { class: "cv-card-body" }, h("strong", {}, cv.name), h("span", {}, `${t("library.hiddenCount", { count: cv.hidden?.length || 0 })} · ${formatDate(cv.updatedAt)}`), isOutdated(cv) ? h("span", { class: "badge badge--warning" }, t("library.baseChangedBadge")) : null)));
	}
	function select(id) {
		selectedId = id;
		renderList();
		renderDetail();
	}
	function renderDetail() {
		detailHead.replaceChildren();
		preview.element.hidden = false;
		if (selectedId === "base") {
			detailHead.append(h("div", { class: "detail-head" }, h("div", {}, h("h2", {}, t("nav.editor")), h("p", { class: "muted" }, t("library.baseSubtitle"))), h("div", { class: "view-actions" }, button(t("library.exportPdf"), {
				icon: "download",
				onClick: () => exportCv(state.base, [], "pdf", t("nav.editor"))
			}), button("HTML", {
				icon: "doc",
				onClick: () => exportCv(state.base, [], "html", t("nav.editor"))
			}), button("", {
				icon: "external",
				title: t("library.openInBrowser"),
				onClick: () => openBrowser(state.base, [], t("nav.editor"))
			}), button(t("common.edit"), {
				icon: "edit",
				variant: "primary",
				onClick: () => navigate("editor")
			}))));
			preview.update(state.base, { immediate: true });
			return;
		}
		const cv = state.cvs.find((item) => item.id === selectedId);
		if (!cv) {
			preview.element.hidden = true;
			detailHead.append(h("div", { class: "empty empty--large" }, uiIcon("doc", 36), h("p", {}, state.cvs.length ? t("library.selectHint") : t("library.emptyHint"))));
			return;
		}
		const outdated = isOutdated(cv);
		detailHead.append(...[
			h("div", { class: "detail-head" }, h("div", {}, h("h2", {}, cv.name), h("p", { class: "muted" }, t("library.dates", {
				created: formatDate(cv.createdAt),
				updated: formatDate(cv.updatedAt)
			})), cv.notes ? h("p", { class: "notes" }, cv.notes) : null), h("div", { class: "view-actions" }, button(t("library.exportPdf"), {
				icon: "download",
				variant: "primary",
				onClick: () => exportCv(cv.snapshot, cv.hidden, "pdf", cv.name)
			}), button(t("library.publish"), {
				icon: "upload",
				title: t("library.publishTitle"),
				onClick: () => publish(cv)
			}), button("HTML", {
				icon: "doc",
				title: t("library.exportHtmlTitle"),
				onClick: () => exportCv(cv.snapshot, cv.hidden, "html", cv.name)
			}), button("", {
				icon: "external",
				title: t("library.openInBrowser"),
				onClick: () => openBrowser(cv.snapshot, cv.hidden, cv.name)
			}), button(t("library.editContent"), {
				icon: "layers",
				title: t("library.editContentTitle"),
				onClick: () => navigate("generator", { cvId: cv.id })
			}), button("", {
				icon: "edit",
				title: t("common.rename"),
				onClick: () => rename(cv)
			}), button("", {
				icon: "copy",
				title: t("common.duplicate"),
				onClick: () => duplicate(cv)
			}), button("", {
				icon: "trash",
				title: t("common.delete"),
				variant: "ghost-danger",
				onClick: () => remove(cv)
			}))),
			outdated ? h("div", { class: "callout callout--warning" }, uiIcon("refresh", 18), h("div", {}, h("strong", {}, t("library.outdated.title")), h("p", {}, t("library.outdated.message"))), button(t("library.outdated.update"), {
				icon: "refresh",
				size: "small",
				onClick: () => updateFromBase(cv)
			})) : null,
			releasesSection(cv)
		].filter(Boolean));
		preview.update(cv.snapshot, {
			hidden: cv.hidden,
			immediate: true
		});
	}
	async function exportCv(cv, hidden, format, name) {
		try {
			const result = format === "pdf" ? await api.exportPdf(renderPdf(cv, hidden), name) : await api.exportHtml(renderExport(cv, hidden), name);
			if (!result.canceled) toast(t("library.exported", { path: result.filePath }));
		} catch (error) {
			toast(t("library.exportFailed", { error: errorMessage(error) }), {
				type: "error",
				duration: 6e3,
				error
			});
		}
	}
	async function openBrowser(cv, hidden, name) {
		try {
			await api.openInBrowser(renderExport(cv, hidden), name);
		} catch (error) {
			toast(t("library.openFailed", { error: errorMessage(error) }), {
				type: "error",
				error
			});
		}
	}
	async function rename(cv) {
		const name = await promptDialog({
			title: t("library.rename.title"),
			label: t("library.rename.label"),
			value: cv.name,
			confirmLabel: t("common.rename")
		});
		if (!name) return;
		await saveCv({
			...cv,
			name
		});
		toast(t("library.renamed"));
	}
	async function duplicate(cv) {
		select((await saveCv({
			...clone(cv),
			id: newId("cv"),
			name: t("library.copyName", { name: cv.name }),
			createdAt: (/* @__PURE__ */ new Date()).toISOString(),
			releases: []
		})).id);
		toast(t("library.duplicated"));
	}
	async function remove(cv) {
		if (!await confirmDialog({
			title: t("library.delete.title"),
			message: t("library.delete.message", { name: cv.name }),
			confirmLabel: t("common.delete"),
			danger: true
		})) return;
		await deleteCv(cv.id);
		selectedId = state.cvs[0]?.id || null;
		toast(t("library.deleted"));
	}
	/** Moment de la dernière modification du contenu publié (nom exclu). */
	function contentChangedAfter(cv, iso) {
		return String(cv.contentUpdatedAt || cv.updatedAt) > String(iso);
	}
	function releasesSection(cv) {
		const releases = [...cv.releases || []].sort((a, b) => String(b.publishedAt).localeCompare(String(a.publishedAt)));
		const last = releases[0];
		const head = h("div", { class: "releases-head" }, h("strong", {}, uiIcon("upload", 15), ` ${t("library.releases.title", { count: releases.length })}`), last && contentChangedAfter(cv, last.publishedAt) ? h("span", { class: "badge badge--warning" }, t("library.releases.changed")) : null, button(t("library.releases.refresh"), {
			icon: "refresh",
			size: "small",
			title: t("library.releases.refreshTitle"),
			onClick: () => syncReleases(cv)
		}));
		if (!releases.length) return h("section", { class: "releases" }, head, h("p", { class: "muted" }, t("library.releases.none")));
		return h("section", { class: "releases" }, head, h("ul", { class: "release-list" }, releases.map((release) => h("li", { class: "release" }, h("div", { class: "release-body" }, h("a", {
			href: release.url,
			target: "_blank",
			rel: "noopener"
		}, release.name), h("span", { class: "muted" }, `${release.tag} · ${formatDate(release.publishedAt)}`)), h("div", { class: "release-assets" }, (release.assets || []).map((asset) => h("a", {
			class: "badge",
			href: asset.url,
			target: "_blank",
			rel: "noopener",
			title: t("library.releases.download", { name: asset.name })
		}, asset.name.split(".").pop().toUpperCase())), button("", {
			icon: "trash",
			size: "small",
			title: t("library.releases.deleteTitle"),
			variant: "ghost-danger",
			onClick: () => removeRelease(cv, release)
		}))))));
	}
	async function publish(cv) {
		let remote = [];
		try {
			remote = await api.github.releases();
		} catch (error) {
			if (!await confirmDialog({
				title: t("library.publish.unreachable.title"),
				message: t("library.publish.unreachable.message", { error: errorMessage(error) }),
				confirmLabel: t("common.continue")
			})) return;
		}
		const taken = [...remote.map((release) => release.tag), ...(cv.releases || []).map((release) => release.tag)];
		const published = remote.filter((release) => release.cvId === cv.id).length || (cv.releases || []).length;
		const { tag } = suggestTag(cv.name, taken);
		const fileStem = `CV-${slugify(cv.name)}`.replace(/^CV-cv-/i, "CV-");
		const release = await openDialog((close) => {
			const fields = {
				name: h("input", {
					class: "input",
					type: "text",
					value: t("library.publish.defaultName", {
						name: cv.name,
						number: published + 1
					})
				}),
				tag: h("input", {
					class: "input",
					type: "text",
					value: tag,
					spellcheck: false
				}),
				file: h("input", {
					class: "input",
					type: "text",
					value: fileStem,
					spellcheck: false
				}),
				notes: h("textarea", {
					class: "input",
					rows: 3,
					placeholder: t("library.publish.notesPlaceholder")
				}),
				pdf: h("input", {
					type: "checkbox",
					checked: true
				}),
				html: h("input", {
					type: "checkbox",
					checked: true
				})
			};
			const errorLine = h("p", {
				class: "form-error",
				hidden: true
			});
			const progressLine = h("p", {
				class: "muted",
				hidden: true
			});
			const submit = h("button", {
				type: "submit",
				class: "btn btn--primary"
			}, uiIcon("upload", 17), h("span", {}, t("library.publish")));
			const cancel = button(t("common.cancel"), { onClick: () => close(null) });
			const stepLabel = (progress) => ({
				files: t("library.publish.step.files"),
				release: t("library.publish.step.release"),
				upload: t("library.publish.step.upload", {
					name: progress.name,
					index: progress.index + 1,
					total: progress.total
				}),
				publish: t("library.publish.step.publish")
			})[progress.step] || "";
			async function onSubmit(event) {
				event.preventDefault();
				const tagValue = fields.tag.value.trim();
				const stem = fields.file.value.trim().replace(/[<>:"/\\|?*\u0000-\u001f]/g, "").replace(/\s+/g, "-") || fileStem;
				const problem = validateCvTag(tagValue) || (taken.includes(tagValue) ? t("library.publish.tagTaken") : null) || (!fields.pdf.checked && !fields.html.checked ? t("library.publish.chooseFile") : null);
				if (problem) {
					errorLine.textContent = t("library.publish.invalid", { problem });
					errorLine.hidden = false;
					return;
				}
				errorLine.hidden = true;
				submit.disabled = true;
				cancel.disabled = true;
				progressLine.hidden = false;
				const off = api.github.onProgress((progress) => {
					progressLine.textContent = stepLabel(progress);
				});
				try {
					const files = [];
					if (fields.pdf.checked) files.push({
						kind: "pdf",
						name: `${stem}.pdf`,
						html: renderPdf(cv.snapshot, cv.hidden)
					});
					if (fields.html.checked) files.push({
						kind: "html",
						name: `${stem}.html`,
						html: renderExport(cv.snapshot, cv.hidden)
					});
					close(await api.github.publish({
						cvId: cv.id,
						revision: cv.baseRevision ?? null,
						tag: tagValue,
						name: fields.name.value.trim() || tagValue,
						notes: fields.notes.value,
						files
					}));
				} catch (error) {
					errorLine.textContent = t("library.publish.failed", { error: errorMessage(error) });
					errorLine.hidden = false;
					progressLine.hidden = true;
					submit.disabled = false;
					cancel.disabled = false;
				} finally {
					off();
				}
			}
			return h("form", {
				method: "dialog",
				class: "dialog-body dialog-body--wide",
				onSubmit
			}, h("h2", {}, t("library.publish.title")), h("p", { class: "muted" }, t("library.publish.intro")), h("div", { class: "fields" }, h("label", { class: "field" }, h("span", { class: "field-label" }, t("library.publish.name")), fields.name), h("label", { class: "field" }, h("span", { class: "field-label" }, t("library.publish.tag")), fields.tag), h("label", { class: "field" }, h("span", { class: "field-label" }, t("library.publish.files")), fields.file), h("div", { class: "row" }, h("label", { class: "field field--inline" }, fields.pdf, h("span", { class: "field-label" }, "PDF")), h("label", { class: "field field--inline" }, fields.html, h("span", { class: "field-label" }, t("library.publish.htmlPage")))), h("label", { class: "field" }, h("span", { class: "field-label" }, t("report.description")), fields.notes)), errorLine, progressLine, h("div", { class: "dialog-actions" }, cancel, submit));
		});
		if (!release) return;
		const latest = state.cvs.find((item) => item.id === cv.id) || cv;
		await saveCv({
			...latest,
			releases: [...(latest.releases || []).filter((item) => item.tag !== release.tag), release]
		});
		toast(t("library.published", { tag: release.tag }));
	}
	async function syncReleases(cv) {
		try {
			const remote = (await api.github.releases()).filter((release) => release.cvId === cv.id);
			await saveCv({
				...cv,
				releases: remote
			});
			toast(remote.length ? t("library.releases.found", { count: remote.length }) : t("library.releases.notFound"));
		} catch (error) {
			toast(t("library.releases.readFailed", { error: errorMessage(error) }), {
				type: "error",
				duration: 6e3,
				error
			});
		}
	}
	async function removeRelease(cv, release) {
		if (!await confirmDialog({
			title: t("library.releases.delete.title"),
			message: t("library.releases.delete.message", {
				name: release.name,
				tag: release.tag
			}),
			confirmLabel: t("common.delete"),
			danger: true
		})) return;
		try {
			await api.github.deleteRelease({
				id: release.id,
				tag: release.tag
			});
			await saveCv({
				...cv,
				releases: (cv.releases || []).filter((item) => item.tag !== release.tag)
			});
			toast(t("library.releases.deleted"));
		} catch (error) {
			toast(t("library.releases.deleteFailed", { error: errorMessage(error) }), {
				type: "error",
				duration: 6e3,
				error
			});
		}
	}
	async function updateFromBase(cv) {
		await saveCv(refreshFromBase(cv));
		toast(t("library.updatedFromBase"));
	}
	if (!selectedId || selectedId !== "base" && !state.cvs.some((cv) => cv.id === selectedId)) selectedId = state.cvs[0]?.id || "base";
	renderList();
	renderDetail();
	const offCvs = on("cvs", () => {
		renderList();
		renderDetail();
	});
	const offBase = on("base", () => {
		renderList();
		renderDetail();
	});
	return () => {
		offCvs();
		offBase();
		preview.destroy();
	};
}
// src/renderer/views/generator.js
var generator_exports = /* @__PURE__ */ __exportAll({ mount: () => mount$2 });
function mount$2(container, params, { navigate, setDirty }) {
	const existing = params?.cvId ? state.cvs.find((cv) => cv.id === params.cvId) : null;
	const snapshot = clone(existing ? existing.snapshot : state.base);
	const original = clone(snapshot);
	const hidden = new Set(existing?.hidden || []);
	const edits = clone(existing?.edits || {});
	let tree = buildTree(snapshot);
	const collapsed = /* @__PURE__ */ new Set();
	const editing = /* @__PURE__ */ new Set();
	let filter = "";
	const collapseDeep = (nodes, depth) => nodes.forEach((node) => {
		if (depth >= 1 && node.children.length) collapsed.add(node.id);
		collapseDeep(node.children, depth + 1);
	});
	collapseDeep(tree, 0);
	const nameInput = h("input", {
		class: "input",
		type: "text",
		value: existing?.name || "",
		placeholder: t("generator.namePlaceholder"),
		onInput: () => setDirty(true)
	});
	const notesInput = h("textarea", {
		class: "input",
		rows: 2,
		value: existing?.notes || "",
		placeholder: t("generator.notesPlaceholder"),
		onInput: () => setDirty(true)
	});
	const treeEl = h("div", {
		class: "hide-tree",
		role: "tree"
	});
	const counter = h("span", { class: "badge" });
	const preview = createPreview();
	const searchInput = h("input", {
		class: "input input--small",
		type: "search",
		placeholder: t("generator.filterPlaceholder"),
		onInput: (event) => {
			filter = event.target.value.trim().toLowerCase();
			renderTree();
		}
	});
	container.append(h("header", { class: "view-header" }, h("div", {}, h("button", {
		type: "button",
		class: "back-link",
		onClick: () => navigate("library", existing ? { cvId: existing.id } : {})
	}, uiIcon("arrowLeft", 15), h("span", {}, t("nav.library"))), h("h1", {}, existing ? t("generator.contentTitle", { name: existing.name }) : t("library.newCv")), h("p", { class: "muted" }, existing ? t("generator.introExisting") : t("generator.introNew"))), h("div", { class: "view-actions" }, button(t("common.cancel"), { onClick: () => navigate("library", existing ? { cvId: existing.id } : {}) }), button(existing ? t("common.save") : t("generator.create"), {
		icon: "save",
		variant: "primary",
		onClick: save
	}))), h("div", { class: "generator" }, h("section", { class: "generator-form" }, h("label", { class: "field" }, h("span", { class: "field-label" }, t("generator.name")), nameInput), h("label", { class: "field" }, h("span", { class: "field-label" }, t("generator.notes")), notesInput), h("div", { class: "tree-toolbar" }, h("strong", {}, t("generator.elements")), counter, h("div", { class: "spacer" }), button(t("generator.showAll"), {
		size: "small",
		variant: "ghost",
		icon: "eye",
		onClick: () => {
			hidden.clear();
			changed();
		}
	}), button(t("generator.collapseAll"), {
		size: "small",
		variant: "ghost",
		onClick: () => {
			tree.forEach((node) => collapsed.add(node.id));
			editing.clear();
			refreshLabels();
		}
	})), searchInput, treeEl), preview.element));
	function isEffectivelyHidden(node, ancestorsHidden) {
		return ancestorsHidden || hidden.has(node.id);
	}
	function matches(node) {
		if (!filter) return true;
		return `${node.label} ${node.kind}`.toLowerCase().includes(filter) || node.children.some(matches);
	}
	function renderNode(node, depth, ancestorsHidden) {
		if (!matches(node)) return null;
		const selfHidden = hidden.has(node.id);
		const effectivelyHidden = isEffectivelyHidden(node, ancestorsHidden);
		const isCollapsed = collapsed.has(node.id) && !filter;
		const hasChildren = node.children.length > 0;
		const checkbox = h("input", {
			type: "checkbox",
			checked: !selfHidden,
			disabled: ancestorsHidden || node.locked,
			title: node.locked ? t("generator.heroLocked") : null,
			"aria-label": `Afficher : ${node.label}`,
			onChange: (event) => {
				if (event.target.checked) hidden.delete(node.id);
				else hidden.add(node.id);
				changed();
			}
		});
		const texts = textFieldsOf(snapshot, node);
		const isEditing = editing.has(node.id);
		const editedCount = Object.keys(edits[node.id] || {}).length;
		const row = h("div", {
			class: `tree-row${effectivelyHidden ? " is-hidden" : ""}${isEditing ? " is-editing" : ""}`,
			style: { paddingLeft: `${8 + depth * 18}px` },
			role: "treeitem"
		}, hasChildren ? h("button", {
			type: "button",
			class: `tree-toggle${isCollapsed ? "" : " is-open"}`,
			"aria-label": isCollapsed ? t("generator.expand") : t("generator.collapse"),
			onClick: () => {
				if (collapsed.has(node.id)) collapsed.delete(node.id);
				else collapsed.add(node.id);
				renderTree();
			}
		}, uiIcon("chevron", 13)) : h("span", { class: "tree-toggle-spacer" }), h("label", { class: "tree-label" }, checkbox, h("span", { class: "tree-text" }, node.label || t("common.untitled")), editedCount ? h("span", {
			class: "tree-edited",
			title: t("generator.editedTitle")
		}, t("generator.edited")) : null, h("span", { class: "tree-kind" }, node.kind)), texts.length ? h("button", {
			type: "button",
			class: `icon-btn tree-edit${isEditing ? " is-active" : ""}`,
			title: isEditing ? t("generator.closeTexts") : t("generator.editTexts"),
			"aria-expanded": String(isEditing),
			onClick: () => {
				if (editing.has(node.id)) editing.delete(node.id);
				else editing.add(node.id);
				refreshLabels();
			}
		}, uiIcon("edit", 14)) : h("span", { class: "tree-edit-spacer" }));
		const panel = isEditing && texts.length ? textPanel(node, texts, depth) : null;
		const children = hasChildren && !isCollapsed ? node.children.flatMap((child) => renderNode(child, depth + 1, effectivelyHidden) || []) : [];
		return panel ? [
			row,
			panel,
			...children
		] : [row, ...children];
	}
	/** Textes d'un élément, modifiables pour ce CV seulement. */
	function textPanel(node, texts, depth) {
		const fields = texts.map(({ key, field, owner }) => {
			const isEdited = edits[node.id]?.[key] !== void 0;
			const onInput = (event) => {
				owner[field.key] = event.target.value;
				(edits[node.id] ||= {})[key] = event.target.value;
				if (!isEdited) {
					setDirty(true);
					renderTree();
					const again = treeEl.querySelector(`[data-text-key="${CSS.escape(`${node.id}|${key}`)}"]`);
					again?.focus();
					if (again?.setSelectionRange) again.setSelectionRange(again.value.length, again.value.length);
				}
				changed({ tree: false });
			};
			const multiline = field.type === "textarea" || field.type === "rich";
			const input = h(multiline ? "textarea" : "input", {
				class: "input input--small",
				...multiline ? { rows: field.rows || 3 } : { type: "text" },
				value: owner[field.key] ?? "",
				placeholder: field.placeholder || "",
				spellcheck: "true",
				"data-text-key": `${node.id}|${key}`,
				onInput
			});
			const reference = textValue(state.base, node.id, key) ?? textValue(original, node.id, key);
			return h("label", { class: "field" }, h("span", { class: "field-label" }, field.label || key, isEdited ? h("button", {
				type: "button",
				class: "link-btn",
				title: reference ? t("generator.referenceTextIs", { text: reference }) : t("generator.referenceText"),
				onClick: (event) => {
					event.preventDefault();
					owner[field.key] = reference ?? "";
					delete edits[node.id][key];
					if (!Object.keys(edits[node.id]).length) delete edits[node.id];
					setDirty(true);
					changed();
				}
			}, t("generator.useReference")) : null), input, field.type === "rich" ? h("span", { class: "field-hint" }, t("generator.boldHint")) : null);
		});
		return h("div", {
			class: "tree-texts",
			style: { marginLeft: `${30 + depth * 18}px` }
		}, h("p", { class: "field-hint" }, t("generator.editedOnlyHere")), ...fields);
	}
	function updateCounter() {
		const edited = Object.values(edits).reduce((total, fields) => total + Object.keys(fields).length, 0);
		const hiddenText = t("generator.hiddenCount", { count: hidden.size });
		counter.textContent = edited ? `${hiddenText} · ${t("generator.editedCount", { count: edited })}` : hiddenText;
	}
	function renderTree() {
		const scroll = treeEl.scrollTop;
		treeEl.replaceChildren(...tree.flatMap((node) => renderNode(node, 0, false) || []));
		treeEl.scrollTop = scroll;
		updateCounter();
	}
	/** Arbre reconstruit : les noms des éléments suivent les textes modifiés. */
	function refreshLabels() {
		tree = buildTree(snapshot);
		renderTree();
	}
	function changed({ tree: redraw = true } = {}) {
		setDirty(true);
		if (redraw) renderTree();
		else updateCounter();
		preview.update(snapshot, { hidden: [...hidden] });
	}
	async function save() {
		const name = nameInput.value.trim();
		if (!name) {
			toast(t("generator.nameRequired"), { type: "error" });
			nameInput.focus();
			return;
		}
		if (!existing && state.cvs.some((cv) => cv.name.toLowerCase() === name.toLowerCase())) {
			if (!await confirmDialog({
				title: t("generator.nameTaken.title"),
				message: t("generator.nameTaken.message", { name }),
				confirmLabel: t("generator.nameTaken.confirm")
			})) return;
		}
		const now = (/* @__PURE__ */ new Date()).toISOString();
		const kept = cleanEdits(snapshot, edits);
		const saved = await saveCv(existing ? {
			...existing,
			name,
			notes: notesInput.value.trim(),
			hidden: [...hidden],
			snapshot,
			edits: kept
		} : {
			id: newId("cv"),
			name,
			notes: notesInput.value.trim(),
			createdAt: now,
			baseRevision: state.base.revision || 1,
			hidden: [...hidden],
			snapshot,
			edits: kept
		});
		setDirty(false);
		toast(existing ? t("generator.saved") : t("generator.created"));
		navigate("library", { cvId: saved.id });
	}
	renderTree();
	preview.update(snapshot, {
		hidden: [...hidden],
		immediate: true
	});
	setTimeout(() => nameInput.focus(), 50);
	return () => preview.destroy();
}
// src/renderer/components/form.js
var drag = null;
/**
* Rend un élément déplaçable par sa poignée, au sein de `list` (ou d'un groupe de listes).
* `onMove(fromList, fromIndex, toList, toIndex)` effectue le déplacement.
*/
function makeSortable(row, { list, index, group = null, handle, onMove }) {
	handle.addEventListener("pointerdown", () => {
		row.draggable = true;
	});
	handle.addEventListener("pointerup", () => {
		row.draggable = false;
	});
	row.addEventListener("dragstart", (event) => {
		if (!row.draggable) return;
		event.stopPropagation();
		drag = {
			list,
			index,
			group
		};
		event.dataTransfer.effectAllowed = "move";
		event.dataTransfer.setData("text/plain", "");
		requestAnimationFrame(() => row.classList.add("is-dragging"));
	});
	row.addEventListener("dragend", () => {
		row.draggable = false;
		row.classList.remove("is-dragging");
		document.querySelectorAll(".drop-before, .drop-after").forEach((el) => el.classList.remove("drop-before", "drop-after"));
		drag = null;
	});
	const accepts = () => drag && (drag.list === list || group && drag.group === group);
	row.addEventListener("dragover", (event) => {
		if (!accepts()) return;
		event.preventDefault();
		event.stopPropagation();
		const rect = row.getBoundingClientRect();
		const after = event.clientY > rect.top + rect.height / 2;
		row.classList.toggle("drop-after", after);
		row.classList.toggle("drop-before", !after);
	});
	row.addEventListener("dragleave", () => row.classList.remove("drop-before", "drop-after"));
	row.addEventListener("drop", (event) => {
		if (!accepts()) return;
		event.preventDefault();
		event.stopPropagation();
		const after = row.classList.contains("drop-after");
		row.classList.remove("drop-before", "drop-after");
		onMove(drag.list, drag.index, list, index + (after ? 1 : 0));
	});
}
/** Zone de dépôt en fin de liste (utile pour une liste vide). */
function makeDropZone(zone, { list, group = null, onMove }) {
	const accepts = () => drag && (drag.list === list || group && drag.group === group);
	zone.addEventListener("dragover", (event) => {
		if (!accepts()) return;
		event.preventDefault();
		zone.classList.add("is-drop-target");
	});
	zone.addEventListener("dragleave", () => zone.classList.remove("is-drop-target"));
	zone.addEventListener("drop", (event) => {
		if (!accepts()) return;
		event.preventDefault();
		zone.classList.remove("is-drop-target");
		onMove(drag.list, drag.index, list, list.length);
	});
}
/** Déplace un élément entre deux tableaux (ou dans le même). */
function moveItem(fromList, fromIndex, toList, toIndex) {
	const [item] = fromList.splice(fromIndex, 1);
	let target = toIndex;
	if (fromList === toList && fromIndex < toIndex) target -= 1;
	toList.splice(target, 0, item);
}
function fieldWrapper(field, control, { inline = false } = {}) {
	return h("label", { class: `field${inline ? " field--inline" : ""}` }, inline ? control : null, h("span", { class: "field-label" }, field.label), inline ? null : control, field.hint ? h("span", { class: "field-hint" }, field.hint) : null);
}
function textField(field, target, ctx) {
	return fieldWrapper(field, h("input", {
		class: "input",
		type: field.type === "url" ? "url" : "text",
		value: target[field.key] ?? "",
		placeholder: field.placeholder || (field.type === "url" ? "https://…" : ""),
		spellcheck: field.type === "url" ? "false" : "true",
		onInput: (event) => {
			target[field.key] = event.target.value;
			ctx.onChange("input");
		}
	}));
}
function textareaField(field, target, ctx) {
	const area = h("textarea", {
		class: "input",
		rows: field.rows || (field.type === "rich" ? 3 : 2),
		value: target[field.key] ?? "",
		onInput: (event) => {
			target[field.key] = event.target.value;
			ctx.onChange("input");
		}
	});
	return fieldWrapper(field.type === "rich" ? {
		...field,
		hint: field.hint || t("form.richHint")
	} : field, area);
}
function numberField(field, target, ctx) {
	return fieldWrapper(field, h("div", { class: "input-with-unit" }, h("input", {
		class: "input input--number",
		type: "number",
		min: field.min,
		max: field.max,
		step: field.step || 1,
		value: target[field.key] ?? "",
		onInput: (event) => {
			const value = Number.parseFloat(event.target.value);
			if (Number.isFinite(value)) {
				target[field.key] = value;
				ctx.onChange("input");
			}
		}
	}), field.unit ? h("span", { class: "unit" }, field.unit) : null));
}
function checkboxField(field, target, ctx) {
	return fieldWrapper(field, h("input", {
		type: "checkbox",
		class: "switch",
		checked: Boolean(target[field.key]),
		onChange: (event) => {
			target[field.key] = event.target.checked;
			ctx.onChange("structure");
		}
	}), { inline: true });
}
function selectField(field, target, ctx) {
	const value = target[field.key] ?? field.default ?? field.options[0]?.value;
	return fieldWrapper(field, h("select", {
		class: "input",
		onChange: (event) => {
			target[field.key] = event.target.value;
			ctx.onChange("structure");
		}
	}, field.options.map((option) => h("option", {
		value: option.value,
		selected: option.value === value
	}, option.label))));
}
function iconField(field, target, ctx) {
	const current = target[field.key] || "";
	const isCustom = current.trim().startsWith("<svg");
	const choices = iconChoices({ logos: field.logos !== false });
	const label = isCustom ? t("form.customSvg") : choices.find((c) => c.value === current)?.label || t("form.none");
	const grid = h("div", { class: "icon-grid" }, choices.map((choice) => h("button", {
		type: "button",
		class: `icon-choice${choice.value === current ? " is-selected" : ""}`,
		title: choice.label,
		"aria-label": choice.label,
		html: iconSvg(choice.value, { strokeWidth: 1.9 }),
		onClick: () => {
			target[field.key] = choice.value;
			ctx.onChange("structure");
		}
	})));
	const custom = h("textarea", {
		class: "input input--code",
		rows: 3,
		placeholder: "<svg viewBox=\"0 0 24 24\">…</svg>",
		value: isCustom ? current : "",
		onChange: (event) => {
			const value = event.target.value.trim();
			if (value && !value.startsWith("<svg")) {
				toast(t("form.svgMustStart"), { type: "error" });
				return;
			}
			target[field.key] = value;
			ctx.onChange("structure");
		}
	});
	const details = h("details", { class: "icon-picker" }, h("summary", {}, h("span", {
		class: "icon-preview",
		html: iconSvg(current, { strokeWidth: 1.9 })
	}), h("span", {}, label), h("span", { class: "icon-picker-hint" }, t("form.change"))), grid, h("label", { class: "field" }, h("span", { class: "field-label" }, t("form.pasteSvg")), custom));
	return h("div", { class: "field" }, h("span", { class: "field-label" }, field.label), details);
}
var MAX_IMAGE_BYTES = 0xa00000;
function imageField(field, target, ctx) {
	const value = target[field.key] || "";
	const fileInput = h("input", {
		type: "file",
		accept: "image/png,image/jpeg,image/webp,image/gif,image/svg+xml",
		hidden: true,
		onChange: async (event) => {
			const file = event.target.files?.[0];
			if (!file) return;
			if (file.size > MAX_IMAGE_BYTES) {
				toast(t("form.imageTooLarge"), { type: "error" });
				return;
			}
			target[field.key] = await readFileAsDataUrl(file);
			ctx.onChange("structure");
		}
	});
	const size = value ? t("form.sizeKb", { size: Math.round(value.length * .75 / 1024) }) : "";
	return h("div", { class: "field" }, h("span", { class: "field-label" }, field.label), h("div", { class: "image-field" }, value ? h("img", {
		class: "image-thumb",
		src: value,
		alt: ""
	}) : h("div", { class: "image-thumb image-thumb--empty" }, uiIcon("upload", 20)), h("div", { class: "image-actions" }, h("button", {
		type: "button",
		class: "btn btn--secondary btn--small",
		onClick: () => fileInput.click()
	}, uiIcon("upload", 14), h("span", {}, value ? t("form.replace") : t("form.chooseImage"))), value ? h("button", {
		type: "button",
		class: "btn btn--ghost btn--small",
		onClick: () => {
			target[field.key] = "";
			ctx.onChange("structure");
		}
	}, uiIcon("trash", 14), h("span", {}, t("form.remove"))) : null, size ? h("span", { class: "field-hint" }, size) : null), fileInput));
}
function itemCard({ item, index, list, title, subtitle, body, ctx, compact = false, group = null }) {
	const id = item.id;
	const expanded = ctx.expanded.has(id);
	const grip = h("span", {
		class: "grip",
		title: t("form.dragToMove")
	}, uiIcon("grip", 16));
	const actions = h("div", { class: "item-actions" }, h("button", {
		type: "button",
		class: "icon-btn",
		title: t("common.duplicate"),
		onClick: (event) => {
			event.stopPropagation();
			list.splice(index + 1, 0, cloneWithNewIds(item));
			ctx.onChange("structure");
		}
	}, uiIcon("copy", 15)), h("button", {
		type: "button",
		class: "icon-btn icon-btn--danger",
		title: t("common.delete"),
		onClick: (event) => {
			event.stopPropagation();
			list.splice(index, 1);
			ctx.onChange("structure");
		}
	}, uiIcon("trash", 15)));
	if (compact) {
		const row = h("div", {
			class: "item-row",
			dataset: { itemId: id }
		}, grip, body, actions);
		makeSortable(row, {
			list,
			index,
			handle: grip,
			onMove: (...args) => {
				moveItem(...args);
				ctx.onChange("structure");
			}
		});
		return row;
	}
	const header = h("div", {
		class: "item-header",
		onClick: (event) => {
			if (event.target.closest(".item-actions, .grip")) return;
			if (ctx.expanded.has(id)) ctx.expanded.delete(id);
			else ctx.expanded.add(id);
			card.classList.toggle("is-open");
		}
	}, grip, h("span", { class: "chevron" }, uiIcon("chevron", 14)), h("div", { class: "item-title" }, h("strong", {}, title), subtitle ? h("span", {}, subtitle) : null), actions);
	const card = h("div", {
		class: `item-card${expanded ? " is-open" : ""}`,
		dataset: { itemId: id }
	}, header, h("div", { class: "item-body" }, body));
	makeSortable(card, {
		list,
		index,
		group,
		handle: grip,
		onMove: (...args) => {
			moveItem(...args);
			ctx.onChange("structure");
		}
	});
	return card;
}
function listField(field, target, ctx) {
	if (!Array.isArray(target[field.key])) target[field.key] = [];
	const list = target[field.key];
	const container = h("div", { class: `list${field.compact ? " list--compact" : ""}` });
	list.forEach((item, index) => {
		if (field.compact) {
			const input = h("input", {
				class: "input",
				value: item.text ?? "",
				onInput: (event) => {
					item.text = event.target.value;
					ctx.onChange("input");
				}
			});
			container.append(itemCard({
				item,
				index,
				list,
				body: input,
				ctx,
				compact: true
			}));
		} else {
			const body = h("div", { class: "fields" }, renderFields(field.fields, item, ctx));
			container.append(itemCard({
				item,
				index,
				list,
				ctx,
				body,
				title: field.describe ? field.describe(item) : `${field.itemLabel} ${index + 1}`,
				subtitle: field.itemLabel
			}));
		}
	});
	const addButton = h("button", {
		type: "button",
		class: "btn btn--dashed btn--small",
		onClick: () => {
			const item = field.create();
			list.push(item);
			if (!field.compact) ctx.expanded.add(item.id);
			ctx.focusAfterRender = item.id;
			ctx.onChange("structure");
		}
	}, uiIcon("plus", 14), h("span", {}, t("form.addItem", { item: field.itemLabel.toLowerCase() })));
	makeDropZone(addButton, {
		list,
		onMove: (...args) => {
			moveItem(...args);
			ctx.onChange("structure");
		}
	});
	return h("div", { class: "field field--list" }, h("span", { class: "field-label" }, field.label, h("span", { class: "count" }, String(list.length))), container, addButton);
}
function componentsField(field, target, ctx) {
	if (!Array.isArray(target[field.key])) target[field.key] = [];
	const list = target[field.key];
	const container = h("div", { class: "list list--components" });
	list.forEach((component, index) => {
		const def = COMPONENT_TYPES[component.type];
		if (!def) return;
		const body = def.fields.length ? h("div", { class: "fields" }, renderFields(def.fields, component, ctx)) : h("p", { class: "muted" }, t("form.noSettings"));
		container.append(itemCard({
			item: component,
			index,
			list,
			ctx,
			body,
			title: def.label,
			subtitle: def.describe(component),
			group: `components-${field.context}`
		}));
	});
	const choices = componentChoices(field.context);
	const select = h("select", {
		class: "input input--small",
		"aria-label": t("form.componentType")
	}, choices.map((choice) => h("option", { value: choice.value }, choice.label)));
	const add = h("div", { class: "add-component" }, select, h("button", {
		type: "button",
		class: "btn btn--dashed btn--small",
		onClick: () => {
			const component = COMPONENT_TYPES[select.value].create();
			list.push(component);
			ctx.expanded.add(component.id);
			ctx.focusAfterRender = component.id;
			ctx.onChange("structure");
		}
	}, uiIcon("plus", 14), h("span", {}, t("form.addComponent"))));
	makeDropZone(add, {
		list,
		group: `components-${field.context}`,
		onMove: (...args) => {
			moveItem(...args);
			ctx.onChange("structure");
		}
	});
	return h("div", { class: "field field--list" }, h("span", { class: "field-label" }, field.label, h("span", { class: "count" }, String(list.length))), container, add);
}
function groupField(field, target, ctx) {
	if (!target[field.key] || typeof target[field.key] !== "object") target[field.key] = {};
	const value = target[field.key];
	const enabledField = field.fields.find((f) => f.key === "enabled");
	const enabled = !enabledField || value.enabled !== false;
	const fields = enabledField && !enabled ? [enabledField] : field.fields;
	return h("fieldset", {
		class: `group${enabled ? "" : " is-disabled"}`,
		dataset: value.id ? { itemId: value.id } : {}
	}, h("legend", {}, field.label), h("div", { class: "fields" }, renderFields(fields, value, ctx)));
}
var RENDERERS = {
	text: textField,
	url: textField,
	textarea: textareaField,
	rich: textareaField,
	number: numberField,
	checkbox: checkboxField,
	select: selectField,
	icon: iconField,
	image: imageField,
	list: listField,
	components: componentsField,
	group: groupField
};
/**
* Construit les champs d'un objet.
* @param {object[]} fields  Définitions issues du schéma.
* @param {object} target    Objet modifié directement.
* @param {object} ctx       { onChange(kind), expanded: Set<string>, focusAfterRender? }
*/
function renderFields(fields, target, ctx) {
	return fields.filter((field) => !field.showIf || field.showIf(target)).map((field) => (RENDERERS[field.type] || textField)(field, target, ctx));
}
// src/renderer/views/editor.js
var editor_exports = /* @__PURE__ */ __exportAll({ mount: () => mount$1 });
var BLOCK_ICONS = {
	timeline: "doc",
	panel: "layers",
	linkcard: "external",
	score: "check",
	banner: "sparkles"
};
var HISTORY_LIMIT = 80;
var lastSelection = { kind: "hero" };
function mount$1(container, _params, { setDirty }) {
	let draft = clone(state.base);
	let selection = findSelectionTarget(lastSelection) ? lastSelection : { kind: "hero" };
	const expanded = /* @__PURE__ */ new Set();
	let focusId = null;
	let dirty = false;
	const history = {
		stack: [snapshot()],
		index: 0
	};
	function snapshot() {
		return JSON.stringify({
			draft,
			selection
		});
	}
	function pushHistory() {
		const current = snapshot();
		if (history.stack[history.index] === current) return;
		history.stack = history.stack.slice(0, history.index + 1);
		history.stack.push(current);
		if (history.stack.length > HISTORY_LIMIT) history.stack.shift();
		history.index = history.stack.length - 1;
		syncToolbar();
	}
	const pushHistoryLater = debounce(pushHistory, 600);
	function restore(entry) {
		const parsed = JSON.parse(entry);
		draft = parsed.draft;
		selection = findSelectionTarget(parsed.selection, parsed.draft) ? parsed.selection : { kind: "hero" };
		markDirty(JSON.stringify(draft) !== JSON.stringify(state.base));
		renderAll();
	}
	function undo() {
		pushHistoryLater.flush();
		if (history.index <= 0) return;
		history.index -= 1;
		restore(history.stack[history.index]);
	}
	function redo() {
		if (history.index >= history.stack.length - 1) return;
		history.index += 1;
		restore(history.stack[history.index]);
	}
	const preview = createPreview({
		selectable: true,
		onSelect: selectFromPreview
	});
	const treeEl = h("nav", {
		class: "structure",
		"aria-label": t("editor.structure")
	});
	const formEl = h("section", { class: "form-panel" });
	const undoButton = button("", {
		icon: "undo",
		title: t("editor.undo"),
		onClick: undo
	});
	const redoButton = button("", {
		icon: "redo",
		title: t("editor.redo"),
		onClick: redo
	});
	const revertButton = button(t("editor.revert"), {
		icon: "x",
		variant: "ghost",
		title: t("editor.revertTitle"),
		onClick: revert
	});
	const saveButton = button(t("common.save"), {
		icon: "save",
		variant: "primary",
		title: t("editor.saveTitle"),
		onClick: save
	});
	const statusEl = h("span", { class: "save-status" });
	container.append(h("header", { class: "view-header view-header--compact" }, h("div", {}, h("h1", {}, t("nav.editor")), h("p", { class: "muted" }, t("editor.subtitle"))), h("div", { class: "view-actions" }, statusEl, undoButton, redoButton, revertButton, saveButton)), h("div", { class: "editor" }, treeEl, formEl, preview.element));
	function syncToolbar() {
		undoButton.disabled = history.index <= 0;
		redoButton.disabled = history.index >= history.stack.length - 1;
		revertButton.disabled = !dirty;
		saveButton.disabled = !dirty;
		statusEl.textContent = dirty ? t("app.unsavedChanges") : t("editor.savedVersion", { version: state.base.revision || 1 });
		statusEl.classList.toggle("is-dirty", dirty);
	}
	function markDirty(value) {
		dirty = value;
		setDirty(value);
		syncToolbar();
	}
	function findSelectionTarget(sel, cv = draft) {
		if (!sel) return null;
		if (sel.kind !== "block") return true;
		for (const zone of ZONES) {
			const index = cv.zones[zone.key].findIndex((block) => block.id === sel.id);
			if (index >= 0) return {
				zone: zone.key,
				index,
				block: cv.zones[zone.key][index]
			};
		}
		return null;
	}
	function select(next, { scrollPreview = true } = {}) {
		selection = next;
		lastSelection = next;
		focusId = next.kind === "block" ? next.id : next.kind === "hero" ? draft.hero.id : null;
		renderTree();
		renderForm({ resetScroll: true });
		updatePreview({ scrollToFocus: scrollPreview });
	}
	function selectFromPreview(id) {
		const path = findPathById(draft, id);
		if (!path) return;
		let next;
		if (path[0] === "hero") next = { kind: "hero" };
		else if (path[0] === "zones") next = {
			kind: "block",
			id: getAtPath(draft, path.slice(0, 3)).id
		};
		else return;
		for (let i = 1; i <= path.length; i += 1) {
			const value = getAtPath(draft, path.slice(0, i));
			if (value && !Array.isArray(value) && typeof value === "object" && value.id) expanded.add(value.id);
		}
		selection = next;
		lastSelection = next;
		focusId = id;
		formCtx.focusAfterRender = id;
		renderTree();
		renderForm({ resetScroll: true });
		updatePreview();
	}
	const formCtx = {
		expanded,
		focusAfterRender: null,
		onChange(kind) {
			markDirty(true);
			if (kind === "structure") {
				pushHistoryLater.cancel();
				pushHistory();
				renderForm();
			} else pushHistoryLater();
			renderTree();
			updatePreview();
		}
	};
	const updatePreview = ({ scrollToFocus = false } = {}) => {
		preview.update(draft, {
			focusId,
			scrollToFocus
		});
	};
	function treeButton({ kind, label, sub, icon, active }) {
		return h("button", {
			type: "button",
			class: `structure-item${active ? " is-active" : ""}`,
			onClick: () => select({ kind })
		}, uiIcon(icon, 16), h("span", { class: "structure-text" }, h("strong", {}, label), sub ? h("span", {}, sub) : null));
	}
	function renderTree() {
		const scroll = treeEl.scrollTop;
		treeEl.replaceChildren(h("div", { class: "structure-group" }, treeButton({
			kind: "document",
			label: t("editor.nav.document"),
			sub: t("editor.nav.documentSub"),
			icon: "settings",
			active: selection.kind === "document"
		}), treeButton({
			kind: "animations",
			label: t("editor.nav.animations"),
			sub: t("editor.nav.animationsSub"),
			icon: "sparkles",
			active: selection.kind === "animations"
		}), treeButton({
			kind: "hero",
			label: t("editor.nav.hero"),
			sub: [draft.hero.firstName, draft.hero.lastName].filter(Boolean).join(" "),
			icon: "user",
			active: selection.kind === "hero"
		})), ...ZONES.map((zone) => renderZone(zone)));
		treeEl.scrollTop = scroll;
	}
	function renderZone(zone) {
		const list = draft.zones[zone.key];
		const items = list.map((block, index) => {
			const def = BLOCK_TYPES[block.type];
			const grip = h("span", {
				class: "grip",
				title: t("editor.dragBlock")
			}, uiIcon("grip", 15));
			const row = h("div", {
				class: `structure-block${selection.kind === "block" && selection.id === block.id ? " is-active" : ""}`,
				onClick: (event) => {
					if (!event.target.closest(".item-actions, .grip")) select({
						kind: "block",
						id: block.id
					});
				}
			}, grip, uiIcon(BLOCK_ICONS[block.type] || "doc", 15), h("span", { class: "structure-text" }, h("strong", {}, def?.describe(block) || def?.label || block.type), h("span", {}, def?.label || "")), h("div", { class: "item-actions" }, h("button", {
				type: "button",
				class: "icon-btn",
				title: t("common.duplicate"),
				onClick: () => duplicateBlock(zone.key, index)
			}, uiIcon("copy", 14)), h("button", {
				type: "button",
				class: "icon-btn icon-btn--danger",
				title: t("common.delete"),
				onClick: () => deleteBlock(zone.key, index)
			}, uiIcon("trash", 14))));
			makeSortable(row, {
				list,
				index,
				group: "zones",
				handle: grip,
				onMove: (...args) => {
					moveItem(...args);
					formCtx.onChange("structure");
				}
			});
			return row;
		});
		const dropZone = h("button", {
			type: "button",
			class: "structure-add",
			onClick: () => addBlock(zone.key)
		}, uiIcon("plus", 14), h("span", {}, t("editor.addBlock")));
		makeDropZone(dropZone, {
			list,
			group: "zones",
			onMove: (...args) => {
				moveItem(...args);
				formCtx.onChange("structure");
			}
		});
		return h("div", { class: "structure-group" }, h("div", { class: "structure-zone" }, h("strong", {}, zone.label), h("span", {}, zone.hint)), items.length ? items : h("p", { class: "structure-empty" }, t("editor.noBlock")), dropZone);
	}
	async function addBlock(zoneKey) {
		const type = await choiceDialog({
			title: t("editor.addBlock"),
			message: t("editor.zoneIs", { zone: ZONES.find((z) => z.key === zoneKey).label }),
			choices: blockChoices().map((choice) => ({
				value: choice.value,
				label: choice.label,
				description: choice.description
			}))
		});
		if (!type) return;
		const block = BLOCK_TYPES[type].create();
		draft.zones[zoneKey].push(block);
		formCtx.onChange("structure");
		select({
			kind: "block",
			id: block.id
		});
	}
	function duplicateBlock(zoneKey, index) {
		const copy = cloneWithNewIds(draft.zones[zoneKey][index]);
		draft.zones[zoneKey].splice(index + 1, 0, copy);
		formCtx.onChange("structure");
		select({
			kind: "block",
			id: copy.id
		});
	}
	async function deleteBlock(zoneKey, index) {
		const block = draft.zones[zoneKey][index];
		const label = BLOCK_TYPES[block.type]?.describe(block) || t("editor.thisBlock");
		if (!await confirmDialog({
			title: t("editor.deleteBlock.title"),
			message: t("editor.deleteBlock.message", { label }),
			confirmLabel: t("common.delete"),
			danger: true
		})) return;
		draft.zones[zoneKey].splice(index, 1);
		if (selection.kind === "block" && selection.id === block.id) selection = { kind: "hero" };
		formCtx.onChange("structure");
		renderForm({ resetScroll: true });
	}
	function section(title, description, fields, target) {
		return h("section", { class: "form-section" }, h("h2", {}, title), description ? h("p", { class: "muted" }, description) : null, h("div", { class: "fields" }, renderFields(fields, target, formCtx)));
	}
	function renderForm({ resetScroll = false } = {}) {
		const scroll = formEl.scrollTop;
		formEl.replaceChildren();
		preview.extraSlot.replaceChildren();
		if (selection.kind === "document") formEl.append(section(t("editor.document"), t("editor.documentSub"), DOCUMENT_FIELDS, draft.document), section(t("editor.actions"), t("editor.actionsSub"), ACTION_FIELDS, draft.actions));
		else if (selection.kind === "animations") formEl.append(section(t("editor.nav.animations"), t("editor.animationsSub"), ANIMATION_FIELDS, draft.animations), h("div", { class: "form-section" }, h("p", { class: "muted" }, t("editor.animationsHint")), button(t("editor.replay"), {
			icon: "play",
			onClick: () => preview.replay()
		})));
		else if (selection.kind === "hero") formEl.append(section(t("editor.nav.hero"), t("editor.heroSub"), HERO_FIELDS, draft.hero));
		else {
			const target = findSelectionTarget(selection);
			if (!target) {
				selection = { kind: "hero" };
				renderForm({ resetScroll: true });
				return;
			}
			const { block, zone } = target;
			const def = BLOCK_TYPES[block.type];
			const zoneSelect = h("select", {
				class: "input input--small",
				"aria-label": t("editor.blockZone"),
				onChange: (event) => {
					const to = event.target.value;
					const from = findSelectionTarget(selection);
					moveItem(draft.zones[from.zone], from.index, draft.zones[to], draft.zones[to].length);
					formCtx.onChange("structure");
				}
			}, ZONES.map((z) => h("option", {
				value: z.key,
				selected: z.key === zone
			}, z.label)));
			formEl.append(h("div", { class: "block-head" }, h("div", {}, h("span", { class: "kicker" }, def.label), h("h2", {}, def.describe(block) || def.label)), h("label", { class: "zone-picker" }, h("span", {}, t("editor.zone")), zoneSelect)));
			formEl.append(h("div", { class: "fields" }, renderFields(def.fields, block, formCtx)));
			if (block.detail?.enabled && block.detail.components?.length) preview.extraSlot.append(button(t("editor.detail"), {
				icon: "window",
				size: "small",
				variant: "ghost",
				title: t("editor.detailTitle"),
				onClick: () => preview.openDetail(block.id)
			}));
		}
		formEl.scrollTop = resetScroll ? 0 : scroll;
		if (formCtx.focusAfterRender) {
			const target = formEl.querySelector(`[data-item-id="${CSS.escape(formCtx.focusAfterRender)}"]`);
			formCtx.focusAfterRender = null;
			if (target) {
				target.scrollIntoView({ block: "center" });
				target.classList.add("flash");
				setTimeout(() => target.classList.remove("flash"), 1400);
			}
		}
	}
	async function save() {
		pushHistoryLater.flush();
		saving = true;
		try {
			const saved = await saveBase(draft);
			draft = clone(saved);
			history.stack = [snapshot()];
			history.index = 0;
			markDirty(false);
			toast(t("editor.saved", { version: saved.revision }));
		} catch (error) {
			toast(t("editor.saveFailed", { error: errorMessage(error) }), {
				type: "error",
				duration: 6e3,
				error
			});
		} finally {
			saving = false;
		}
	}
	async function revert() {
		if (!await confirmDialog({
			title: t("editor.revertConfirm.title"),
			message: t("editor.revertConfirm.message"),
			confirmLabel: t("editor.revert"),
			danger: true
		})) return;
		draft = clone(state.base);
		history.stack = [snapshot()];
		history.index = 0;
		markDirty(false);
		renderAll();
	}
	function renderAll() {
		renderTree();
		renderForm();
		updatePreview();
		syncToolbar();
	}
	const isTextField = (el) => el && (el.tagName === "TEXTAREA" || el.tagName === "INPUT" && ![
		"checkbox",
		"radio",
		"button",
		"file"
	].includes(el.type));
	function onKey(event) {
		if (!(event.ctrlKey || event.metaKey) || event.altKey) return;
		const key = event.key.toLowerCase();
		if (key === "s") {
			event.preventDefault();
			if (dirty) save();
			return;
		}
		if (isTextField(document.activeElement)) return;
		if (key === "z" && !event.shiftKey) {
			event.preventDefault();
			undo();
		}
		if (key === "y" || key === "z" && event.shiftKey) {
			event.preventDefault();
			redo();
		}
	}
	window.addEventListener("keydown", onKey);
	let saving = false;
	const offBase = on("base", (base) => {
		if (saving || JSON.stringify(draft) === JSON.stringify(base)) return;
		if (dirty) {
			toast(t("editor.changedElsewhere"), {
				type: "error",
				duration: 7e3
			});
			return;
		}
		draft = clone(base);
		if (!findSelectionTarget(selection)) selection = { kind: "hero" };
		history.stack = [snapshot()];
		history.index = 0;
		renderAll();
		toast(t("editor.updatedElsewhere"));
	});
	select(selection, { scrollPreview: false });
	syncToolbar();
	return () => {
		offBase();
		pushHistoryLater.cancel();
		window.removeEventListener("keydown", onKey);
		preview.destroy();
	};
}
// src/renderer/components/window-frame.js
var HANDLES = [
	"n",
	"ne",
	"e",
	"se",
	"s",
	"sw",
	"w",
	"nw"
];
/**
* @param {object} options
* @param {object[]} options.displays  Écrans ({ bounds, workArea, primary, index }).
* @param {{x:number,y:number,width:number,height:number}} options.bounds
* @param {{width:number,height:number}} options.min
* @param {(bounds) => void} options.onChange  Appelé à chaque mouvement.
* @param {(bounds) => void} options.onCommit  Appelé à la fin d'un geste.
*/
function createWindowFrame({ displays, bounds, min, onChange, onCommit }) {
	let rect = { ...bounds };
	const desk = displays.reduce((acc, d) => ({
		left: Math.min(acc.left, d.bounds.x),
		top: Math.min(acc.top, d.bounds.y),
		right: Math.max(acc.right, d.bounds.x + d.bounds.width),
		bottom: Math.max(acc.bottom, d.bounds.y + d.bounds.height)
	}), {
		left: 1e400,
		top: 1e400,
		right: -1e400,
		bottom: -1e400
	});
	const deskWidth = desk.right - desk.left;
	const deskHeight = desk.bottom - desk.top;
	const surface = h("div", { class: "frame-surface" });
	const windowBox = h("div", {
		class: "frame-window",
		tabindex: "0",
		"aria-label": t("windowFrame.label")
	}, h("div", { class: "frame-window-bar" }, h("span", {}), h("span", {}), h("span", {})), h("div", { class: "frame-window-label" }), HANDLES.map((dir) => h("span", {
		class: `frame-handle frame-handle--${dir}`,
		dataset: { dir }
	})));
	const screens = displays.map((display) => h("div", { class: `frame-screen${display.primary ? " is-primary" : ""}` }, h("span", { class: "frame-screen-label" }, `${t(display.primary ? "windowFrame.primaryScreen" : "windowFrame.screen", { index: display.index })} · ${display.bounds.width}×${display.bounds.height}`)));
	surface.append(...screens, windowBox);
	const element = h("div", { class: "frame" }, surface);
	let scale = 1;
	function layout() {
		const available = element.clientWidth || 560;
		scale = Math.min(available / deskWidth, 300 / deskHeight);
		surface.style.width = `${deskWidth * scale}px`;
		surface.style.height = `${deskHeight * scale}px`;
		displays.forEach((display, i) => {
			Object.assign(screens[i].style, {
				left: `${(display.bounds.x - desk.left) * scale}px`,
				top: `${(display.bounds.y - desk.top) * scale}px`,
				width: `${display.bounds.width * scale}px`,
				height: `${display.bounds.height * scale}px`
			});
		});
		paint();
	}
	function paint() {
		Object.assign(windowBox.style, {
			left: `${(rect.x - desk.left) * scale}px`,
			top: `${(rect.y - desk.top) * scale}px`,
			width: `${rect.width * scale}px`,
			height: `${rect.height * scale}px`
		});
		windowBox.querySelector(".frame-window-label").textContent = `${Math.round(rect.width)} × ${Math.round(rect.height)}`;
	}
	function clampRect(next) {
		const width = Math.min(Math.max(next.width, min.width), deskWidth);
		const height = Math.min(Math.max(next.height, min.height), deskHeight);
		const x = Math.min(Math.max(next.x, desk.left), desk.right - width);
		const y = Math.min(Math.max(next.y, desk.top), desk.bottom - height);
		return {
			x: Math.round(x),
			y: Math.round(y),
			width: Math.round(width),
			height: Math.round(height)
		};
	}
	windowBox.addEventListener("pointerdown", (event) => {
		event.preventDefault();
		const dir = event.target.dataset.dir || "move";
		const start = {
			px: event.clientX,
			py: event.clientY,
			rect: { ...rect }
		};
		windowBox.setPointerCapture(event.pointerId);
		windowBox.classList.add("is-active");
		const onMove = (moveEvent) => {
			const dx = (moveEvent.clientX - start.px) / scale;
			const dy = (moveEvent.clientY - start.py) / scale;
			const r = { ...start.rect };
			if (dir === "move") {
				r.x += dx;
				r.y += dy;
			} else {
				if (dir.includes("e")) r.width = start.rect.width + dx;
				if (dir.includes("s")) r.height = start.rect.height + dy;
				if (dir.includes("w")) {
					const width = Math.max(min.width, start.rect.width - dx);
					r.x = start.rect.x + (start.rect.width - width);
					r.width = width;
				}
				if (dir.includes("n")) {
					const height = Math.max(min.height, start.rect.height - dy);
					r.y = start.rect.y + (start.rect.height - height);
					r.height = height;
				}
			}
			rect = clampRect(r);
			paint();
			onChange?.(rect);
		};
		const onUp = () => {
			windowBox.removeEventListener("pointermove", onMove);
			windowBox.removeEventListener("pointerup", onUp);
			windowBox.removeEventListener("pointercancel", onUp);
			windowBox.classList.remove("is-active");
			onCommit?.(rect);
		};
		windowBox.addEventListener("pointermove", onMove);
		windowBox.addEventListener("pointerup", onUp);
		windowBox.addEventListener("pointercancel", onUp);
	});
	windowBox.addEventListener("keydown", (event) => {
		const keys = {
			ArrowLeft: [-1, 0],
			ArrowRight: [1, 0],
			ArrowUp: [0, -1],
			ArrowDown: [0, 1]
		};
		if (!keys[event.key]) return;
		event.preventDefault();
		const step = event.shiftKey ? 50 : 10;
		const [dx, dy] = keys[event.key];
		const r = { ...rect };
		if (event.altKey) {
			r.width += dx * step;
			r.height += dy * step;
		} else {
			r.x += dx * step;
			r.y += dy * step;
		}
		rect = clampRect(r);
		paint();
		onChange?.(rect);
		onCommit?.(rect);
	});
	const resizeObserver = new ResizeObserver(layout);
	resizeObserver.observe(element);
	return {
		element,
		setBounds(next) {
			rect = clampRect({
				...rect,
				...next
			});
			paint();
			return rect;
		},
		getBounds: () => ({ ...rect }),
		destroy: () => resizeObserver.disconnect()
	};
}
// src/renderer/views/settings.js
var settings_exports = /* @__PURE__ */ __exportAll({
	describeShortcut: () => describeShortcut,
	describeShortcutResult: () => describeShortcutResult,
	describeSync: () => describeSync,
	describeUpdate: () => describeUpdate,
	mount: () => mount
});
var MIN = {
	width: 960,
	height: 640
};
function describeUpdate(status) {
	switch (status?.state) {
		case "checking": return t("update.status.checking");
		case "available": return t("update.status.available", { version: status.version });
		case "downloading": return t("update.status.downloading", { percent: status.percent ?? 0 });
		case "downloaded": return t("update.status.downloaded", { version: status.version });
		case "up-to-date": return t("update.status.upToDate");
		case "unavailable": return status.message;
		case "error": return t("update.status.error", { message: status.message });
		default: return t("update.status.idle");
	}
}
function mount(container) {
	const settings = state.settings;
	const cleanups = [];
	const updateStatus = h("p", { class: "muted" }, describeUpdate(state.update));
	const installButton = button(t("update.restartAndInstall"), {
		icon: "refresh",
		variant: "primary",
		size: "small",
		onClick: () => api.installUpdate()
	});
	installButton.hidden = state.update.state !== "downloaded";
	cleanups.push(on("update", (status) => {
		updateStatus.textContent = describeUpdate(status);
		installButton.hidden = status.state !== "downloaded";
	}));
	const autoUpdate = h("input", {
		type: "checkbox",
		class: "switch",
		checked: settings.autoUpdate,
		onChange: async (event) => {
			await saveSettings({ autoUpdate: event.target.checked });
			toast(event.target.checked ? t("update.autoOn") : t("update.autoOff"));
		}
	});
	const updatesCard = h("section", { class: "card" }, h("div", { class: "card-head" }, uiIcon("refresh", 20), h("div", {}, h("h2", {}, t("update.title")), h("p", { class: "muted" }, t("update.installed", { version: state.info.version })))), h("label", { class: "field field--inline" }, autoUpdate, h("span", { class: "field-label" }, t("update.auto"))), h("p", { class: "field-hint" }, t("update.autoHint")), h("div", { class: "row" }, button(t("update.checkNow"), {
		icon: "search",
		size: "small",
		onClick: () => api.checkForUpdates()
	}), installButton), updateStatus);
	const windowSettings = settings.window;
	const frameHost = h("div", { class: "frame-host" });
	const inputs = {};
	let frame = null;
	const persistBounds = debounce((bounds) => saveSettings({ window: {
		mode: "custom",
		bounds
	} }), 250);
	function syncInputs(bounds) {
		for (const key of [
			"width",
			"height",
			"x",
			"y"
		]) if (document.activeElement !== inputs[key]) inputs[key].value = bounds[key];
	}
	const numberInput = (key, label) => {
		inputs[key] = h("input", {
			class: "input input--number",
			type: "number",
			step: 1,
			value: windowSettings.bounds[key],
			onInput: (event) => {
				const value = Number.parseInt(event.target.value, 10);
				if (!Number.isFinite(value) || !frame) return;
				const bounds = frame.setBounds({ [key]: value });
				persistBounds(bounds);
			},
			onBlur: () => frame && syncInputs(frame.getBounds())
		});
		return h("label", { class: "field" }, h("span", { class: "field-label" }, label), h("div", { class: "input-with-unit" }, inputs[key], h("span", { class: "unit" }, "px")));
	};
	const customPanel = h("div", { class: "custom-window" }, h("p", { class: "muted" }, t("window.customHint")), frameHost, h("div", { class: "grid-4" }, numberInput("width", t("window.width")), numberInput("height", t("window.height")), numberInput("x", t("window.x")), numberInput("y", t("window.y"))), h("div", { class: "row" }, button(t("window.useCurrent"), {
		icon: "window",
		size: "small",
		onClick: async () => {
			const bounds = await api.getWindowBounds();
			if (!bounds || !frame) return;
			const applied = frame.setBounds(bounds);
			syncInputs(applied);
			await saveSettings({ window: {
				mode: "custom",
				bounds: applied
			} });
			toast(t("window.currentSaved"));
		}
	})));
	const modeRadio = (value, label, description) => h("label", { class: "radio-card" }, h("input", {
		type: "radio",
		name: "window-mode",
		value,
		checked: windowSettings.mode === value,
		onChange: async () => {
			await saveSettings({ window: { mode: value } });
			customPanel.hidden = value !== "custom";
			if (value === "custom") ensureFrame();
		}
	}), h("span", {}, h("strong", {}, label), h("span", { class: "muted" }, description)));
	async function ensureFrame() {
		if (frame) return;
		frame = createWindowFrame({
			displays: await api.getDisplays(),
			bounds: state.settings.window.bounds,
			min: MIN,
			onChange: syncInputs,
			onCommit: (bounds) => persistBounds(bounds)
		});
		frameHost.replaceChildren(frame.element);
		syncInputs(frame.getBounds());
		cleanups.push(() => frame.destroy());
	}
	customPanel.hidden = windowSettings.mode !== "custom";
	if (windowSettings.mode === "custom") ensureFrame();
	const windowCard = h("section", { class: "card" }, h("div", { class: "card-head" }, uiIcon("monitor", 20), h("div", {}, h("h2", {}, t("window.title")), h("p", { class: "muted" }, t("window.subtitle")))), h("div", { class: "radio-group" }, modeRadio("maximized", t("window.maximized"), t("window.maximizedHint")), modeRadio("custom", t("window.custom"), t("window.customDescription"))), customPanel);
	const githubCard = createGithubCard(settings);
	const syncCard = createSyncCard(cleanups);
	const shortcutsCard = createShortcutsCard(cleanups);
	const languageSelect = h("select", {
		class: "input input--setting",
		onChange: (event) => setAppLanguage(event.target.value, "settings")
	}, LANGUAGES.map((lang) => h("option", {
		value: lang,
		lang,
		selected: getLanguage() === lang
	}, LANGUAGE_NAMES[lang])));
	const languageCard = h("section", { class: "card" }, h("div", { class: "card-head" }, uiIcon("globe", 20), h("div", {}, h("h2", {}, t("language.title")), h("p", { class: "muted" }, t("language.subtitle")))), h("label", { class: "field" }, h("span", { class: "field-label" }, t("language.label")), languageSelect));
	const themeSelect = h("select", {
		class: "input input--setting",
		onChange: async (event) => {
			await saveSettings({ appTheme: event.target.value });
		}
	}, [
		["system", t("appearance.system")],
		["light", t("appearance.light")],
		["dark", t("appearance.dark")]
	].map(([value, label]) => h("option", {
		value,
		selected: settings.appTheme === value
	}, label)));
	const appearanceCard = h("section", { class: "card" }, h("div", { class: "card-head" }, uiIcon("sun", 20), h("div", {}, h("h2", {}, t("appearance.title")), h("p", { class: "muted" }, t("appearance.subtitle")))), h("label", { class: "field" }, h("span", { class: "field-label" }, t("appearance.theme")), themeSelect));
	const dataDirLine = h("p", { class: "muted" });
	const renderDataDir = (sync) => {
		dataDirLine.textContent = sync?.mode === "folder" && sync.folder && sync.state !== "error" ? sync.folder : state.info.dataDir;
	};
	renderDataDir(state.sync);
	cleanups.push(on("sync", renderDataDir));
	const dataCard = h("section", { class: "card" }, h("div", { class: "card-head" }, uiIcon("folder", 20), h("div", {}, h("h2", {}, t("data.title")), dataDirLine)), h("p", { class: "muted" }, t("data.hint")), h("div", { class: "row row--wrap" }, button(t("data.openFolder"), {
		icon: "folder",
		size: "small",
		onClick: () => api.openDataFolder()
	}), button(t("data.export"), {
		icon: "download",
		size: "small",
		onClick: async () => {
			const result = await api.exportBaseJson(state.base, "cv-reference");
			if (!result.canceled) toast(t("data.exported", { path: result.filePath }));
		}
	}), button(t("data.import"), {
		icon: "upload",
		size: "small",
		onClick: importBase
	}), button(t("data.restore"), {
		icon: "refresh",
		size: "small",
		variant: "ghost-danger",
		onClick: restoreBundled
	})));
	const logPathLine = h("p", { class: "muted" });
	api.getLogPath().then((file) => {
		logPathLine.textContent = file;
	}).catch(() => {});
	const helpCard = h("section", { class: "card" }, h("div", { class: "card-head" }, uiIcon("help", 20), h("div", {}, h("h2", {}, t("help.title")), logPathLine)), h("p", { class: "muted" }, t("help.hint")), h("div", { class: "row row--wrap" }, button(t("error.openLog"), {
		icon: "doc",
		size: "small",
		onClick: () => api.openLog()
	}), button(t("help.openLogFolder"), {
		icon: "folder",
		size: "small",
		onClick: () => api.openLogFolder()
	}), button(t("report.button"), {
		icon: "help",
		size: "small",
		onClick: () => reportProblemDialog()
	})));
	async function importBase() {
		if (state.dirtyGuards.size) {
			toast(t("data.saveFirst"), { type: "error" });
			return;
		}
		const result = await api.importBaseJson();
		if (result.canceled) return;
		if (!result.data?.zones || !result.data?.hero) {
			toast(t("data.invalidFile"), { type: "error" });
			return;
		}
		if (!await confirmDialog({
			title: t("data.importConfirm.title"),
			message: t("data.importConfirm.message"),
			confirmLabel: t("form.replace"),
			danger: true
		})) return;
		await saveBase(normalizeCv(result.data));
		toast(t("data.imported"));
	}
	async function restoreBundled() {
		if (state.dirtyGuards.size) {
			toast(t("data.saveFirst"), { type: "error" });
			return;
		}
		if (!await confirmDialog({
			title: t("data.restoreConfirm.title"),
			message: t("data.restoreConfirm.message"),
			confirmLabel: t("data.restoreConfirm.confirm"),
			danger: true
		})) return;
		await saveBase(normalizeCv(await api.getBundledBase()));
		toast(t("data.restored"));
	}
	container.append(h("header", { class: "view-header" }, h("div", {}, h("h1", {}, t("nav.settings")), h("p", { class: "muted" }, t("settings.subtitle")))), h("div", { class: "settings" }, updatesCard, syncCard, githubCard, shortcutsCard, windowCard, languageCard, appearanceCard, dataCard, helpCard));
	return () => cleanups.forEach((fn) => fn());
}
/** Carte « Publication sur GitHub » : dépôt cible et connexion (jeton ou GitHub CLI). */
function createGithubCard(settings) {
	const statusLine = h("div", { class: "github-status muted" }, t("github.checking"));
	const tokenActions = h("div", { class: "row row--wrap" });
	let current = null;
	const repoInput = h("input", {
		class: "input",
		type: "text",
		value: settings.github?.repo || "",
		placeholder: t("github.repoPlaceholder"),
		spellcheck: false,
		onChange: async (event) => {
			const value = event.target.value.trim();
			if (value && !/^[A-Za-z0-9-]+\/[A-Za-z0-9._-]+$/.test(value.replace(/^https?:\/\/github\.com\//i, "").replace(/\.git$/i, ""))) {
				toast(t("github.invalidRepo"), { type: "error" });
				return;
			}
			await saveSettings({ github: { repo: value } });
			toast(value ? t("github.repoSet", { repo: value }) : t("github.repoDefault"));
			refresh();
		}
	});
	const tokenInput = h("input", {
		class: "input",
		type: "password",
		placeholder: "github_pat_…",
		autocomplete: "off",
		spellcheck: false
	});
	async function saveToken() {
		const value = tokenInput.value.trim();
		if (!value) {
			toast(t("github.pasteToken"), { type: "error" });
			return;
		}
		tokenInput.value = "";
		render(await api.github.saveToken(value));
		toast(t("github.tokenSaved"));
	}
	async function removeToken() {
		if (!await confirmDialog({
			title: t("github.deleteToken.title"),
			message: t("github.deleteToken.message"),
			confirmLabel: t("common.delete"),
			danger: true
		})) return;
		render(await api.github.saveToken(""));
		toast(t("github.tokenDeleted"));
	}
	function render(status) {
		current = status;
		repoInput.placeholder = status.defaultRepo ? t("github.defaultRepo", { repo: status.defaultRepo }) : t("github.repoPlaceholder");
		const source = status.source === "gh" ? "GitHub CLI" : status.source === "token" ? t("github.savedToken") : null;
		statusLine.className = `github-status ${status.connected && status.canPush ? "is-ok" : "is-error"}`;
		statusLine.replaceChildren(uiIcon(status.connected && status.canPush ? "check" : "x", 16), h("span", {}, status.connected && status.canPush ? t("github.connected", {
			repo: status.repo,
			login: status.login,
			source
		}) : t("github.cannotPublish", { error: status.error })));
		tokenActions.replaceChildren(...[
			button(t("github.saveToken"), {
				icon: "save",
				size: "small",
				variant: "primary",
				onClick: saveToken
			}),
			status.hasToken ? button(t("github.deleteToken.button"), {
				icon: "trash",
				size: "small",
				variant: "ghost-danger",
				onClick: removeToken
			}) : null,
			button(t("github.test"), {
				icon: "refresh",
				size: "small",
				onClick: refresh
			})
		].filter(Boolean));
	}
	async function refresh() {
		statusLine.className = "github-status muted";
		statusLine.textContent = t("github.checking");
		try {
			render(await api.github.status());
		} catch (error) {
			render({
				...current || {},
				connected: false,
				error: errorMessage(error)
			});
		}
	}
	refresh();
	return h("section", { class: "card" }, h("div", { class: "card-head" }, uiIcon("upload", 20), h("div", {}, h("h2", {}, t("github.title")), h("p", { class: "muted" }, t("github.subtitle")))), h("label", { class: "field" }, h("span", { class: "field-label" }, t("github.repo")), repoInput), h("p", { class: "field-hint" }, t("github.repoHint")), h("label", { class: "field" }, h("span", { class: "field-label" }, t("github.token")), tokenInput), h("p", { class: "field-hint" }, t("github.tokenHint"), " ", h("a", {
		href: "https://github.com/settings/personal-access-tokens/new",
		target: "_blank",
		rel: "noopener"
	}, t("github.createToken")), t("github.tokenHintEnd")), tokenActions, statusLine);
}
/** Phrase d'état de la synchronisation et sa tonalité. */
function describeSync(sync) {
	const time = sync?.lastSync ? formatDate$1(sync.lastSync, {
		hour: "2-digit",
		minute: "2-digit"
	}) : null;
	if (sync?.state === "error") return {
		tone: "error",
		text: t("sync.status.error", { error: sync.error })
	};
	if (sync?.mode === "cloud") {
		if (sync.state === "syncing") return {
			tone: "muted",
			text: t("sync.status.syncing")
		};
		const account = t("sync.account", {
			provider: PROVIDER_NAMES[sync.provider] || "",
			login: sync.login || ""
		}).replace(/\s+/g, " ").trim();
		return {
			tone: "ok",
			text: time ? t("sync.status.syncedAt", {
				account,
				time
			}) : t("sync.status.active", { account })
		};
	}
	if (sync?.mode === "folder") return {
		tone: "ok",
		text: t("sync.status.folder", { folder: sync.folder })
	};
	return {
		tone: "muted",
		text: t("sync.status.off")
	};
}
var PROVIDER_NAMES = {
	github: "GitHub",
	google: "Google"
};
/** Carte « Synchronisation » : aucune, compte GitHub ou Google, ou dossier synchronisé. */
function createSyncCard(cleanups) {
	const statusLine = h("div", { class: "github-status" });
	const body = h("div", { class: "sync-body" });
	let pendingMode = null;
	let chooseAccount = false;
	let busy = false;
	let signingIn = null;
	let providers;
	let account;
	let loadingAccount = false;
	let linking = null;
	const radios = {};
	const modeRadio = (value, label, description) => {
		radios[value] = h("input", {
			type: "radio",
			name: "sync-mode",
			value,
			onChange: () => choose(value)
		});
		return h("label", { class: "radio-card" }, radios[value], h("span", {}, h("strong", {}, label), h("span", { class: "muted" }, description)));
	};
	async function guarded(task) {
		if (busy) return;
		if (state.dirtyGuards.size) {
			toast(t("data.saveFirst"), { type: "error" });
			render();
			return;
		}
		busy = true;
		try {
			await task();
		} catch (error) {
			toast(t("sync.errorToast", { error: errorMessage(error) }), {
				type: "error",
				duration: 7e3,
				error
			});
		} finally {
			busy = false;
			render();
		}
	}
	async function choose(mode) {
		const current = state.sync.mode;
		if (mode === current) {
			pendingMode = null;
			render();
			return;
		}
		if (mode === "cloud" || mode === "cloud-change") {
			pendingMode = "cloud";
			chooseAccount = mode === "cloud-change";
			render();
			return;
		}
		pendingMode = null;
		if (mode === "folder" || mode === "folder-change") {
			await guarded(async () => {
				const result = await api.sync.chooseFolder();
				if (result.canceled) return;
				state.sync = result.status;
				toast(result.adopted ? t("sync.folderAdopted") : t("sync.folderCopied"));
			});
			return;
		}
		if (!await confirmDialog({
			title: t("sync.disable.title"),
			message: current === "folder" ? t("sync.disable.folderMessage") : t("sync.disable.cloudMessage"),
			confirmLabel: t("sync.disable.confirm"),
			danger: true
		})) {
			render();
			return;
		}
		await guarded(async () => {
			state.sync = await api.sync.disable();
			account = void 0;
			toast(t("sync.disabled"));
		});
	}
	let loadingProviders = false;
	async function loadProviders() {
		if (loadingProviders) return;
		loadingProviders = true;
		providers = await api.sync.providers().catch(() => null);
		loadingProviders = false;
		render();
	}
	async function connect(provider) {
		await guarded(async () => {
			signingIn = provider;
			render();
			try {
				state.sync = await api.sync.enableCloud(provider, { choose: chooseAccount });
			} catch (error) {
				if (/connexion annulée/.test(errorMessage(error))) return;
				throw error;
			} finally {
				signingIn = null;
			}
			pendingMode = null;
			chooseAccount = false;
			account = void 0;
			if (state.sync.state === "error") toast(t("sync.errorToast", { error: state.sync.error }), {
				type: "error",
				duration: 7e3,
				error: state.sync.error
			});
			else toast(t("sync.connected", {
				provider: PROVIDER_NAMES[provider],
				login: state.sync.login || ""
			}).trim());
		});
	}
	async function loadAccount() {
		if (loadingAccount) return;
		loadingAccount = true;
		account = await api.sync.account().catch(() => null);
		loadingAccount = false;
		render();
	}
	async function link(provider) {
		await guarded(async () => {
			linking = provider;
			render();
			try {
				account = await api.sync.link(provider);
			} catch (error) {
				if (/connexion annulée/.test(errorMessage(error))) return;
				throw error;
			} finally {
				linking = null;
			}
			toast(t("sync.linked", { provider: PROVIDER_NAMES[provider] }));
		});
	}
	async function unlink(identity) {
		if (!await confirmDialog({
			title: t("sync.unlink.title", { provider: PROVIDER_NAMES[identity.provider] || "" }).replace(/\s+\?/, t("sync.questionMark")),
			message: t("sync.unlink.message", { name: identity.name }),
			confirmLabel: t("form.remove"),
			danger: true
		})) return;
		await guarded(async () => {
			account = await api.sync.unlink(identity.id);
			toast(t("sync.unlinked", { provider: PROVIDER_NAMES[identity.provider] || "" }).replace(/\s+/g, " "));
		});
	}
	/** Comptes GitHub et Google qui mènent au compte de synchronisation, et ajout d'un autre. */
	function identitiesBlock(sync) {
		if (account === void 0) loadAccount();
		if (providers === void 0) loadProviders();
		if (!account) return null;
		const identities = account.identities || [];
		const missing = (providers || []).filter((provider) => !identities.some((i) => i.provider === provider));
		const rows = identities.map((identity) => {
			const here = identity.provider === sync.provider && identity.name === sync.login;
			return h("div", { class: "identity-row" }, uiIcon("user", 16), h("span", { class: "identity-name" }, h("strong", {}, PROVIDER_NAMES[identity.provider] || identity.provider), ` ${identity.name}`, here ? h("span", { class: "muted" }, ` · ${t("sync.usedHere")}`) : null), identities.length > 1 ? button(t("form.remove"), {
				icon: "trash",
				size: "small",
				onClick: () => unlink(identity)
			}) : null);
		});
		const parts = [
			h("strong", {}, t("sync.identities.title")),
			h("p", { class: "field-hint" }, identities.length > 1 ? t("sync.identities.several") : t("sync.identities.one")),
			...rows
		];
		if (linking) parts.push(h("p", { class: "field-hint" }, t("sync.linkPageOpen", { provider: PROVIDER_NAMES[linking] })), h("div", { class: "row row--wrap" }, button(t("common.cancel"), {
			size: "small",
			onClick: () => api.sync.cancelSignIn()
		})));
		else if (missing.length) parts.push(h("div", { class: "row row--wrap" }, ...missing.map((provider) => button(t("sync.addAccount", { provider: PROVIDER_NAMES[provider] }), {
			icon: "plus",
			size: "small",
			onClick: () => link(provider)
		}))));
		return h("div", { class: "sync-form" }, ...parts);
	}
	function cloudForm() {
		if (providers === void 0) loadProviders();
		const parts = [];
		if (signingIn) parts.push(h("p", { class: "field-hint" }, t("sync.signInPageOpen", { provider: PROVIDER_NAMES[signingIn] })), h("div", { class: "row row--wrap" }, button(t("sync.cancelSignIn"), {
			size: "small",
			onClick: () => api.sync.cancelSignIn()
		})));
		else {
			const offered = providers || [];
			parts.push(h("p", { class: "field-hint" }, t("sync.cloudHint1"), " ", t("sync.cloudHint2")), providers === void 0 ? h("p", { class: "muted" }, t("sync.findingService")) : providers === null ? h("p", { class: "muted" }, t("sync.serviceUnreachable")) : !offered.length ? h("p", { class: "muted" }, t("sync.serviceNotOpen")) : null, h("div", { class: "row row--wrap" }, ...offered.map((provider) => button(t("sync.signInWith", { provider: PROVIDER_NAMES[provider] }), {
				icon: "user",
				size: "small",
				variant: "primary",
				onClick: () => connect(provider)
			})), providers === null ? button(t("common.retry"), {
				icon: "refresh",
				size: "small",
				onClick: () => {
					providers = void 0;
					render();
				}
			}) : null, button(t("common.cancel"), {
				size: "small",
				onClick: () => {
					pendingMode = null;
					chooseAccount = false;
					render();
				}
			})));
		}
		return h("div", { class: "sync-form" }, ...parts.filter(Boolean));
	}
	function render() {
		const sync = state.sync;
		const shown = pendingMode || sync.mode || "off";
		Object.entries(radios).forEach(([value, input]) => {
			input.checked = value === shown;
		});
		const { tone, text } = describeSync(sync);
		statusLine.className = `github-status ${tone === "ok" ? "is-ok" : tone === "error" ? "is-error" : "muted"}`;
		statusLine.replaceChildren(tone === "ok" ? uiIcon("check", 16) : tone === "error" ? uiIcon("x", 16) : uiIcon("cloud", 16), h("span", {}, text));
		const parts = [];
		if (sync.notice === "gist-retired") parts.push(gistRetiredNotice());
		if (pendingMode === "cloud") parts.push(cloudForm());
		else if (sync.mode === "cloud") {
			parts.push(h("div", { class: "row row--wrap" }, sync.errorCode === "signin" ? button(t("sync.signInAgainWith", { provider: PROVIDER_NAMES[sync.provider] || t("sync.theAccount") }), {
				icon: "user",
				size: "small",
				variant: "primary",
				onClick: () => {
					pendingMode = "cloud";
					chooseAccount = false;
					connect(sync.provider);
				}
			}) : button(t("sync.now"), {
				icon: "refresh",
				size: "small",
				disabled: sync.state === "syncing",
				onClick: () => guarded(async () => {
					state.sync = await api.sync.now();
				})
			}), button(t("sync.changeAccount"), {
				icon: "user",
				size: "small",
				onClick: () => choose("cloud-change")
			})));
			if (sync.errorCode !== "signin") parts.push(identitiesBlock(sync));
		} else if (sync.mode === "folder") parts.push(h("div", { class: "row row--wrap" }, button(t("sync.changeFolder"), {
			icon: "folder",
			size: "small",
			onClick: () => choose("folder-change")
		}), button(t("data.openFolder"), {
			icon: "external",
			size: "small",
			onClick: () => api.openDataFolder()
		})));
		body.replaceChildren(...parts.filter(Boolean));
	}
	/** Message pour les postes qui utilisaient le mode Gist, retiré en 0.7.0. */
	function gistRetiredNotice() {
		return h("div", { class: "callout callout--warning" }, uiIcon("cloud", 20), h("div", {}, h("strong", {}, t("sync.gist.title")), h("p", {}, t("sync.gist.message"))), button(t("sync.gist.dismiss"), {
			size: "small",
			onClick: async () => {
				state.sync = await api.sync.dismissNotice();
				render();
			}
		}));
	}
	cleanups.push(on("sync", () => render()));
	const card = h("section", { class: "card" }, h("div", { class: "card-head" }, uiIcon("cloud", 20), h("div", {}, h("h2", {}, t("sync.title")), h("p", { class: "muted" }, t("sync.subtitle")))), h("div", { class: "radio-group radio-group--3" }, modeRadio("cloud", t("sync.mode.cloud"), t("sync.mode.cloudHint")), modeRadio("folder", t("sync.mode.folder"), t("sync.mode.folderHint")), modeRadio("off", t("sync.mode.off"), t("sync.mode.offHint"))), body, statusLine);
	render();
	return card;
}
var SHORTCUT_PLACES = {
	desktop: {
		icon: "monitor",
		where: t("shortcut.onDesktop")
	},
	startMenu: {
		icon: "menu",
		where: t("shortcut.inStartMenu")
	}
};
/** Phrase d'état d'un emplacement et sa tonalité (ok, warning ou neutre). */
function describeShortcut(location) {
	const name = t("common.quoted", { text: location.name || "CV Studio.lnk" });
	const target = location.currentTarget ? ` (${location.currentTarget})` : "";
	switch (location.status) {
		case "ok": return {
			tone: "ok",
			text: t("shortcut.status.ok", { name })
		};
		case "other-name": return {
			tone: "ok",
			text: t("shortcut.status.otherName", { name })
		};
		case "outdated": return {
			tone: "warning",
			text: t("shortcut.status.outdated", {
				name,
				target
			})
		};
		case "broken": return {
			tone: "warning",
			text: t("shortcut.status.broken", {
				name,
				target
			})
		};
		case "foreign": return {
			tone: "warning",
			text: location.currentTarget ? t("shortcut.status.foreign", {
				name,
				target
			}) : t("shortcut.status.unreadable", { name })
		};
		default: return {
			tone: "muted",
			text: t("shortcut.status.none")
		};
	}
}
/** Message affiché après une création, une réparation ou un remplacement. */
function describeShortcutResult(result, label) {
	const where = SHORTCUT_PLACES[result.location?.id]?.where || label;
	switch (result.outcome) {
		case "created": return {
			type: "info",
			text: t("shortcut.result.created", { where })
		};
		case "repaired": return {
			type: "info",
			text: t("shortcut.result.repaired", { where })
		};
		case "replaced": return {
			type: "info",
			text: t("shortcut.result.replaced", { where })
		};
		case "already": return {
			type: "info",
			text: t("shortcut.result.already", {
				where,
				name: result.location.name
			})
		};
		case "removed": return {
			type: "info",
			text: t("shortcut.result.removed", { where })
		};
		case "missing": return {
			type: "info",
			text: t("shortcut.result.missing", { where })
		};
		default: return {
			type: "error",
			text: t("shortcut.result.failed", { where })
		};
	}
}
/** Carte « Raccourcis » : création, réparation et suppression des raccourcis Windows. */
function createShortcutsCard(cleanups) {
	const list = h("div", { class: "shortcut-list" }, h("p", { class: "muted" }, t("shortcut.searching")));
	const footer = h("p", { class: "field-hint" });
	const rows = /* @__PURE__ */ new Map();
	let busy = false;
	function renderRow(location) {
		const place = SHORTCUT_PLACES[location.id] || { icon: "shortcut" };
		const { tone, text } = describeShortcut(location);
		const actions = [];
		if (location.action === "create") actions.push(button(t("shortcut.create"), {
			icon: "plus",
			size: "small",
			variant: "primary",
			onClick: () => run(location, "create")
		}));
		if (location.action === "repair") actions.push(button(t("shortcut.repair"), {
			icon: "refresh",
			size: "small",
			variant: "primary",
			onClick: () => run(location, "create")
		}));
		if (location.action === "replace") actions.push(button(t("shortcut.replace"), {
			icon: "refresh",
			size: "small",
			onClick: () => run(location, "create")
		}));
		if (location.file) actions.push(button("", {
			icon: "folder",
			size: "small",
			variant: "ghost",
			title: t("shortcut.reveal"),
			onClick: () => api.shortcuts.reveal(location.id)
		}));
		if (location.removable) actions.push(button("", {
			icon: "trash",
			size: "small",
			variant: "ghost-danger",
			title: t("shortcut.delete"),
			onClick: () => run(location, "remove")
		}));
		const others = location.others?.length ? h("span", { class: "shortcut-extra muted" }, t("shortcut.others", {
			count: location.others.length,
			names: location.others.map((name) => t("common.quoted", { text: name })).join(", ")
		})) : null;
		const row = h("div", { class: `shortcut-row is-${tone}` }, uiIcon(place.icon, 18), h("div", { class: "shortcut-text" }, h("strong", {}, location.label), h("span", { class: "shortcut-state" }, tone === "ok" ? uiIcon("check", 14) : null, h("span", {}, text)), others, h("span", {
			class: "shortcut-dir muted",
			title: location.dir
		}, location.dir)), h("div", { class: "row" }, actions));
		const previous = rows.get(location.id);
		if (previous?.isConnected) previous.replaceWith(row);
		else list.append(row);
		rows.set(location.id, row);
	}
	async function run(location, kind) {
		if (busy) return;
		busy = true;
		try {
			let result;
			if (kind === "remove") {
				if (!await confirmDialog({
					title: t("shortcut.deleteConfirm.title"),
					message: t("shortcut.deleteConfirm.message", {
						name: location.name,
						label: location.label
					}),
					confirmLabel: t("common.delete"),
					danger: true
				})) return;
				result = await api.shortcuts.remove(location.id);
			} else {
				result = await api.shortcuts.create(location.id);
				if (result.outcome === "conflict") {
					renderRow(result.location);
					if (!await confirmDialog({
						title: t("shortcut.replaceConfirm.title"),
						message: `${describeShortcut(result.location).text} ${t("shortcut.replaceConfirm.message")}`,
						confirmLabel: t("form.replace"),
						danger: true
					})) {
						toast(t("shortcut.kept"));
						return;
					}
					result = await api.shortcuts.create(location.id, { confirmReplace: true });
				}
			}
			renderRow(result.location);
			const message = describeShortcutResult(result, location.label);
			toast(message.text, {
				type: message.type,
				duration: 5e3
			});
		} catch (error) {
			toast(t("shortcut.failed", { error: errorMessage(error) }), {
				type: "error",
				duration: 6e3,
				error
			});
			refresh();
		} finally {
			busy = false;
		}
	}
	async function refresh() {
		try {
			const status = await api.shortcuts.status();
			if (!status.supported) {
				list.replaceChildren(h("p", { class: "muted" }, t("shortcut.windowsOnly")));
				return;
			}
			if (!rows.size) list.replaceChildren();
			status.locations.forEach(renderRow);
			footer.textContent = status.packaged ? t("shortcut.footerInstalled") : t("shortcut.footerDev");
		} catch (error) {
			list.replaceChildren(h("p", { class: "form-error" }, t("shortcut.readFailed", { error: errorMessage(error) })));
		}
	}
	const onFocus = () => {
		if (!busy) refresh();
	};
	window.addEventListener("focus", onFocus);
	cleanups.push(() => window.removeEventListener("focus", onFocus));
	refresh();
	return h("section", { class: "card" }, h("div", { class: "card-head" }, uiIcon("shortcut", 20), h("div", {}, h("h2", {}, t("shortcut.title")), h("p", { class: "muted" }, t("shortcut.subtitle")))), list, h("div", { class: "row row--wrap" }, button(t("library.releases.refresh"), {
		icon: "refresh",
		size: "small",
		onClick: refresh
	})), footer);
}
// src/renderer/app.js
var VIEWS = {
	library: {
		module: library_exports,
		label: t("nav.library"),
		icon: "files"
	},
	editor: {
		module: editor_exports,
		label: t("nav.editor"),
		icon: "edit"
	},
	settings: {
		module: settings_exports,
		label: t("nav.settings"),
		icon: "settings"
	},
	generator: {
		module: generator_exports,
		parent: "library"
	}
};
var current = {
	name: null,
	unmount: null
};
var viewHost = document.getElementById("view");
var nav = document.getElementById("nav");
var updateBanner = document.getElementById("update-banner");
var lastUnexpected = {
	text: "",
	at: 0
};
function unexpected(kind, failure) {
	const detail = failure?.stack || `${failure?.message || failure || t("error.unknown")}`;
	logEntry("error", kind, detail);
	const now = Date.now();
	if (detail === lastUnexpected.text && now - lastUnexpected.at < 5e3) return;
	lastUnexpected = {
		text: detail,
		at: now
	};
	unexpectedErrorToast(detail);
}
window.addEventListener("error", (event) => unexpected("error", event.error || event.message));
window.addEventListener("unhandledrejection", (event) => unexpected("promise", event.reason));
window.studio?.onUnexpectedError?.((failure) => unexpectedErrorToast(failure?.detail || failure?.message));
function setDirty(viewName, dirty) {
	if (dirty) state.dirtyGuards.add(viewName);
	else state.dirtyGuards.delete(viewName);
	document.querySelectorAll(".nav-item").forEach((item) => item.classList.toggle("has-changes", state.dirtyGuards.has(item.dataset.view)));
}
window.addEventListener("beforeunload", (event) => {
	if (state.dirtyGuards.size) {
		event.preventDefault();
		event.returnValue = "";
	}
});
async function navigate(name, params = {}) {
	if (current.name && state.dirtyGuards.has(current.name) && current.name !== name) {
		if (!await confirmDialog({
			title: t("app.leave.title"),
			message: t("app.leave.message"),
			confirmLabel: t("app.leave.confirm"),
			danger: true
		})) return;
		setDirty(current.name, false);
	}
	current.unmount?.();
	viewHost.replaceChildren();
	viewHost.className = `view view--${name}`;
	const view = VIEWS[name];
	current = {
		name,
		unmount: null
	};
	current.unmount = view.module.mount(viewHost, params, {
		navigate,
		setDirty: (dirty) => setDirty(name, dirty)
	}) || null;
	const active = view.parent || name;
	document.querySelectorAll(".nav-item").forEach((item) => item.classList.toggle("is-active", item.dataset.view === active));
}
function renderNav() {
	nav.replaceChildren(...Object.entries(VIEWS).filter(([, view]) => view.label).map(([name, view]) => h("button", {
		type: "button",
		class: "nav-item",
		dataset: { view: name },
		onClick: () => navigate(name)
	}, uiIcon(view.icon, 18), h("span", {}, view.label), h("span", {
		class: "nav-dot",
		title: t("app.unsavedChanges")
	}))));
}
function renderUpdateBanner(status) {
	const visible = [
		"available",
		"downloading",
		"downloaded"
	].includes(status?.state);
	updateBanner.hidden = !visible;
	if (!visible) return;
	updateBanner.replaceChildren(...[
		uiIcon("refresh", 16),
		h("span", {}, describeUpdate(status)),
		status.state === "downloaded" ? h("button", {
			type: "button",
			class: "btn btn--primary btn--small",
			onClick: () => api.installUpdate()
		}, t("update.restartAndInstall")) : null
	].filter(Boolean));
}
function applyAppTheme() {
	const theme = state.settings?.appTheme;
	if (theme === "light" || theme === "dark") document.documentElement.dataset.appTheme = theme;
	else delete document.documentElement.dataset.appTheme;
}
async function chooseLanguage() {
	await setAppLanguage(await openDialog((close) => h("div", { class: "dialog-body language-setup" }, h("h2", {}, `${LANGUAGE_NAMES.en} · ${LANGUAGE_NAMES.fr}`), h("p", {}, t("language.setup.message", {}, "en"), h("br"), t("language.setup.message", {}, "fr")), h("div", { class: "choice-list" }, LANGUAGES.map((lang) => h("button", {
		type: "button",
		class: `choice${lang === getLanguage() ? " is-suggested" : ""}`,
		autofocus: lang === getLanguage(),
		lang,
		onClick: () => close(lang)
	}, h("strong", {}, LANGUAGE_NAMES[lang]), h("span", {}, t("language.setup.hint", {}, lang))))))) || getLanguage(), current.name && VIEWS[current.name]?.label ? current.name : "library");
}
async function start() {
	document.documentElement.lang = getLanguage();
	nav.setAttribute("aria-label", t("nav.label"));
	try {
		await loadAll();
	} catch (error) {
		logEntry("error", "loading", error?.stack || error);
		viewHost.replaceChildren(h("div", { class: "empty empty--large" }, h("p", {}, t("app.loadFailed", { error: errorMessage(error) })), h("p", { class: "row row--wrap" }, button(t("error.openLog"), {
			icon: "doc",
			size: "small",
			onClick: () => api.openLog()
		}), button(t("report.button"), {
			icon: "help",
			size: "small",
			onClick: () => reportProblemDialog()
		}))));
		return;
	}
	appContext.version = state.info.version;
	applyAppTheme();
	on("settings", applyAppTheme);
	document.getElementById("app-version").textContent = `v${state.info.version}`;
	renderNav();
	renderUpdateBanner(state.update);
	on("update", (status) => {
		renderUpdateBanner(status);
		if (status.state === "downloaded") toast(t("update.downloadedToast", { version: status.version }));
	});
	const initial = new URLSearchParams(location.search).get("view");
	navigate(VIEWS[initial] ? initial : "library");
	if (state.sync.notice === "gist-retired") toast(t("app.gistRetired"), { duration: 9e3 });
	if (!LANGUAGES.includes(state.settings.language)) await chooseLanguage();
	window.cvStudio = { navigate };
}
start();
