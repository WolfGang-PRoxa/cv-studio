// Nouveautés affichées une fois après une mise à jour (Paramètres › Mises à jour), lues dans le journal des
// modifications livré avec l'application, dans la langue de l'interface.

import { app } from 'electron';

import * as storage from './storage';
import type { WhatsNew } from '../shared/api';
import { notesBetween } from '../shared/changelog';
import { getLanguage } from '../shared/i18n';
import changelogEn from '../../CHANGELOG.md?raw';
import changelogFr from '../../CHANGELOG.fr.md?raw';

/** Les nouveautés ont été vues, ou n'ont pas à l'être : elles ne s'afficheront plus pour cette version. */
export async function markSeen(): Promise<void> {
  await storage.writeSettings({ updates: { lastVersion: app.getVersion() } });
}

/**
 * Nouveautés depuis la dernière version lancée sur ce poste ; null s'il n'y a rien à montrer (même version,
 * première installation, option désactivée).
 */
export async function pendingNotes(): Promise<WhatsNew | null> {
  const { updates } = await storage.readSettings();
  const version = app.getVersion();
  if (updates.lastVersion === version) return null;
  const changelog = getLanguage() === 'fr' ? changelogFr : changelogEn;
  const releases =
    updates.showNotes && updates.lastVersion ? notesBetween(changelog, updates.lastVersion, version) : [];
  if (releases.length) return { version, releases };
  await markSeen();
  return null;
}
