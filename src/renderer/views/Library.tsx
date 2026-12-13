// Vue « Mes CV » : consultation des CV générés, aperçu et exports.

import { useEffect, useRef, useState, type FormEvent } from 'react';

import type { CvRelease, PublishPayload, PublishProgress } from '../../shared/api';
import { applyEdits, cleanEdits } from '../../shared/cv/edits';
import { clone, newId } from '../../shared/cv/ids';
import { buildTree, indexTree } from '../../shared/cv/schema';
import type { Cv, GeneratedCv } from '../../shared/cv/types';
import { slugify, suggestTag, validateCvTag } from '../../shared/github-tags';
import { t } from '../../shared/i18n';
import type { ViewProps } from '../App';
import { Preview } from '../components/Preview';
import { api, deleteCv, renderExport, renderPdf, saveCv, state, useAppState } from '../lib/state';
import { Button } from '../ui/Button';
import { confirmDialog, openDialog, promptDialog, type CloseDialog } from '../ui/dialog';
import { errorMessage } from '../ui/errors';
import { formatDateTime } from '../ui/format';
import { Icon } from '../ui/Icon';
import { toast } from '../ui/toast';

/** CV affiché à la dernière visite de la vue ('base' : le CV de référence). */
let lastSelected: string | null = null;

function isOutdated(cv: GeneratedCv): boolean {
  return (cv.baseRevision || 0) < (state.base.revision || 0);
}

/**
 * Met à jour l'instantané d'un CV à partir de la base actuelle, en conservant les éléments masqués et les
 * textes modifiés dans ce CV.
 */
export function refreshFromBase(cv: GeneratedCv): GeneratedCv {
  const edits = cleanEdits(state.base, cv.edits);
  const snapshot = applyEdits(clone(state.base), edits);
  const known = indexTree(buildTree(snapshot));
  return {
    ...cv,
    snapshot,
    edits,
    baseRevision: state.base.revision,
    hidden: (cv.hidden || []).filter((id) => known.has(id)),
  };
}

/* -- Exports ------------------------------------------------------------ */

async function exportCv(cv: Cv, hidden: string[], format: 'pdf' | 'html', name: string) {
  try {
    const result =
      format === 'pdf'
        ? await api.exportPdf(renderPdf(cv, hidden), name)
        : await api.exportHtml(renderExport(cv, hidden), name);
    if (!result.canceled) toast(t('library.exported', { path: result.filePath }));
  } catch (error) {
    toast(t('library.exportFailed', { error: errorMessage(error) }), { type: 'error', duration: 6000, error });
  }
}

async function openBrowser(cv: Cv, hidden: string[], name: string) {
  try {
    await api.openInBrowser(renderExport(cv, hidden), name);
  } catch (error) {
    toast(t('library.openFailed', { error: errorMessage(error) }), { type: 'error', error });
  }
}

/* -- Publication sur GitHub ------------------------------------------ */

/** Le contenu publié a changé depuis `iso` (le nom n'en fait pas partie). */
function contentChangedAfter(cv: GeneratedCv, iso: string): boolean {
  return String(cv.contentUpdatedAt || cv.updatedAt) > String(iso);
}

function stepLabel(progress: PublishProgress): string {
  switch (progress.step) {
    case 'files':
      return t('library.publish.step.files');
    case 'release':
      return t('library.publish.step.release');
    case 'upload':
      return t('library.publish.step.upload', {
        name: progress.name,
        index: (progress.index ?? 0) + 1,
        total: progress.total,
      });
    case 'publish':
      return t('library.publish.step.publish');
    default:
      return '';
  }
}

interface PublishFormProps {
  cv: GeneratedCv;
  taken: string[];
  published: number;
  close: CloseDialog<CvRelease>;
}

function PublishForm({ cv, taken, published, close }: PublishFormProps) {
  const { tag } = suggestTag(cv.name, taken);
  const fileStem = `CV-${slugify(cv.name)}`.replace(/^CV-cv-/i, 'CV-');
  const name = useRef<HTMLInputElement>(null);
  const tagInput = useRef<HTMLInputElement>(null);
  const file = useRef<HTMLInputElement>(null);
  const notes = useRef<HTMLTextAreaElement>(null);
  const pdf = useRef<HTMLInputElement>(null);
  const html = useRef<HTMLInputElement>(null);
  const [error, setError] = useState<string | null>(null);
  const [progress, setProgress] = useState<string | null>(null);
  const busy = progress !== null;

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    const tagValue = tagInput.current!.value.trim();
    const stem =
      file
        .current!.value.trim()
        .replace(/[<>:"/\\|?*\u0000-\u001f]/g, '')
        .replace(/\s+/g, '-') || fileStem;
    const problem =
      validateCvTag(tagValue) ||
      (taken.includes(tagValue) ? t('library.publish.tagTaken') : null) ||
      (!pdf.current!.checked && !html.current!.checked ? t('library.publish.chooseFile') : null);
    if (problem) {
      setError(t('library.publish.invalid', { problem }));
      return;
    }
    setError(null);
    setProgress('');
    const off = api.github.onProgress((step) => setProgress(stepLabel(step)));
    try {
      const files: PublishPayload['files'] = [];
      if (pdf.current!.checked)
        files.push({ kind: 'pdf', name: `${stem}.pdf`, html: renderPdf(cv.snapshot, cv.hidden) });
      if (html.current!.checked)
        files.push({ kind: 'html', name: `${stem}.html`, html: renderExport(cv.snapshot, cv.hidden) });
      const result = await api.github.publish({
        cvId: cv.id,
        revision: cv.baseRevision ?? null,
        tag: tagValue,
        name: name.current!.value.trim() || tagValue,
        notes: notes.current!.value,
        files,
      });
      close(result);
    } catch (failure) {
      setError(t('library.publish.failed', { error: errorMessage(failure) }));
      setProgress(null);
    } finally {
      off();
    }
  }

  return (
    <form method="dialog" className="dialog-body dialog-body--wide" onSubmit={onSubmit}>
      <h2>{t('library.publish.title')}</h2>
      <p className="muted">{t('library.publish.intro')}</p>
      <div className="fields">
        <label className="field">
          <span className="field-label">{t('library.publish.name')}</span>
          <input
            ref={name}
            className="input"
            type="text"
            defaultValue={t('library.publish.defaultName', { name: cv.name, number: published + 1 })}
          />
        </label>
        <label className="field">
          <span className="field-label">{t('library.publish.tag')}</span>
          <input ref={tagInput} className="input" type="text" defaultValue={tag} spellCheck={false} />
        </label>
        <label className="field">
          <span className="field-label">{t('library.publish.files')}</span>
          <input ref={file} className="input" type="text" defaultValue={fileStem} spellCheck={false} />
        </label>
        <div className="row">
          <label className="field field--inline">
            <input ref={pdf} type="checkbox" defaultChecked />
            <span className="field-label">PDF</span>
          </label>
          <label className="field field--inline">
            <input ref={html} type="checkbox" defaultChecked />
            <span className="field-label">{t('library.publish.htmlPage')}</span>
          </label>
        </div>
        <label className="field">
          <span className="field-label">{t('report.description')}</span>
          <textarea ref={notes} className="input" rows={3} placeholder={t('library.publish.notesPlaceholder')} />
        </label>
      </div>
      <p className="form-error" hidden={!error}>
        {error}
      </p>
      <p className="muted" hidden={!busy}>
        {progress}
      </p>
      <div className="dialog-actions">
        <Button disabled={busy} onClick={() => close(null)}>
          {t('common.cancel')}
        </Button>
        <button type="submit" className="btn btn--primary" disabled={busy}>
          <Icon name="upload" size={17} />
          <span>{t('library.publish')}</span>
        </button>
      </div>
    </form>
  );
}

async function publish(cv: GeneratedCv) {
  let remote: CvRelease[] = [];
  try {
    remote = await api.github.releases();
  } catch (error) {
    const ok = await confirmDialog({
      title: t('library.publish.unreachable.title'),
      message: t('library.publish.unreachable.message', { error: errorMessage(error) }),
      confirmLabel: t('common.continue'),
    });
    if (!ok) return;
  }
  const taken = [...remote.map((release) => release.tag), ...(cv.releases || []).map((release) => release.tag)];
  const published = remote.filter((release) => release.cvId === cv.id).length || (cv.releases || []).length;
  const release = await openDialog<CvRelease>((close) => (
    <PublishForm cv={cv} taken={taken} published={published} close={close} />
  ));
  if (!release) return;
  const latest = state.cvs.find((item) => item.id === cv.id) || cv;
  await saveCv({
    ...latest,
    releases: [...(latest.releases || []).filter((item) => item.tag !== release.tag), release],
  });
  toast(t('library.published', { tag: release.tag }));
}

async function syncReleases(cv: GeneratedCv) {
  try {
    const remote = (await api.github.releases()).filter((release) => release.cvId === cv.id);
    await saveCv({ ...cv, releases: remote });
    toast(remote.length ? t('library.releases.found', { count: remote.length }) : t('library.releases.notFound'));
  } catch (error) {
    toast(t('library.releases.readFailed', { error: errorMessage(error) }), { type: 'error', duration: 6000, error });
  }
}

async function removeRelease(cv: GeneratedCv, release: CvRelease) {
  const ok = await confirmDialog({
    title: t('library.releases.delete.title'),
    message: t('library.releases.delete.message', { name: release.name, tag: release.tag }),
    confirmLabel: t('common.delete'),
    danger: true,
  });
  if (!ok) return;
  try {
    await api.github.deleteRelease({ id: release.id, tag: release.tag });
    await saveCv({ ...cv, releases: (cv.releases || []).filter((item) => item.tag !== release.tag) });
    toast(t('library.releases.deleted'));
  } catch (error) {
    toast(t('library.releases.deleteFailed', { error: errorMessage(error) }), { type: 'error', duration: 6000, error });
  }
}

function Releases({ cv }: { cv: GeneratedCv }) {
  const releases = [...(cv.releases || [])].sort((a, b) => String(b.publishedAt).localeCompare(String(a.publishedAt)));
  const last = releases[0];
  return (
    <section className="releases">
      <div className="releases-head">
        <strong>
          <Icon name="upload" size={15} />
          {` ${t('library.releases.title', { count: releases.length })}`}
        </strong>
        {last && contentChangedAfter(cv, last.publishedAt) ? (
          <span className="badge badge--warning">{t('library.releases.changed')}</span>
        ) : null}
        <Button icon="refresh" size="small" title={t('library.releases.refreshTitle')} onClick={() => syncReleases(cv)}>
          {t('library.releases.refresh')}
        </Button>
      </div>
      {releases.length ? (
        <ul className="release-list">
          {releases.map((release) => (
            <li key={release.tag} className="release">
              <div className="release-body">
                <a href={release.url} target="_blank" rel="noopener">
                  {release.name}
                </a>
                <span className="muted">{`${release.tag} · ${formatDateTime(release.publishedAt)}`}</span>
              </div>
              <div className="release-assets">
                {(release.assets || []).map((asset) => (
                  <a
                    key={asset.name}
                    className="badge"
                    href={asset.url}
                    target="_blank"
                    rel="noopener"
                    title={t('library.releases.download', { name: asset.name })}
                  >
                    {(asset.name.split('.').pop() ?? '').toUpperCase()}
                  </a>
                ))}
                <Button
                  icon="trash"
                  size="small"
                  title={t('library.releases.deleteTitle')}
                  variant="ghost-danger"
                  onClick={() => removeRelease(cv, release)}
                />
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <p className="muted">{t('library.releases.none')}</p>
      )}
    </section>
  );
}

/* -- Vue ------------------------------------------------------------------ */

/** CV à afficher : celui demandé, sinon le dernier affiché s'il existe encore, sinon le premier. */
function initialSelection(requested: unknown): string {
  const wanted = typeof requested === 'string' ? requested : lastSelected;
  if (wanted === 'base' || (wanted && state.cvs.some((cv) => cv.id === wanted))) return wanted;
  return state.cvs[0]?.id || 'base';
}

export function Library({ params, navigate }: ViewProps) {
  const base = useAppState((s) => s.base, ['base']);
  const cvs = useAppState((s) => s.cvs, ['cvs']);
  const [selectedId, setSelectedId] = useState<string | null>(() => initialSelection(params.cvId));
  useEffect(() => {
    lastSelected = selectedId;
  }, [selectedId]);

  const cv = selectedId === 'base' ? null : cvs.find((item) => item.id === selectedId) || null;

  async function rename(item: GeneratedCv) {
    const name = await promptDialog({
      title: t('library.rename.title'),
      label: t('library.rename.label'),
      value: item.name,
      confirmLabel: t('common.rename'),
    });
    if (!name) return;
    await saveCv({ ...item, name });
    toast(t('library.renamed'));
  }

  async function duplicate(item: GeneratedCv) {
    const copy = {
      ...clone(item),
      id: newId('cv'),
      name: t('library.copyName', { name: item.name }),
      createdAt: new Date().toISOString(),
      releases: [],
    };
    const saved = await saveCv(copy);
    setSelectedId(saved.id);
    toast(t('library.duplicated'));
  }

  async function remove(item: GeneratedCv) {
    const ok = await confirmDialog({
      title: t('library.delete.title'),
      message: t('library.delete.message', { name: item.name }),
      confirmLabel: t('common.delete'),
      danger: true,
    });
    if (!ok) return;
    await deleteCv(item.id);
    setSelectedId(state.cvs[0]?.id || null);
    toast(t('library.deleted'));
  }

  async function updateFromBase(item: GeneratedCv) {
    await saveCv(refreshFromBase(item));
    toast(t('library.updatedFromBase'));
  }

  const baseName = t('nav.editor');
  let head;
  if (selectedId === 'base') {
    head = (
      <div className="detail-head">
        <div>
          <h2>{baseName}</h2>
          <p className="muted">{t('library.baseSubtitle')}</p>
        </div>
        <div className="view-actions">
          <Button icon="download" onClick={() => exportCv(base, [], 'pdf', baseName)}>
            {t('library.exportPdf')}
          </Button>
          <Button icon="doc" onClick={() => exportCv(base, [], 'html', baseName)}>
            HTML
          </Button>
          <Button icon="external" title={t('library.openInBrowser')} onClick={() => openBrowser(base, [], baseName)} />
          <Button icon="edit" variant="primary" onClick={() => navigate('editor')}>
            {t('common.edit')}
          </Button>
        </div>
      </div>
    );
  } else if (!cv) {
    head = (
      <div className="empty empty--large">
        <Icon name="doc" size={36} />
        <p>{cvs.length ? t('library.selectHint') : t('library.emptyHint')}</p>
      </div>
    );
  } else {
    head = (
      <>
        <div className="detail-head">
          <div>
            <h2>{cv.name}</h2>
            <p className="muted">
              {t('library.dates', { created: formatDateTime(cv.createdAt), updated: formatDateTime(cv.updatedAt) })}
            </p>
            {cv.notes ? <p className="notes">{cv.notes}</p> : null}
          </div>
          <div className="view-actions">
            <Button icon="download" variant="primary" onClick={() => exportCv(cv.snapshot, cv.hidden, 'pdf', cv.name)}>
              {t('library.exportPdf')}
            </Button>
            <Button icon="upload" title={t('library.publishTitle')} onClick={() => publish(cv)}>
              {t('library.publish')}
            </Button>
            <Button
              icon="doc"
              title={t('library.exportHtmlTitle')}
              onClick={() => exportCv(cv.snapshot, cv.hidden, 'html', cv.name)}
            >
              HTML
            </Button>
            <Button
              icon="external"
              title={t('library.openInBrowser')}
              onClick={() => openBrowser(cv.snapshot, cv.hidden, cv.name)}
            />
            <Button
              icon="layers"
              title={t('library.editContentTitle')}
              onClick={() => navigate('generator', { cvId: cv.id })}
            >
              {t('library.editContent')}
            </Button>
            <Button icon="edit" title={t('common.rename')} onClick={() => rename(cv)} />
            <Button icon="copy" title={t('common.duplicate')} onClick={() => duplicate(cv)} />
            <Button icon="trash" title={t('common.delete')} variant="ghost-danger" onClick={() => remove(cv)} />
          </div>
        </div>
        {isOutdated(cv) ? (
          <div className="callout callout--warning">
            <Icon name="refresh" size={18} />
            <div>
              <strong>{t('library.outdated.title')}</strong>
              <p>{t('library.outdated.message')}</p>
            </div>
            <Button icon="refresh" size="small" onClick={() => updateFromBase(cv)}>
              {t('library.outdated.update')}
            </Button>
          </div>
        ) : null}
        <Releases cv={cv} />
      </>
    );
  }

  const shown =
    selectedId === 'base' ? { cv: base, hidden: undefined } : cv ? { cv: cv.snapshot, hidden: cv.hidden } : null;

  return (
    <>
      <header className="view-header">
        <div>
          <h1>{t('nav.library')}</h1>
          <p className="muted">{t('library.subtitle')}</p>
        </div>
        <div className="view-actions">
          <Button icon="edit" onClick={() => navigate('editor')}>
            {t('library.editBase')}
          </Button>
          <Button icon="plus" variant="primary" onClick={() => navigate('generator')}>
            {t('library.newCv')}
          </Button>
        </div>
      </header>
      <div className="library">
        <aside className="library-list">
          <div className="cv-list">
            <button
              type="button"
              className={`cv-card cv-card--base${selectedId === 'base' ? ' is-selected' : ''}`}
              onClick={() => setSelectedId('base')}
            >
              <span className="cv-card-icon">
                <Icon name="layers" size={18} />
              </span>
              <span className="cv-card-body">
                <strong>{baseName}</strong>
                <span>{`Version ${base.revision || 1}${base.savedAt ? ` · ${formatDateTime(base.savedAt)}` : ''}`}</span>
              </span>
            </button>
            {cvs.length ? (
              cvs.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={`cv-card${selectedId === item.id ? ' is-selected' : ''}`}
                  onClick={() => setSelectedId(item.id)}
                >
                  <span className="cv-card-icon">
                    <Icon name="doc" size={18} />
                  </span>
                  <span className="cv-card-body">
                    <strong>{item.name}</strong>
                    <span>
                      {`${t('library.hiddenCount', { count: item.hidden?.length || 0 })} · ${formatDateTime(item.updatedAt)}`}
                    </span>
                    {isOutdated(item) ? (
                      <span className="badge badge--warning">{t('library.baseChangedBadge')}</span>
                    ) : null}
                  </span>
                </button>
              ))
            ) : (
              <div className="empty">
                <Icon name="files" size={28} />
                <p>{t('library.empty')}</p>
                <Button icon="plus" variant="primary" size="small" onClick={() => navigate('generator')}>
                  {t('library.createFirst')}
                </Button>
              </div>
            )}
          </div>
        </aside>
        <div className="cv-detail">
          <div className="cv-detail-head">{head}</div>
          <Preview cv={shown?.cv ?? null} hiddenIds={shown?.hidden} immediate hidden={!shown} />
        </div>
      </div>
    </>
  );
}
