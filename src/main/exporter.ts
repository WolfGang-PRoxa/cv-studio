// Export des CV : fichier HTML autonome, PDF (moteur d'impression de Chromium)
// et ouverture dans le navigateur par défaut.

import { app, BrowserWindow, dialog, shell } from 'electron';
import fs from 'node:fs/promises';
import path from 'node:path';
import { t } from '../shared/i18n';
import type { ImportResult, SaveResult } from '../shared/api';

type Parent = BrowserWindow | null;

function safeFileName(name: unknown, extension: string): string {
  const base =
    String(name || 'CV')
      .replace(/[<>:"/\\|?*\u0000-\u001f]/g, '')
      .trim() || 'CV';
  return `${base}.${extension}`;
}

async function writeTempHtml(html: string, name = 'apercu'): Promise<string> {
  const dir = path.join(app.getPath('temp'), 'cv-studio');
  await fs.mkdir(dir, { recursive: true });
  const file = path.join(dir, safeFileName(`${name}-${Date.now()}`, 'html'));
  await fs.writeFile(file, html, 'utf8');
  return file;
}

/** Boîte d'enregistrement, rattachée à la fenêtre si elle existe. */
const showSaveDialog = (parent: Parent, options: Electron.SaveDialogOptions) =>
  parent ? dialog.showSaveDialog(parent, options) : dialog.showSaveDialog(options);

export async function exportHtml(parent: Parent, { html, name }: { html: string; name: string }): Promise<SaveResult> {
  const { canceled, filePath } = await showSaveDialog(parent, {
    title: t('export.htmlTitle'),
    defaultPath: path.join(app.getPath('documents'), safeFileName(name, 'html')),
    filters: [{ name: t('export.webPage'), extensions: ['html'] }],
  });
  if (canceled || !filePath) return { canceled: true };
  await fs.writeFile(filePath, html, 'utf8');
  return { canceled: false, filePath };
}

export async function exportPdf(parent: Parent, { html, name }: { html: string; name: string }): Promise<SaveResult> {
  const { canceled, filePath } = await showSaveDialog(parent, {
    title: t('export.pdfTitle'),
    defaultPath: path.join(app.getPath('documents'), safeFileName(name, 'pdf')),
    filters: [{ name: t('export.pdfDocument'), extensions: ['pdf'] }],
  });
  if (canceled || !filePath) return { canceled: true };
  await fs.writeFile(filePath, await renderPdfBuffer(html));
  return { canceled: false, filePath };
}

/** Produit le PDF d'une page HTML de CV avec le moteur d'impression de Chromium. */
export async function renderPdfBuffer(html: string): Promise<Buffer> {
  const source = await writeTempHtml(html, 'export');
  const printer = new BrowserWindow({
    show: false,
    width: 1240,
    height: 1754,
    // Session à part : Chromium partage le zoom entre les pages locales d'une même session, et le PDF ne doit
    // pas suivre la taille de l'interface.
    webPreferences: { sandbox: true, contextIsolation: true, javascript: true, partition: 'cv-export' },
  });
  try {
    await printer.loadFile(source);
    // Laisse le temps aux images intégrées et aux polices de se décoder.
    await new Promise((resolve) => setTimeout(resolve, 400));
    return await printer.webContents.printToPDF({
      printBackground: true,
      preferCSSPageSize: true,
    });
  } finally {
    printer.destroy();
    fs.rm(source, { force: true }).catch(() => {});
  }
}

export async function openInBrowser({ html, name }: { html: string; name: string }): Promise<{ filePath: string }> {
  const file = await writeTempHtml(html, name);
  const error = await shell.openPath(file);
  if (error) throw new Error(error);
  return { filePath: file };
}

export async function exportJson(parent: Parent, { data, name }: { data: unknown; name: string }): Promise<SaveResult> {
  const { canceled, filePath } = await showSaveDialog(parent, {
    title: t('export.baseTitle'),
    defaultPath: path.join(app.getPath('documents'), safeFileName(name, 'json')),
    filters: [{ name: t('export.jsonData'), extensions: ['json'] }],
  });
  if (canceled || !filePath) return { canceled: true };
  await fs.writeFile(filePath, JSON.stringify(data, null, 2), 'utf8');
  return { canceled: false, filePath };
}

export async function importJson(parent: Parent): Promise<ImportResult> {
  const options: Electron.OpenDialogOptions = {
    title: t('export.importTitle'),
    properties: ['openFile'],
    filters: [{ name: t('export.jsonData'), extensions: ['json'] }],
  };
  const { canceled, filePaths } = parent
    ? await dialog.showOpenDialog(parent, options)
    : await dialog.showOpenDialog(options);
  if (canceled || !filePaths?.length) return { canceled: true };
  const data = JSON.parse(await fs.readFile(filePaths[0], 'utf8'));
  return { canceled: false, data };
}
