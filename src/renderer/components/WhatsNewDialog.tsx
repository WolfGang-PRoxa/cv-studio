// Nouveautés affichées une fois après une mise à jour, tirées du journal des modifications.

import type { ReactNode } from 'react';

import type { WhatsNew } from '../../shared/api';
import { notesBlocks, notesSpans } from '../../shared/changelog';
import { formatDate, t } from '../../shared/i18n';
import { Button } from '../ui/Button';
import { openDialog } from '../ui/dialog';

function inline(text: string): ReactNode[] {
  return notesSpans(text).map((span, index) => {
    if (span.type === 'strong') return <strong key={index}>{span.text}</strong>;
    if (span.type === 'code') return <code key={index}>{span.text}</code>;
    if (span.type === 'link')
      return (
        <a key={index} href={span.url} target="_blank" rel="noreferrer">
          {span.text}
        </a>
      );
    return span.text;
  });
}

function Notes({ body }: { body: string }) {
  return notesBlocks(body).map((block, index) => {
    if (block.type === 'list')
      return (
        <ul key={index}>
          {block.items.map((item, position) => (
            <li key={position}>{inline(item)}</li>
          ))}
        </ul>
      );
    return block.type === 'heading' ? (
      <h4 key={index}>{inline(block.text)}</h4>
    ) : (
      <p key={index}>{inline(block.text)}</p>
    );
  });
}

export function whatsNewDialog({ version, releases }: WhatsNew): Promise<true | null> {
  return openDialog<true>((close) => (
    <div className="dialog-body dialog-body--wide">
      <h2>{t('whatsNew.title', { version })}</h2>
      <div className="release-notes" tabIndex={0} role="group" aria-label={t('whatsNew.title', { version })}>
        {releases.map((release) => (
          <section key={release.version}>
            <h3>
              {t('whatsNew.version', { version: release.version })}
              {release.date ? (
                <span className="muted">{` · ${formatDate(release.date, { dateStyle: 'long', timeZone: 'UTC' })}`}</span>
              ) : null}
            </h3>
            <Notes body={release.body} />
          </section>
        ))}
      </div>
      <p className="field-hint">{t('whatsNew.setting')}</p>
      <div className="dialog-actions">
        <Button variant="primary" onClick={() => close(true)}>
          {t('whatsNew.ok')}
        </Button>
      </div>
    </div>
  ));
}
