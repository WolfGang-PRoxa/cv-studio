// Journal de l'application : %APPDATA%\CV Studio\logs\cv-studio.log (jamais dans le dossier synchronisé).
// Chaque ligne porte la date, le niveau et la version ; rotation à 1 Mo sur 3 fichiers ;
// les secrets et le dossier personnel sont masqués avant l'écriture (voir log-core.js).

import { app } from 'electron';
import os from 'node:os';
import path from 'node:path';

import {
  adoptLegacyLogs,
  createLogFile,
  describe,
  formatLine,
  LOG_BASE,
  redact,
  type Level,
  type LogFile,
} from './log-core';
import { t } from '../shared/i18n';

let logFile: LogFile | null = null;
let home = '';

/** Prépare le journal ; à appeler dès que le dossier userData est fixé. */
export function initLogger() {
  home = os.homedir();
  const dir = path.join(app.getPath('userData'), 'logs');
  adoptLegacyLogs(dir);
  logFile = createLogFile({ dir });
  info(
    'app',
    t(app.isPackaged ? 'log.startInstalled' : 'log.startDev', { version: app.getVersion() }) +
      ' — ' +
      `${os.version()} ${os.release()} ${process.arch}, Electron ${process.versions.electron}`,
  );
}

export const clean = (text: unknown): string => redact(text, { home });

function write(level: Level, scope: string, args: unknown[]): void {
  const message = clean(args.map(describe).join(' '));
  const line = formatLine({ level, version: app.getVersion(), scope, message });
  if (!app.isPackaged) (level === 'INFO' ? process.stdout : process.stderr).write(line);
  logFile?.write(line);
}

export const info = (scope: string, ...args: unknown[]): void => write('INFO', scope, args);
export const warn = (scope: string, ...args: unknown[]): void => write('WARN', scope, args);
export const error = (scope: string, ...args: unknown[]): void => write('ERROR', scope, args);

/** Entrée envoyée par la fenêtre : niveau et partie de l'application contrôlés. */
export function writeFromRenderer(level: unknown, scope: unknown, message: unknown): void {
  const known: Record<string, typeof info> = { error, warn, info };
  const target = known[String(level)] || info;
  target(`window${scope ? `:${String(scope).slice(0, 40)}` : ''}`, String(message ?? '').slice(0, 8000));
}

export function getLogFile(): string {
  return logFile?.file || path.join(app.getPath('userData'), 'logs', `${LOG_BASE}.log`);
}

export function getLogDir(): string {
  return path.dirname(getLogFile());
}

/** Dernières lignes du journal (déjà sans secrets), pour un signalement. */
export function tail(count = 50): string[] {
  return logFile ? logFile.tail(count).map(clean) : [];
}
