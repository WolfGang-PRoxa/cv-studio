// Commandes et messages entre le processus principal et la fenêtre, typés par le contrat
// de src/shared/api.ts (IpcCommands, IpcEvents).

import { ipcMain, type BrowserWindow } from 'electron';

import * as log from './logger';
import type { IpcArgs, IpcChannel, IpcEvents, IpcResult } from '../shared/api';

/**
 * Commande appelée par la fenêtre. Toute commande en échec est notée dans le journal, avec son nom,
 * puis l'erreur est renvoyée à la fenêtre.
 */
export function handle<K extends IpcChannel>(
  channel: K,
  fn: (...args: IpcArgs<K>) => IpcResult<K> | Promise<IpcResult<K>>,
): void {
  ipcMain.handle(channel, async (_event, ...args) => {
    try {
      return await fn(...(args as IpcArgs<K>));
    } catch (failure) {
      log.error(`command ${channel}`, failure);
      throw failure;
    }
  });
}

/** Message envoyé à la fenêtre, si elle existe. */
export function send<E extends keyof IpcEvents>(
  win: BrowserWindow | null | undefined,
  event: E,
  ...payload: IpcEvents[E] extends void ? [] : [IpcEvents[E]]
): void {
  win?.webContents.send(event, ...payload);
}
