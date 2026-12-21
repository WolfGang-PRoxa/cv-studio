// Icône de la zone de notification (en bas à droite de la barre des tâches). Elle n'existe que si
// l'option « Garder CV Studio dans la zone de notification » est cochée (Paramètres › Fenêtre) :
// fermer la fenêtre la cache alors au lieu de quitter l'application, qu'on quitte depuis le menu de l'icône.

import { Menu, nativeImage, Tray, type NativeImage } from 'electron';

import { t } from '../shared/i18n';
import windowIcon from '../renderer/assets/icon.png?asset';

let tray: Tray | null = null;

export interface TrayActions {
  /** Montre la fenêtre et lui donne le focus. */
  open(): void;
  /** Quitte vraiment l'application. */
  quit(): void;
}

/**
 * Logo de l'application, en une image par échelle d'affichage : 16 px à 100 %, 20 px à 125 %, 24 px à 150 %,
 * 32 px à 200 %… Windows prend celle de l'écran.
 */
function trayImage(): NativeImage {
  const logo = nativeImage.createFromPath(windowIcon);
  if (logo.isEmpty()) return logo;
  const image = nativeImage.createEmpty();
  for (const scaleFactor of [1, 1.25, 1.5, 2, 2.5, 3]) {
    const size = Math.round(16 * scaleFactor);
    const buffer = logo.resize({ width: size, height: size, quality: 'best' }).toPNG();
    image.addRepresentation({ scaleFactor, width: size, height: size, buffer });
  }
  return image;
}

function trayMenu(actions: TrayActions): Menu {
  return Menu.buildFromTemplate([
    { label: t('tray.open'), click: () => actions.open() },
    { type: 'separator' },
    { label: t('tray.quit'), click: () => actions.quit() },
  ]);
}

/** Crée l'icône si elle n'existe pas encore, sinon remet son menu dans la langue actuelle. */
export function showTray(actions: TrayActions): void {
  if (!tray) {
    tray = new Tray(trayImage());
    tray.on('click', () => actions.open());
    tray.on('double-click', () => actions.open());
  }
  tray.setToolTip('CV Studio');
  tray.setContextMenu(trayMenu(actions));
}

export function hideTray(): void {
  tray?.destroy();
  tray = null;
}

export function hasTray(): boolean {
  return tray !== null;
}

/** Bulle affichée la première fois que la fenêtre se cache : l'application tourne encore. */
export function announceBackground(): void {
  tray?.displayBalloon({
    title: t('tray.notice.title'),
    content: t('tray.notice.message'),
    iconType: 'info',
    respectQuietTime: true,
  });
}
