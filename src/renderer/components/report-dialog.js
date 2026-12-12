// « Signaler un problème » : ouvre la page « New issue » du dépôt de CV Studio sur GitHub,
// déjà remplie (version, Windows, description et, au choix, les dernières lignes du journal).

import { h, button, openDialog, toast, errorMessage } from '../lib/dom.js';
import { t } from '../../shared/i18n.js';

export function reportProblemDialog() {
  return openDialog((close) => {
    const title = h('input', {
      class: 'input',
      type: 'text',
      maxlength: 200,
      placeholder: t('report.titlePlaceholder'),
      autofocus: true,
    });
    const description = h('textarea', {
      class: 'input',
      rows: 5,
      maxlength: 3000,
      placeholder: t('report.descriptionPlaceholder'),
    });
    const includeLog = h('input', { type: 'checkbox', checked: true });
    return h(
      'form',
      {
        method: 'dialog',
        class: 'dialog-body',
        onSubmit: async (event) => {
          event.preventDefault();
          try {
            await window.studio.openReport({
              title: title.value,
              description: description.value,
              includeLog: includeLog.checked,
            });
            close(true);
            toast(t('report.opened'), { duration: 6000 });
          } catch (error) {
            toast(t('report.openFailed', { error: errorMessage(error) }), { type: 'error', error });
          }
        },
      },
      h('h2', {}, t('report.button')),
      h('p', {}, t('report.intro')),
      h('label', { class: 'field' }, h('span', { class: 'field-label' }, t('report.title')), title),
      h('label', { class: 'field' }, h('span', { class: 'field-label' }, t('report.description')), description),
      h(
        'label',
        { class: 'field field--inline' },
        includeLog,
        h('span', { class: 'field-label' }, t('report.includeLog')),
      ),
      h(
        'div',
        { class: 'dialog-actions' },
        button(t('common.cancel'), { onClick: () => close(false) }),
        h('button', { type: 'submit', class: 'btn btn--primary' }, t('report.submit')),
      ),
    );
  });
}
