// « Signaler un problème » : ouvre la page « New issue » du dépôt de CV Studio sur GitHub,
// déjà remplie (version, Windows, description et, au choix, les dernières lignes du journal).

import { useRef } from 'react';

import { t } from '../../shared/i18n';
import { Button } from '../ui/Button';
import { openDialog, type CloseDialog } from '../ui/dialog';
import { errorMessage } from '../ui/errors';
import { toast } from '../ui/toast';

function ReportForm({ close }: { close: CloseDialog<boolean> }) {
  const title = useRef<HTMLInputElement>(null);
  const description = useRef<HTMLTextAreaElement>(null);
  const includeLog = useRef<HTMLInputElement>(null);
  return (
    <form
      method="dialog"
      className="dialog-body"
      onSubmit={async (event) => {
        event.preventDefault();
        try {
          await window.studio.openReport({
            title: title.current?.value ?? '',
            description: description.current?.value ?? '',
            includeLog: includeLog.current?.checked ?? true,
          });
          close(true);
          toast(t('report.opened'), { duration: 6000 });
        } catch (error) {
          toast(t('report.openFailed', { error: errorMessage(error) }), { type: 'error', error });
        }
      }}
    >
      <h2>{t('report.button')}</h2>
      <p>{t('report.intro')}</p>
      <label className="field">
        <span className="field-label">{t('report.title')}</span>
        <input
          ref={title}
          className="input"
          type="text"
          maxLength={200}
          placeholder={t('report.titlePlaceholder')}
          data-autofocus
        />
      </label>
      <label className="field">
        <span className="field-label">{t('report.description')}</span>
        <textarea
          ref={description}
          className="input"
          rows={5}
          maxLength={3000}
          placeholder={t('report.descriptionPlaceholder')}
        />
      </label>
      <label className="field field--inline">
        <input ref={includeLog} type="checkbox" defaultChecked />
        <span className="field-label">{t('report.includeLog')}</span>
      </label>
      <div className="dialog-actions">
        <Button onClick={() => close(false)}>{t('common.cancel')}</Button>
        <button type="submit" className="btn btn--primary">
          {t('report.submit')}
        </button>
      </div>
    </form>
  );
}

export function reportProblemDialog(): Promise<boolean | null> {
  return openDialog<boolean>((close) => <ReportForm close={close} />);
}
