import type { UpdateSettings, UpdateStatus } from '../../shared/api';
import { t } from '../../shared/i18n';

/** Phrase décrivant l'état des mises à jour (bandeau et Paramètres). */
export function describeUpdate(
  status: UpdateStatus | null | undefined,
  { installOnQuit }: Pick<UpdateSettings, 'installOnQuit'>,
): string {
  switch (status?.state) {
    case 'checking':
      return t('update.status.checking');
    case 'available':
      return status.manual
        ? t('update.status.availableManual', { version: status.version })
        : t('update.status.available', { version: status.version });
    case 'downloading':
      return t('update.status.downloading', { percent: status.percent ?? 0 });
    case 'downloaded':
      return installOnQuit
        ? t('update.status.downloaded', { version: status.version })
        : t('update.status.downloadedManual', { version: status.version });
    case 'up-to-date':
      return t('update.status.upToDate');
    case 'unavailable':
      return status.message ?? '';
    case 'error':
      return t('update.status.error', { message: status.message });
    default:
      return t('update.status.idle');
  }
}
