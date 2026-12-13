import { BrowserWindow, Menu, app, clipboard, dialog, ipcMain, net, safeStorage, screen, shell } from "electron";
import os from "node:os";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import fsSync from "node:fs";
import { execFile } from "node:child_process";
import util from "node:util";
import crypto from "node:crypto";
import http from "node:http";
import updaterPackage from "electron-updater";
import { join } from "path";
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
/** Formats de date : anglais britannique (jour/mois), français. */
var LOCALES = {
	en: "en-GB",
	fr: "fr-FR"
};
var isLanguage = (value) => LANGUAGES.includes(value);
/** Langue d'une liste d'étiquettes (« fr-FR », « en-US »…) : 'fr' si la première est en français, sinon 'en'. */
function languageFromTags(tags) {
	const first = (tags || []).find((tag) => tag && !/^(C|POSIX)(\.|$)/i.test(tag));
	return first && /^fr([-_.@]|$)/i.test(first) ? "fr" : "en";
}
var initial = globalThis.studio?.language;
var current = isLanguage(initial) ? initial : "en";
var getLanguage = () => current;
var getLocale = (lang = current) => LOCALES[lang] || LOCALES.en;
function setLanguage(value) {
	if (isLanguage(value)) current = value;
	return current;
}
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
function t(key, vars = {}, lang = current) {
	const dict = DICTIONARIES[lang] || en_default;
	let id = key;
	if (typeof vars.count === "number" && !(key in dict) && !(key in en_default)) id = pluralKey(key, vars.count, lang);
	return (dict[id] ?? en_default[id] ?? id).replace(/\{(\w+)\}/g, (match, name) => name in vars ? String(vars[name]) : match);
}
/** Date et heure dans le format de la langue (ex. « 12 December 2026, 10:44 » / « 12 décembre 2026 à 10:44 »). */
function formatDate$1(value, options, lang = current) {
	return new Date(value).toLocaleString(getLocale(lang), options);
}
/**
* Langue enregistrée de l'interface, d'après settings.json (`stored`, null s'il manque ou est illisible).
* Sans clé `language`, une installation d'avant la 0.10.0 (paramètres ou données déjà là) garde le
* français sans rien demander ; une nouvelle installation reçoit null : la fenêtre de choix s'affiche.
* `write` : le résultat doit être écrit dans settings.json.
*/
function savedLanguage(stored, hasData = false) {
	const settings = stored && typeof stored === "object" ? stored : null;
	if (settings && "language" in settings) return {
		language: isLanguage(settings.language) ? settings.language : null,
		write: false
	};
	return {
		language: settings || hasData ? "fr" : null,
		write: true
	};
}
/** Message d'erreur si le tag n'est pas un tag de CV valide, sinon null. */
function validateCvTag(tag) {
	const value = String(tag || "").trim();
	if (!value.startsWith("cv-")) return t("tag.prefix", { prefix: "cv-" });
	if (!/^cv-[A-Za-z0-9._-]+$/.test(value)) return t("tag.characters");
	if (/\.\.|\.lock$|\.$/.test(value)) return t("tag.invalid");
	return null;
}
/**
* Dépôt de publication enregistré dans les paramètres : le dépôt de l'application s'appelait
* « WolfGang-PRoxa/cv » avant la 0.10.0 ; il devient « WolfGang-PRoxa/cv-studio ». Tout autre
* dépôt est rendu tel quel.
*/
function renamedAppRepo(value) {
	const text = String(value || "").trim();
	return /^(?:https?:\/\/github\.com\/)?WolfGang-PRoxa\/cv(?:\.git)?\/?$/i.test(text) ? "WolfGang-PRoxa/cv-studio" : value;
}
var sample_cv_en_default = {
	schemaVersion: 1,
	revision: 1,
	document: {
		"title": "Camille Martin — CV",
		"description": "Sample CV from CV Studio: Camille Martin, a fictional person.",
		"lang": "en",
		"footerLeft": "",
		"footerRight": ""
	},
	animations: {
		"cardArrive": true,
		"cardArriveDuration": 850,
		"reveal": "fade-up",
		"revealDuration": 650,
		"revealStagger": 65,
		"tilt": true,
		"tiltX": 1.6,
		"tiltY": 2.2,
		"hover": true,
		"modal": "depth"
	},
	actions: {
		"download": true,
		"theme": true,
		"defaultTheme": "light"
	},
	hero: {
		"id": "hero",
		"photo": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0NDAiIGhlaWdodD0iNDYyIiB2aWV3Qm94PSIwIDAgNDQwIDQ2MiI+CjxkZWZzPjxsaW5lYXJHcmFkaWVudCBpZD0iZyIgeDE9IjAiIHkxPSIwIiB4Mj0iMSIgeTI9IjEiPjxzdG9wIG9mZnNldD0iMCIgc3RvcC1jb2xvcj0iI2RiZTRmMyIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iI2I5YzdlMCIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPgo8cmVjdCB3aWR0aD0iNDQwIiBoZWlnaHQ9IjQ2MiIgZmlsbD0idXJsKCNnKSIvPgo8Y2lyY2xlIGN4PSIyMjAiIGN5PSIxODAiIHI9Ijg2IiBmaWxsPSIjN2Y5M2I4Ii8+CjxwYXRoIGQ9Ik02MCA0NjJjOC0xMDQgNzYtMTY2IDE2MC0xNjZzMTUyIDYyIDE2MCAxNjZ6IiBmaWxsPSIjN2Y5M2I4Ii8+Cjwvc3ZnPg==",
		"photoAlt": "Photo of Camille Martin",
		"firstName": "Camille",
		"lastName": "Martin",
		"subtitle": "Computer science student in Nantes",
		"contacts": [
			{
				"id": "contact-phone",
				"type": "phone",
				"value": "06 00 00 00 00",
				"url": "",
				"icon": "phone"
			},
			{
				"id": "contact-location",
				"type": "location",
				"value": "Nantes",
				"url": "Nantes, France",
				"icon": "pin"
			},
			{
				"id": "contact-email",
				"type": "email",
				"value": "camille.martin@example.com",
				"url": "",
				"icon": "mail"
			},
			{
				"id": "contact-licence",
				"type": "text",
				"value": "Driving licence",
				"url": "",
				"icon": "license"
			}
		]
	},
	zones: /* @__PURE__ */ JSON.parse("{\"top\":[{\"id\":\"blk-availability\",\"type\":\"banner\",\"icon\":\"calendar-check\",\"label\":\"Availability\",\"text\":\"Looking for a ten-week internship from April\",\"animation\":\"inherit\"}],\"main\":[{\"id\":\"blk-formations\",\"type\":\"timeline\",\"title\":\"Education\",\"animation\":\"inherit\",\"items\":[{\"id\":\"item-but\",\"date\":\"2024 - 2027\",\"title\":\"Bachelor’s degree in computer science (BUT)\",\"meta\":\"University institute of technology · Nantes\",\"details\":[{\"id\":\"det-but-1\",\"text\":\"Application development track\"}]},{\"id\":\"item-bac\",\"date\":\"2021 - 2024\",\"title\":\"French baccalaureate, maths and computer science\",\"meta\":\"Secondary school · Nantes\",\"details\":[]}]},{\"id\":\"blk-experiences\",\"type\":\"timeline\",\"title\":\"Work experience\",\"animation\":\"inherit\",\"items\":[{\"id\":\"item-support\",\"date\":\"Summer 2026\",\"title\":\"IT support assistant\",\"meta\":\"Services company · 2 months\",\"details\":[{\"id\":\"det-support-1\",\"text\":\"Set up workstations and followed up on support requests\"}]},{\"id\":\"item-accueil\",\"date\":\"Summer 2025\",\"title\":\"Seasonal front desk agent\",\"meta\":\"Tourist office · Nantes\",\"details\":[{\"id\":\"det-accueil-1\",\"text\":\"Welcomed visitors and answered questions by phone and email\"},{\"id\":\"det-accueil-2\",\"text\":\"Kept the visitor figures up to date\"}]},{\"id\":\"item-vendanges\",\"date\":\"September 2024\",\"title\":\"Grape harvest\",\"meta\":\"Nantes vineyards\",\"details\":[{\"id\":\"det-vendanges-1\",\"text\":\"Outdoor teamwork\"}]}]},{\"id\":\"blk-generales\",\"type\":\"timeline\",\"title\":\"Other experience\",\"animation\":\"inherit\",\"items\":[{\"id\":\"item-hackathon\",\"date\":\"March 2025\",\"title\":\"Student hackathon\",\"meta\":\"48 hours · Nantes\",\"details\":[{\"id\":\"det-hackathon-1\",\"text\":\"Car-sharing app prototype built in a team of four.\"}]}]}],\"side\":[{\"id\":\"blk-skills\",\"type\":\"panel\",\"title\":\"Skills\",\"animation\":\"inherit\",\"components\":[{\"id\":\"cmp-skills-list\",\"type\":\"bullets\",\"items\":[{\"id\":\"sk-1\",\"lead\":\"\",\"text\":\"Curious, independent, a good listener\"},{\"id\":\"sk-2\",\"lead\":\"\",\"text\":\"Organised and thorough in following up on tasks\"}]},{\"id\":\"cmp-skills-divider\",\"type\":\"divider\"},{\"id\":\"cmp-lang-heading\",\"type\":\"subheading\",\"text\":\"Languages\"},{\"id\":\"cmp-lang-lines\",\"type\":\"keyvalues\",\"items\":[{\"id\":\"lang-fr\",\"key\":\"French\",\"value\":\"Native language\"},{\"id\":\"lang-en\",\"key\":\"English\",\"value\":\"B2 level\"},{\"id\":\"lang-es\",\"key\":\"Spanish\",\"value\":\"A2 level\"}]}],\"detail\":{\"id\":\"detail-skills\",\"enabled\":true,\"kicker\":\"Soft skills · Languages\",\"title\":\"Skills and languages\",\"subtitle\":\"Personal qualities and language levels.\",\"components\":[{\"id\":\"cmp-skills-panels\",\"type\":\"infopanels\",\"items\":[{\"id\":\"ip-qualities\",\"icon\":\"users\",\"title\":\"Personal qualities\",\"chips\":[{\"id\":\"q-1\",\"text\":\"Curious\"},{\"id\":\"q-2\",\"text\":\"Independent\"},{\"id\":\"q-3\",\"text\":\"Good listener\"},{\"id\":\"q-4\",\"text\":\"Organised\"},{\"id\":\"q-5\",\"text\":\"Thorough\"}],\"lines\":[],\"note\":\"\"},{\"id\":\"ip-languages\",\"icon\":\"book\",\"title\":\"Languages\",\"chips\":[],\"lines\":[{\"id\":\"dl-fr\",\"key\":\"French\",\"value\":\"Native language\"},{\"id\":\"dl-en\",\"key\":\"English\",\"value\":\"B2 · Read, written, spoken\"},{\"id\":\"dl-es\",\"key\":\"Spanish\",\"value\":\"A2 · Basics\"}],\"note\":\"\"}]}]}},{\"id\":\"blk-software\",\"type\":\"panel\",\"title\":\"Software\",\"animation\":\"inherit\",\"components\":[{\"id\":\"cmp-software-tags\",\"type\":\"tags\",\"items\":[{\"id\":\"sw-excel\",\"text\":\"Excel\"},{\"id\":\"sw-word\",\"text\":\"Word\"},{\"id\":\"sw-powerpoint\",\"text\":\"PowerPoint\"},{\"id\":\"sw-vscode\",\"text\":\"VSCode\"},{\"id\":\"sw-intellij\",\"text\":\"IntelliJ IDEA\"},{\"id\":\"sw-gimp\",\"text\":\"Gimp\"}]}],\"detail\":{\"id\":\"detail-software\",\"enabled\":true,\"kicker\":\"Digital tools\",\"title\":\"Software\",\"subtitle\":\"Office, development and design applications.\",\"components\":[{\"id\":\"cmp-software-tiles\",\"type\":\"tiles\",\"items\":[{\"id\":\"tile-excel\",\"logo\":\"excel\",\"title\":\"Microsoft Excel\",\"subtitle\":\"Spreadsheet · Office\"},{\"id\":\"tile-word\",\"logo\":\"word\",\"title\":\"Microsoft Word\",\"subtitle\":\"Word processing\"},{\"id\":\"tile-powerpoint\",\"logo\":\"powerpoint\",\"title\":\"Microsoft PowerPoint\",\"subtitle\":\"Presentations\"},{\"id\":\"tile-vscode\",\"logo\":\"vscode\",\"title\":\"Visual Studio Code\",\"subtitle\":\"Code editor\"},{\"id\":\"tile-intellij\",\"logo\":\"intellij\",\"title\":\"IntelliJ IDEA\",\"subtitle\":\"Code editor\"},{\"id\":\"tile-gimp\",\"logo\":\"gimp\",\"title\":\"GIMP\",\"subtitle\":\"Image editing\"}]}]}},{\"id\":\"blk-github\",\"type\":\"linkcard\",\"kicker\":\"Portfolio\",\"label\":\"Portfolio (sample) ↗\",\"icon\":\"github\",\"url\":\"https://example.com/\",\"animation\":\"inherit\",\"detail\":{\"id\":\"detail-github\",\"enabled\":true,\"kicker\":\"Portfolio · Development\",\"title\":\"Portfolio\",\"subtitle\":\"A selection of fictional personal projects.\",\"components\":[{\"id\":\"cmp-gh-profile\",\"type\":\"profile\",\"icon\":\"github\",\"name\":\"camille-martin\",\"subtitle\":\"Sample profile\",\"url\":\"https://example.com/\",\"linkLabel\":\"Open the profile\"},{\"id\":\"cmp-gh-label\",\"type\":\"label\",\"text\":\"Featured projects\"},{\"id\":\"cmp-gh-projects\",\"type\":\"projects\",\"items\":[{\"id\":\"proj-budget\",\"icon\":\"cube\",\"accent\":\"blue\",\"kind\":\"Web app\",\"title\":\"Shared budget\",\"text\":\"Web app to share the expenses of a flatshare: purchases are entered, repayments worked out automatically and the month’s accounts exported.\",\"tags\":[{\"id\":\"pt-b-1\",\"text\":\"JavaScript\"},{\"id\":\"pt-b-2\",\"text\":\"HTML/CSS\"},{\"id\":\"pt-b-3\",\"text\":\"SQLite\"}],\"url\":\"https://example.com/\",\"linkLabel\":\"View the project\"},{\"id\":\"proj-quiz\",\"icon\":\"eye-off\",\"accent\":\"violet\",\"kind\":\"Mobile game\",\"title\":\"Quiz with friends\",\"text\":\"Small party quiz game: question lists, a timer, team scores and saved games.\",\"tags\":[{\"id\":\"pt-q-1\",\"text\":\"Kotlin\"},{\"id\":\"pt-q-2\",\"text\":\"Android\"},{\"id\":\"pt-q-3\",\"text\":\"JSON\"}],\"url\":\"https://example.com/\",\"linkLabel\":\"View the project\"}]},{\"id\":\"cmp-gh-note\",\"type\":\"note\",\"text\":\"The projects and links in this sample CV are fictional.\"}]}},{\"id\":\"blk-pix\",\"type\":\"score\",\"title\":\"Digital skills certificate\",\"score\":\"480 points\",\"image\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0ODAiIGhlaWdodD0iMzAwIiB2aWV3Qm94PSIwIDAgNDgwIDMwMCI+CjxyZWN0IHdpZHRoPSI0ODAiIGhlaWdodD0iMzAwIiByeD0iMjQiIGZpbGw9IiNlZWYyZmIiLz4KPHJlY3QgeD0iMTYiIHk9IjE2IiB3aWR0aD0iNDQ4IiBoZWlnaHQ9IjI2OCIgcng9IjE2IiBmaWxsPSJub25lIiBzdHJva2U9IiM5YWFhZDAiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWRhc2hhcnJheT0iOCA2Ii8+Cjx0ZXh0IHg9IjI0MCIgeT0iMTE4IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmb250LWZhbWlseT0iU2Vnb2UgVUksIEFyaWFsLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjMwIiBmaWxsPSIjNGE1YTgwIj5DZXJ0aWZpY2F0ZSAoc2FtcGxlKTwvdGV4dD4KPHRleHQgeD0iMjQwIiB5PSIxOTAiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZvbnQtZmFtaWx5PSJTZWdvZSBVSSwgQXJpYWwsIHNhbnMtc2VyaWYiIGZvbnQtc2l6ZT0iNjQiIGZvbnQtd2VpZ2h0PSI3MDAiIGZpbGw9IiMyZjNmNjYiPjQ4MDwvdGV4dD4KPHRleHQgeD0iMjQwIiB5PSIyMzgiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZvbnQtZmFtaWx5PSJTZWdvZSBVSSwgQXJpYWwsIHNhbnMtc2VyaWYiIGZvbnQtc2l6ZT0iMjAiIGZpbGw9IiM2YjdhYTAiPlBsYWNlaG9sZGVyIGltYWdlIHRvIHJlcGxhY2U8L3RleHQ+Cjwvc3ZnPg==\",\"imageAlt\":\"Placeholder certificate image\",\"animation\":\"inherit\",\"detail\":{\"id\":\"detail-pix\",\"enabled\":true,\"kicker\":\"Digital skills certificate\",\"title\":\"Digital skills certificate\",\"subtitle\":\"Certificate and score (sample).\",\"components\":[{\"id\":\"cmp-pix-score\",\"type\":\"score\",\"label\":\"Digital skills certificate\",\"value\":\"480 points\"},{\"id\":\"cmp-pix-image\",\"type\":\"image\",\"src\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0ODAiIGhlaWdodD0iMzAwIiB2aWV3Qm94PSIwIDAgNDgwIDMwMCI+CjxyZWN0IHdpZHRoPSI0ODAiIGhlaWdodD0iMzAwIiByeD0iMjQiIGZpbGw9IiNlZWYyZmIiLz4KPHJlY3QgeD0iMTYiIHk9IjE2IiB3aWR0aD0iNDQ4IiBoZWlnaHQ9IjI2OCIgcng9IjE2IiBmaWxsPSJub25lIiBzdHJva2U9IiM5YWFhZDAiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWRhc2hhcnJheT0iOCA2Ii8+Cjx0ZXh0IHg9IjI0MCIgeT0iMTE4IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmb250LWZhbWlseT0iU2Vnb2UgVUksIEFyaWFsLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjMwIiBmaWxsPSIjNGE1YTgwIj5DZXJ0aWZpY2F0aW9uIChleGVtcGxlKTwvdGV4dD4KPHRleHQgeD0iMjQwIiB5PSIxOTAiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZvbnQtZmFtaWx5PSJTZWdvZSBVSSwgQXJpYWwsIHNhbnMtc2VyaWYiIGZvbnQtc2l6ZT0iNjQiIGZvbnQtd2VpZ2h0PSI3MDAiIGZpbGw9IiMyZjNmNjYiPjQ4MDwvdGV4dD4KPHRleHQgeD0iMjQwIiB5PSIyMzgiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZvbnQtZmFtaWx5PSJTZWdvZSBVSSwgQXJpYWwsIHNhbnMtc2VyaWYiIGZvbnQtc2l6ZT0iMjAiIGZpbGw9IiM2YjdhYTAiPlZpc3VlbCBmYWN0aWNlIMOgIHJlbXBsYWNlcjwvdGV4dD4KPC9zdmc+\",\"alt\":\"Placeholder certificate image\"}]}},{\"id\":\"blk-interests\",\"type\":\"panel\",\"title\":\"Interests\",\"animation\":\"inherit\",\"components\":[{\"id\":\"cmp-interests-list\",\"type\":\"bullets\",\"items\":[{\"id\":\"int-sports\",\"lead\":\"Sports:\",\"text\":\"Running, climbing\"},{\"id\":\"int-dev\",\"lead\":\"Computing:\",\"text\":\"small games, automation\"},{\"id\":\"int-benevole\",\"lead\":\"\",\"text\":\"Volunteer with a local community association\"}]}],\"detail\":{\"id\":\"detail-interests\",\"enabled\":true,\"kicker\":\"Outside of studies\",\"title\":\"Interests\",\"subtitle\":\"Sports, computing projects and volunteering.\",\"components\":[{\"id\":\"cmp-interest-cards\",\"type\":\"cards\",\"items\":[{\"id\":\"card-sports\",\"icon\":\"ball\",\"title\":\"Sports\",\"text\":\"Two regular activities since secondary school.\",\"wide\":false,\"timeline\":[{\"id\":\"sp-run\",\"period\":\"Since 2020\",\"label\":\"Running\"},{\"id\":\"sp-climb\",\"period\":\"Since 2023\",\"label\":\"Climbing\"}],\"pills\":[],\"entries\":[]},{\"id\":\"card-dev\",\"icon\":\"code\",\"title\":\"Computing projects\",\"text\":\"Small games and scripts that automate everyday tasks.\",\"wide\":false,\"timeline\":[],\"pills\":[{\"id\":\"pill-games\",\"text\":\"Games\"},{\"id\":\"pill-scripts\",\"text\":\"Scripts\"}],\"entries\":[]},{\"id\":\"card-volunteer\",\"icon\":\"user-plus\",\"title\":\"Volunteering\",\"text\":\"Volunteer for a **local community association** at its yearly events.\",\"wide\":true,\"timeline\":[],\"pills\":[],\"entries\":[{\"id\":\"vol-fete\",\"title\":\"Neighbourhood festival\",\"badge\":\"Since 2023 · ongoing\",\"text\":\"Setting up, running the refreshment stand and clearing up on the day.\",\"pills\":[{\"id\":\"fete-2023\",\"text\":\"2023\"},{\"id\":\"fete-2024\",\"text\":\"2024\"},{\"id\":\"fete-2025\",\"text\":\"2025\"}]},{\"id\":\"vol-course\",\"title\":\"Charity run\",\"badge\":\"2022 – 2024\",\"text\":\"Refreshment point for the runners over three editions.\",\"pills\":[{\"id\":\"course-2022\",\"text\":\"May 2022\"},{\"id\":\"course-2023\",\"text\":\"May 2023\"},{\"id\":\"course-2024\",\"text\":\"May 2024\"}]}]}]}]}}]}")
};
var sample_cv_default = {
	schemaVersion: 1,
	revision: 1,
	document: {
		"title": "Camille Martin — CV",
		"description": "CV d’exemple de CV Studio : Camille Martin, personne fictive.",
		"lang": "fr",
		"footerLeft": "",
		"footerRight": ""
	},
	animations: {
		"cardArrive": true,
		"cardArriveDuration": 850,
		"reveal": "fade-up",
		"revealDuration": 650,
		"revealStagger": 65,
		"tilt": true,
		"tiltX": 1.6,
		"tiltY": 2.2,
		"hover": true,
		"modal": "depth"
	},
	actions: {
		"download": true,
		"theme": true,
		"defaultTheme": "light"
	},
	hero: {
		"id": "hero",
		"photo": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0NDAiIGhlaWdodD0iNDYyIiB2aWV3Qm94PSIwIDAgNDQwIDQ2MiI+CjxkZWZzPjxsaW5lYXJHcmFkaWVudCBpZD0iZyIgeDE9IjAiIHkxPSIwIiB4Mj0iMSIgeTI9IjEiPjxzdG9wIG9mZnNldD0iMCIgc3RvcC1jb2xvcj0iI2RiZTRmMyIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iI2I5YzdlMCIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPgo8cmVjdCB3aWR0aD0iNDQwIiBoZWlnaHQ9IjQ2MiIgZmlsbD0idXJsKCNnKSIvPgo8Y2lyY2xlIGN4PSIyMjAiIGN5PSIxODAiIHI9Ijg2IiBmaWxsPSIjN2Y5M2I4Ii8+CjxwYXRoIGQ9Ik02MCA0NjJjOC0xMDQgNzYtMTY2IDE2MC0xNjZzMTUyIDYyIDE2MCAxNjZ6IiBmaWxsPSIjN2Y5M2I4Ii8+Cjwvc3ZnPg==",
		"photoAlt": "Photo de Camille Martin",
		"firstName": "Camille",
		"lastName": "Martin",
		"subtitle": "Étudiant en BUT informatique à Nantes",
		"contacts": [
			{
				"id": "contact-phone",
				"type": "phone",
				"value": "06 00 00 00 00",
				"url": "",
				"icon": "phone"
			},
			{
				"id": "contact-location",
				"type": "location",
				"value": "Nantes",
				"url": "Nantes, France",
				"icon": "pin"
			},
			{
				"id": "contact-email",
				"type": "email",
				"value": "camille.martin@example.com",
				"url": "",
				"icon": "mail"
			},
			{
				"id": "contact-licence",
				"type": "text",
				"value": "Permis B",
				"url": "",
				"icon": "license"
			}
		]
	},
	zones: /* @__PURE__ */ JSON.parse("{\"top\":[{\"id\":\"blk-availability\",\"type\":\"banner\",\"icon\":\"calendar-check\",\"label\":\"Disponibilité recherchée\",\"text\":\"À la recherche d’un stage de dix semaines à partir d’avril\",\"animation\":\"inherit\"}],\"main\":[{\"id\":\"blk-formations\",\"type\":\"timeline\",\"title\":\"Formations\",\"animation\":\"inherit\",\"items\":[{\"id\":\"item-but\",\"date\":\"2024 - 2027\",\"title\":\"BUT informatique\",\"meta\":\"IUT · Nantes (44)\",\"details\":[{\"id\":\"det-but-1\",\"text\":\"Parcours réalisation d’applications\"}]},{\"id\":\"item-bac\",\"date\":\"2021 - 2024\",\"title\":\"Baccalauréat général, spécialités maths et NSI\",\"meta\":\"Lycée · Nantes (44)\",\"details\":[]}]},{\"id\":\"blk-experiences\",\"type\":\"timeline\",\"title\":\"Expériences professionnelles\",\"animation\":\"inherit\",\"items\":[{\"id\":\"item-support\",\"date\":\"Été 2026\",\"title\":\"Assistant support informatique\",\"meta\":\"Entreprise de services · 2 mois\",\"details\":[{\"id\":\"det-support-1\",\"text\":\"Préparation de postes de travail et suivi des demandes d’assistance\"}]},{\"id\":\"item-accueil\",\"date\":\"Été 2025\",\"title\":\"Agent d’accueil saisonnier\",\"meta\":\"Office de tourisme · Nantes\",\"details\":[{\"id\":\"det-accueil-1\",\"text\":\"Accueil du public, renseignements par téléphone et par e-mail\"},{\"id\":\"det-accueil-2\",\"text\":\"Tenue des tableaux de fréquentation\"}]},{\"id\":\"item-vendanges\",\"date\":\"Septembre 2024\",\"title\":\"Vendanges\",\"meta\":\"Vignoble nantais\",\"details\":[{\"id\":\"det-vendanges-1\",\"text\":\"Travail en équipe en extérieur\"}]}]},{\"id\":\"blk-generales\",\"type\":\"timeline\",\"title\":\"Expériences générales\",\"animation\":\"inherit\",\"items\":[{\"id\":\"item-hackathon\",\"date\":\"Mars 2025\",\"title\":\"Hackathon étudiant\",\"meta\":\"48 heures · Nantes\",\"details\":[{\"id\":\"det-hackathon-1\",\"text\":\"Prototype d’application de covoiturage réalisé en équipe de quatre.\"}]}]}],\"side\":[{\"id\":\"blk-skills\",\"type\":\"panel\",\"title\":\"Compétences\",\"animation\":\"inherit\",\"components\":[{\"id\":\"cmp-skills-list\",\"type\":\"bullets\",\"items\":[{\"id\":\"sk-1\",\"lead\":\"\",\"text\":\"Curieux, autonome, à l’écoute\"},{\"id\":\"sk-2\",\"lead\":\"\",\"text\":\"Organisé et rigoureux dans le suivi des tâches\"}]},{\"id\":\"cmp-skills-divider\",\"type\":\"divider\"},{\"id\":\"cmp-lang-heading\",\"type\":\"subheading\",\"text\":\"Langues\"},{\"id\":\"cmp-lang-lines\",\"type\":\"keyvalues\",\"items\":[{\"id\":\"lang-fr\",\"key\":\"Français\",\"value\":\"Langue maternelle\"},{\"id\":\"lang-en\",\"key\":\"Anglais\",\"value\":\"Niveau B2\"},{\"id\":\"lang-es\",\"key\":\"Espagnol\",\"value\":\"Niveau A2\"}]}],\"detail\":{\"id\":\"detail-skills\",\"enabled\":true,\"kicker\":\"Savoir-être · Langues\",\"title\":\"Compétences et langues\",\"subtitle\":\"Qualités personnelles et niveaux de langue.\",\"components\":[{\"id\":\"cmp-skills-panels\",\"type\":\"infopanels\",\"items\":[{\"id\":\"ip-qualities\",\"icon\":\"users\",\"title\":\"Qualités personnelles\",\"chips\":[{\"id\":\"q-1\",\"text\":\"Curieux\"},{\"id\":\"q-2\",\"text\":\"Autonome\"},{\"id\":\"q-3\",\"text\":\"À l’écoute\"},{\"id\":\"q-4\",\"text\":\"Organisé\"},{\"id\":\"q-5\",\"text\":\"Rigoureux\"}],\"lines\":[],\"note\":\"\"},{\"id\":\"ip-languages\",\"icon\":\"book\",\"title\":\"Langues\",\"chips\":[],\"lines\":[{\"id\":\"dl-fr\",\"key\":\"Français\",\"value\":\"Langue maternelle\"},{\"id\":\"dl-en\",\"key\":\"Anglais\",\"value\":\"B2 · Lu, écrit, parlé\"},{\"id\":\"dl-es\",\"key\":\"Espagnol\",\"value\":\"A2 · Notions\"}],\"note\":\"\"}]}]}},{\"id\":\"blk-software\",\"type\":\"panel\",\"title\":\"Logiciels maîtrisés\",\"animation\":\"inherit\",\"components\":[{\"id\":\"cmp-software-tags\",\"type\":\"tags\",\"items\":[{\"id\":\"sw-excel\",\"text\":\"Excel\"},{\"id\":\"sw-word\",\"text\":\"Word\"},{\"id\":\"sw-powerpoint\",\"text\":\"PowerPoint\"},{\"id\":\"sw-vscode\",\"text\":\"VSCode\"},{\"id\":\"sw-intellij\",\"text\":\"IntelliJ IDEA\"},{\"id\":\"sw-gimp\",\"text\":\"Gimp\"}]}],\"detail\":{\"id\":\"detail-software\",\"enabled\":true,\"kicker\":\"Outils numériques\",\"title\":\"Logiciels maîtrisés\",\"subtitle\":\"Les applications de bureautique, de développement et de création.\",\"components\":[{\"id\":\"cmp-software-tiles\",\"type\":\"tiles\",\"items\":[{\"id\":\"tile-excel\",\"logo\":\"excel\",\"title\":\"Microsoft Excel\",\"subtitle\":\"Tableur · Bureautique\"},{\"id\":\"tile-word\",\"logo\":\"word\",\"title\":\"Microsoft Word\",\"subtitle\":\"Traitement de texte\"},{\"id\":\"tile-powerpoint\",\"logo\":\"powerpoint\",\"title\":\"Microsoft PowerPoint\",\"subtitle\":\"Présentations\"},{\"id\":\"tile-vscode\",\"logo\":\"vscode\",\"title\":\"Visual Studio Code\",\"subtitle\":\"Éditeur de code\"},{\"id\":\"tile-intellij\",\"logo\":\"intellij\",\"title\":\"IntelliJ IDEA\",\"subtitle\":\"Éditeur de code\"},{\"id\":\"tile-gimp\",\"logo\":\"gimp\",\"title\":\"GIMP\",\"subtitle\":\"Retouche et édition d’images\"}]}]}},{\"id\":\"blk-github\",\"type\":\"linkcard\",\"kicker\":\"Portfolio\",\"label\":\"Portfolio (exemple) ↗\",\"icon\":\"github\",\"url\":\"https://example.com/\",\"animation\":\"inherit\",\"detail\":{\"id\":\"detail-github\",\"enabled\":true,\"kicker\":\"Portfolio · Développement\",\"title\":\"Portfolio\",\"subtitle\":\"Une sélection de projets personnels fictifs.\",\"components\":[{\"id\":\"cmp-gh-profile\",\"type\":\"profile\",\"icon\":\"github\",\"name\":\"camille-martin\",\"subtitle\":\"Profil d’exemple\",\"url\":\"https://example.com/\",\"linkLabel\":\"Ouvrir le profil\"},{\"id\":\"cmp-gh-label\",\"type\":\"label\",\"text\":\"Projets mis en avant\"},{\"id\":\"cmp-gh-projects\",\"type\":\"projects\",\"items\":[{\"id\":\"proj-budget\",\"icon\":\"cube\",\"accent\":\"blue\",\"kind\":\"Application web\",\"title\":\"Budget partagé\",\"text\":\"Application web pour répartir les dépenses d’une colocation : saisie des achats, calcul automatique des remboursements et export des comptes du mois.\",\"tags\":[{\"id\":\"pt-b-1\",\"text\":\"JavaScript\"},{\"id\":\"pt-b-2\",\"text\":\"HTML/CSS\"},{\"id\":\"pt-b-3\",\"text\":\"SQLite\"}],\"url\":\"https://example.com/\",\"linkLabel\":\"Voir le projet\"},{\"id\":\"proj-quiz\",\"icon\":\"eye-off\",\"accent\":\"violet\",\"kind\":\"Jeu mobile\",\"title\":\"Quiz entre amis\",\"text\":\"Petit jeu de questions pour soirées : création de listes de questions, minuteur, scores par équipe et sauvegarde des parties.\",\"tags\":[{\"id\":\"pt-q-1\",\"text\":\"Kotlin\"},{\"id\":\"pt-q-2\",\"text\":\"Android\"},{\"id\":\"pt-q-3\",\"text\":\"JSON\"}],\"url\":\"https://example.com/\",\"linkLabel\":\"Voir le projet\"}]},{\"id\":\"cmp-gh-note\",\"type\":\"note\",\"text\":\"Les projets et les liens de ce CV d’exemple sont fictifs.\"}]}},{\"id\":\"blk-pix\",\"type\":\"score\",\"title\":\"Certification numérique\",\"score\":\"480 points\",\"image\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0ODAiIGhlaWdodD0iMzAwIiB2aWV3Qm94PSIwIDAgNDgwIDMwMCI+CjxyZWN0IHdpZHRoPSI0ODAiIGhlaWdodD0iMzAwIiByeD0iMjQiIGZpbGw9IiNlZWYyZmIiLz4KPHJlY3QgeD0iMTYiIHk9IjE2IiB3aWR0aD0iNDQ4IiBoZWlnaHQ9IjI2OCIgcng9IjE2IiBmaWxsPSJub25lIiBzdHJva2U9IiM5YWFhZDAiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWRhc2hhcnJheT0iOCA2Ii8+Cjx0ZXh0IHg9IjI0MCIgeT0iMTE4IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmb250LWZhbWlseT0iU2Vnb2UgVUksIEFyaWFsLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjMwIiBmaWxsPSIjNGE1YTgwIj5DZXJ0aWZpY2F0aW9uIChleGVtcGxlKTwvdGV4dD4KPHRleHQgeD0iMjQwIiB5PSIxOTAiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZvbnQtZmFtaWx5PSJTZWdvZSBVSSwgQXJpYWwsIHNhbnMtc2VyaWYiIGZvbnQtc2l6ZT0iNjQiIGZvbnQtd2VpZ2h0PSI3MDAiIGZpbGw9IiMyZjNmNjYiPjQ4MDwvdGV4dD4KPHRleHQgeD0iMjQwIiB5PSIyMzgiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZvbnQtZmFtaWx5PSJTZWdvZSBVSSwgQXJpYWwsIHNhbnMtc2VyaWYiIGZvbnQtc2l6ZT0iMjAiIGZpbGw9IiM2YjdhYTAiPlZpc3VlbCBmYWN0aWNlIMOgIHJlbXBsYWNlcjwvdGV4dD4KPC9zdmc+\",\"imageAlt\":\"Visuel factice de certification\",\"animation\":\"inherit\",\"detail\":{\"id\":\"detail-pix\",\"enabled\":true,\"kicker\":\"Certification numérique\",\"title\":\"Certification numérique\",\"subtitle\":\"Justificatif et score (exemple).\",\"components\":[{\"id\":\"cmp-pix-score\",\"type\":\"score\",\"label\":\"Certification numérique\",\"value\":\"480 points\"},{\"id\":\"cmp-pix-image\",\"type\":\"image\",\"src\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0ODAiIGhlaWdodD0iMzAwIiB2aWV3Qm94PSIwIDAgNDgwIDMwMCI+CjxyZWN0IHdpZHRoPSI0ODAiIGhlaWdodD0iMzAwIiByeD0iMjQiIGZpbGw9IiNlZWYyZmIiLz4KPHJlY3QgeD0iMTYiIHk9IjE2IiB3aWR0aD0iNDQ4IiBoZWlnaHQ9IjI2OCIgcng9IjE2IiBmaWxsPSJub25lIiBzdHJva2U9IiM5YWFhZDAiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWRhc2hhcnJheT0iOCA2Ii8+Cjx0ZXh0IHg9IjI0MCIgeT0iMTE4IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmb250LWZhbWlseT0iU2Vnb2UgVUksIEFyaWFsLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjMwIiBmaWxsPSIjNGE1YTgwIj5DZXJ0aWZpY2F0aW9uIChleGVtcGxlKTwvdGV4dD4KPHRleHQgeD0iMjQwIiB5PSIxOTAiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZvbnQtZmFtaWx5PSJTZWdvZSBVSSwgQXJpYWwsIHNhbnMtc2VyaWYiIGZvbnQtc2l6ZT0iNjQiIGZvbnQtd2VpZ2h0PSI3MDAiIGZpbGw9IiMyZjNmNjYiPjQ4MDwvdGV4dD4KPHRleHQgeD0iMjQwIiB5PSIyMzgiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZvbnQtZmFtaWx5PSJTZWdvZSBVSSwgQXJpYWwsIHNhbnMtc2VyaWYiIGZvbnQtc2l6ZT0iMjAiIGZpbGw9IiM2YjdhYTAiPlZpc3VlbCBmYWN0aWNlIMOgIHJlbXBsYWNlcjwvdGV4dD4KPC9zdmc+\",\"alt\":\"Visuel factice de certification\"}]}},{\"id\":\"blk-interests\",\"type\":\"panel\",\"title\":\"Intérêts\",\"animation\":\"inherit\",\"components\":[{\"id\":\"cmp-interests-list\",\"type\":\"bullets\",\"items\":[{\"id\":\"int-sports\",\"lead\":\"Sports :\",\"text\":\"Course à pied, escalade\"},{\"id\":\"int-dev\",\"lead\":\"Informatique :\",\"text\":\"petits jeux, automatisation\"},{\"id\":\"int-benevole\",\"lead\":\"\",\"text\":\"Bénévole dans une association de quartier\"}]}],\"detail\":{\"id\":\"detail-interests\",\"enabled\":true,\"kicker\":\"En dehors des études\",\"title\":\"Centres d’intérêt\",\"subtitle\":\"Sports, projets informatiques et engagement associatif.\",\"components\":[{\"id\":\"cmp-interest-cards\",\"type\":\"cards\",\"items\":[{\"id\":\"card-sports\",\"icon\":\"ball\",\"title\":\"Sports\",\"text\":\"Deux pratiques régulières depuis le lycée.\",\"wide\":false,\"timeline\":[{\"id\":\"sp-run\",\"period\":\"Depuis 2020\",\"label\":\"Course à pied\"},{\"id\":\"sp-climb\",\"period\":\"Depuis 2023\",\"label\":\"Escalade\"}],\"pills\":[],\"entries\":[]},{\"id\":\"card-dev\",\"icon\":\"code\",\"title\":\"Projets informatiques\",\"text\":\"Création de petits jeux et de scripts pour automatiser les tâches du quotidien.\",\"wide\":false,\"timeline\":[],\"pills\":[{\"id\":\"pill-games\",\"text\":\"Jeux\"},{\"id\":\"pill-scripts\",\"text\":\"Scripts\"}],\"entries\":[]},{\"id\":\"card-volunteer\",\"icon\":\"user-plus\",\"title\":\"Bénévolat associatif\",\"text\":\"Bénévole pour une **association de quartier**, sur ses événements annuels.\",\"wide\":true,\"timeline\":[],\"pills\":[],\"entries\":[{\"id\":\"vol-fete\",\"title\":\"Fête de quartier\",\"badge\":\"Depuis 2023 · en cours\",\"text\":\"Installation, buvette et rangement le jour de la fête.\",\"pills\":[{\"id\":\"fete-2023\",\"text\":\"2023\"},{\"id\":\"fete-2024\",\"text\":\"2024\"},{\"id\":\"fete-2025\",\"text\":\"2025\"}]},{\"id\":\"vol-course\",\"title\":\"Course solidaire\",\"badge\":\"2022 – 2024\",\"text\":\"Ravitaillement des coureurs sur trois éditions.\",\"pills\":[{\"id\":\"course-2022\",\"text\":\"Mai 2022\"},{\"id\":\"course-2023\",\"text\":\"Mai 2023\"},{\"id\":\"course-2024\",\"text\":\"Mai 2024\"}]}]}]}]}}]}")
};
// src/shared/cv/template/cv.css?raw
var cv_default = ":root {\n  --ink: #17243a;\n  --muted: #59677b;\n  --line: #e4eaf1;\n  --paper: #ffffff;\n  --canvas: #eef3f8;\n  --blue: #2563eb;\n  --blue-deep: #173a75;\n  --mint: #22c99a;\n  --mint-soft: #e8fbf5;\n  --sky-soft: #edf5ff;\n  --shadow: 0 28px 90px rgba(29, 49, 78, 0.15);\n  --radius-xl: 30px;\n  --radius-lg: 20px;\n  --radius-md: 14px;\n}\n* {\n  box-sizing: border-box;\n}\nhtml {\n  scroll-behavior: smooth;\n}\n/* Aucune barre de défilement dans le CV (page et fenêtre de détail) : on défile toujours à la\n   molette, au clavier ou au toucher, sans barre affichée ni place réservée. */\n* {\n  scrollbar-width: none;\n}\n::-webkit-scrollbar {\n  display: none;\n}\nbody {\n  margin: 0;\n  padding: 42px 22px;\n  color: var(--ink);\n  background:\n    radial-gradient(ellipse at 12% 8%, rgba(58, 184, 255, 0.18), transparent 34rem),\n    radial-gradient(ellipse at 88% 20%, rgba(34, 201, 154, 0.16), transparent 31rem),\n    linear-gradient(145deg, #f4f8fc 0%, #eaf1f8 55%, #f5f8fb 100%);\n  font-family:\n    Inter,\n    ui-sans-serif,\n    system-ui,\n    -apple-system,\n    BlinkMacSystemFont,\n    'Segoe UI',\n    sans-serif;\n  line-height: 1.55;\n  -webkit-font-smoothing: antialiased;\n  text-rendering: optimizeLegibility;\n}\na {\n  color: inherit;\n}\nbody.modal-open {\n  overflow: hidden;\n}\n.page {\n  width: 100%;\n  margin: 0 auto;\n}\n/* Grille symétrique : une colonne vide à gauche, de la même largeur que la colonne\n   des boutons à droite, pour que la carte du CV reste centrée dans l'écran.\n   250px = 16px d'écart + 234px de bouton déplié. */\n.cv-layout {\n  display: grid;\n  grid-template-columns: minmax(250px, 1fr) minmax(0, 1120px) minmax(250px, 1fr);\n  align-items: start;\n}\n.resume {\n  grid-column: 2;\n  grid-row: 1;\n}\n.action-rail {\n  grid-column: 3;\n  grid-row: 1;\n  position: sticky;\n  top: 24px;\n  z-index: 10;\n  display: flex;\n  flex-direction: column;\n  align-items: flex-start;\n  gap: 10px;\n  width: 234px;\n  min-height: 114px;\n  margin-left: 16px;\n}\n.rail-button {\n  display: flex;\n  flex-direction: row-reverse;\n  align-items: center;\n  /* En row-reverse, flex-end aligne le contenu à gauche : l'icône garde\n     la même position au repos et pendant l'ouverture (pas de saut). */\n  justify-content: flex-end;\n  gap: 0;\n  width: 52px;\n  min-width: 52px;\n  align-self: flex-start;\n  height: 52px;\n  /* (52px - 2px de bordure - 20px d'icône) / 2 = 15px : icône centrée au repos. */\n  padding: 0 15px;\n  overflow: hidden;\n  border: 1px solid rgba(37, 99, 235, 0.18);\n  border-radius: 16px;\n  color: #fff;\n  background: linear-gradient(110deg, #1d4e91, #087b86);\n  box-shadow: 0 9px 22px rgba(27, 79, 128, 0.16);\n  font: inherit;\n  font-size: 0.88rem;\n  font-weight: 760;\n  white-space: nowrap;\n  cursor: pointer;\n  transition:\n    width 0.28s cubic-bezier(0.2, 0.75, 0.25, 1),\n    gap 0.28s cubic-bezier(0.2, 0.75, 0.25, 1),\n    transform 0.22s ease,\n    box-shadow 0.22s ease,\n    filter 0.22s ease,\n    background 0.25s ease,\n    color 0.25s ease;\n}\n.rail-button:hover,\n.rail-button:focus-visible {\n  width: 234px;\n  gap: 12px;\n  transform: translateY(-2px);\n  box-shadow: 0 13px 26px rgba(27, 79, 128, 0.22);\n  filter: brightness(1.06);\n}\n/* Le libellé du thème est plus court : sa largeur suit son contenu. */\n.rail-button.theme-button:hover,\n.rail-button.theme-button:focus-visible {\n  width: 140px;\n}\n.rail-button:active {\n  transform: translateY(0) scale(0.98);\n}\n.rail-button svg {\n  display: block;\n  flex: 0 0 20px;\n  width: 20px;\n  height: 20px;\n}\n.rail-button svg[hidden] {\n  display: none;\n}\n.rail-label {\n  display: inline-block;\n  max-width: 0;\n  overflow: hidden;\n  opacity: 0;\n  transform: translateX(8px);\n  transition:\n    max-width 0.28s ease,\n    opacity 0.2s ease 0.04s,\n    transform 0.28s ease;\n}\n.rail-button:hover .rail-label,\n.rail-button:focus-visible .rail-label {\n  max-width: 175px;\n  opacity: 1;\n  transform: translateX(0);\n}\n.theme-button {\n  color: #334a68;\n  background: #fff;\n  border-color: #dce6f1;\n  box-shadow: 0 8px 20px rgba(29, 49, 78, 0.12);\n}\n.theme-button:hover,\n.theme-button:focus-visible {\n  color: #173a75;\n  background: #f4f8ff;\n  filter: none;\n}\n.rail-button:focus-visible {\n  outline: 3px solid #8fe9d2;\n  outline-offset: 3px;\n}\n.resume {\n  position: relative;\n  overflow: hidden;\n  background: var(--paper);\n  border: 1px solid rgba(255, 255, 255, 0.8);\n  border-radius: var(--radius-xl);\n  box-shadow: var(--shadow);\n  isolation: isolate;\n  /* « backwards » et non « both » : une fois l'animation finie, elle ne doit plus\n     bloquer la propriété transform, utilisée par l'inclinaison 3D (script). */\n  animation: card-arrive var(--card-arrive-duration, 0.85s) cubic-bezier(0.2, 0.75, 0.25, 1) backwards;\n}\n.resume::before {\n  content: '';\n  position: absolute;\n  z-index: -1;\n  width: 430px;\n  height: 430px;\n  top: -280px;\n  right: -135px;\n  border-radius: 50%;\n  background: rgba(67, 218, 180, 0.2);\n  filter: blur(2px);\n  pointer-events: none;\n}\n.hero {\n  position: relative;\n  display: grid;\n  grid-template-columns: 142px minmax(0, 1fr) minmax(250px, 0.76fr);\n  align-items: center;\n  gap: 28px;\n  padding: 42px 48px 38px;\n  color: #fff;\n  background: linear-gradient(116deg, #153b78 0%, #155caa 50%, #087b86 100%);\n}\n/* Sans photo : pas de colonne vide, le nom et les coordonnées gardent leur place. */\n.hero--no-photo {\n  grid-template-columns: minmax(0, 1fr) minmax(250px, 0.76fr);\n}\n.hero--no-photo .hero-bottom {\n  grid-column: 1 / -1;\n}\n.hero::after {\n  content: '';\n  position: absolute;\n  inset: 0;\n  opacity: 0.14;\n  pointer-events: none;\n  background-image: radial-gradient(rgba(255, 255, 255, 0.65) 0.65px, transparent 0.65px);\n  background-size: 17px 17px;\n  mask-image: linear-gradient(110deg, transparent 15%, black 100%);\n}\n.portrait-wrap,\n.identity,\n.contact-grid {\n  position: relative;\n  z-index: 1;\n}\n.portrait-wrap {\n  width: 142px;\n  height: 142px;\n  padding: 5px;\n  border-radius: 27px;\n  background: linear-gradient(145deg, rgba(255, 255, 255, 0.9), rgba(255, 255, 255, 0.2));\n  box-shadow: 0 14px 34px rgba(0, 0, 0, 0.2);\n  transform: rotate(-2deg);\n  transition:\n    transform 0.35s ease,\n    box-shadow 0.35s ease;\n}\n.portrait-wrap:hover {\n  transform: rotate(0) scale(1.035);\n  box-shadow: 0 18px 40px rgba(0, 0, 0, 0.24);\n}\n.portrait {\n  display: block;\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  border-radius: 22px;\n}\n.eyebrow {\n  margin: 0 0 8px;\n  color: #a9e9f1;\n  font-size: 0.75rem;\n  font-weight: 800;\n  letter-spacing: 0.19em;\n  text-transform: uppercase;\n}\nh1 {\n  margin: 0;\n  font-size: clamp(2.7rem, 5.5vw, 4.5rem);\n  line-height: 0.98;\n  letter-spacing: -0.065em;\n  font-weight: 850;\n}\n.subtitle {\n  margin: 17px 0 0;\n  color: rgba(255, 255, 255, 0.88);\n  font-size: 1.03rem;\n  font-weight: 550;\n}\n.contact-grid {\n  display: grid;\n  grid-template-columns: 1fr;\n  gap: 9px;\n  padding: 18px;\n  border: 1px solid rgba(255, 255, 255, 0.23);\n  border-radius: 19px;\n  background: rgba(255, 255, 255, 0.105);\n  backdrop-filter: blur(8px);\n}\n.contact-item {\n  display: flex;\n  align-items: center;\n  gap: 11px;\n  min-width: 0;\n  color: #fff;\n  font-size: 0.92rem;\n  font-weight: 620;\n  text-decoration: none;\n  transition:\n    color 0.2s ease,\n    transform 0.2s ease;\n}\n.contact-item:hover {\n  color: #aef5e2;\n  transform: translateX(3px);\n}\n.contact-icon {\n  display: grid;\n  width: 30px;\n  height: 30px;\n  flex: 0 0 30px;\n  place-items: center;\n  color: #133d67;\n  background: #d4fbef;\n  border-radius: 10px;\n}\n.contact-icon svg {\n  width: 16px;\n  height: 16px;\n}\n.contact-item span:last-child {\n  overflow-wrap: anywhere;\n}\n.hero-bottom {\n  position: relative;\n  z-index: 1;\n  grid-column: 2 / 4;\n  display: flex;\n  align-items: center;\n  gap: 9px;\n  margin-top: -3px;\n  color: rgba(255, 255, 255, 0.8);\n  font-size: 0.9rem;\n}\n.hero-bottom strong {\n  color: #fff;\n}\n.hero-bottom .dot {\n  width: 7px;\n  height: 7px;\n  border-radius: 50%;\n  background: #67f0bd;\n  box-shadow: 0 0 0 5px rgba(103, 240, 189, 0.13);\n}\n\n.copy-button:focus-visible,\n.location-link:focus-visible {\n  outline: 3px solid #8fe9d2;\n  outline-offset: 3px;\n}\n\n.copy-button {\n  position: relative;\n  width: 100%;\n  padding: 0;\n  border: 0;\n  border-radius: 8px;\n  background: transparent;\n  text-align: left;\n  font: inherit;\n  cursor: pointer;\n}\n.copy-button:hover {\n  color: #aef5e2;\n}\n.copy-button .contact-value {\n  overflow-wrap: anywhere;\n}\n.copy-feedback {\n  position: absolute;\n  right: 0;\n  top: 50%;\n  padding: 4px 8px;\n  border-radius: 7px;\n  color: #103b36;\n  background: #bdf8e6;\n  font-size: 0.68rem;\n  font-weight: 850;\n  opacity: 0;\n  transform: translate(5px, -50%) scale(0.92);\n  pointer-events: none;\n  transition:\n    opacity 0.2s ease,\n    transform 0.2s ease;\n}\n.copy-button.is-copied .copy-feedback {\n  opacity: 1;\n  transform: translate(0, -50%) scale(1);\n}\n.copy-button.is-copied .contact-icon {\n  animation: copy-pulse 0.45s ease;\n}\n.copy-button.copy-error .copy-feedback {\n  color: #7a2630;\n  background: #ffe1e4;\n  opacity: 1;\n  transform: translate(0, -50%) scale(1);\n}\n.location-link {\n  border-radius: 8px;\n}\n.location-link .contact-icon {\n  transition:\n    transform 0.28s ease,\n    background 0.28s ease;\n}\n.location-link:hover .contact-icon {\n  transform: rotate(-8deg) scale(1.08);\n  background: #b8f4e3;\n}\n.location-arrow {\n  margin-left: auto;\n  color: #b8f4e3;\n  font-size: 1rem;\n  opacity: 0.55;\n  transform: translate(-3px, 3px);\n  transition:\n    opacity 0.22s ease,\n    transform 0.22s ease;\n}\n.location-link:hover .location-arrow {\n  opacity: 1;\n  transform: translate(0, 0);\n}\n@keyframes copy-pulse {\n  0% {\n    transform: scale(1);\n  }\n  45% {\n    transform: scale(1.16);\n  }\n  100% {\n    transform: scale(1);\n  }\n}\n\n.availability {\n  display: flex;\n  align-items: center;\n  gap: 15px;\n  margin: 30px 38px 0;\n  padding: 17px 20px;\n  border: 1px solid #d2eee7;\n  border-radius: 16px;\n  background: linear-gradient(100deg, #eafbf5, #eff8ff);\n  color: #214a57;\n}\n.availability-icon {\n  display: grid;\n  width: 40px;\n  height: 40px;\n  flex: 0 0 40px;\n  place-items: center;\n  border-radius: 13px;\n  color: #087e68;\n  background: #d0f7e9;\n}\n.availability-icon svg {\n  width: 20px;\n  height: 20px;\n}\n.availability-label {\n  display: block;\n  margin-bottom: 2px;\n  color: #398273;\n  font-size: 0.69rem;\n  font-weight: 850;\n  letter-spacing: 0.15em;\n  text-transform: uppercase;\n}\n.availability p {\n  margin: 0;\n  font-weight: 750;\n  font-size: 1.03rem;\n}\n\n.content {\n  display: grid;\n  grid-template-columns: minmax(0, 1.62fr) minmax(280px, 0.9fr);\n  gap: 30px;\n  padding: 32px 38px 40px;\n}\n.main-column,\n.side-column {\n  min-width: 0;\n}\n.section {\n  margin: 0 0 29px;\n}\n.section:last-child {\n  margin-bottom: 0;\n}\n.section-heading {\n  display: flex;\n  align-items: center;\n  gap: 11px;\n  margin: 0 0 16px;\n  color: var(--blue-deep);\n  font-size: 0.84rem;\n  font-weight: 850;\n  letter-spacing: 0.13em;\n  text-transform: uppercase;\n}\n.section-heading::after {\n  content: '';\n  height: 1px;\n  flex: 1;\n  background: linear-gradient(90deg, #c9d9ef, transparent);\n}\n.section-heading .heading-mark {\n  width: 8px;\n  height: 8px;\n  border-radius: 3px;\n  background: var(--mint);\n  box-shadow: 0 0 0 4px rgba(34, 201, 154, 0.12);\n}\n\n.timeline {\n  position: relative;\n  display: grid;\n  gap: 12px;\n}\n.timeline::before {\n  content: '';\n  position: absolute;\n  left: 94px;\n  top: 11px;\n  bottom: 12px;\n  width: 1px;\n  background: #dce6f0;\n}\n.timeline-item {\n  position: relative;\n  display: grid;\n  grid-template-columns: 82px minmax(0, 1fr);\n  gap: 26px;\n}\n.timeline-item::before {\n  content: '';\n  position: absolute;\n  left: 88px;\n  top: 5px;\n  width: 9px;\n  height: 9px;\n  border: 2px solid #fff;\n  border-radius: 50%;\n  background: var(--blue);\n  box-shadow: 0 0 0 2px #b9d0f5;\n}\n.date {\n  padding-top: 1px;\n  color: #3d6da9;\n  font-size: 0.77rem;\n  font-weight: 820;\n  line-height: 1.45;\n}\n.item-body {\n  padding: 0 0 4px;\n}\n.item-title {\n  margin: 0;\n  color: #1e2d43;\n  font-size: 0.98rem;\n  font-weight: 800;\n  line-height: 1.35;\n}\n.item-meta {\n  margin: 4px 0 0;\n  color: var(--muted);\n  font-size: 0.84rem;\n}\n.item-extra {\n  margin: 8px 0 0;\n  color: #44536a;\n  font-size: 0.86rem;\n}\n.item-extra p {\n  margin: 3px 0;\n}\n.item-extra p::before {\n  content: '– ';\n  color: #269b83;\n  font-weight: 800;\n}\n.item-tag {\n  display: inline-block;\n  margin: 7px 6px 0 0;\n  padding: 3px 8px;\n  border-radius: 7px;\n  background: #f0f5fb;\n  color: #52657e;\n  font-size: 0.72rem;\n  font-weight: 700;\n}\n\n.side-panel {\n  margin-bottom: 15px;\n  padding: 20px;\n  border: 1px solid #e5ecf3;\n  border-radius: 18px;\n  background: linear-gradient(155deg, #fbfdff, #f7fafc);\n  transition:\n    transform 0.25s ease,\n    box-shadow 0.25s ease,\n    border-color 0.25s ease;\n}\n.side-panel:hover {\n  transform: translateY(-3px);\n  border-color: #d2e5e9;\n  box-shadow: 0 12px 28px rgba(32, 70, 105, 0.07);\n}\n.side-panel .section-heading {\n  margin-bottom: 13px;\n  font-size: 0.77rem;\n  letter-spacing: 0.11em;\n}\n.plain-list {\n  display: grid;\n  gap: 10px;\n  margin: 0;\n  padding: 0;\n  list-style: none;\n}\n.plain-list li {\n  position: relative;\n  padding-left: 16px;\n  color: #35445b;\n  font-size: 0.87rem;\n  font-weight: 570;\n}\n.plain-list li::before {\n  content: '';\n  position: absolute;\n  left: 0;\n  top: 0.65em;\n  width: 6px;\n  height: 6px;\n  border-radius: 50%;\n  background: #2dbb9b;\n}\n.panel-divider {\n  height: 1px;\n  margin: 16px 0;\n  background: #e5ebf1;\n}\n.language-line {\n  display: flex;\n  justify-content: space-between;\n  gap: 10px;\n  align-items: baseline;\n  margin: 9px 0;\n  color: #35445b;\n  font-size: 0.85rem;\n}\n.language-line strong {\n  font-weight: 760;\n}\n.language-line span {\n  color: var(--muted);\n  text-align: right;\n}\n.software {\n  color: #35445b;\n  font-size: 0.9rem;\n  font-weight: 670;\n  line-height: 1.8;\n}\n.software span {\n  display: inline-block;\n  margin: 3px 4px 3px 0;\n  padding: 5px 9px;\n  border: 1px solid #e3eaf3;\n  border-radius: 8px;\n  background: white;\n}\n.github-card {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 14px;\n  margin: 0 0 15px;\n  padding: 15px 17px;\n  border-radius: 16px;\n  color: white;\n  background: linear-gradient(110deg, #172c4b, #214d70);\n  text-decoration: none;\n  box-shadow: 0 8px 20px rgba(22, 52, 85, 0.14);\n  transition:\n    transform 0.25s ease,\n    box-shadow 0.25s ease;\n}\n.github-card:hover {\n  transform: translateY(-3px);\n  box-shadow: 0 13px 25px rgba(22, 52, 85, 0.2);\n}\n.github-label small {\n  display: block;\n  margin-bottom: 2px;\n  color: #9db6d2;\n  font-size: 0.65rem;\n  font-weight: 800;\n  letter-spacing: 0.13em;\n  text-transform: uppercase;\n}\n.github-label strong {\n  font-size: 0.96rem;\n}\n.github-icon {\n  display: grid;\n  width: 38px;\n  height: 38px;\n  flex: 0 0 38px;\n  place-items: center;\n  border-radius: 12px;\n  background: rgba(255, 255, 255, 0.13);\n}\n.github-icon svg {\n  width: 24px;\n  height: 24px;\n  fill: currentColor;\n}\n.pix-head {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 10px;\n  margin-bottom: 12px;\n}\n.pix-head h3 {\n  margin: 0;\n  color: var(--blue-deep);\n  font-size: 0.78rem;\n  font-weight: 850;\n  letter-spacing: 0.1em;\n  text-transform: uppercase;\n}\n.pix-score {\n  padding: 4px 9px;\n  border-radius: 8px;\n  color: #8b5b06;\n  background: #fff5d8;\n  font-size: 0.72rem;\n  font-weight: 850;\n}\n.pix-image {\n  display: block;\n  width: 100%;\n  height: auto;\n  border-radius: 9px;\n}\n.interests-list li {\n  font-weight: 560;\n}\n.interests-list strong {\n  color: #20344f;\n  font-weight: 800;\n}\n.footer {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  gap: 12px;\n  padding: 17px 38px;\n  color: #718096;\n  border-top: 1px solid #edf1f5;\n  font-size: 0.72rem;\n  letter-spacing: 0.03em;\n}\n.footer-mark {\n  display: flex;\n  align-items: center;\n  gap: 7px;\n}\n.footer-mark::before {\n  content: '';\n  width: 7px;\n  height: 7px;\n  border-radius: 50%;\n  background: var(--mint);\n}\n\nhtml[data-theme='dark'] {\n  color-scheme: dark;\n}\nhtml[data-theme='dark'] body {\n  --ink: #e8eef8;\n  --muted: #a5b3c8;\n  --line: #2b3a50;\n  --paper: #142238;\n  --canvas: #0b1422;\n  --blue-deep: #a8caff;\n  color: var(--ink);\n  background:\n    radial-gradient(ellipse at 12% 8%, rgba(37, 99, 235, 0.17), transparent 34rem),\n    radial-gradient(ellipse at 88% 20%, rgba(34, 201, 154, 0.1), transparent 31rem),\n    linear-gradient(145deg, #0c1727 0%, #101d30 55%, #0b1422 100%);\n}\nhtml[data-theme='dark'] .resume {\n  border-color: #26374d;\n}\nhtml[data-theme='dark'] .resume::before {\n  background: rgba(34, 201, 154, 0.09);\n}\nhtml[data-theme='dark'] .availability {\n  border-color: #285349;\n  background: linear-gradient(100deg, #173a37, #1a3045);\n  color: #d8eee9;\n}\nhtml[data-theme='dark'] .availability-icon {\n  color: #8ce5c9;\n  background: #205347;\n}\nhtml[data-theme='dark'] .availability-label {\n  color: #8bd9c5;\n}\nhtml[data-theme='dark'] .section-heading {\n  color: #a8caff;\n}\nhtml[data-theme='dark'] .section-heading::after {\n  background: linear-gradient(90deg, #3b587d, transparent);\n}\nhtml[data-theme='dark'] .timeline::before {\n  background: #35465f;\n}\nhtml[data-theme='dark'] .timeline-item::before {\n  border-color: var(--paper);\n  box-shadow: 0 0 0 2px #405d83;\n}\nhtml[data-theme='dark'] .date {\n  color: #91b9f1;\n}\nhtml[data-theme='dark'] .item-title {\n  color: #e9f1fc;\n}\nhtml[data-theme='dark'] .item-meta,\nhtml[data-theme='dark'] .item-extra {\n  color: #bac7d8;\n}\nhtml[data-theme='dark'] .item-tag {\n  color: #c0cee0;\n  background: #263850;\n}\nhtml[data-theme='dark'] .side-panel {\n  border-color: #2b3d55;\n  background: linear-gradient(155deg, #192a42, #142238);\n}\nhtml[data-theme='dark'] .plain-list li,\nhtml[data-theme='dark'] .language-line,\nhtml[data-theme='dark'] .software {\n  color: #c7d3e3;\n}\nhtml[data-theme='dark'] .panel-divider {\n  background: #2b3b52;\n}\nhtml[data-theme='dark'] .language-line span {\n  color: #9eafc6;\n}\nhtml[data-theme='dark'] .software span {\n  color: #d6e2f1;\n  border-color: #344861;\n  background: #1a2b43;\n}\nhtml[data-theme='dark'] .pix-head h3 {\n  color: #a8caff;\n}\nhtml[data-theme='dark'] .interests-list strong {\n  color: #e7effb;\n}\nhtml[data-theme='dark'] .github-card {\n  background: linear-gradient(110deg, #0b1729, #1a3b57);\n}\nhtml[data-theme='dark'] .footer {\n  color: #91a2b9;\n  border-top-color: #28384e;\n}\nhtml[data-theme='dark'] .theme-button {\n  color: #f7d987;\n  background: #1c2c43;\n  border-color: #3a4c64;\n}\nhtml[data-theme='dark'] .theme-button:hover,\nhtml[data-theme='dark'] .theme-button:focus-visible {\n  color: #fff0bd;\n  background: #263b58;\n}\n\n/* Espacement uniforme et fiable entre toutes les cartes latérales. */\n.side-column {\n  display: flex;\n  flex-direction: column;\n  gap: 15px;\n  align-content: start;\n}\n.side-column > .side-panel,\n.side-column > .github-card {\n  margin-bottom: 0;\n}\n\n.reveal {\n  opacity: 1;\n  transform: none;\n}\n.js .reveal {\n  opacity: 0;\n  transform: translateY(16px);\n  transition:\n    opacity var(--reveal-duration, 0.65s) ease,\n    transform var(--reveal-duration, 0.65s) cubic-bezier(0.2, 0.7, 0.2, 1);\n}\n.js .reveal.is-visible {\n  opacity: 1;\n  transform: none;\n}\n@keyframes card-arrive {\n  from {\n    opacity: 0;\n    transform: translateY(18px) scale(0.992);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0) scale(1);\n  }\n}\n/* Sous 1450px, il n'y a plus la place pour deux colonnes latérales de 250px sans trop\n   rétrécir la carte (environ 900px minimum) : les boutons passent au-dessus de la carte. */\n@media (max-width: 1450px) {\n  .cv-layout {\n    grid-template-columns: minmax(0, 1120px);\n    justify-content: center;\n    gap: 0;\n  }\n  .action-rail {\n    grid-column: 1;\n    grid-row: 1;\n  }\n  .resume {\n    grid-column: 1;\n    grid-row: 2;\n  }\n  .action-rail {\n    margin-left: 0;\n    position: static;\n    flex-direction: row;\n    justify-content: flex-end;\n    align-items: center;\n    width: auto;\n    min-height: 0;\n    margin-bottom: 12px;\n  }\n  .rail-button,\n  .rail-button:hover,\n  .rail-button:focus-visible {\n    width: 52px;\n    min-width: 52px;\n    height: 52px;\n    padding: 0;\n    flex-direction: row;\n    justify-content: center;\n    transform: none;\n  }\n  .rail-label {\n    display: none;\n  }\n}\n@media (max-width: 850px) {\n  body {\n    padding: 24px 14px;\n  }\n  .page {\n    width: min(1370px, 100%);\n  }\n  .hero {\n    grid-template-columns: 112px minmax(0, 1fr);\n    gap: 20px;\n    padding: 32px;\n  }\n  .hero--no-photo {\n    grid-template-columns: minmax(0, 1fr);\n  }\n  .portrait-wrap {\n    width: 112px;\n    height: 112px;\n    border-radius: 23px;\n  }\n  .portrait {\n    border-radius: 18px;\n  }\n  .contact-grid {\n    grid-column: 1 / -1;\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n  }\n  .hero-bottom {\n    grid-column: 1 / -1;\n    margin-top: -4px;\n  }\n  .content {\n    grid-template-columns: minmax(0, 1.3fr) minmax(250px, 0.9fr);\n    gap: 20px;\n    padding: 28px;\n  }\n  .availability {\n    margin-left: 28px;\n    margin-right: 28px;\n  }\n}\n@media (max-width: 700px) {\n  .cv-layout {\n    grid-template-columns: minmax(0, 1fr);\n    gap: 0;\n  }\n  .action-rail {\n    position: static;\n    flex-direction: row;\n    justify-content: flex-end;\n    align-items: center;\n    width: auto;\n    min-height: 0;\n    margin-bottom: 12px;\n  }\n  .rail-button,\n  .rail-button:hover,\n  .rail-button:focus-visible {\n    width: 46px;\n    min-width: 46px;\n    height: 46px;\n    padding: 0;\n    flex-direction: row;\n    justify-content: center;\n    transform: none;\n  }\n  .rail-label {\n    display: none;\n  }\n}\n@media (max-width: 650px) {\n  body {\n    padding: 12px 9px;\n  }\n  .action-rail {\n    margin-bottom: 9px;\n    gap: 8px;\n  }\n  .rail-button,\n  .rail-button:hover,\n  .rail-button:focus-visible {\n    width: 42px;\n    min-width: 42px;\n    height: 42px;\n  }\n  .resume {\n    border-radius: 22px;\n  }\n  .hero {\n    grid-template-columns: 82px minmax(0, 1fr);\n    gap: 16px;\n    padding: 25px 20px 22px;\n  }\n  .hero--no-photo {\n    grid-template-columns: minmax(0, 1fr);\n  }\n  .portrait-wrap {\n    width: 82px;\n    height: 82px;\n    padding: 4px;\n    border-radius: 18px;\n  }\n  .portrait {\n    border-radius: 14px;\n  }\n  h1 {\n    font-size: clamp(2.15rem, 10vw, 3.1rem);\n  }\n  .eyebrow {\n    font-size: 0.62rem;\n  }\n  .subtitle {\n    margin-top: 11px;\n    font-size: 0.83rem;\n  }\n  .contact-grid {\n    grid-template-columns: 1fr;\n    padding: 13px;\n  }\n  .contact-item {\n    font-size: 0.84rem;\n  }\n  .hero-bottom {\n    font-size: 0.8rem;\n    flex-wrap: wrap;\n  }\n  .availability {\n    margin: 18px 17px 0;\n    padding: 14px;\n    gap: 11px;\n  }\n  .availability p {\n    font-size: 0.91rem;\n  }\n  .content {\n    grid-template-columns: 1fr;\n    gap: 3px;\n    padding: 25px 19px 28px;\n  }\n  .side-column {\n    display: grid;\n    grid-template-columns: 1fr;\n  }\n  .timeline::before {\n    left: 81px;\n  }\n  .timeline-item {\n    grid-template-columns: 70px minmax(0, 1fr);\n    gap: 23px;\n  }\n  .timeline-item::before {\n    left: 77px;\n  }\n  .date {\n    font-size: 0.72rem;\n  }\n  .item-title {\n    font-size: 0.93rem;\n  }\n  .item-meta,\n  .item-extra {\n    font-size: 0.81rem;\n  }\n  .footer {\n    padding: 15px 20px;\n    font-size: 0.66rem;\n  }\n}\n\n/* Cartes de la colonne latérale : interaction et indication discrète. */\n.interactive-box {\n  position: relative;\n  cursor: pointer;\n  -webkit-tap-highlight-color: transparent;\n}\n.interactive-box:focus-visible {\n  outline: 3px solid #66d9bb;\n  outline-offset: 4px;\n}\n.side-panel.interactive-box {\n  padding-bottom: 42px;\n}\n\n.github-card.interactive-box {\n  position: relative;\n  cursor: pointer;\n  border: 0;\n  font: inherit;\n  text-align: left;\n}\n\n.side-panel.interactive-box:hover {\n  transform: translateY(-3px);\n}\n.interactive-box:active {\n  transform: translateY(-1px) scale(0.995);\n}\n\n/* Fenêtre de détail : ouverture en profondeur, arrière-plan flouté. */\n.detail-overlay {\n  position: fixed;\n  z-index: 2000;\n  inset: 0;\n  display: grid;\n  place-items: center;\n  padding: 24px;\n  background: rgba(8, 19, 35, 0.48);\n  backdrop-filter: blur(0);\n  -webkit-backdrop-filter: blur(0);\n  opacity: 0;\n  visibility: hidden;\n  pointer-events: none;\n  transition:\n    opacity 0.32s ease,\n    backdrop-filter 0.45s ease,\n    -webkit-backdrop-filter 0.45s ease,\n    visibility 0s linear 0.36s;\n}\n.detail-overlay.is-open {\n  opacity: 1;\n  visibility: visible;\n  pointer-events: auto;\n  backdrop-filter: blur(13px);\n  -webkit-backdrop-filter: blur(13px);\n  transition-delay: 0s;\n}\n.detail-dialog {\n  position: relative;\n  display: flex;\n  flex-direction: column;\n  width: min(820px, 100%);\n  max-height: min(88vh, 900px);\n  overflow: hidden;\n  border: 1px solid rgba(255, 255, 255, 0.65);\n  border-radius: 28px;\n  color: var(--ink);\n  background: var(--paper);\n  box-shadow:\n    0 38px 120px rgba(5, 17, 34, 0.34),\n    0 4px 16px rgba(5, 17, 34, 0.12);\n  opacity: 0;\n  transform: translateY(34px) scale(0.94) rotateX(4deg);\n  transform-origin: 50% 85%;\n  transition:\n    opacity 0.28s ease,\n    transform 0.55s cubic-bezier(0.18, 0.82, 0.2, 1);\n  will-change: transform, opacity;\n}\n.detail-overlay.is-open .detail-dialog {\n  opacity: 1;\n  transform: translateY(0) scale(1) rotateX(0);\n}\n.detail-dialog::before {\n  content: '';\n  position: absolute;\n  z-index: 0;\n  top: -130px;\n  right: -85px;\n  width: 290px;\n  height: 290px;\n  border-radius: 50%;\n  background: radial-gradient(circle, rgba(34, 201, 154, 0.18), rgba(37, 99, 235, 0.04) 68%, transparent 70%);\n  pointer-events: none;\n}\n.detail-header {\n  position: relative;\n  z-index: 1;\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 22px;\n  padding: 29px 32px 23px;\n  border-bottom: 1px solid rgba(128, 151, 179, 0.17);\n  background: linear-gradient(115deg, rgba(237, 245, 255, 0.92), rgba(232, 251, 245, 0.72));\n}\n.detail-heading-copy {\n  min-width: 0;\n}\n.detail-kicker {\n  display: block;\n  margin-bottom: 7px;\n  color: #14816f;\n  font-size: 0.68rem;\n  font-weight: 850;\n  letter-spacing: 0.17em;\n  text-transform: uppercase;\n}\n.detail-title {\n  margin: 0;\n  color: #173a75;\n  font-size: clamp(1.55rem, 4vw, 2.15rem);\n  line-height: 1.08;\n  letter-spacing: -0.045em;\n  font-weight: 850;\n}\n.detail-subtitle {\n  margin: 9px 0 0;\n  color: #5c6e84;\n  font-size: 0.92rem;\n  line-height: 1.5;\n}\n.detail-close {\n  display: grid;\n  flex: 0 0 42px;\n  width: 42px;\n  height: 42px;\n  place-items: center;\n  border: 1px solid rgba(45, 75, 111, 0.12);\n  border-radius: 13px;\n  color: #29486d;\n  background: rgba(255, 255, 255, 0.72);\n  cursor: pointer;\n  transition:\n    transform 0.22s ease,\n    background 0.22s ease,\n    color 0.22s ease;\n}\n.detail-close:hover {\n  transform: rotate(90deg);\n  color: #087e68;\n  background: white;\n}\n.detail-close svg {\n  width: 19px;\n  height: 19px;\n}\n.detail-body {\n  position: relative;\n  z-index: 1;\n  overflow: auto;\n  overscroll-behavior: contain;\n  padding: 27px 32px 31px;\n}\n.detail-footer {\n  position: relative;\n  z-index: 1;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 14px;\n  padding: 15px 32px;\n  border-top: 1px solid rgba(128, 151, 179, 0.17);\n  color: #77869a;\n  background: rgba(246, 249, 252, 0.84);\n  font-size: 0.74rem;\n}\n.detail-back {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  padding: 9px 14px;\n  border: 1px solid #dbe6f1;\n  border-radius: 11px;\n  color: #244669;\n  background: white;\n  font: inherit;\n  font-size: 0.8rem;\n  font-weight: 760;\n  cursor: pointer;\n  transition:\n    transform 0.2s ease,\n    background 0.2s ease;\n}\n.detail-back:hover {\n  transform: translateY(-1px);\n  background: #f1f7ff;\n}\n.detail-back svg {\n  width: 15px;\n  height: 15px;\n}\n\n.detail-profile-strip {\n  display: flex;\n  align-items: center;\n  gap: 15px;\n  margin-bottom: 23px;\n  padding: 17px 19px;\n  border: 1px solid #e2eaf3;\n  border-radius: 17px;\n  background: linear-gradient(110deg, #f8fbff, #f1fbf8);\n}\n.detail-profile-mark {\n  display: grid;\n  flex: 0 0 48px;\n  width: 48px;\n  height: 48px;\n  place-items: center;\n  border-radius: 15px;\n  color: white;\n  background: #172c4b;\n}\n.detail-profile-mark svg {\n  width: 29px;\n  height: 29px;\n  fill: currentColor;\n}\n.detail-profile-name {\n  flex: 1;\n  min-width: 0;\n}\n.detail-profile-name strong {\n  display: block;\n  color: #1b2f4d;\n  font-size: 1rem;\n}\n.detail-profile-name span {\n  color: #728299;\n  font-size: 0.78rem;\n}\n.detail-external-link {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 7px;\n  padding: 9px 12px;\n  border-radius: 10px;\n  color: white;\n  background: #1b4e86;\n  font-size: 0.77rem;\n  font-weight: 800;\n  text-decoration: none;\n  transition:\n    transform 0.2s ease,\n    filter 0.2s ease;\n}\n.detail-external-link:hover {\n  transform: translateY(-2px);\n  filter: brightness(1.08);\n}\n.detail-external-link svg {\n  width: 14px;\n  height: 14px;\n}\n.detail-section-label {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  margin: 0 0 13px;\n  color: #24466e;\n  font-size: 0.75rem;\n  font-weight: 850;\n  letter-spacing: 0.12em;\n  text-transform: uppercase;\n}\n.detail-section-label::after {\n  content: '';\n  flex: 1;\n  height: 1px;\n  background: linear-gradient(90deg, #d8e5f2, transparent);\n}\n.detail-projects {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 14px;\n}\n.detail-project {\n  display: flex;\n  flex-direction: column;\n  min-width: 0;\n  padding: 19px;\n  border: 1px solid #e3ebf4;\n  border-radius: 18px;\n  background: linear-gradient(150deg, #fff, #f8fbfe);\n  transition:\n    transform 0.24s ease,\n    box-shadow 0.24s ease,\n    border-color 0.24s ease;\n}\n.detail-project:hover {\n  transform: translateY(-3px);\n  border-color: #cfe2ed;\n  box-shadow: 0 13px 28px rgba(34, 73, 111, 0.09);\n}\n.project-top {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  margin-bottom: 12px;\n}\n.project-mark {\n  display: grid;\n  flex: 0 0 43px;\n  width: 43px;\n  height: 43px;\n  place-items: center;\n  border-radius: 13px;\n  color: white;\n  background: linear-gradient(140deg, #1c6d9c, #174175);\n}\n.project-mark svg {\n  width: 24px;\n  height: 24px;\n}\n.project-mark--undercover {\n  background: linear-gradient(140deg, #765bd2, #314e9b);\n}\n.project-kind {\n  display: block;\n  margin-bottom: 2px;\n  color: #8291a4;\n  font-size: 0.62rem;\n  font-weight: 850;\n  letter-spacing: 0.12em;\n  text-transform: uppercase;\n}\n.project-title {\n  margin: 0;\n  color: #1d3454;\n  font-size: 1.02rem;\n  font-weight: 850;\n}\n.detail-project p {\n  margin: 0 0 14px;\n  color: #57677d;\n  font-size: 0.82rem;\n  line-height: 1.65;\n}\n.project-tags {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 6px;\n  margin-top: auto;\n  padding-top: 2px;\n}\n.project-tags span {\n  padding: 4px 7px;\n  border: 1px solid #e1eaf3;\n  border-radius: 7px;\n  color: #5d7089;\n  background: #f2f7fc;\n  font-size: 0.64rem;\n  font-weight: 750;\n}\n.project-link {\n  display: inline-flex;\n  align-items: center;\n  gap: 7px;\n  margin-top: 14px;\n  color: #176b83;\n  font-size: 0.78rem;\n  font-weight: 850;\n  text-decoration: none;\n}\n.project-link:hover {\n  text-decoration: underline;\n}\n.project-link svg {\n  width: 14px;\n  height: 14px;\n}\n.detail-note {\n  margin: 15px 0 0;\n  color: #8290a2;\n  font-size: 0.73rem;\n  line-height: 1.55;\n}\n\n.software-grid {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: 13px;\n}\n.software-tile {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  min-width: 0;\n  padding: 14px;\n  border: 1px solid #e3ebf3;\n  border-radius: 16px;\n  background: linear-gradient(145deg, #fff, #f8fbfd);\n  transition:\n    transform 0.23s ease,\n    box-shadow 0.23s ease;\n}\n.software-tile:hover {\n  transform: translateY(-3px);\n  box-shadow: 0 10px 24px rgba(32, 70, 105, 0.08);\n}\n.software-logo {\n  display: grid;\n  flex: 0 0 49px;\n  width: 49px;\n  height: 49px;\n  place-items: center;\n  border-radius: 13px;\n  background: white;\n  box-shadow: 0 4px 12px rgba(20, 45, 75, 0.08);\n}\n.software-logo svg {\n  display: block;\n  width: 42px;\n  height: 42px;\n}\n.software-copy {\n  min-width: 0;\n}\n.software-copy strong {\n  display: block;\n  color: #203b5c;\n  font-size: 0.84rem;\n  line-height: 1.25;\n}\n.software-copy span {\n  display: block;\n  margin-top: 4px;\n  color: #8492a5;\n  font-size: 0.69rem;\n  line-height: 1.35;\n}\n.software-footnote {\n  margin: 17px 0 0;\n  padding: 13px 15px;\n  border-left: 3px solid #27bd96;\n  border-radius: 0 10px 10px 0;\n  color: #61728a;\n  background: #f0faf6;\n  font-size: 0.77rem;\n  line-height: 1.55;\n}\n\n.skills-detail-grid {\n  display: grid;\n  grid-template-columns: 1.15fr 0.85fr;\n  gap: 15px;\n}\n.detail-info-panel {\n  padding: 19px;\n  border: 1px solid #e3ebf3;\n  border-radius: 17px;\n  background: linear-gradient(150deg, #fff, #f8fbfe);\n}\n.detail-info-panel h3 {\n  display: flex;\n  align-items: center;\n  gap: 9px;\n  margin: 0 0 14px;\n  color: #24466e;\n  font-size: 0.9rem;\n}\n.detail-info-panel h3 svg {\n  width: 18px;\n  height: 18px;\n  color: #159879;\n}\n.skill-chip-list {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 8px;\n}\n.skill-chip {\n  padding: 7px 10px;\n  border: 1px solid #d9eee7;\n  border-radius: 9px;\n  color: #226b5c;\n  background: #effaf6;\n  font-size: 0.76rem;\n  font-weight: 760;\n}\n.language-detail {\n  display: grid;\n  gap: 11px;\n}\n.language-detail-item {\n  padding: 12px;\n  border: 1px solid #e4ecf4;\n  border-radius: 12px;\n  background: #fff;\n}\n.language-detail-item strong {\n  display: block;\n  color: #203b5c;\n  font-size: 0.83rem;\n}\n.language-detail-item span {\n  display: block;\n  margin-top: 4px;\n  color: #718198;\n  font-size: 0.74rem;\n}\n.detail-context {\n  margin: 15px 0 0;\n  color: #75859a;\n  font-size: 0.76rem;\n  line-height: 1.6;\n}\n\n.interest-detail-grid {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 13px;\n}\n.interest-detail-card {\n  padding: 18px;\n  border: 1px solid #e3ebf3;\n  border-radius: 17px;\n  background: linear-gradient(150deg, #fff, #f8fbfe);\n}\n.interest-detail-card--wide {\n  grid-column: 1 / -1;\n}\n.interest-icon {\n  display: grid;\n  width: 39px;\n  height: 39px;\n  place-items: center;\n  margin-bottom: 12px;\n  border-radius: 12px;\n  color: #176d80;\n  background: #e9f7fb;\n}\n.interest-icon svg {\n  width: 21px;\n  height: 21px;\n}\n.interest-detail-card h3 {\n  margin: 0 0 7px;\n  color: #203b5c;\n  font-size: 0.9rem;\n}\n.interest-detail-card p {\n  margin: 0;\n  color: #66778d;\n  font-size: 0.78rem;\n  line-height: 1.6;\n}\n.interest-pills {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 7px;\n  margin-top: 12px;\n}\n.interest-pills span {\n  padding: 6px 9px;\n  border-radius: 8px;\n  color: #226b5c;\n  background: #effaf6;\n  font-size: 0.73rem;\n  font-weight: 760;\n}\n.interest-timeline {\n  display: grid;\n  gap: 7px;\n  margin: 12px 0 0;\n  padding: 0;\n  list-style: none;\n}\n.interest-timeline li {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: baseline;\n  gap: 2px 12px;\n  padding: 8px 11px;\n  border-radius: 10px;\n  background: #f2f7fb;\n  font-size: 0.78rem;\n}\n.interest-years {\n  flex: 0 0 auto;\n  min-width: 82px;\n  color: #176d80;\n  font-size: 0.72rem;\n  font-weight: 800;\n  font-variant-numeric: tabular-nums;\n  white-space: nowrap;\n}\n.interest-timeline strong {\n  color: #203b5c;\n  font-weight: 800;\n}\n.interest-detail-card p strong {\n  color: #203b5c;\n}\n.volunteer-list {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 12px;\n  margin-top: 13px;\n}\n.volunteer-item {\n  padding: 13px 14px;\n  border: 1px solid #e3ebf3;\n  border-radius: 13px;\n  background: #fff;\n}\n.volunteer-head {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  justify-content: space-between;\n  gap: 5px 10px;\n  margin-bottom: 6px;\n}\n.volunteer-head strong {\n  color: #203b5c;\n  font-size: 0.84rem;\n}\n.volunteer-badge {\n  padding: 3px 8px;\n  border-radius: 999px;\n  color: #226b5c;\n  background: #effaf6;\n  font-size: 0.66rem;\n  font-weight: 800;\n  white-space: nowrap;\n}\n.volunteer-item .interest-pills {\n  gap: 6px;\n  margin-top: 10px;\n}\n.volunteer-item .interest-pills span {\n  padding: 4px 8px;\n  font-size: 0.68rem;\n}\n.pix-detail-score {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  margin-bottom: 15px;\n  padding: 9px 13px;\n  border: 1px solid #f1e2b5;\n  border-radius: 11px;\n  color: #8b5b06;\n  background: #fff8e7;\n  font-weight: 850;\n}\n.pix-detail-image {\n  display: block;\n  width: min(100%, 620px);\n  max-height: 420px;\n  margin: 0 auto;\n  object-fit: contain;\n  border: 1px solid #e5ecf3;\n  border-radius: 13px;\n  background: white;\n}\n\nhtml[data-theme='dark'] .detail-dialog {\n  border-color: #344861;\n  background: #142238;\n  color: #e8eef8;\n}\nhtml[data-theme='dark'] .detail-header {\n  border-bottom-color: #2b3b52;\n  background: linear-gradient(115deg, #1b304c, #173b3b);\n}\nhtml[data-theme='dark'] .detail-kicker {\n  color: #7fe0c4;\n}\nhtml[data-theme='dark'] .detail-title {\n  color: #d8e8ff;\n}\nhtml[data-theme='dark'] .detail-subtitle,\nhtml[data-theme='dark'] .detail-project p,\nhtml[data-theme='dark'] .detail-context,\nhtml[data-theme='dark'] .detail-note {\n  color: #a9b9ce;\n}\nhtml[data-theme='dark'] .detail-close {\n  color: #d9e7f8;\n  border-color: #3a506b;\n  background: #1b3049;\n}\nhtml[data-theme='dark'] .detail-close:hover {\n  color: #a2f0d6;\n  background: #263d58;\n}\nhtml[data-theme='dark'] .detail-footer {\n  color: #9aabc1;\n  border-top-color: #2b3b52;\n  background: #101d30;\n}\nhtml[data-theme='dark'] .detail-back {\n  color: #d8e8fc;\n  border-color: #3a506b;\n  background: #1c2f49;\n}\nhtml[data-theme='dark'] .detail-back:hover {\n  background: #263d58;\n}\nhtml[data-theme='dark'] .detail-profile-strip,\nhtml[data-theme='dark'] .detail-project,\nhtml[data-theme='dark'] .software-tile,\nhtml[data-theme='dark'] .detail-info-panel,\nhtml[data-theme='dark'] .language-detail-item,\nhtml[data-theme='dark'] .interest-detail-card {\n  border-color: #344861;\n  background: linear-gradient(150deg, #192d47, #15243a);\n}\nhtml[data-theme='dark'] .detail-profile-name strong,\nhtml[data-theme='dark'] .project-title,\nhtml[data-theme='dark'] .software-copy strong,\nhtml[data-theme='dark'] .detail-info-panel h3,\nhtml[data-theme='dark'] .language-detail-item strong,\nhtml[data-theme='dark'] .interest-detail-card h3 {\n  color: #e3edfb;\n}\nhtml[data-theme='dark'] .detail-profile-name span,\nhtml[data-theme='dark'] .project-kind,\nhtml[data-theme='dark'] .software-copy span,\nhtml[data-theme='dark'] .language-detail-item span {\n  color: #9aabc1;\n}\nhtml[data-theme='dark'] .project-tags span {\n  color: #b9cae0;\n  border-color: #344861;\n  background: #20334d;\n}\nhtml[data-theme='dark'] .skill-chip {\n  color: #9ce5d0;\n  border-color: #315b54;\n  background: #1a3b3a;\n}\nhtml[data-theme='dark'] .software-footnote {\n  color: #b2c9c3;\n  border-left-color: #36c49d;\n  background: #183833;\n}\nhtml[data-theme='dark'] .interest-icon {\n  color: #91dce8;\n  background: #1b3c50;\n}\nhtml[data-theme='dark'] .interest-detail-card p {\n  color: #a9b9ce;\n}\nhtml[data-theme='dark'] .interest-pills span {\n  color: #9ce5d0;\n  background: #1a3b3a;\n}\nhtml[data-theme='dark'] .interest-timeline li {\n  background: #1d3049;\n}\nhtml[data-theme='dark'] .interest-years {\n  color: #91dce8;\n}\nhtml[data-theme='dark'] .interest-timeline strong,\nhtml[data-theme='dark'] .interest-detail-card p strong,\nhtml[data-theme='dark'] .volunteer-head strong {\n  color: #e3edfb;\n}\nhtml[data-theme='dark'] .volunteer-item {\n  border-color: #344861;\n  background: #1a2b43;\n}\nhtml[data-theme='dark'] .volunteer-badge {\n  color: #9ce5d0;\n  background: #1a3b3a;\n}\nhtml[data-theme='dark'] .pix-detail-image {\n  border-color: #344861;\n  background: #fff;\n}\n\n@media (max-width: 720px) {\n  .detail-overlay {\n    padding: 12px;\n  }\n  .detail-dialog {\n    max-height: 92vh;\n    border-radius: 22px;\n  }\n  .detail-header {\n    padding: 23px 21px 18px;\n  }\n  .detail-body {\n    padding: 21px;\n  }\n  .detail-footer {\n    padding: 13px 21px;\n  }\n  .detail-projects {\n    grid-template-columns: 1fr;\n  }\n  .software-grid {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n  }\n  .skills-detail-grid {\n    grid-template-columns: 1fr;\n  }\n  .volunteer-list {\n    grid-template-columns: 1fr;\n  }\n}\n@media (max-width: 480px) {\n  .detail-overlay {\n    padding: 7px;\n  }\n  .detail-dialog {\n    max-height: 96vh;\n    border-radius: 19px;\n  }\n  .detail-header {\n    padding: 19px 16px 16px;\n    gap: 12px;\n  }\n  .detail-body {\n    padding: 16px;\n  }\n  .detail-footer {\n    padding: 12px 16px;\n  }\n  .detail-profile-strip {\n    align-items: flex-start;\n    flex-wrap: wrap;\n    padding: 14px;\n  }\n  .detail-profile-name {\n    flex: 1 1 calc(100% - 70px);\n  }\n  .detail-profile-strip .detail-external-link {\n    margin-left: 63px;\n  }\n  .software-grid {\n    grid-template-columns: 1fr;\n  }\n  .interest-detail-grid {\n    grid-template-columns: 1fr;\n  }\n  .interest-detail-card--wide {\n    grid-column: auto;\n  }\n  .detail-footer > span {\n    font-size: 0.66rem;\n  }\n  .detail-back {\n    padding: 8px 10px;\n  }\n}\n@media (prefers-reduced-motion: reduce) {\n  .detail-overlay,\n  .detail-dialog {\n    transition-duration: 0.01ms !important;\n  }\n}\n@media print {\n  .detail-overlay {\n    display: none !important;\n  }\n  .side-panel.interactive-box {\n    padding-bottom: 13px;\n  }\n}\n\n@media (prefers-reduced-motion: reduce) {\n  *,\n  *::before,\n  *::after {\n    scroll-behavior: auto !important;\n    animation-duration: 0.01ms !important;\n    animation-iteration-count: 1 !important;\n    transition-duration: 0.01ms !important;\n  }\n  .js .reveal {\n    opacity: 1;\n    transform: none;\n  }\n}\n@media print {\n  @page {\n    size: A4;\n    margin: 8mm;\n  }\n  body {\n    padding: 0;\n    background: #fff;\n    color: #17243a;\n  }\n  html[data-theme='dark'] body {\n    --ink: #17243a;\n    --muted: #59677b;\n    --paper: #fff;\n    --blue-deep: #173a75;\n    color: #17243a;\n    background: #fff;\n  }\n  .page {\n    width: 100%;\n  }\n  .cv-layout {\n    display: block;\n  }\n  .action-rail {\n    display: none !important;\n  }\n  .resume {\n    border: 0;\n    border-radius: 0;\n    box-shadow: none;\n    transform: none !important;\n  }\n  .hero {\n    grid-template-columns: 100px minmax(0, 1fr) minmax(205px, 0.76fr);\n    gap: 18px;\n    padding: 24px 26px 21px;\n    -webkit-print-color-adjust: exact;\n    print-color-adjust: exact;\n  }\n  .hero--no-photo {\n    grid-template-columns: minmax(0, 1fr) minmax(205px, 0.76fr);\n  }\n  .portrait-wrap {\n    width: 100px;\n    height: 100px;\n    border-radius: 20px;\n  }\n  .portrait {\n    border-radius: 15px;\n  }\n  h1 {\n    font-size: 42px;\n  }\n  .subtitle {\n    margin-top: 9px;\n    font-size: 12px;\n  }\n  .eyebrow {\n    font-size: 9px;\n  }\n  .contact-grid {\n    gap: 5px;\n    padding: 11px;\n    border-radius: 13px;\n  }\n  .contact-item {\n    gap: 7px;\n    font-size: 10px;\n  }\n  .contact-icon {\n    width: 23px;\n    height: 23px;\n    flex-basis: 23px;\n    border-radius: 7px;\n  }\n  .contact-icon svg {\n    width: 13px;\n    height: 13px;\n  }\n  .copy-feedback,\n  .location-arrow {\n    display: none !important;\n  }\n  .hero-bottom {\n    font-size: 10px;\n  }\n  .availability {\n    margin: 17px 26px 0;\n    padding: 10px 13px;\n    gap: 10px;\n    -webkit-print-color-adjust: exact;\n    print-color-adjust: exact;\n  }\n  .availability-icon {\n    width: 30px;\n    height: 30px;\n    flex-basis: 30px;\n  }\n  .availability-icon svg {\n    width: 16px;\n    height: 16px;\n  }\n  .availability-label {\n    font-size: 8px;\n  }\n  .availability p {\n    font-size: 11px;\n  }\n  .content {\n    grid-template-columns: minmax(0, 1.62fr) minmax(220px, 0.9fr);\n    gap: 20px;\n    padding: 19px 26px 22px;\n  }\n  .section {\n    margin-bottom: 17px;\n  }\n  .section-heading {\n    gap: 8px;\n    margin-bottom: 9px;\n    font-size: 10px;\n  }\n  .timeline {\n    gap: 7px;\n  }\n  .timeline::before {\n    left: 80px;\n    top: 9px;\n    bottom: 9px;\n  }\n  .timeline-item {\n    grid-template-columns: 69px minmax(0, 1fr);\n    gap: 22px;\n  }\n  .timeline-item::before {\n    left: 76px;\n    top: 6px;\n    width: 7px;\n    height: 7px;\n  }\n  .date {\n    font-size: 9px;\n  }\n  .item-title {\n    font-size: 11px;\n  }\n  .item-meta,\n  .item-extra {\n    font-size: 9px;\n  }\n  .item-extra {\n    margin-top: 5px;\n  }\n  .side-panel {\n    margin-bottom: 9px;\n    padding: 13px;\n    -webkit-print-color-adjust: exact;\n    print-color-adjust: exact;\n  }\n  .side-panel .section-heading {\n    margin-bottom: 9px;\n    font-size: 9px;\n  }\n  .plain-list {\n    gap: 6px;\n  }\n  .plain-list li,\n  .language-line,\n  .software {\n    font-size: 9px;\n  }\n  .panel-divider {\n    margin: 10px 0;\n  }\n  .language-line {\n    margin: 6px 0;\n  }\n  .software span {\n    margin: 2px;\n    padding: 3px 6px;\n  }\n  .github-card {\n    margin-bottom: 9px;\n    padding: 10px 12px;\n    -webkit-print-color-adjust: exact;\n    print-color-adjust: exact;\n  }\n  .github-label small {\n    font-size: 7px;\n  }\n  .github-label strong {\n    font-size: 10px;\n  }\n  .github-icon {\n    width: 29px;\n    height: 29px;\n    flex-basis: 29px;\n  }\n  .github-icon svg {\n    width: 19px;\n    height: 19px;\n  }\n  .side-column {\n    gap: 9px;\n  }\n  .side-column > * {\n    margin-bottom: 0 !important;\n  }\n  .pix-head {\n    margin-bottom: 8px;\n  }\n  .pix-head h3 {\n    font-size: 9px;\n  }\n  .pix-score {\n    font-size: 8px;\n  }\n  .reveal,\n  .js .reveal {\n    opacity: 1 !important;\n    transform: none !important;\n  }\n  .footer {\n    display: none;\n  }\n  a {\n    text-decoration: none;\n  }\n}\n\n/* ------------------------------------------------------------------\n   Réglages d'animation (pilotés par les attributs data-* de <html>,\n   posés par le générateur selon les paramètres du CV).\n   ------------------------------------------------------------------ */\n.js .reveal[data-reveal='fade'] {\n  transform: none;\n}\n.js .reveal[data-reveal='zoom'] {\n  transform: scale(0.95);\n}\n.js .reveal[data-reveal='slide'] {\n  transform: translateX(-22px);\n}\n.js .reveal[data-reveal='none'] {\n  opacity: 1;\n  transform: none;\n  transition: none;\n}\n.js .reveal.is-visible[data-reveal] {\n  opacity: 1;\n  transform: none;\n}\n\nhtml[data-card-arrive='off'] .resume {\n  animation: none;\n}\n\nhtml[data-hover='off'] .rail-button:hover,\nhtml[data-hover='off'] .portrait-wrap:hover,\nhtml[data-hover='off'] .contact-item:hover,\nhtml[data-hover='off'] .location-link:hover .contact-icon,\nhtml[data-hover='off'] .side-panel:hover,\nhtml[data-hover='off'] .side-panel.interactive-box:hover,\nhtml[data-hover='off'] .github-card:hover,\nhtml[data-hover='off'] .detail-project:hover,\nhtml[data-hover='off'] .software-tile:hover,\nhtml[data-hover='off'] .detail-external-link:hover,\nhtml[data-hover='off'] .detail-back:hover,\nhtml[data-hover='off'] .detail-close:hover {\n  transform: none;\n}\nhtml[data-hover='off'] .portrait-wrap {\n  transform: none;\n}\n\nhtml[data-modal-anim='fade'] .detail-dialog,\nhtml[data-modal-anim='fade'] .detail-overlay.is-open .detail-dialog {\n  transform: none;\n}\nhtml[data-modal-anim='none'] .detail-overlay,\nhtml[data-modal-anim='none'] .detail-dialog {\n  transition: none;\n}\nhtml[data-modal-anim='none'] .detail-dialog {\n  transform: none;\n}\n\n/* Pied de page facultatif. */\n.footer-note {\n  margin: 0;\n}\n\n/* ------------------------------------------------------------------\n   Aperçu dans l'éditeur : mise en évidence des éléments sélectionnables.\n   ------------------------------------------------------------------ */\nhtml.cv-preview-select [data-cv-id] {\n  cursor: crosshair !important;\n}\nhtml.cv-preview-select [data-cv-id]:hover {\n  outline: 2px dashed #2f8cff;\n  outline-offset: 2px;\n}\nhtml.cv-preview [data-cv-id].cv-preview-focus {\n  outline: 3px solid #2f8cff;\n  outline-offset: 3px;\n  border-radius: 6px;\n}\n\n/* ------------------------------------------------------------------\n   Placements libres des blocs (générateur de CV).\n   ------------------------------------------------------------------ */\n.zone-top {\n  margin: 30px 38px 0;\n}\n.zone-top > .section:last-child,\n.zone-top > .side-panel:last-child {\n  margin-bottom: 0;\n}\n.main-column > .availability,\n.side-column > .availability {\n  margin: 0 0 22px;\n}\n.side-column > .availability {\n  margin: 0;\n}\n.side-column > .section {\n  margin: 0;\n}\na.github-card {\n  display: flex;\n  color: inherit;\n  text-decoration: none;\n}\n.panel-text {\n  margin: 0 0 10px;\n  color: var(--muted);\n  font-size: 0.86rem;\n  line-height: 1.6;\n}\n.panel-text:last-child {\n  margin-bottom: 0;\n}\n.detail-paragraph {\n  margin: 0 0 14px;\n  color: #5f6f84;\n  font-size: 0.82rem;\n  line-height: 1.65;\n}\n.detail-body > .interest-pills {\n  margin: 0 0 14px;\n}\n.detail-body > .plain-list {\n  margin: 0 0 14px;\n}\n.detail-body > .language-detail {\n  margin-bottom: 14px;\n}\n.detail-image-wrap + * {\n  margin-top: 14px;\n}\nhtml[data-theme='dark'] .panel-text {\n  color: #a9b9ce;\n}\nhtml[data-theme='dark'] .detail-paragraph {\n  color: #a9b9ce;\n}\n@media (max-width: 850px) {\n  .zone-top {\n    margin: 24px 28px 0;\n  }\n}\n@media (max-width: 650px) {\n  .zone-top {\n    margin: 18px 17px 0;\n  }\n}\n\n/* Aperçu de l'éditeur sans animation d'entrée (rendu instantané). */\nhtml.cv-instant .resume {\n  animation: none;\n}\nhtml.cv-instant .reveal {\n  opacity: 1 !important;\n  transform: none !important;\n  transition: none !important;\n}\n";
// src/shared/cv/template/cv-runtime.js?raw
var cv_runtime_default = "(() => {\n  const root = document.documentElement;\n  const settings = root.dataset;\n  root.classList.add('js');\n\n  // Textes fixes dans la langue du CV, intégrés par le générateur (anglais s'ils manquent).\n  const texts = {\n    copied: 'Copied!',\n    copiedToClipboard: 'Copied to the clipboard',\n    copyFailed: 'Copy failed',\n    copyUnavailable: 'Copy unavailable',\n    darkMode: 'Dark mode',\n    lightMode: 'Light mode',\n    switchToDark: 'Switch to dark mode',\n    switchToLight: 'Switch to light mode',\n  };\n  try {\n    Object.assign(texts, JSON.parse(document.getElementById('cv-texts')?.textContent || '{}'));\n  } catch {\n    // Les textes anglais restent en place.\n  }\n\n  // Restaure le thème choisi lors d'une visite précédente.\n  try {\n    const savedTheme = localStorage.getItem('cv-theme');\n    if (savedTheme === 'dark' || savedTheme === 'light') root.dataset.theme = savedTheme;\n  } catch {\n    // Le thème reste utilisable même si le stockage local est bloqué.\n  }\n\n  // Animations d'apparition des rubriques.\n  const revealItems = document.querySelectorAll('.reveal');\n  const revealStagger = Number(settings.revealStagger || 65);\n  if ('IntersectionObserver' in window && settings.reveal !== 'none') {\n    const observer = new IntersectionObserver(\n      (entries, currentObserver) => {\n        entries.forEach((entry) => {\n          if (entry.isIntersecting) {\n            entry.target.classList.add('is-visible');\n            currentObserver.unobserve(entry.target);\n          }\n        });\n      },\n      { threshold: 0.12, rootMargin: '0px 0px -24px 0px' },\n    );\n    revealItems.forEach((item, index) => {\n      item.style.transitionDelay = `${Math.min(index % 4, 3) * revealStagger}ms`;\n      observer.observe(item);\n    });\n  } else {\n    revealItems.forEach((item) => item.classList.add('is-visible'));\n  }\n\n  // Copie du téléphone et de l'adresse e-mail avec retour visuel.\n  async function copyToClipboard(value) {\n    if (navigator.clipboard && window.isSecureContext) {\n      await navigator.clipboard.writeText(value);\n      return;\n    }\n    const temporary = document.createElement('textarea');\n    temporary.value = value;\n    temporary.setAttribute('readonly', '');\n    temporary.style.position = 'fixed';\n    temporary.style.opacity = '0';\n    document.body.appendChild(temporary);\n    temporary.select();\n    const copied = document.execCommand('copy');\n    temporary.remove();\n    if (!copied) throw new Error(texts.copyUnavailable);\n  }\n\n  document.querySelectorAll('.copy-button').forEach((button) => {\n    const restingLabel = button.getAttribute('aria-label');\n    button.addEventListener('click', async () => {\n      const feedback = button.querySelector('.copy-feedback');\n      try {\n        await copyToClipboard(button.dataset.copy);\n        button.classList.remove('copy-error');\n        button.classList.add('is-copied');\n        feedback.textContent = texts.copied;\n        button.setAttribute('aria-label', texts.copiedToClipboard);\n      } catch {\n        button.classList.remove('is-copied');\n        button.classList.add('copy-error');\n        feedback.textContent = texts.copyFailed;\n      }\n      window.clearTimeout(button.feedbackTimer);\n      button.feedbackTimer = window.setTimeout(() => {\n        button.classList.remove('is-copied', 'copy-error');\n        feedback.textContent = texts.copied;\n        button.setAttribute('aria-label', restingLabel);\n      }, 1600);\n    });\n  });\n\n  // Bascule entre le mode jour et le mode nuit.\n  const themeButton = document.getElementById('toggle-theme');\n  if (themeButton) {\n    const moonIcon = themeButton.querySelector('.moon-icon');\n    const sunIcon = themeButton.querySelector('.sun-icon');\n    const setTheme = (theme, save = true) => {\n      const isDark = theme === 'dark';\n      root.dataset.theme = isDark ? 'dark' : 'light';\n      themeButton.setAttribute('aria-pressed', String(isDark));\n      themeButton.setAttribute('aria-label', isDark ? texts.switchToLight : texts.switchToDark);\n      themeButton.title = isDark ? texts.switchToLight : texts.switchToDark;\n      themeButton.querySelector('.rail-label').textContent = isDark ? texts.lightMode : texts.darkMode;\n      moonIcon.hidden = isDark;\n      sunIcon.hidden = !isDark;\n      if (save) {\n        try {\n          localStorage.setItem('cv-theme', isDark ? 'dark' : 'light');\n        } catch {\n          // Le choix ne sera simplement pas retenu à la prochaine visite.\n        }\n      }\n    };\n    setTheme(root.dataset.theme === 'dark' ? 'dark' : 'light', false);\n    window.cvSetTheme = setTheme;\n    themeButton.addEventListener('click', () => {\n      setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark');\n      // Dans l'aperçu de l'application, le bouton jour / nuit de la barre d'outils suit ce choix.\n      if (root.classList.contains('cv-preview')) {\n        window.parent.postMessage({ source: 'cv-preview', type: 'theme', theme: root.dataset.theme }, '*');\n      }\n    });\n  }\n\n  // Légère inclinaison 3D de la carte du CV selon la position de la souris.\n  // Réservée aux souris (pas au tactile) et désactivée si l'utilisateur réduit les animations.\n  const resumeCard = document.querySelector('.resume');\n  if (resumeCard && settings.tilt !== 'off') {\n    const tiltQuery = window.matchMedia(\n      '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)',\n    );\n    const TILT_MAX_X = Number(settings.tiltX || 1.6); // degrés : bascule haut / bas\n    const TILT_MAX_Y = Number(settings.tiltY || 2.2); // degrés : bascule gauche / droite\n    const tiltTarget = { x: 0, y: 0 };\n    const tiltCurrent = { x: 0, y: 0 };\n    let tiltPointer = null;\n    let tiltOriginY = 0;\n    let tiltFrame = null;\n    let tiltLastTime = 0;\n    let tiltReady = false; // attend la fin de l'animation d'arrivée de la carte\n\n    const clamp01 = (value) => Math.min(Math.max(value, 0), 1);\n\n    const updateTiltTarget = () => {\n      tiltTarget.x = tiltTarget.y = 0;\n      if (!tiltPointer || !tiltReady || !tiltQuery.matches || document.body.classList.contains('modal-open')) return;\n      if (root.classList.contains('cv-preview-select')) return;\n      const rect = resumeCard.getBoundingClientRect();\n      // La carte est plus haute que l'écran : le calcul porte sur sa partie visible,\n      // et elle pivote autour du centre de cette partie.\n      const top = Math.max(rect.top, 0);\n      const bottom = Math.min(rect.bottom, window.innerHeight);\n      if (bottom <= top) return;\n      const nx = clamp01((tiltPointer.x - rect.left) / rect.width) * 2 - 1;\n      const ny = clamp01((tiltPointer.y - top) / (bottom - top)) * 2 - 1;\n      tiltTarget.x = -ny * TILT_MAX_X;\n      tiltTarget.y = nx * TILT_MAX_Y;\n      tiltOriginY = (top + bottom) / 2 - rect.top;\n    };\n\n    const requestTilt = () => {\n      if (tiltFrame === null) tiltFrame = requestAnimationFrame(renderTilt);\n    };\n\n    function renderTilt(time) {\n      tiltFrame = null;\n      updateTiltTarget();\n      // Lissage indépendant de la fréquence de l'écran (60 Hz, 144 Hz…).\n      const elapsed = tiltLastTime ? Math.min(time - tiltLastTime, 64) : 16.7;\n      tiltLastTime = time;\n      const ease = 1 - Math.pow(0.88, elapsed / 16.7);\n      let settled = true;\n      for (const key of ['x', 'y']) {\n        tiltCurrent[key] += (tiltTarget[key] - tiltCurrent[key]) * ease;\n        if (Math.abs(tiltTarget[key] - tiltCurrent[key]) > 0.005) settled = false;\n        else tiltCurrent[key] = tiltTarget[key];\n      }\n\n      if (settled && !tiltTarget.x && !tiltTarget.y) {\n        // Au repos : plus aucune transformation, pour garder un texte parfaitement net.\n        resumeCard.style.transform = '';\n        resumeCard.style.transformOrigin = '';\n        resumeCard.style.willChange = '';\n        tiltLastTime = 0;\n        return;\n      }\n\n      resumeCard.style.willChange = 'transform';\n      resumeCard.style.transformOrigin = `50% ${tiltOriginY.toFixed(1)}px`;\n      resumeCard.style.transform = `perspective(1600px) rotateX(${tiltCurrent.x.toFixed(3)}deg) rotateY(${tiltCurrent.y.toFixed(3)}deg)`;\n\n      if (settled) tiltLastTime = 0;\n      else requestTilt();\n    }\n\n    resumeCard.addEventListener('pointermove', (event) => {\n      if (event.pointerType !== 'mouse') return;\n      tiltPointer = { x: event.clientX, y: event.clientY };\n      requestTilt();\n    });\n    resumeCard.addEventListener('pointerleave', () => {\n      tiltPointer = null;\n      requestTilt();\n    });\n    // Au défilement, la souris reste immobile mais la carte bouge sous elle.\n    window.addEventListener(\n      'scroll',\n      () => {\n        if (tiltPointer) requestTilt();\n      },\n      { passive: true },\n    );\n    tiltQuery.addEventListener('change', requestTilt);\n\n    const enableTilt = () => {\n      if (tiltReady) return;\n      tiltReady = true;\n      requestTilt();\n    };\n    resumeCard.addEventListener('animationend', (event) => {\n      if (event.target === resumeCard) enableTilt();\n    });\n    window.setTimeout(enableTilt, settings.cardArrive === 'off' ? 0 : 1000);\n  }\n\n  // Ouverture des fiches détaillées associées aux cartes.\n  const detailModal = document.getElementById('detail-modal');\n  if (detailModal) {\n    const detailDialog = detailModal.querySelector('.detail-dialog');\n    const detailBody = document.getElementById('detail-body');\n    const detailClose = document.getElementById('detail-close');\n    const detailBack = document.getElementById('detail-back');\n    const detailTitle = document.getElementById('detail-title');\n    const detailKicker = document.getElementById('detail-kicker');\n    const detailSubtitle = document.getElementById('detail-subtitle');\n    let activeDetailTrigger = null;\n    let modalCloseTimer = null;\n\n    const openDetail = (trigger) => {\n      const template = document.getElementById(`detail-${trigger.dataset.detail}`);\n      if (!template) return;\n      window.clearTimeout(modalCloseTimer);\n      activeDetailTrigger = trigger;\n      detailKicker.textContent = template.dataset.kicker || '';\n      detailKicker.hidden = !template.dataset.kicker;\n      detailTitle.textContent = template.dataset.title || '';\n      detailSubtitle.textContent = template.dataset.subtitle || '';\n      detailSubtitle.hidden = !template.dataset.subtitle;\n      detailBody.replaceChildren(template.content.cloneNode(true));\n      document\n        .querySelectorAll('[data-detail]')\n        .forEach((card) => card.setAttribute('aria-expanded', String(card === trigger)));\n      detailModal.setAttribute('aria-hidden', 'false');\n      detailModal.classList.add('is-open');\n      document.body.classList.add('modal-open');\n      window.setTimeout(() => detailClose.focus(), 80);\n    };\n\n    const closeDetail = () => {\n      if (!detailModal.classList.contains('is-open')) return;\n      detailModal.classList.remove('is-open');\n      detailModal.setAttribute('aria-hidden', 'true');\n      document.body.classList.remove('modal-open');\n      document.querySelectorAll('[data-detail]').forEach((card) => card.setAttribute('aria-expanded', 'false'));\n      const triggerToRestore = activeDetailTrigger;\n      activeDetailTrigger = null;\n      modalCloseTimer = window.setTimeout(() => {\n        detailBody.replaceChildren();\n        if (triggerToRestore && document.contains(triggerToRestore)) triggerToRestore.focus();\n      }, 360);\n    };\n\n    document.querySelectorAll('[data-detail]').forEach((card) => {\n      card.addEventListener('click', (event) => {\n        if (root.classList.contains('cv-preview-select')) return;\n        // Les éventuels contrôles placés dans une carte gardent leur propre comportement.\n        if (event.target.closest('a, button, input, select, textarea')) return;\n        openDetail(card);\n      });\n      card.addEventListener('keydown', (event) => {\n        if (event.key === 'Enter' || event.key === ' ') {\n          event.preventDefault();\n          openDetail(card);\n        }\n      });\n    });\n    detailClose.addEventListener('click', closeDetail);\n    detailBack.addEventListener('click', closeDetail);\n    detailModal.addEventListener('click', (event) => {\n      if (event.target === detailModal) closeDetail();\n    });\n    detailDialog.addEventListener('keydown', (event) => {\n      if (event.key === 'Escape') {\n        event.preventDefault();\n        closeDetail();\n        return;\n      }\n      if (event.key === 'Tab') {\n        const focusable = [\n          ...detailDialog.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex=\"-1\"])'),\n        ].filter((el) => !el.hasAttribute('hidden'));\n        if (!focusable.length) return;\n        const first = focusable[0];\n        const last = focusable[focusable.length - 1];\n        if (event.shiftKey && document.activeElement === first) {\n          event.preventDefault();\n          last.focus();\n        } else if (!event.shiftKey && document.activeElement === last) {\n          event.preventDefault();\n          first.focus();\n        }\n      }\n    });\n\n    // Aperçu de l'éditeur : ouverture d'une fiche détaillée à la demande.\n    window.cvOpenDetail = (key) => {\n      const trigger = document.querySelector(`[data-detail=\"${key}\"]`);\n      if (trigger) openDetail(trigger);\n    };\n  }\n\n  // Génère le PDF à partir de la page HTML et de ses styles @media print.\n  // Dans la fenêtre d'impression, choisir « Enregistrer au format PDF ».\n  const downloadButton = document.getElementById('download-pdf');\n  if (downloadButton) downloadButton.addEventListener('click', () => window.print());\n\n  // ------------------------------------------------------------------\n  // Mode aperçu (uniquement dans l'application) : conserve la position de\n  // défilement entre deux rendus et permet de sélectionner un élément.\n  // ------------------------------------------------------------------\n  if (root.classList.contains('cv-preview')) {\n    const post = (message) => window.parent.postMessage({ source: 'cv-preview', ...message }, '*');\n    const initialScroll = Number(settings.initialScroll || 0);\n    if (initialScroll) window.scrollTo(0, initialScroll);\n    let scrollTimer = null;\n    window.addEventListener(\n      'scroll',\n      () => {\n        window.clearTimeout(scrollTimer);\n        scrollTimer = window.setTimeout(() => post({ type: 'scroll', y: window.scrollY }), 60);\n      },\n      { passive: true },\n    );\n\n    const focusId = settings.focusId;\n    if (focusId) {\n      const target = document.querySelector(`[data-cv-id=\"${CSS.escape(focusId)}\"]`);\n      if (target) {\n        target.classList.add('cv-preview-focus');\n        if (settings.scrollToFocus === 'yes') target.scrollIntoView({ block: 'center' });\n      }\n    }\n\n    document.addEventListener(\n      'click',\n      (event) => {\n        if (!root.classList.contains('cv-preview-select')) return;\n        const target = event.target.closest('[data-cv-id]');\n        event.preventDefault();\n        event.stopPropagation();\n        if (target) post({ type: 'select', id: target.dataset.cvId });\n      },\n      true,\n    );\n\n    window.addEventListener('message', (event) => {\n      const data = event.data || {};\n      if (data.type === 'select-mode') root.classList.toggle('cv-preview-select', Boolean(data.enabled));\n      if (data.type === 'open-detail' && window.cvOpenDetail) window.cvOpenDetail(data.key);\n      if (data.type === 'theme') {\n        if (window.cvSetTheme) window.cvSetTheme(data.theme, false);\n        else root.dataset.theme = data.theme;\n      }\n    });\n    post({ type: 'ready' });\n  }\n})();\n";
// src/main/storage.js
/** CV d'exemple livré avec l'application, dans chaque langue de l'interface. */
var BUNDLED_BASES = {
	en: sample_cv_en_default,
	fr: sample_cv_default
};
var DEFAULT_SETTINGS = {
	language: null,
	autoUpdate: true,
	appTheme: "system",
	github: {
		repo: "",
		token: ""
	},
	sync: {
		mode: "off",
		folder: "",
		token: "",
		account: "",
		provider: "",
		login: "",
		gistRetired: false
	},
	window: {
		mode: "maximized",
		bounds: {
			x: 120,
			y: 80,
			width: 1400,
			height: 900
		}
	}
};
function appDataDir() {
	return app.getPath("userData");
}
/** Dossier de la base et des CV : AppData, ou le dossier synchronisé choisi. */
var dataRoot = null;
function dataDir() {
	return dataRoot || appDataDir();
}
/** Redirige la base et les CV vers un autre dossier (null : retour à AppData). */
function setDataRoot(dir) {
	dataRoot = dir || null;
}
function getAppDataDir() {
	return appDataDir();
}
var cvFile = (root, id) => path.join(root, "cvs", `${String(id).replace(/[^\w-]/g, "")}.json`);
var paths = {
	base: () => path.join(dataDir(), "base.json"),
	cvs: () => path.join(dataDir(), "cvs"),
	cv: (id) => cvFile(dataDir(), id),
	settings: () => path.join(appDataDir(), "settings.json"),
	syncState: () => path.join(appDataDir(), "sync-state.json")
};
function getDataDir() {
	return dataDir();
}
async function readJson(file, fallback) {
	try {
		return JSON.parse(await fs.readFile(file, "utf8"));
	} catch (error) {
		if (error.code === "ENOENT") return fallback;
		throw error;
	}
}
/** Écriture atomique : fichier temporaire puis renommage. */
async function writeJson(file, value) {
	await fs.mkdir(path.dirname(file), { recursive: true });
	const temporary = `${file}.${process.pid}.tmp`;
	await fs.writeFile(temporary, JSON.stringify(value, null, 2), "utf8");
	await fs.rename(temporary, file);
}
async function readBundledBase(lang = getLanguage()) {
	return structuredClone(BUNDLED_BASES[isLanguage(lang) ? lang : "en"]);
}
/**
* Au premier choix de langue, le CV d'exemple écrit avant ce choix est remplacé par celui de la
* langue choisie, tant qu'il n'a jamais été enregistré.
*/
async function matchSampleToLanguage(lang) {
	const base = await readJson(paths.base(), null);
	if (!base || base.savedAt || base.document?.lang === lang) return false;
	const sample = await readBundledBase(lang);
	await writeJson(paths.base(), sample);
	return true;
}
async function readBase() {
	const base = await readJson(paths.base(), null);
	if (base) return base;
	const seeded = await readBundledBase();
	await writeJson(paths.base(), seeded);
	return seeded;
}
async function writeBase(cv) {
	const current = await readJson(paths.base(), null);
	const next = {
		...cv,
		revision: (current?.revision || cv.revision || 0) + 1,
		savedAt: (/* @__PURE__ */ new Date()).toISOString()
	};
	await writeJson(paths.base(), next);
	return next;
}
async function listCvs() {
	await fs.mkdir(paths.cvs(), { recursive: true });
	const files = (await fs.readdir(paths.cvs())).filter((name) => name.endsWith(".json"));
	const cvs = [];
	for (const name of files) try {
		cvs.push(JSON.parse(await fs.readFile(path.join(paths.cvs(), name), "utf8")));
	} catch {}
	return cvs.sort((a, b) => String(b.updatedAt).localeCompare(String(a.updatedAt)));
}
async function writeCv(cv) {
	if (!cv?.id) throw new Error(t("storage.cvWithoutId"));
	const now = (/* @__PURE__ */ new Date()).toISOString();
	const previous = await readJson(paths.cv(cv.id), null);
	const contentKey = (value) => JSON.stringify([value?.snapshot ?? null, [...value?.hidden || []].sort()]);
	const contentChanged = !previous || contentKey(previous) !== contentKey(cv);
	const saved = {
		...cv,
		updatedAt: now,
		contentUpdatedAt: contentChanged ? now : previous.contentUpdatedAt || previous.updatedAt || now
	};
	await writeJson(paths.cv(cv.id), saved);
	return saved;
}
async function deleteCv(id) {
	await fs.rm(paths.cv(id), { force: true });
}
/**
* Langue de l'interface au démarrage (lecture synchrone, avant le journal). Une installation d'avant
* la 0.10.0 (settings.json sans clé `language`, ou des données déjà là) garde le français sans rien
* demander. Une nouvelle installation reçoit `language: null` : la fenêtre propose alors le choix, et
* le reproposera tant qu'il n'est pas fait. En attendant, la langue du système est utilisée.
* @param {string[]} systemTags  langues préférées du système (« fr-FR », « en-US »…)
* @returns {string | null} la langue enregistrée, ou null si elle reste à choisir
*/
function initLanguage(systemTags) {
	const file = paths.settings();
	let stored;
	try {
		stored = JSON.parse(fsSync.readFileSync(file, "utf8"));
	} catch {
		stored = null;
	}
	const hasData = fsSync.existsSync(path.join(appDataDir(), "base.json")) || fsSync.existsSync(path.join(appDataDir(), "cvs"));
	const { language: saved, write } = savedLanguage(stored, hasData);
	if (write) try {
		fsSync.mkdirSync(path.dirname(file), { recursive: true });
		fsSync.writeFileSync(file, JSON.stringify({
			...stored || {},
			language: saved
		}, null, 2), "utf8");
	} catch {}
	setLanguage(saved || languageFromTags(systemTags));
	return saved;
}
async function readSettings() {
	const stored = await readJson(paths.settings(), {});
	return {
		...DEFAULT_SETTINGS,
		...stored,
		github: {
			...DEFAULT_SETTINGS.github,
			...stored.github || {},
			repo: renamedAppRepo(stored.github?.repo || "")
		},
		sync: {
			...DEFAULT_SETTINGS.sync,
			...stored.sync || {}
		},
		window: {
			...DEFAULT_SETTINGS.window,
			...stored.window || {},
			bounds: {
				...DEFAULT_SETTINGS.window.bounds,
				...stored.window?.bounds || {}
			}
		}
	};
}
async function writeSettings(partial) {
	const current = await readSettings();
	const next = {
		...current,
		...partial,
		github: {
			...current.github,
			...partial.github || {}
		},
		sync: {
			...current.sync,
			...partial.sync || {}
		},
		window: {
			...current.window,
			...partial.window || {},
			bounds: {
				...current.window.bounds,
				...partial.window?.bounds || {}
			}
		}
	};
	await writeJson(paths.settings(), next);
	return next;
}
/**
* Tous les éléments synchronisés, par clé : « base » et « cv:<id> ».
* `pristine` : la base est encore celle livrée avec l'application (jamais enregistrée).
*/
async function readSyncItems() {
	const items = { base: await readBase() };
	for (const cv of await listCvs()) items[`cv:${cv.id}`] = cv;
	return {
		items,
		pristine: items.base.savedAt ? [] : ["base"]
	};
}
/** Écrit (ou supprime, si `value` est null) un élément tel quel, sans changer ses dates. */
async function writeSyncItem(key, value) {
	if (key === "base") {
		if (value) await writeJson(paths.base(), value);
		return;
	}
	const id = key.slice(3);
	if (value) await writeJson(paths.cv(id), value);
	else await deleteCv(id);
}
async function readSyncState() {
	return readJson(paths.syncState(), null);
}
async function writeSyncState(value) {
	if (value) await writeJson(paths.syncState(), value);
	else await fs.rm(paths.syncState(), { force: true });
}
/** Le dossier contient-il déjà des données de CV Studio ? */
async function hasDataIn(dir) {
	try {
		await fs.access(path.join(dir, "base.json"));
		return true;
	} catch {
		return false;
	}
}
/** Copie la base et les CV d'un dossier de données vers un autre (les fichiers présents sont remplacés). */
async function copyData(fromDir, toDir) {
	await fs.mkdir(path.join(toDir, "cvs"), { recursive: true });
	const base = await readJson(path.join(fromDir, "base.json"), null);
	if (base) await writeJson(path.join(toDir, "base.json"), base);
	let names = [];
	try {
		names = (await fs.readdir(path.join(fromDir, "cvs"))).filter((name) => name.endsWith(".json"));
	} catch {}
	for (const name of names) {
		const cv = await readJson(path.join(fromDir, "cvs", name), null);
		if (cv?.id) await writeJson(cvFile(toDir, cv.id), cv);
	}
}
async function readTemplate() {
	return {
		css: cv_default,
		runtime: cv_runtime_default
	};
}
// src/main/exporter.js
function safeFileName(name, extension) {
	return `${String(name || "CV").replace(/[<>:"/\\|?*\u0000-\u001f]/g, "").trim() || "CV"}.${extension}`;
}
async function writeTempHtml(html, name = "apercu") {
	const dir = path.join(app.getPath("temp"), "cv-studio");
	await fs.mkdir(dir, { recursive: true });
	const file = path.join(dir, safeFileName(`${name}-${Date.now()}`, "html"));
	await fs.writeFile(file, html, "utf8");
	return file;
}
async function exportHtml(parent, { html, name }) {
	const { canceled, filePath } = await dialog.showSaveDialog(parent, {
		title: t("export.htmlTitle"),
		defaultPath: path.join(app.getPath("documents"), safeFileName(name, "html")),
		filters: [{
			name: t("export.webPage"),
			extensions: ["html"]
		}]
	});
	if (canceled || !filePath) return { canceled: true };
	await fs.writeFile(filePath, html, "utf8");
	return {
		canceled: false,
		filePath
	};
}
async function exportPdf(parent, { html, name }) {
	const { canceled, filePath } = await dialog.showSaveDialog(parent, {
		title: t("export.pdfTitle"),
		defaultPath: path.join(app.getPath("documents"), safeFileName(name, "pdf")),
		filters: [{
			name: t("export.pdfDocument"),
			extensions: ["pdf"]
		}]
	});
	if (canceled || !filePath) return { canceled: true };
	await fs.writeFile(filePath, await renderPdfBuffer(html));
	return {
		canceled: false,
		filePath
	};
}
/** Produit le PDF d'une page HTML de CV avec le moteur d'impression de Chromium. */
async function renderPdfBuffer(html) {
	const source = await writeTempHtml(html, "export");
	const printer = new BrowserWindow({
		show: false,
		width: 1240,
		height: 1754,
		webPreferences: {
			sandbox: true,
			contextIsolation: true,
			javascript: true
		}
	});
	try {
		await printer.loadFile(source);
		await new Promise((resolve) => setTimeout(resolve, 400));
		return await printer.webContents.printToPDF({
			printBackground: true,
			preferCSSPageSize: true
		});
	} finally {
		printer.destroy();
		fs.rm(source, { force: true }).catch(() => {});
	}
}
async function openInBrowser({ html, name }) {
	const file = await writeTempHtml(html, name);
	const error = await shell.openPath(file);
	if (error) throw new Error(error);
	return { filePath: file };
}
async function exportJson(parent, { data, name }) {
	const { canceled, filePath } = await dialog.showSaveDialog(parent, {
		title: t("export.baseTitle"),
		defaultPath: path.join(app.getPath("documents"), safeFileName(name, "json")),
		filters: [{
			name: t("export.jsonData"),
			extensions: ["json"]
		}]
	});
	if (canceled || !filePath) return { canceled: true };
	await fs.writeFile(filePath, JSON.stringify(data, null, 2), "utf8");
	return {
		canceled: false,
		filePath
	};
}
async function importJson(parent) {
	const { canceled, filePaths } = await dialog.showOpenDialog(parent, {
		title: t("export.importTitle"),
		properties: ["openFile"],
		filters: [{
			name: t("export.jsonData"),
			extensions: ["json"]
		}]
	});
	if (canceled || !filePaths?.length) return { canceled: true };
	return {
		canceled: false,
		data: JSON.parse(await fs.readFile(filePaths[0], "utf8"))
	};
}
// src/main/github.js
var here$1 = path.dirname(fileURLToPath(import.meta.url));
var API = !app.isPackaged && process.env.CV_STUDIO_GITHUB_API || "https://api.github.com";
/** Repère placé dans la description des releases pour les relier à un CV de l'application. */
var MARKER = /<!--\s*cv-studio\s+(\{.*?\})\s*-->/;
var defaultRepoCache = null;
/** Dépôt de l'application, lu dans package.json (champ repository). */
async function defaultRepo() {
	if (defaultRepoCache) return defaultRepoCache;
	try {
		const pkg = JSON.parse(await fs.readFile(path.join(here$1, "..", "..", "package.json"), "utf8"));
		const url = typeof pkg.repository === "string" ? pkg.repository : pkg.repository?.url;
		const match = /github\.com[/:]([^/]+)\/([^/.]+)/i.exec(url || "");
		defaultRepoCache = match ? `${match[1]}/${match[2]}` : "";
	} catch {
		defaultRepoCache = "";
	}
	return defaultRepoCache;
}
function parseRepo(value) {
	const text = String(value || "").trim().replace(/^https?:\/\/github\.com\//i, "").replace(/\.git$/i, "").replace(/\/+$/, "");
	const match = /^([A-Za-z0-9-]+)\/([A-Za-z0-9._-]+)$/.exec(text);
	return match ? {
		owner: match[1],
		repo: match[2],
		full: `${match[1]}/${match[2]}`
	} : null;
}
async function targetRepo() {
	const repo = parseRepo((await readSettings()).github?.repo || await defaultRepo());
	if (!repo) throw new Error(t("githubApi.invalidRepoSettings"));
	return repo;
}
function ghToken() {
	return new Promise((resolve) => {
		execFile("gh", ["auth", "token"], {
			timeout: 8e3,
			windowsHide: true
		}, (error, stdout) => {
			const token = String(stdout || "").trim();
			resolve(!error && token ? token : null);
		});
	});
}
async function decryptStoredToken(settings) {
	const stored = settings.github?.token;
	if (!stored) return null;
	try {
		if (stored.startsWith("enc:")) return (await safeStorage.decryptStringAsync(Buffer.from(stored.slice(4), "base64"))).result;
		if (stored.startsWith("raw:")) return Buffer.from(stored.slice(4), "base64").toString("utf8");
	} catch {
		return null;
	}
	return null;
}
/** Jeton à utiliser et sa provenance : 'token' (paramètres) ou 'gh' (GitHub CLI). */
async function resolveToken() {
	const stored = await decryptStoredToken(await readSettings());
	if (stored) return {
		token: stored,
		source: "token"
	};
	const fromGh = await ghToken();
	if (fromGh) return {
		token: fromGh,
		source: "gh"
	};
	return {
		token: null,
		source: null
	};
}
async function saveToken(token) {
	const value = String(token || "").trim();
	let stored = "";
	if (value) stored = await safeStorage.isAsyncEncryptionAvailable() ? `enc:${(await safeStorage.encryptStringAsync(value)).toString("base64")}` : `raw:${Buffer.from(value, "utf8").toString("base64")}`;
	await writeSettings({ github: {
		...(await readSettings()).github,
		token: stored
	} });
	return status$2();
}
async function request(token, method, url, { body, headers = {}, raw = false } = {}) {
	const response = await net.fetch(url.startsWith("http") ? url : `${API}${url}`, {
		method,
		headers: {
			Accept: "application/vnd.github+json",
			"X-GitHub-Api-Version": "2022-11-28",
			"User-Agent": `CV-Studio/${app.getVersion()}`,
			...token ? { Authorization: `Bearer ${token}` } : {},
			...body && !raw ? { "Content-Type": "application/json" } : {},
			...headers
		},
		body: body === void 0 ? void 0 : raw ? body : JSON.stringify(body)
	});
	if (response.status === 204) return null;
	const text = await response.text();
	const data = text ? safeJson(text) : null;
	if (!response.ok) {
		const error = new Error(describeHttpError(response.status, data));
		error.status = response.status;
		throw error;
	}
	return data;
}
function safeJson(text) {
	try {
		return JSON.parse(text);
	} catch {
		return { message: text };
	}
}
function describeHttpError(status, data) {
	const detail = data?.errors?.map((item) => item.message || item.code).filter(Boolean).join(", ");
	if (status === 401) return t("githubApi.http401");
	if (status === 403) return data?.message ? t("githubApi.http403With", { message: data.message }) : t("githubApi.http403");
	if (status === 404) return t("githubApi.http404");
	if (status === 422 && /already_exists/i.test(JSON.stringify(data?.errors || ""))) return t("library.publish.tagTaken");
	return t("githubApi.httpOther", { status: `${status}${data?.message ? `${t("githubApi.colon")}${data.message}` : ""}${detail ? ` (${detail})` : ""}` });
}
function networkMessage(error) {
	if (error?.status) return error.message;
	return /net::|fetch failed|ENOTFOUND|ECONN|ETIMEDOUT/i.test(String(error?.message)) ? t("update.error.offline") : String(error?.message || error);
}
/**
* État de la connexion pour l'interface (sans jamais renvoyer le jeton).
* { repo, defaultRepo, hasToken, source, connected, login, canPush, error }
*/
async function status$2() {
	const settings = await readSettings();
	const fallbackRepo = await defaultRepo();
	const result = {
		repo: settings.github?.repo || fallbackRepo,
		defaultRepo: fallbackRepo,
		hasToken: Boolean(settings.github?.token),
		encrypted: String(settings.github?.token || "").startsWith("enc:"),
		source: null,
		connected: false,
		login: null,
		canPush: false,
		error: null
	};
	const { token, source } = await resolveToken();
	result.source = source;
	if (!token) {
		result.error = t("githubApi.noTokenHint");
		return result;
	}
	try {
		result.login = (await request(token, "GET", "/user"))?.login || null;
		const repo = parseRepo(result.repo);
		if (!repo) throw new Error(t("githubApi.invalidRepo"));
		const info = await request(token, "GET", `/repos/${repo.owner}/${repo.repo}`);
		result.canPush = Boolean(info?.permissions?.push || info?.permissions?.admin);
		result.connected = true;
		if (!result.canPush) result.error = t("githubApi.noPush", {
			login: result.login,
			repo: repo.full
		});
	} catch (error) {
		result.error = networkMessage(error);
	}
	return result;
}
function toRelease(item) {
	let meta = null;
	const match = MARKER.exec(item.body || "");
	if (match) meta = safeJson(match[1]);
	return {
		id: item.id,
		tag: item.tag_name,
		name: item.name || item.tag_name,
		url: item.html_url,
		draft: item.draft,
		publishedAt: item.published_at || item.created_at,
		cvId: meta?.cvId || null,
		revision: meta?.revision ?? null,
		notes: (item.body || "").replace(MARKER, "").trim(),
		assets: (item.assets || []).map((asset) => ({
			name: asset.name,
			url: asset.browser_download_url,
			size: asset.size
		}))
	};
}
/** Releases de CV publiées dans le dépôt (les releases de l'application sont ignorées). */
async function listReleases() {
	const { token } = await resolveToken();
	if (!token) throw new Error(t("githubApi.noToken"));
	const repo = await targetRepo();
	const releases = [];
	for (let page = 1; page <= 10; page += 1) {
		const items = await request(token, "GET", `/repos/${repo.owner}/${repo.repo}/releases?per_page=100&page=${page}`).catch((error) => {
			throw new Error(networkMessage(error), { cause: error });
		});
		releases.push(...items.filter((item) => item.tag_name.startsWith("cv-") && !item.draft).map(toRelease));
		if (items.length < 100) break;
	}
	return releases;
}
/**
* Publie une release de CV.
* payload : { cvId, revision, tag, name, notes, files: [{ name, kind: 'pdf' | 'html', html }] }
* Le PDF est produit par `makePdf(html)` (moteur d'impression de Chromium).
*
* La release est d'abord créée en brouillon, les fichiers sont joints, puis elle est
* publiée : en cas d'échec, le brouillon est supprimé et rien n'apparaît sur GitHub.
*/
async function publishRelease(payload, { makePdf, onProgress = () => {} }) {
	const tagError = validateCvTag(payload.tag);
	if (tagError) throw new Error(tagError);
	if (!payload.files?.length) throw new Error(t("githubApi.noFile"));
	const { token } = await resolveToken();
	if (!token) throw new Error(t("githubApi.noTokenSettings"));
	const repo = await targetRepo();
	const base = `/repos/${repo.owner}/${repo.repo}`;
	try {
		await request(token, "GET", `${base}/releases/tags/${encodeURIComponent(payload.tag)}`);
		throw Object.assign(new Error(t("githubApi.tagTaken")), { status: 409 });
	} catch (error) {
		if (error.status !== 404) throw new Error(networkMessage(error), { cause: error });
	}
	onProgress({ step: "files" });
	const assets = [];
	for (const file of payload.files) if (file.kind === "pdf") assets.push({
		name: file.name,
		type: "application/pdf",
		data: await makePdf(file.html)
	});
	else assets.push({
		name: file.name,
		type: "text/html; charset=utf-8",
		data: Buffer.from(file.html, "utf8")
	});
	const marker = `<!-- cv-studio ${JSON.stringify({
		cvId: payload.cvId,
		revision: payload.revision ?? null
	})} -->`;
	const body = `${String(payload.notes || "").trim()}\n\n${marker}`.trim();
	onProgress({ step: "release" });
	let release;
	try {
		release = await request(token, "POST", `${base}/releases`, { body: {
			tag_name: payload.tag,
			name: payload.name || payload.tag,
			body,
			draft: true,
			prerelease: false,
			make_latest: "false"
		} });
	} catch (error) {
		throw new Error(networkMessage(error), { cause: error });
	}
	try {
		const uploadBase = release.upload_url.replace(/\{.*\}$/, "");
		for (const [index, asset] of assets.entries()) {
			onProgress({
				step: "upload",
				index,
				total: assets.length,
				name: asset.name
			});
			await request(token, "POST", `${uploadBase}?name=${encodeURIComponent(asset.name)}`, {
				body: asset.data,
				raw: true,
				headers: { "Content-Type": asset.type }
			});
		}
		onProgress({ step: "publish" });
		return toRelease(await request(token, "PATCH", `${base}/releases/${release.id}`, { body: {
			draft: false,
			make_latest: "false"
		} }));
	} catch (error) {
		await request(token, "DELETE", `${base}/releases/${release.id}`).catch(() => {});
		throw new Error(networkMessage(error), { cause: error });
	}
}
/** Supprime une release de CV, et son tag. */
async function deleteRelease({ id, tag }) {
	if (!String(tag || "").startsWith("cv-")) throw new Error(t("githubApi.onlyCvReleases"));
	const { token } = await resolveToken();
	if (!token) throw new Error(t("githubApi.noToken"));
	const repo = await targetRepo();
	const base = `/repos/${repo.owner}/${repo.repo}`;
	try {
		await request(token, "DELETE", `${base}/releases/${id}`);
		await request(token, "DELETE", `${base}/git/refs/tags/${encodeURIComponent(tag)}`).catch((error) => {
			if (error.status !== 404 && error.status !== 422) throw error;
		});
	} catch (error) {
		throw new Error(networkMessage(error), { cause: error });
	}
	return true;
}
var SHORTCUT_FILE = `CV Studio.lnk`;
var win = path.win32;
/** Chemin Windows comparable : séparateurs unifiés, casse ignorée, sans guillemets. */
function normalizePath(value) {
	const text = String(value || "").trim().replace(/^"(.*)"$/, "$1");
	if (!text) return "";
	return win.normalize(text).replace(/[\\]+$/, "").toLowerCase();
}
/** Arguments comparables : guillemets et espaces superflus retirés, chemins normalisés. */
function normalizeArgs(value) {
	return String(value || "").trim().split(/\s+(?=(?:[^"]*"[^"]*")*[^"]*$)/).filter(Boolean).map(normalizePath).join(" ");
}
/** Le raccourci lance-t-il exactement cette installation (même exécutable, mêmes arguments) ? */
function launchesApp(link, expected) {
	if (!link?.target || normalizePath(link.target) !== normalizePath(expected.target)) return false;
	return normalizeArgs(link.args) === normalizeArgs(expected.args);
}
/** Le raccourci vise-t-il une copie de l'application (même nom d'exécutable) ailleurs ? */
function looksLikeApp(link, expected) {
	if (!link?.target) return false;
	return win.basename(normalizePath(link.target)) === win.basename(normalizePath(expected.target));
}
/**
* État d'un emplacement.
* @param {object} found
* @param {{ target?: string, args?: string, error?: string } | null} found.primary  lecture de « CV Studio.lnk » (null s'il n'existe pas)
* @param {boolean} found.primaryTargetExists  la cible de « CV Studio.lnk » existe-t-elle ?
* @param {string[]} found.others  autres raccourcis du dossier qui lancent l'application
* @param {{ target: string, args?: string }} expected
*/
function classify({ primary, primaryTargetExists = true, others = [] }, expected) {
	if (!primary) return others.length ? "other-name" : "missing";
	if (primary.error || !primary.target) return "foreign";
	if (launchesApp(primary, expected)) return "ok";
	if (!primaryTargetExists) return "broken";
	if (looksLikeApp(primary, expected)) return "outdated";
	return "foreign";
}
/**
* Action à mener pour obtenir un raccourci valide.
*   create   aucun fichier : création ;
*   repair   « CV Studio.lnk » est à nous mais périmé : il est remplacé ;
*   replace  « CV Studio.lnk » ouvre autre chose : remplacement après confirmation ;
*   none     un raccourci valide existe déjà, rien à faire.
*/
function plannedAction(status) {
	switch (status) {
		case "missing": return "create";
		case "outdated":
		case "broken": return "repair";
		case "foreign": return "replace";
		default: return "none";
	}
}
/** Le raccourci trouvé peut-il être mis à la corbeille par l'application ? */
function canRemove(status) {
	return [
		"ok",
		"other-name",
		"outdated",
		"broken"
	].includes(status);
}
// src/main/shortcuts.js
var APP_ID = "fr.wolfgangproxa.cvstudio";
var description = () => t("shortcut.description");
var SANDBOX = !app.isPackaged && process.env.CV_STUDIO_SHORTCUT_SANDBOX;
var LOCATIONS = [{
	id: "desktop",
	get label() {
		return t("shortcut.place.desktop");
	},
	dir: () => SANDBOX ? path.join(SANDBOX, "Desktop") : app.getPath("desktop"),
	depth: 0
}, {
	id: "startMenu",
	get label() {
		return t("shortcut.place.startMenu");
	},
	dir: () => SANDBOX ? path.join(SANDBOX, "Programs") : path.join(app.getPath("appData"), "Microsoft", "Windows", "Start Menu", "Programs"),
	depth: 1
}];
var linkIo = SANDBOX ? {
	read: async (file) => JSON.parse(await fs.readFile(file, "utf8")),
	write: async (file, options) => {
		await fs.mkdir(path.dirname(file), { recursive: true });
		await fs.writeFile(file, JSON.stringify(options, null, 2), "utf8");
		return true;
	},
	remove: (file) => fs.rm(file)
} : {
	read: async (file) => shell.readShortcutLink(file),
	write: async (file, options, operation) => shell.writeShortcutLink(file, operation, options),
	remove: (file) => shell.trashItem(file)
};
function isSupported() {
	return process.platform === "win32" || Boolean(SANDBOX);
}
/** Ce que doit lancer le raccourci : l'exécutable installé, ou Electron et le projet en développement. */
function expectedLaunch() {
	return {
		target: process.execPath,
		args: app.isPackaged ? "" : `"${app.getAppPath()}"`
	};
}
function shortcutOptions() {
	const { target, args } = expectedLaunch();
	return {
		target,
		args,
		cwd: path.dirname(target),
		description: description(),
		icon: target,
		iconIndex: 0,
		appUserModelId: APP_ID
	};
}
async function readLink(file) {
	try {
		return await linkIo.read(file);
	} catch (error) {
		return { error: String(error?.message || error) };
	}
}
async function exists(file) {
	if (!file) return false;
	try {
		await fs.access(file);
		return true;
	} catch {
		return false;
	}
}
/** Fichiers .lnk du dossier (et de ses sous-dossiers jusqu'à `depth`), sauf « CV Studio.lnk » à la racine. */
async function listLinks(dir, depth, prefix = "") {
	let entries;
	try {
		entries = await fs.readdir(path.join(dir, prefix), { withFileTypes: true });
	} catch {
		return [];
	}
	const files = [];
	for (const entry of entries) {
		const relative = path.join(prefix, entry.name);
		if (entry.isDirectory() && depth > 0) files.push(...await listLinks(dir, depth - 1, relative));
		else if (entry.isFile() && /\.lnk$/i.test(entry.name) && relative.toLowerCase() !== "CV Studio.lnk".toLowerCase()) files.push(relative);
	}
	return files;
}
/** État d'un emplacement, avec le raccourci trouvé. */
async function inspect(location) {
	const dir = location.dir();
	const expected = expectedLaunch();
	const primaryFile = path.join(dir, SHORTCUT_FILE);
	const primary = await exists(primaryFile) ? await readLink(primaryFile) : null;
	const others = [];
	for (const relative of await listLinks(dir, location.depth)) if (launchesApp(await readLink(path.join(dir, relative)), expected)) others.push(relative);
	const status = classify({
		primary,
		primaryTargetExists: await exists(primary?.target),
		others
	}, expected);
	const file = primary ? primaryFile : others.length ? path.join(dir, others[0]) : null;
	return {
		id: location.id,
		label: location.label,
		dir,
		status,
		file,
		name: file ? path.relative(dir, file) : null,
		currentTarget: primary?.target || null,
		others: primary ? others : others.slice(1),
		action: plannedAction(status),
		removable: canRemove(status)
	};
}
function findLocation(id) {
	const location = LOCATIONS.find((item) => item.id === id);
	if (!location) throw new Error(t("shortcut.error.unknownPlace"));
	return location;
}
function ensureSupported() {
	if (!isSupported()) throw new Error(t("shortcut.windowsOnly"));
}
async function status$1() {
	if (!isSupported()) return {
		supported: false,
		packaged: app.isPackaged,
		locations: []
	};
	return {
		supported: true,
		packaged: app.isPackaged,
		locations: await Promise.all(LOCATIONS.map(inspect))
	};
}
/**
* Crée le raccourci d'un emplacement, ou le répare s'il est périmé. Un fichier
* « CV Studio.lnk » qui ouvre un autre programme n'est remplacé qu'avec `confirmReplace`.
* @returns {Promise<{ outcome: 'created'|'repaired'|'replaced'|'already'|'conflict', before: object, location: object }>}
*/
async function create(id, { confirmReplace = false } = {}) {
	ensureSupported();
	const location = findLocation(id);
	const before = await inspect(location);
	if (before.action === "none") return {
		outcome: "already",
		before,
		location: before
	};
	if (before.action === "replace" && !confirmReplace) return {
		outcome: "conflict",
		before,
		location: before
	};
	const file = path.join(before.dir, SHORTCUT_FILE);
	await fs.mkdir(before.dir, { recursive: true });
	const operation = before.action === "create" ? "create" : "replace";
	if (!await linkIo.write(file, shortcutOptions(), operation)) throw new Error(t("shortcut.error.write", { dir: before.dir }));
	const after = await inspect(location);
	if (after.status !== "ok") throw new Error(t("shortcut.error.check"));
	return {
		outcome: {
			create: "created",
			repair: "repaired",
			replace: "replaced"
		}[before.action],
		before,
		location: after
	};
}
/** Met à la corbeille le raccourci de l'application trouvé dans un emplacement. */
async function remove(id) {
	ensureSupported();
	const location = findLocation(id);
	const before = await inspect(location);
	if (!before.file || before.status === "missing") return {
		outcome: "missing",
		before,
		location: before
	};
	if (!before.removable) return {
		outcome: "refused",
		before,
		location: before
	};
	await linkIo.remove(before.file);
	return {
		outcome: "removed",
		before,
		location: await inspect(location)
	};
}
/** Affiche le raccourci dans l'Explorateur. */
async function reveal$1(id) {
	ensureSupported();
	const current = await inspect(findLocation(id));
	if (current.file) shell.showItemInFolder(current.file);
	else await shell.openPath(current.dir);
	return true;
}
// src/main/log-core.js
var MAX_BYTES = 1048576;
var MAX_MESSAGE = 8e3;
var pad = (n) => String(n).padStart(2, "0");
/** Date locale lisible : 2026-12-06 14:05:09. */
function formatDate(date = /* @__PURE__ */ new Date()) {
	return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`;
}
/** Texte d'un argument : une erreur garde sa pile, un objet est décrit sur une ligne. */
function describe(value) {
	if (typeof value === "string") return value;
	if (value instanceof Error) {
		const stack = value.stack || `${value.name}: ${value.message}`;
		return value.code && !stack.includes(String(value.code)) ? `${stack} (code ${value.code})` : stack;
	}
	if (value === null || value === void 0 || typeof value !== "object") return String(value);
	try {
		return util.inspect(value, {
			depth: 3,
			colors: false,
			breakLength: 1e400
		});
	} catch {
		return String(value);
	}
}
var escapeRegExp = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
/**
* Retire du texte ce qui ne doit jamais être écrit dans le journal : jetons, en-têtes
* d'autorisation, valeurs chiffrées, paramètres sensibles des adresses, et le dossier
* personnel de l'utilisateur (remplacé par %USERPROFILE%, pour ne pas révéler son nom).
*/
function redact(text, { home } = {}) {
	let out = String(text);
	if (home) {
		const variants = /* @__PURE__ */ new Set([
			home,
			home.replace(/\\/g, "/"),
			home.replace(/\//g, "\\")
		]);
		for (const variant of variants) if (variant.length > 3) out = out.replace(new RegExp(escapeRegExp(variant), "gi"), "%USERPROFILE%");
	}
	return out.replace(/\bgithub_pat_[A-Za-z0-9_]{10,}/g, "github_pat_***").replace(/\bgh[pousr]_[A-Za-z0-9]{10,}/g, (match) => `${match.slice(0, 4)}***`).replace(/\beyJ[A-Za-z0-9_-]{5,}\.[A-Za-z0-9_-]{5,}\.[A-Za-z0-9_-]*/g, "eyJ***").replace(/\b(authorization["']?\s*[:=]\s*["']?)(?:(?:bearer|token|basic)\s+)?[^\s"',}]+/gi, "$1***").replace(/\b(bearer|token)\s+[A-Za-z0-9._~+/=-]{12,}/gi, "$1 ***").replace(/\b(enc|raw):[A-Za-z0-9+/=]{8,}/g, "$1:***").replace(/([?&#](?:access_token|refresh_token|id_token|token|code|state|key|secret|password|client_secret)=)[^&\s#"']+/gi, "$1***").replace(/(["']?\b(?:token|access_token|refresh_token|id_token|key|salt|secret|client_secret|password)\b["']?\s*:\s*)(["'])(?:(?!\2).)*\2/gi, "$1$2***$2");
}
/** Une ligne du journal : date, niveau, version, partie de l'application, message. */
function formatLine({ date = /* @__PURE__ */ new Date(), level = "INFO", version = "?", scope = "", message = "" }) {
	let text = String(message);
	if (text.length > MAX_MESSAGE) text = `${text.slice(0, MAX_MESSAGE)}… (truncated)`;
	text = text.replace(/\r?\n/g, "\n    ");
	const where = scope ? ` [${scope}]` : "";
	return `${formatDate(date)} ${level.padEnd(5)} v${version}${where} ${text}\n`;
}
/** Nom du fichier de rang `index` : cv-studio.log, cv-studio.1.log, cv-studio.2.log… */
function rotatedName(base, index) {
	return index === 0 ? `${base}.log` : `${base}.${index}.log`;
}
/**
* Fichier journal avec rotation : au-delà de `maxBytes`, cv-studio.log devient cv-studio.1.log,
* qui devient cv-studio.2.log, et le plus ancien est supprimé. Écriture synchrone, pour que la dernière
* ligne soit sur le disque même si l'application s'arrête brutalement juste après.
*/
/** Nom des fichiers du journal (cv.log avant la 0.10.0, quand le dépôt s'appelait « cv »). */
var LOG_BASE = "cv-studio";
var LEGACY_BASE = "cv";
/**
* Reprend le journal d'avant la 0.10.0 : cv.log, cv.1.log et cv.2.log deviennent cv-studio.log,
* cv-studio.1.log et cv-studio.2.log, pour garder l'historique. Ne fait rien si le nouveau
* journal existe déjà.
*/
function adoptLegacyLogs(dir, { from = LEGACY_BASE, to = LOG_BASE, files = 3 } = {}) {
	if (fsSync.existsSync(path.join(dir, rotatedName(to, 0)))) return;
	for (let index = 0; index < files; index++) try {
		fsSync.renameSync(path.join(dir, rotatedName(from, index)), path.join(dir, rotatedName(to, index)));
	} catch {}
}
function createLogFile({ dir, base = LOG_BASE, maxBytes = MAX_BYTES, files = 3 }) {
	const file = path.join(dir, rotatedName(base, 0));
	let size = null;
	function rotate() {
		for (let index = files - 1; index >= 1; index--) {
			const from = path.join(dir, rotatedName(base, index - 1));
			const to = path.join(dir, rotatedName(base, index));
			try {
				if (index === files - 1) fsSync.rmSync(to, { force: true });
				fsSync.renameSync(from, to);
			} catch {}
		}
		size = 0;
	}
	return {
		file,
		dir,
		write(line) {
			try {
				if (size === null) {
					fsSync.mkdirSync(dir, { recursive: true });
					try {
						size = fsSync.statSync(file).size;
					} catch {
						size = 0;
					}
				}
				const bytes = Buffer.byteLength(line);
				if (size > 0 && size + bytes > maxBytes) rotate();
				fsSync.appendFileSync(file, line, "utf8");
				size += bytes;
				return true;
			} catch {
				size = null;
				return false;
			}
		},
		/** Les `count` dernières lignes (cv-studio.log, complété par cv-studio.1.log s'il est trop court). */
		tail(count) {
			const lines = [];
			for (let index = 0; index < files && lines.length < count; index++) try {
				const text = fsSync.readFileSync(path.join(dir, rotatedName(base, index)), "utf8");
				lines.unshift(...text.split(/\r?\n/).filter(Boolean).slice(-(count - lines.length)));
			} catch {
				break;
			}
			return lines;
		}
	};
}
// src/main/logger.js
var logFile = null;
var home = "";
/** Prépare le journal ; à appeler dès que le dossier userData est fixé. */
function initLogger() {
	home = os.homedir();
	const dir = path.join(app.getPath("userData"), "logs");
	adoptLegacyLogs(dir);
	logFile = createLogFile({ dir });
	info("app", t(app.isPackaged ? "log.startInstalled" : "log.startDev", { version: app.getVersion() }) + ` — ${os.version()} ${os.release()} ${process.arch}, Electron ${process.versions.electron}`);
}
var clean = (text) => redact(text, { home });
function write(level, scope, args) {
	const message = clean(args.map(describe).join(" "));
	const line = formatLine({
		level,
		version: app.getVersion(),
		scope,
		message
	});
	if (!app.isPackaged) (level === "INFO" ? process.stdout : process.stderr).write(line);
	logFile?.write(line);
}
var info = (scope, ...args) => write("INFO", scope, args);
var warn = (scope, ...args) => write("WARN", scope, args);
var error = (scope, ...args) => write("ERROR", scope, args);
/** Entrée envoyée par la fenêtre : niveau et partie de l'application contrôlés. */
function writeFromRenderer(level, scope, message) {
	({
		error,
		warn,
		info
	}[String(level)] || info)(`window${scope ? `:${String(scope).slice(0, 40)}` : ""}`, String(message ?? "").slice(0, 8e3));
}
function getLogFile() {
	return logFile?.file || path.join(app.getPath("userData"), "logs", `cv-studio.log`);
}
function getLogDir() {
	return path.dirname(getLogFile());
}
/** Dernières lignes du journal (déjà sans secrets), pour un signalement. */
function tail(count = 50) {
	return logFile ? logFile.tail(count).map(clean) : [];
}
// src/main/sync-service.js
var DEFAULT_SERVICE = "https://cv.romainpiau.dev";
var PROVIDERS = {
	github: "GitHub",
	google: "Google"
};
var LOCAL_PATH = "/cv-studio/retour";
var SIGN_IN_TIMEOUT = 6e5;
/** Erreur du service. `code` : 'offline', 'signin' (poste déconnecté), 'conflict', 'blocked', 'quota', 'size'… */
var ServiceError = class extends Error {
	constructor(message, { status = 0, code = "", cause } = {}) {
		super(message, cause ? { cause } : void 0);
		this.name = "ServiceError";
		this.status = status;
		this.code = code;
	}
};
/** Empreinte SHA-256 d'un texte (celle d'un élément : son JSON, comme hashValue). */
var sha256 = (text) => crypto.createHash("sha256").update(text).digest("hex");
function createClient({ base = DEFAULT_SERVICE, token = "", userAgent = "CV-Studio", fetchImpl = fetch } = {}) {
	async function call(method, path, { json, body, text = false } = {}) {
		const headers = {
			"User-Agent": userAgent,
			Accept: text ? "*/*" : "application/json"
		};
		if (token) headers.Authorization = `Bearer ${token}`;
		if (json !== void 0) headers["Content-Type"] = "application/json";
		else if (body !== void 0) headers["Content-Type"] = "application/json; charset=utf-8";
		let response;
		try {
			response = await fetchImpl(`${base}${path}`, {
				method,
				headers,
				body: json !== void 0 ? JSON.stringify(json) : body
			});
		} catch (error) {
			throw new ServiceError(t("syncService.offline"), {
				code: "offline",
				cause: error
			});
		}
		if (response.ok) return text ? response.text() : response.json();
		const answer = await response.json().catch(() => ({}));
		const code = answer.code || (response.status === 401 ? "signin" : response.status === 409 ? "conflict" : "") || "";
		const message = [
			"signin",
			"blocked",
			"identity-used",
			"last-identity",
			"conflict",
			"size",
			"quota"
		].includes(code) ? t(`cloud.error.${code}`) : answer.error ? t("syncService.errorWith", {
			status: response.status,
			message: String(answer.error).replace(/\.$/, "")
		}) : t("syncService.error", { status: response.status });
		throw new ServiceError(/^\p{Lu}(\p{Ll}|['’])/u.test(message) ? message.charAt(0).toLowerCase() + message.slice(1) : message, {
			status: response.status,
			code
		});
	}
	return {
		health: () => call("GET", "/v1/health"),
		exchange: (code, nonce) => call("POST", "/v1/auth/exchange", { json: {
			code,
			nonce
		} }),
		/** Compte : { account, identities: [{ id, provider, name }], quota, used, devices }. */
		account: () => call("GET", "/v1/account"),
		/** Page de connexion qui ajoute une autre identité (GitHub ou Google) au compte : { url }. */
		linkStart: (request) => call("POST", "/v1/auth/link", { json: request }),
		unlink: (id) => call("DELETE", `/v1/identities/${encodeURIComponent(id)}`),
		logout: () => call("POST", "/v1/auth/logout"),
		removeDevice: (id) => call("DELETE", `/v1/devices/${encodeURIComponent(id)}`),
		/** Éléments du compte : { version, items: [{ key, hash, size, version, modified }] }. */
		items: () => call("GET", "/v1/items"),
		/** Valeur d'un élément, vérifiée par son empreinte. */
		async read(hash) {
			const text = await call("GET", `/v1/blobs/${hash}`, { text: true });
			if (sha256(text) !== hash) throw new ServiceError(t("syncService.corrupt"));
			return JSON.parse(text);
		},
		/** Envoie un élément ; `base` : empreinte actuelle sur le service selon ce poste ('' : absent). Renvoie l'empreinte. */
		async write(key, base, value) {
			const text = JSON.stringify(value);
			const hash = sha256(text);
			await call("PUT", `/v1/items?${new URLSearchParams({
				key,
				base: base || "",
				hash
			})}`, { body: text });
			return hash;
		},
		remove: (key, base) => call("DELETE", `/v1/items?${new URLSearchParams({
			key,
			base
		})}`)
	};
}
function resultPage(ok, text) {
	const title = ok ? t("syncService.page.ok") : t("syncService.page.failed");
	const escape = (s) => s.replace(/[&<>"]/g, (c) => ({
		"&": "&amp;",
		"<": "&lt;",
		">": "&gt;",
		"\"": "&quot;"
	})[c]);
	return `<!doctype html><html lang="${getLanguage()}"><meta charset="utf-8"><meta name="viewport" content="width=device-width">
<title>CV Studio</title><style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#eef3f8;color:#17263a;
font:16px system-ui,'Segoe UI',sans-serif}main{max-width:32rem;margin:24px;padding:28px 32px;border-radius:18px;background:#fff;
box-shadow:0 12px 40px rgba(21,59,120,.12)}h1{margin:0 0 12px;color:${ok ? "#153b78" : "#b42318"};font-size:1.3rem}
p{margin:0;line-height:1.5}</style><main><h1>${title}</h1><p>${escape(text)}</p></main></html>`;
}
/**
* Connexion avec GitHub ou Google. `openUrl(url)` ouvre la page de connexion dans le navigateur.
* Renvoie { token, account: { id, identity, provider, name }, device: { id, name } }. `signal` permet d'abandonner.
* Avec `token` (clé d'un poste déjà connecté), le compte GitHub ou Google choisi est ajouté au compte de ce poste :
* renvoie alors { linked: true, account, identities }.
*/
function signIn({ base = DEFAULT_SERVICE, provider, device, choose = false, token = "", openUrl, signal, fetchImpl }) {
	if (!PROVIDERS[provider]) return Promise.reject(new ServiceError(t("syncService.unknownProvider")));
	const nonce = crypto.randomBytes(24).toString("base64url");
	return new Promise((resolve, reject) => {
		let settled = false;
		let timer = null;
		const server = http.createServer((req, res) => {
			const url = new URL(req.url, "http://127.0.0.1");
			if (url.pathname !== LOCAL_PATH) {
				res.writeHead(404).end();
				return;
			}
			const sameNonce = url.searchParams.get("nonce")?.length === nonce.length && crypto.timingSafeEqual(Buffer.from(url.searchParams.get("nonce")), Buffer.from(nonce));
			const code = url.searchParams.get("code");
			if (!sameNonce || !code || settled) {
				res.writeHead(400, { "Content-Type": "text/html; charset=utf-8" });
				res.end(resultPage(false, t("syncService.page.foreign")));
				return;
			}
			createClient({
				base,
				token,
				fetchImpl
			}).exchange(code, nonce).then((result) => {
				const who = `${PROVIDERS[provider]} ${result.account?.name || ""}`.trim();
				res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
				res.end(resultPage(true, result.linked ? t("syncService.page.linked", { who }) : t("syncService.page.connected", { who })));
				finish(null, result);
			}).catch((error) => {
				res.writeHead(400, { "Content-Type": "text/html; charset=utf-8" });
				res.end(resultPage(false, t("syncService.page.error", { error: error.message })));
				finish(error);
			});
		});
		function finish(error, result) {
			if (settled) return;
			settled = true;
			clearTimeout(timer);
			signal?.removeEventListener("abort", onAbort);
			setTimeout(() => server.close(), 1e3).unref?.();
			if (error) reject(error);
			else resolve(result);
		}
		const onAbort = () => finish(new ServiceError(t("syncService.cancelled"), { code: "cancelled" }));
		if (signal?.aborted) {
			onAbort();
			return;
		}
		signal?.addEventListener("abort", onAbort);
		timer = setTimeout(() => finish(new ServiceError(t("syncService.expired"), { code: "cancelled" })), SIGN_IN_TIMEOUT);
		timer.unref?.();
		server.on("error", (error) => finish(new ServiceError(t("syncService.connectFailed", { error: error.message }))));
		server.listen(0, "127.0.0.1", async () => {
			const port = server.address().port;
			let url;
			if (token) try {
				({url} = await createClient({
					base,
					token,
					fetchImpl
				}).linkStart({
					provider,
					port,
					nonce,
					device
				}));
			} catch (error) {
				finish(error);
				return;
			}
			else {
				const query = new URLSearchParams({
					provider,
					port: String(port),
					nonce,
					device
				});
				if (choose) query.set("choose", "1");
				url = `${base}/v1/auth/login?${query}`;
			}
			try {
				await openUrl(url);
			} catch (error) {
				finish(new ServiceError(t("syncService.browserFailed", { error: error.message })));
			}
		});
	});
}
// src/shared/sync-merge.js
/**
* Action à mener pour chaque clé :
*   'push'          la version locale est envoyée ;
*   'pull'          la version distante remplace la version locale ;
*   'delete-remote' l'élément, supprimé sur ce poste, est supprimé à distance ;
*   'delete-local'  l'élément, supprimé ailleurs, est supprimé sur ce poste ;
*   'conflict'      modifié des deux côtés depuis la dernière synchronisation.
* Une modification l'emporte toujours sur une suppression : rien n'est perdu.
*/
function planSync({ local = {}, remote = {}, synced = {}, pristine = [] }) {
	const keys = /* @__PURE__ */ new Set([
		...Object.keys(local),
		...Object.keys(remote),
		...Object.keys(synced)
	]);
	const untouched = new Set(pristine);
	const plan = {};
	for (const key of keys) {
		const l = local[key];
		const r = remote[key];
		const s = synced[key];
		let action;
		if (l === r) action = null;
		else if (untouched.has(key) && r !== void 0) action = "pull";
		else if (l === s) action = r === void 0 ? "delete-local" : "pull";
		else if (r === s) action = l === void 0 ? "delete-remote" : "push";
		else if (l === void 0) action = "pull";
		else if (r === void 0) action = "push";
		else action = "conflict";
		if (action) plan[key] = action;
	}
	return plan;
}
// src/main/sync.js
var PUSH_DELAY = 3e3;
var FOCUS_INTERVAL = 3e4;
var PERIODIC_INTERVAL = 6e5;
var SERVICE = !app.isPackaged && process.env.CV_STUDIO_SYNC_URL || "https://cv.romainpiau.dev";
/** Modes où les données partent sur un service distant (envoi différé, synchronisation périodique). */
var REMOTE_MODES = /* @__PURE__ */ new Set(["cloud"]);
var SYNC_KEY = /^(base|cv:[\w-]+)$/;
var getWindow = () => null;
var status = {
	mode: "off",
	state: "idle",
	lastSync: null,
	error: null,
	errorCode: null,
	login: null,
	provider: null,
	folder: "",
	notice: null
};
var pushTimer = null;
var periodicTimer = null;
var watcher = null;
var lastFocusSync = 0;
var running = Promise.resolve();
var pendingSignIn = null;
function setStatus(patch) {
	status = {
		...status,
		...patch
	};
	getWindow()?.webContents.send("sync:status", status);
}
/** Boîte de dialogue rattachée à la fenêtre si elle existe. */
function showDialog(kind, options) {
	const win = getWindow();
	return win ? dialog[kind](win, options) : dialog[kind](options);
}
function dataChanged() {
	getWindow()?.webContents.send("sync:data-changed");
}
function getStatus() {
	return status;
}
/** Démarrage : rétablit le mode enregistré. */
async function init(windowGetter) {
	getWindow = windowGetter;
	let { sync } = await readSettings();
	if (sync.mode === "gist") sync = await retireGist();
	if (sync.gistRetired) setStatus({ notice: "gist-retired" });
	if (sync.mode === "folder" && sync.folder) {
		if (fsSync.existsSync(sync.folder)) {
			setDataRoot(sync.folder);
			startWatcher(sync.folder);
			setStatus({
				mode: "folder",
				folder: sync.folder,
				state: "ok",
				error: null
			});
		} else setStatus({
			mode: "folder",
			folder: sync.folder,
			state: "error",
			error: t("syncMain.folderMissing", { folder: sync.folder })
		});
	} else if (sync.mode === "cloud" && sync.token) {
		setStatus({
			mode: "cloud",
			login: sync.login || null,
			provider: sync.provider || null
		});
		startPeriodic();
	}
}
/** Poste encore réglé sur le mode Gist (0.5, 0.6) : synchronisation désactivée, données gardées. */
async function retireGist() {
	await writeSyncState(null);
	return (await writeSettings({ sync: {
		mode: "off",
		gistId: "",
		salt: "",
		key: "",
		login: "",
		gistRetired: true
	} })).sync;
}
/** Le message sur le retrait du mode Gist ne s'affiche plus. */
async function dismissNotice() {
	await writeSettings({ sync: { gistRetired: false } });
	setStatus({ notice: null });
	return status;
}
/** Empreinte stable d'un contenu JSON (celle que calcule aussi le service : SHA-256 de son JSON). */
var hashValue = (value) => sha256(JSON.stringify(value));
async function protect(buffer) {
	return await safeStorage.isAsyncEncryptionAvailable() ? `enc:${(await safeStorage.encryptStringAsync(buffer.toString("base64"))).toString("base64")}` : `raw:${buffer.toString("base64")}`;
}
async function reveal(stored) {
	if (stored?.startsWith("enc:")) return Buffer.from((await safeStorage.decryptStringAsync(Buffer.from(stored.slice(4), "base64"))).result, "base64");
	if (stored?.startsWith("raw:")) return Buffer.from(stored.slice(4), "base64");
	throw new Error(t("syncMain.keyMissing"));
}
function startWatcher(folder) {
	stopWatcher();
	let timer = null;
	try {
		watcher = fsSync.watch(folder, { recursive: true }, (_event, name) => {
			if (name && /\.tmp$/.test(String(name))) return;
			clearTimeout(timer);
			timer = setTimeout(dataChanged, 800);
		});
		watcher.on("error", () => stopWatcher());
	} catch {
		watcher = null;
	}
}
function stopWatcher() {
	watcher?.close();
	watcher = null;
}
/**
* Choix du dossier synchronisé. Un dossier qui contient déjà des données (créées sur
* un autre poste) est utilisé tel quel ; sinon les données de ce poste y sont copiées.
*/
async function chooseFolder() {
	const result = await showDialog("showOpenDialog", {
		title: t("syncMain.chooseFolder.title"),
		buttonLabel: t("syncMain.chooseFolder.button"),
		properties: ["openDirectory", "createDirectory"]
	});
	if (result.canceled || !result.filePaths[0]) return {
		canceled: true,
		status
	};
	const folder = result.filePaths[0];
	const current = getDataDir();
	const existing = await hasDataIn(folder);
	if (existing && path.resolve(folder) !== path.resolve(current)) {
		if ((await showDialog("showMessageBox", {
			type: "question",
			buttons: [t("syncMain.existing.use"), t("common.cancel")],
			defaultId: 0,
			cancelId: 1,
			title: t("syncMain.existing.title"),
			message: t("syncMain.existing.message"),
			detail: t("syncMain.existing.detail")
		})).response !== 0) return {
			canceled: true,
			status
		};
	} else if (!existing) await copyData(current, folder);
	await stopRemote();
	await writeSettings({ sync: {
		...await leaveCloud(),
		mode: "folder",
		folder
	} });
	setDataRoot(folder);
	startWatcher(folder);
	setStatus({
		mode: "folder",
		folder,
		state: "ok",
		error: null,
		errorCode: null,
		login: null,
		provider: null,
		lastSync: null
	});
	dataChanged();
	return {
		canceled: false,
		adopted: existing,
		status
	};
}
var serviceClient = (token = "") => createClient({
	base: SERVICE,
	token,
	userAgent: `CV-Studio/${app.getVersion()}`
});
/** Fournisseurs de connexion proposés par le service (null : service injoignable). */
async function cloudProviders() {
	try {
		return ((await serviceClient().health()).providers || []).filter((provider) => PROVIDERS[provider]);
	} catch {
		return null;
	}
}
/**
* Connexion avec GitHub ou Google dans le navigateur, puis première synchronisation. Les données
* déjà présentes sur le service (envoyées par un autre poste) sont fusionnées avec celles du poste.
*/
async function enableCloud(provider, { choose = false } = {}) {
	if (!PROVIDERS[provider]) throw new Error(t("syncService.unknownProvider"));
	pendingSignIn?.abort();
	const controller = new AbortController();
	pendingSignIn = controller;
	let result;
	try {
		result = await signIn({
			base: SERVICE,
			provider,
			device: os.hostname(),
			choose,
			openUrl: (url) => shell.openExternal(url),
			signal: controller.signal
		});
	} finally {
		if (pendingSignIn === controller) pendingSignIn = null;
	}
	if (status.mode === "folder") await leaveFolder();
	await stopRemote();
	const cleared = await leaveCloud();
	const login = result.account?.name || null;
	await writeSettings({ sync: {
		...cleared,
		mode: "cloud",
		folder: "",
		token: await protect(Buffer.from(String(result.token), "utf8")),
		account: String(result.account?.id || ""),
		provider,
		login,
		gistRetired: false
	} });
	setStatus({
		mode: "cloud",
		login,
		provider,
		folder: "",
		notice: null,
		state: "idle",
		error: null,
		errorCode: null,
		lastSync: null
	});
	startPeriodic();
	await syncNow();
	return status;
}
/** Client du service avec la clé de ce poste (erreur si le poste n'est pas connecté). */
async function connectedClient() {
	const { sync } = await readSettings();
	if (sync.mode !== "cloud" || !sync.token) throw new Error(t("syncMain.notConnected"));
	return serviceClient((await reveal(sync.token)).toString("utf8"));
}
/** Compte du service : identités (GitHub, Google) qui y mènent, espace utilisé, postes connectés. */
async function cloudAccount() {
	return (await connectedClient()).account();
}
/**
* Ajoute un compte GitHub ou Google au compte de ce poste (connexion dans le navigateur) : il permettra
* ensuite de se connecter au même compte. Renvoie le compte à jour.
*/
async function linkProvider(provider) {
	if (!PROVIDERS[provider]) throw new Error(t("syncService.unknownProvider"));
	const client = await connectedClient();
	const { sync } = await readSettings();
	pendingSignIn?.abort();
	const controller = new AbortController();
	pendingSignIn = controller;
	try {
		await signIn({
			base: SERVICE,
			provider,
			device: os.hostname(),
			token: (await reveal(sync.token)).toString("utf8"),
			openUrl: (url) => shell.openExternal(url),
			signal: controller.signal
		});
	} finally {
		if (pendingSignIn === controller) pendingSignIn = null;
	}
	return client.account();
}
/** Retire une identité du compte (le service garde toujours la dernière). Renvoie le compte à jour. */
async function unlinkIdentity(id) {
	return (await connectedClient()).unlink(String(id));
}
/** Abandonne la connexion en cours dans le navigateur. */
function cancelSignIn() {
	pendingSignIn?.abort();
	pendingSignIn = null;
	return status;
}
/**
* Déconnecte ce poste du service (sans attendre plus de quelques secondes s'il est injoignable)
* et renvoie les réglages à effacer.
*/
async function leaveCloud() {
	const { sync } = await readSettings();
	if (sync.token) try {
		const token = (await reveal(sync.token)).toString("utf8");
		await Promise.race([serviceClient(token).logout(), new Promise((resolve) => setTimeout(resolve, 5e3))]);
	} catch {}
	return {
		token: "",
		account: "",
		provider: "",
		login: "",
		gistId: "",
		salt: "",
		key: ""
	};
}
/** Arrête les envois et oublie l'état de la dernière synchronisation distante. */
async function stopRemote() {
	stopPeriodic();
	clearTimeout(pushTimer);
	pushTimer = null;
	await writeSyncState(null);
}
async function leaveFolder() {
	stopWatcher();
	const folder = getDataDir();
	setDataRoot(null);
	if (folder && fsSync.existsSync(folder) && path.resolve(folder) !== path.resolve(getAppDataDir())) await copyData(folder, getAppDataDir());
}
/** Désactive la synchronisation sur ce poste (les données restent sur le poste). */
async function disable() {
	cancelSignIn();
	if (status.mode === "folder") await leaveFolder();
	await stopRemote();
	await writeSettings({ sync: {
		...await leaveCloud(),
		mode: "off",
		folder: ""
	} });
	setStatus({
		mode: "off",
		folder: "",
		state: "idle",
		error: null,
		errorCode: null,
		login: null,
		provider: null,
		lastSync: null
	});
	dataChanged();
	return status;
}
/** Une donnée a été enregistrée sur ce poste : envoi différé. */
function notifyLocalChange() {
	if (!REMOTE_MODES.has(status.mode)) return;
	clearTimeout(pushTimer);
	pushTimer = setTimeout(() => syncNow(), PUSH_DELAY);
}
function notifyFocus() {
	if (status.mode === "folder") {
		dataChanged();
		return;
	}
	if (!REMOTE_MODES.has(status.mode) || Date.now() - lastFocusSync < FOCUS_INTERVAL) return;
	lastFocusSync = Date.now();
	syncNow();
}
function startPeriodic() {
	stopPeriodic();
	periodicTimer = setInterval(() => syncNow(), PERIODIC_INTERVAL);
}
function stopPeriodic() {
	clearInterval(periodicTimer);
	periodicTimer = null;
}
/** Envoie immédiatement les modifications en attente (fermeture de l'application). */
async function flush() {
	if (!REMOTE_MODES.has(status.mode) || !pushTimer) return;
	clearTimeout(pushTimer);
	pushTimer = null;
	await syncNow().catch(() => {});
}
/** Synchronisation complète ; les appels successifs sont exécutés l'un après l'autre. */
function syncNow() {
	running = running.then(runSync, runSync);
	return running.then(() => status);
}
async function runSync() {
	pushTimer = null;
	const { sync } = await readSettings();
	if (sync.mode !== "cloud" || !sync.token) return;
	setStatus({
		state: "syncing",
		error: null,
		errorCode: null
	});
	try {
		const changedLocally = await cloudSync(sync);
		setStatus({
			state: "ok",
			lastSync: (/* @__PURE__ */ new Date()).toISOString(),
			error: null,
			errorCode: null
		});
		if (changedLocally) dataChanged();
	} catch (error) {
		const message = error instanceof ServiceError ? error.message : networkMessage(error);
		warn("sync", message, error instanceof ServiceError ? `(code ${error.code || "?"})` : error);
		setStatus({
			state: "error",
			error: message,
			errorCode: error?.code || null
		});
	}
}
/**
* Applique le plan de synchronisation (voir planSync). `getRemote(key)` lit la valeur distante,
* `push(key, value)` l'envoie, `removeRemote(key)` la supprime. Renvoie true si des données de
* ce poste ont changé. Rien n'est jamais perdu : un CV modifié sur deux postes est dédoublé, et
* la version écartée du CV de référence est enregistrée à part.
*/
async function applyPlan(plan, { localItems, getRemote, push, removeRemote }) {
	let changedLocally = false;
	for (const [itemKey, action] of Object.entries(plan)) if (action === "push") await push(itemKey, localItems[itemKey]);
	else if (action === "delete-remote") await removeRemote(itemKey);
	else if (action === "pull") {
		await writeSyncItem(itemKey, await getRemote(itemKey));
		changedLocally = true;
	} else if (action === "delete-local") {
		await writeSyncItem(itemKey, null);
		changedLocally = true;
	} else if (action === "conflict") {
		changedLocally = true;
		const remoteValue = await getRemote(itemKey);
		if (itemKey === "base") {
			if (await keepLocalBase(localItems.base, remoteValue)) await push("base", localItems.base);
			else await writeSyncItem("base", remoteValue);
		} else {
			await writeSyncItem(itemKey, remoteValue);
			const copy = conflictCopy(localItems[itemKey]);
			const copyKey = `cv:${copy.id}`;
			await writeSyncItem(copyKey, copy);
			await push(copyKey, copy);
		}
	}
	return changedLocally;
}
async function cloudSync(sync) {
	const client = serviceClient((await reveal(sync.token)).toString("utf8"));
	let changedLocally = false;
	for (let pass = 0; pass < 3; pass += 1) {
		const { changed, retry } = await cloudPass(client, sync);
		changedLocally ||= changed;
		if (!retry) return changedLocally;
	}
	throw new Error(t("syncMain.busy"));
}
async function cloudPass(client, sync) {
	const scope = `cloud:${sync.account || ""}`;
	const saved = await readSyncState() || {};
	const synced = saved.scope === scope ? saved.items || {} : {};
	const { items: localItems, pristine } = await readSyncItems();
	const local = Object.fromEntries(Object.entries(localItems).map(([itemKey, value]) => [itemKey, hashValue(value)]));
	const index = await client.items();
	const remote = Object.fromEntries((index.items || []).filter((item) => SYNC_KEY.test(item.key)).map((item) => [item.key, item.hash]));
	const merged = { ...remote };
	let retry = false;
	const guard = async (task) => {
		try {
			await task();
		} catch (error) {
			if (error?.code !== "conflict") throw error;
			retry = true;
		}
	};
	const changed = await applyPlan(planSync({
		local,
		remote,
		synced,
		pristine
	}), {
		localItems,
		getRemote: (itemKey) => client.read(remote[itemKey]),
		push: (itemKey, value) => guard(async () => {
			merged[itemKey] = await client.write(itemKey, remote[itemKey] || "", value);
		}),
		removeRemote: (itemKey) => guard(async () => {
			await client.remove(itemKey, remote[itemKey]);
			delete merged[itemKey];
		})
	});
	await writeSyncState({
		scope,
		items: merged
	});
	return {
		changed,
		retry
	};
}
function conflictCopy(cv) {
	const suffix = Date.now().toString(36);
	return {
		...cv,
		id: `${String(cv.id).replace(/[^\w-]/g, "")}-${suffix}`,
		name: t("syncMain.conflictCopy", {
			name: cv.name || "CV",
			computer: os.hostname()
		}),
		releases: []
	};
}
async function keepLocalBase(localBase, remoteBase) {
	const when = (value) => value?.savedAt ? formatDate$1(value.savedAt) : t("syncMain.unknownDate");
	const keepLocal = (await showDialog("showMessageBox", {
		type: "question",
		buttons: [t("syncMain.baseConflict.keepLocal"), t("syncMain.baseConflict.keepRemote")],
		defaultId: 0,
		cancelId: 0,
		noLink: true,
		title: t("syncMain.baseConflict.title"),
		message: t("syncMain.baseConflict.message"),
		detail: t("syncMain.baseConflict.detail", {
			localVersion: localBase?.revision || "?",
			localDate: when(localBase),
			remoteVersion: remoteBase?.revision || "?",
			remoteDate: when(remoteBase)
		})
	})).response === 0;
	const discarded = keepLocal ? remoteBase : localBase;
	const file = path.join(getAppDataDir(), `discarded-base-${(/* @__PURE__ */ new Date()).toISOString().replace(/[:.]/g, "-")}.json`);
	await fsSync.promises.writeFile(file, JSON.stringify(discarded, null, 2), "utf8");
	return keepLocal;
}
// src/shared/report.js
/** GitHub refuse les adresses trop longues : le texte est raccourci au-delà de cette taille. */
var MAX_BODY = 6e3;
function reportBody({ description = "", version = "?", system = "?", logLines = [] }) {
	const parts = [
		"## Description",
		String(description).trim() || "_To be completed: what happened, and what was expected._",
		"",
		"## Environment",
		`- CV Studio: ${version}`,
		`- System: ${system}`
	];
	if (logLines.length) parts.push("", `## Log (last ${logLines.length} lines)`, "", "```text", ...logLines, "```");
	return parts.join("\n");
}
/** Raccourcit le corps en gardant la fin du journal (les lignes les plus récentes). */
function fitBody(input, max = MAX_BODY) {
	const lines = [...input.logLines || []];
	let body = reportBody({
		...input,
		logLines: lines
	});
	while (body.length > max && lines.length) {
		lines.shift();
		body = reportBody({
			...input,
			logLines: lines
		});
	}
	return body.length > max ? `${body.slice(0, max - 1)}…` : body;
}
function issueUrl(repo, { title = "", ...input }) {
	return `https://github.com/${repo}/issues/new?${new URLSearchParams({
		title: String(title).trim() || "Problem in CV Studio",
		body: fitBody(input)
	})}`;
}
/** Écrans disponibles, en pixels indépendants de la résolution (DIP). */
function describeDisplays() {
	const primaryId = screen.getPrimaryDisplay().id;
	return screen.getAllDisplays().map((display, index) => ({
		id: display.id,
		index: index + 1,
		primary: display.id === primaryId,
		bounds: display.bounds,
		workArea: display.workArea,
		scaleFactor: display.scaleFactor
	}));
}
function intersectionArea(a, b) {
	const width = Math.min(a.x + a.width, b.x + b.width) - Math.max(a.x, b.x);
	const height = Math.min(a.y + a.height, b.y + b.height) - Math.max(a.y, b.y);
	return width > 0 && height > 0 ? width * height : 0;
}
/**
* Vérifie qu'une zone personnalisée reste utilisable : au moins 30 % de la fenêtre
* doit être visible sur un écran (sinon, un écran a pu être débranché).
*/
function sanitizeBounds(bounds) {
	if (!bounds) return null;
	const rect = {
		x: Math.round(Number(bounds.x)),
		y: Math.round(Number(bounds.y)),
		width: Math.max(960, Math.round(Number(bounds.width))),
		height: Math.max(640, Math.round(Number(bounds.height)))
	};
	if (Object.values(rect).some((value) => !Number.isFinite(value))) return null;
	return screen.getAllDisplays().reduce((sum, display) => sum + intersectionArea(rect, display.workArea), 0) >= rect.width * rect.height * .3 ? rect : null;
}
/** Options de création de la fenêtre selon les paramètres enregistrés. */
function initialWindowState(windowSettings) {
	if (windowSettings?.mode === "custom") {
		const bounds = sanitizeBounds(windowSettings.bounds);
		if (bounds) return {
			bounds,
			maximize: false
		};
	}
	const { workArea } = screen.getPrimaryDisplay();
	const width = Math.min(1400, workArea.width);
	const height = Math.min(900, workArea.height);
	return {
		bounds: {
			x: workArea.x + Math.round((workArea.width - width) / 2),
			y: workArea.y + Math.round((workArea.height - height) / 2),
			width,
			height
		},
		maximize: true
	};
}
// src/main/updater.js
var { autoUpdater } = updaterPackage;
var sendStatus = () => {};
var lastStatus = { state: "idle" };
var configured = false;
/** Message d'erreur lisible : première ligne seulement, sans le détail HTTP. */
function shortMessage(error) {
	const text = String(error?.message || error || t("error.unknown"));
	if (/\b404\b/.test(text)) return t("update.error.noRelease");
	if (/ENOTFOUND|ECONNREFUSED|ETIMEDOUT|net::ERR_/i.test(text)) return t("update.error.offline");
	const firstLine = text.split("\n")[0].trim();
	return firstLine.length > 160 ? `${firstLine.slice(0, 157)}…` : firstLine;
}
function emit(status) {
	lastStatus = {
		...status,
		at: (/* @__PURE__ */ new Date()).toISOString()
	};
	sendStatus(lastStatus);
}
function configure() {
	if (configured) return;
	configured = true;
	autoUpdater.autoDownload = true;
	autoUpdater.autoInstallOnAppQuit = true;
	autoUpdater.on("checking-for-update", () => emit({ state: "checking" }));
	autoUpdater.on("update-available", (info$2) => {
		info("update", t("log.updateAvailable", { version: info$2.version }));
		emit({
			state: "available",
			version: info$2.version
		});
	});
	autoUpdater.on("update-not-available", () => emit({ state: "up-to-date" }));
	autoUpdater.on("download-progress", (progress) => emit({
		state: "downloading",
		percent: Math.round(progress.percent)
	}));
	autoUpdater.on("update-downloaded", (info$1) => {
		info("update", t("log.updateDownloaded", { version: info$1.version }));
		emit({
			state: "downloaded",
			version: info$1.version
		});
	});
	autoUpdater.on("error", (error) => {
		warn("update", error);
		emit({
			state: "error",
			message: shortMessage(error)
		});
	});
}
function initUpdater(send) {
	sendStatus = send;
}
function getUpdateStatus() {
	return lastStatus;
}
async function checkForUpdates() {
	if (!app.isPackaged) {
		emit({
			state: "unavailable",
			message: t("update.devOnly")
		});
		return lastStatus;
	}
	configure();
	try {
		await autoUpdater.checkForUpdates();
	} catch (error) {
		emit({
			state: "error",
			message: shortMessage(error)
		});
	}
	return lastStatus;
}
function installUpdateNow() {
	if (lastStatus.state !== "downloaded") return false;
	setImmediate(() => autoUpdater.quitAndInstall(false, true));
	return true;
}
// src/renderer/assets/icon.png?asset
var icon_default = join(import.meta.dirname, "./chunks/icon-BNSFmkts.png");
// src/main/main.js
var here = path.dirname(fileURLToPath(import.meta.url));
if (process.env.CV_STUDIO_USER_DATA) app.setPath("userData", process.env.CV_STUDIO_USER_DATA);
app.setAppUserModelId("fr.wolfgangproxa.cvstudio");
function reportUnexpected(scope, failure) {
	error(scope, failure);
	mainWindow?.webContents.send("app:unexpected-error", {
		message: clean(String(failure?.message || failure || t("error.unknown"))).split("\n")[0],
		detail: clean(String(failure?.stack || failure || ""))
	});
}
process.on("uncaughtException", (failure) => reportUnexpected("main", failure));
process.on("unhandledRejection", (reason) => reportUnexpected("main", reason));
app.on("child-process-gone", (_event, details) => {
	if (details.reason !== "clean-exit") warn("process", t("log.processGone", {
		type: details.type,
		reason: details.reason
	}));
});
app.on("render-process-gone", (_event, contents, details) => {
	if (details.reason === "clean-exit") return;
	error("window", t("log.windowGone", {
		reason: details.reason,
		code: details.exitCode
	}));
	if (!mainWindow || contents !== mainWindow.webContents) return;
	const choice = dialog.showMessageBoxSync(mainWindow, {
		type: "error",
		buttons: [
			t("main.crash.reload"),
			t("error.openLog"),
			t("common.close")
		],
		defaultId: 0,
		cancelId: 2,
		noLink: true,
		title: "CV Studio",
		message: t("main.crash.message"),
		detail: t("main.crash.detail")
	});
	if (choice === 0) mainWindow.reload();
	else if (choice === 1) shell.openPath(getLogFile());
	else mainWindow.destroy();
});
/** @type {BrowserWindow | null} */
var mainWindow = null;
/** Langues préférées du système, pour la langue proposée à une nouvelle installation. */
function systemLanguageTags() {
	const tags = [];
	try {
		tags.push(...app.getPreferredSystemLanguages());
	} catch {}
	tags.push(process.env.LC_ALL, process.env.LC_MESSAGES, process.env.LANG);
	try {
		tags.push(Intl.DateTimeFormat().resolvedOptions().locale);
	} catch {}
	return tags;
}
if (!app.requestSingleInstanceLock()) app.quit();
else {
	initLanguage(systemLanguageTags());
	initLogger();
	app.on("second-instance", () => {
		if (!mainWindow) return;
		if (mainWindow.isMinimized()) mainWindow.restore();
		mainWindow.focus();
	});
	app.whenReady().then(start);
}
app.on("window-all-closed", () => app.quit());
var flushedBeforeQuit = false;
app.on("before-quit", (event) => {
	if (flushedBeforeQuit) return;
	event.preventDefault();
	flushedBeforeQuit = true;
	Promise.race([flush(), new Promise((resolve) => setTimeout(resolve, 8e3))]).finally(() => app.quit());
});
async function start() {
	Menu.setApplicationMenu(null);
	registerIpc();
	initUpdater((status) => mainWindow?.webContents.send("update:status", status));
	const settings = await readSettings();
	await init(() => mainWindow);
	await createWindow(settings);
	syncNow();
	if (settings.autoUpdate) checkForUpdates();
}
async function createWindow(settings) {
	const state = initialWindowState(settings.window);
	mainWindow = new BrowserWindow({
		...state.bounds,
		minWidth: 960,
		minHeight: 640,
		show: false,
		title: "CV Studio",
		backgroundColor: "#eef2f7",
		icon: icon_default,
		webPreferences: {
			preload: path.join(here, "..", "preload", "index.cjs"),
			contextIsolation: true,
			nodeIntegration: false,
			sandbox: true
		}
	});
	mainWindow.once("ready-to-show", () => {
		if (state.maximize) mainWindow.maximize();
		mainWindow.show();
	});
	mainWindow.webContents.setWindowOpenHandler(({ url }) => {
		if (/^https?:\/\//i.test(url)) shell.openExternal(url);
		return { action: "deny" };
	});
	const pageOf = (value) => String(value).replace(/[?#].*$/, "");
	mainWindow.webContents.on("will-navigate", (event, url) => {
		if (pageOf(url) !== pageOf(mainWindow.webContents.getURL())) {
			event.preventDefault();
			if (/^https?:\/\//i.test(url)) shell.openExternal(url);
		}
	});
	mainWindow.webContents.on("will-prevent-unload", (event) => {
		if (dialog.showMessageBoxSync(mainWindow, {
			type: "warning",
			buttons: [t("app.leave.confirm"), t("common.cancel")],
			defaultId: 1,
			cancelId: 1,
			title: t("app.unsavedChanges"),
			message: t("main.unsaved.message"),
			detail: t("main.unsaved.detail")
		}) === 0) event.preventDefault();
	});
	mainWindow.on("focus", () => notifyFocus());
	mainWindow.on("closed", () => {
		mainWindow = null;
	});
	if (!app.isPackaged && process.env.ELECTRON_RENDERER_URL) await mainWindow.loadURL(process.env.ELECTRON_RENDERER_URL);
	else await mainWindow.loadFile(path.join(here, "..", "renderer", "index.html"));
	if (!app.isPackaged && process.env.CV_STUDIO_SCREENSHOT) captureAndQuit(process.env.CV_STUDIO_SCREENSHOT);
}
/**
* Capture d'écran automatique de l'interface (version de développement uniquement).
* CV_STUDIO_SCRIPT contient des étapes séparées par « ;; » : du JavaScript exécuté dans
* l'interface, « wait:<ms> », ou « frame:<js> » exécuté dans l'aperçu du CV.
*/
async function captureAndQuit(target) {
	const steps = (process.env.CV_STUDIO_SCRIPT || "").split(";;").filter(Boolean);
	await new Promise((resolve) => setTimeout(resolve, 1500));
	for (const step of steps) if (step.startsWith("wait:")) await new Promise((resolve) => setTimeout(resolve, Number(step.slice(5))));
	else if (step.startsWith("frame:")) await mainWindow.webContents.mainFrame.frames[0]?.executeJavaScript(step.slice(6)).catch((error) => warn("capture", t("log.captureStepFailed"), error));
	else await mainWindow.webContents.executeJavaScript(step).catch((error) => warn("capture", t("log.captureStepFailed"), error));
	await new Promise((resolve) => setTimeout(resolve, 900));
	const image = await mainWindow.webContents.capturePage();
	await fs.writeFile(target, image.toPNG());
	app.exit(0);
}
function registerIpc() {
	const handle = (channel, fn) => ipcMain.handle(channel, async (_event, ...args) => {
		try {
			return await fn(...args);
		} catch (failure) {
			error(`command ${channel}`, failure);
			throw failure;
		}
	});
	handle("app:info", () => ({
		version: app.getVersion(),
		name: app.getName(),
		packaged: app.isPackaged,
		dataDir: getDataDir()
	}));
	handle("template:get", () => readTemplate());
	ipcMain.on("app:language", (event) => {
		event.returnValue = getLanguage();
	});
	handle("base:get", () => readBase());
	const changed = (fn) => async (...args) => {
		const result = await fn(...args);
		notifyLocalChange();
		return result;
	};
	handle("base:save", changed((cv) => writeBase(cv)));
	handle("base:bundled", () => readBundledBase());
	handle("base:export-json", (payload) => exportJson(mainWindow, payload));
	handle("base:import-json", () => importJson(mainWindow));
	handle("cvs:list", () => listCvs());
	handle("cvs:save", changed((cv) => writeCv(cv)));
	handle("cvs:delete", changed((id) => deleteCv(id)));
	handle("export:html", (payload) => exportHtml(mainWindow, payload));
	handle("export:pdf", (payload) => exportPdf(mainWindow, payload));
	handle("export:browser", (payload) => openInBrowser(payload));
	handle("data:open-folder", () => shell.openPath(getDataDir()));
	handle("log:write", (level, scope, message) => writeFromRenderer(level, scope, message));
	handle("log:open", () => shell.openPath(getLogFile()));
	handle("log:open-folder", () => shell.openPath(getLogDir()));
	handle("log:path", () => getLogFile());
	handle("clipboard:write", (text) => clipboard.writeText(clean(String(text ?? "").slice(0, 2e4))));
	handle("report:open", async ({ title, description, includeLog } = {}) => {
		const url = issueUrl(await defaultRepo() || "WolfGang-PRoxa/cv-studio", {
			title: String(title || "").slice(0, 200),
			description: clean(String(description || "").slice(0, 3e3)),
			version: `${app.getVersion()}${app.isPackaged ? "" : " (development)"}`,
			system: `${os.version()} (${os.release()}, ${process.arch})`,
			logLines: includeLog ? tail(50) : []
		});
		info("report", t("log.reportOpened"));
		return shell.openExternal(url);
	});
	const publicSettings = ({ github: { token, ...githubRest } = {}, sync: { key, salt, token: syncToken, ...syncRest } = {}, ...rest }) => ({
		...rest,
		github: githubRest,
		sync: syncRest
	});
	handle("settings:get", async () => publicSettings(await readSettings()));
	handle("settings:save", async (partial) => {
		const { token, ...githubRest } = partial?.github || {};
		const { sync: _ignored, ...withoutSync } = partial || {};
		const safe = partial?.github ? {
			...withoutSync,
			github: githubRest
		} : withoutSync;
		let firstChoice = false;
		if ("language" in safe) {
			if (!isLanguage(safe.language)) delete safe.language;
			else {
				firstChoice = !isLanguage((await readSettings()).language);
				setLanguage(safe.language);
			}
		}
		const saved = publicSettings(await writeSettings(safe));
		if (firstChoice) await matchSampleToLanguage(safe.language);
		return saved;
	});
	handle("window:displays", () => describeDisplays());
	handle("window:bounds", () => mainWindow ? mainWindow.getNormalBounds() : null);
	handle("github:status", () => status$2());
	handle("github:save-token", (token) => saveToken(token));
	handle("github:releases", () => listReleases());
	handle("github:publish", (payload) => publishRelease(payload, {
		makePdf: renderPdfBuffer,
		onProgress: (progress) => mainWindow?.webContents.send("github:progress", progress)
	}));
	handle("github:delete-release", (release) => deleteRelease(release));
	handle("github:open", (url) => {
		if (/^https:\/\/github\.com\//.test(String(url))) return shell.openExternal(url);
		return false;
	});
	handle("sync:status", () => getStatus());
	handle("sync:choose-folder", () => chooseFolder());
	handle("sync:dismiss-notice", () => dismissNotice());
	handle("sync:providers", () => cloudProviders());
	handle("sync:enable-cloud", (provider, options) => enableCloud(String(provider || ""), { choose: Boolean(options?.choose) }));
	handle("sync:cancel-sign-in", () => cancelSignIn());
	handle("sync:account", () => cloudAccount());
	handle("sync:link", (provider) => linkProvider(String(provider || "")));
	handle("sync:unlink", (id) => unlinkIdentity(id));
	handle("sync:disable", () => disable());
	handle("sync:now", () => syncNow());
	handle("shortcuts:status", () => status$1());
	handle("shortcuts:create", (id, options) => create(String(id), { confirmReplace: options?.confirmReplace === true }));
	handle("shortcuts:remove", (id) => remove(String(id)));
	handle("shortcuts:reveal", (id) => reveal$1(String(id)));
	handle("update:check", () => checkForUpdates());
	handle("update:status", () => getUpdateStatus());
	handle("update:install", () => installUpdateNow());
}
export {};
