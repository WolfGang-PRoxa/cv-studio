// Bouton « Buy Me a Coffee » (soutien au développeur), que seul le propriétaire des applications peut masquer.
//
// Mécanisme commun à toutes les applications de WolfGang-PRoxa (même fichier, même règle que Lantern) :
// - dossier commun à ces applications sur le PC : %APPDATA%\WolfGang-PRoxa (~/.config/wolfgang-proxa ailleurs) ;
// - choix « masquer le bouton » dans soutien.json de ce dossier ({ "masque": true }) : masqué dans une application,
//   le bouton l'est dans toutes celles qui lisent ce fichier ;
// - le choix ne compte, et le réglage n'apparaît dans les paramètres, que si le propriétaire est reconnu sur ce PC
//   (compte de synchronisation lié à son compte GitHub, vérifié par le service) ; pour tout autre utilisateur le
//   bouton reste affiché, même si le fichier existe.

import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';

import * as storage from './storage';
import { cloudAccount } from './sync';
import type { SupportStatus } from '../shared/api';
import { t } from '../shared/i18n';

export const SUPPORT_URL = 'https://buymeacoffee.com/wolfgang_proxa';

/** Compte GitHub WolfGang-PRoxa, par son identifiant numérique : il ne change pas si le nom du compte change. */
const OWNER_IDENTITY = 'github:194086681';

/** Dossier commun aux applications de WolfGang-PRoxa (WOLFGANG_PROXA_DIR le remplace, pour les tests). */
function publisherDir(): string {
  if (process.env.WOLFGANG_PROXA_DIR) return process.env.WOLFGANG_PROXA_DIR;
  if (process.platform === 'win32')
    return path.join(process.env.APPDATA || path.join(os.homedir(), 'AppData', 'Roaming'), 'WolfGang-PRoxa');
  return path.join(process.env.XDG_CONFIG_HOME || path.join(os.homedir(), '.config'), 'wolfgang-proxa');
}

const preferenceFile = () => path.join(publisherDir(), 'soutien.json');

async function readPreference(): Promise<{ masque?: unknown }> {
  try {
    const value = JSON.parse(await fs.readFile(preferenceFile(), 'utf8'));
    return value && typeof value === 'object' ? value : {};
  } catch {
    return {}; // Absent ou illisible : le bouton reste affiché.
  }
}

/** Réponses du service, par compte : une seule demande par lancement tant que les identités ne changent pas. */
const ownerByAccount = new Map<string, boolean>();

/** À appeler quand une identité est ajoutée au compte ou retirée. */
export function forgetOwner(): void {
  ownerByAccount.clear();
}

/** Hors ligne, sans compte ou avec un autre compte : non. Seules les réponses du service sont gardées. */
async function isOwner(): Promise<boolean> {
  const { sync } = await storage.readSettings();
  if (sync.mode !== 'cloud') return false;
  const known = ownerByAccount.get(sync.account);
  if (known !== undefined) return known;
  try {
    const { identities } = await cloudAccount();
    const owner = identities.some(({ id }) => id === OWNER_IDENTITY);
    ownerByAccount.set(sync.account, owner);
    return owner;
  } catch {
    return false;
  }
}

export async function supportStatus(): Promise<SupportStatus> {
  const canHide = await isOwner();
  return { canHide, hidden: canHide && (await readPreference()).masque === true };
}

/** Masque ou réaffiche le bouton (propriétaire seulement), pour toutes les applications de ce PC. */
export async function setSupportHidden(hidden: boolean): Promise<SupportStatus> {
  if (!(await isOwner())) throw new Error(t('support.ownerOnly'));
  const next = { ...(await readPreference()), masque: hidden, modifie: new Date().toISOString() };
  await fs.mkdir(publisherDir(), { recursive: true });
  const temporary = `${preferenceFile()}.${process.pid}.tmp`;
  await fs.writeFile(temporary, `${JSON.stringify(next, null, 2)}\n`, 'utf8');
  await fs.rename(temporary, preferenceFile());
  return supportStatus();
}
