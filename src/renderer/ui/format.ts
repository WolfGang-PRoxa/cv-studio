import { formatDate, t } from '../../shared/i18n';

/** Date et heure d'un enregistrement (« 12 December 2026 at 10:42 »), vide sans date. */
export function formatDateTime(iso: string | null | undefined): string {
  if (!iso) return '';
  const date = new Date(iso);
  return t('date.at', {
    date: formatDate(date, { day: 'numeric', month: 'long', year: 'numeric' }),
    time: formatDate(date, { hour: '2-digit', minute: '2-digit' }),
  });
}
