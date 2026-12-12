// Vue « Mes CV » : consultation des CV générés, aperçu et exports.

import {
  h,
  button,
  uiIcon,
  toast,
  confirmDialog,
  promptDialog,
  formatDate,
  openDialog,
  errorMessage,
} from '../lib/dom.js';
import { state, api, on, saveCv, deleteCv, renderExport, renderPdf } from '../lib/state.js';
import { createPreview } from '../components/preview.js';
import { buildTree, indexTree } from '../../shared/cv/schema.js';
import { clone, newId } from '../../shared/cv/ids.js';
import { applyEdits, cleanEdits } from '../../shared/cv/edits.js';
import { slugify, suggestTag, validateCvTag } from '../../shared/github-tags.js';
import { t } from '../../shared/i18n.js';

let selectedId = null;

function isOutdated(cv) {
  return (cv.baseRevision || 0) < (state.base.revision || 0);
}

/**
 * Met à jour l'instantané d'un CV à partir de la base actuelle, en conservant les éléments masqués et les
 * textes modifiés dans ce CV.
 */
export function refreshFromBase(cv) {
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

export function mount(container, params, { navigate }) {
  if (params?.cvId) selectedId = params.cvId;
  const preview = createPreview();
  const listEl = h('div', { class: 'cv-list' });
  const detailHead = h('div', { class: 'cv-detail-head' });
  const detailEl = h('div', { class: 'cv-detail' }, detailHead, preview.element);

  const header = h(
    'header',
    { class: 'view-header' },
    h('div', {}, h('h1', {}, t('nav.library')), h('p', { class: 'muted' }, t('library.subtitle'))),
    h(
      'div',
      { class: 'view-actions' },
      button(t('library.editBase'), { icon: 'edit', onClick: () => navigate('editor') }),
      button(t('library.newCv'), { icon: 'plus', variant: 'primary', onClick: () => navigate('generator') }),
    ),
  );

  container.append(header, h('div', { class: 'library' }, h('aside', { class: 'library-list' }, listEl), detailEl));

  function renderList() {
    listEl.replaceChildren();
    const base = state.base;
    listEl.append(
      h(
        'button',
        {
          type: 'button',
          class: `cv-card cv-card--base${selectedId === 'base' ? ' is-selected' : ''}`,
          onClick: () => select('base'),
        },
        h('span', { class: 'cv-card-icon' }, uiIcon('layers', 18)),
        h(
          'span',
          { class: 'cv-card-body' },
          h('strong', {}, t('nav.editor')),
          h('span', {}, `Version ${base.revision || 1}${base.savedAt ? ` · ${formatDate(base.savedAt)}` : ''}`),
        ),
      ),
    );

    if (!state.cvs.length) {
      listEl.append(
        h(
          'div',
          { class: 'empty' },
          uiIcon('files', 28),
          h('p', {}, t('library.empty')),
          button(t('library.createFirst'), {
            icon: 'plus',
            variant: 'primary',
            size: 'small',
            onClick: () => navigate('generator'),
          }),
        ),
      );
      return;
    }
    for (const cv of state.cvs) {
      listEl.append(
        h(
          'button',
          {
            type: 'button',
            class: `cv-card${selectedId === cv.id ? ' is-selected' : ''}`,
            onClick: () => select(cv.id),
          },
          h('span', { class: 'cv-card-icon' }, uiIcon('doc', 18)),
          h(
            'span',
            { class: 'cv-card-body' },
            h('strong', {}, cv.name),
            h(
              'span',
              {},
              `${t('library.hiddenCount', { count: cv.hidden?.length || 0 })} · ${formatDate(cv.updatedAt)}`,
            ),
            isOutdated(cv) ? h('span', { class: 'badge badge--warning' }, t('library.baseChangedBadge')) : null,
          ),
        ),
      );
    }
  }

  function select(id) {
    selectedId = id;
    renderList();
    renderDetail();
  }

  function renderDetail() {
    detailHead.replaceChildren();
    preview.element.hidden = false;
    if (selectedId === 'base') {
      detailHead.append(
        h(
          'div',
          { class: 'detail-head' },
          h('div', {}, h('h2', {}, t('nav.editor')), h('p', { class: 'muted' }, t('library.baseSubtitle'))),
          h(
            'div',
            { class: 'view-actions' },
            button(t('library.exportPdf'), {
              icon: 'download',
              onClick: () => exportCv(state.base, [], 'pdf', t('nav.editor')),
            }),
            button('HTML', { icon: 'doc', onClick: () => exportCv(state.base, [], 'html', t('nav.editor')) }),
            button('', {
              icon: 'external',
              title: t('library.openInBrowser'),
              onClick: () => openBrowser(state.base, [], t('nav.editor')),
            }),
            button(t('common.edit'), { icon: 'edit', variant: 'primary', onClick: () => navigate('editor') }),
          ),
        ),
      );
      preview.update(state.base, { immediate: true });
      return;
    }
    const cv = state.cvs.find((item) => item.id === selectedId);
    if (!cv) {
      preview.element.hidden = true;
      detailHead.append(
        h(
          'div',
          { class: 'empty empty--large' },
          uiIcon('doc', 36),
          h('p', {}, state.cvs.length ? t('library.selectHint') : t('library.emptyHint')),
        ),
      );
      return;
    }
    const outdated = isOutdated(cv);
    detailHead.append(
      ...[
        h(
          'div',
          { class: 'detail-head' },
          h(
            'div',
            {},
            h('h2', {}, cv.name),
            h(
              'p',
              { class: 'muted' },
              t('library.dates', { created: formatDate(cv.createdAt), updated: formatDate(cv.updatedAt) }),
            ),
            cv.notes ? h('p', { class: 'notes' }, cv.notes) : null,
          ),
          h(
            'div',
            { class: 'view-actions' },
            button(t('library.exportPdf'), {
              icon: 'download',
              variant: 'primary',
              onClick: () => exportCv(cv.snapshot, cv.hidden, 'pdf', cv.name),
            }),
            button(t('library.publish'), {
              icon: 'upload',
              title: t('library.publishTitle'),
              onClick: () => publish(cv),
            }),
            button('HTML', {
              icon: 'doc',
              title: t('library.exportHtmlTitle'),
              onClick: () => exportCv(cv.snapshot, cv.hidden, 'html', cv.name),
            }),
            button('', {
              icon: 'external',
              title: t('library.openInBrowser'),
              onClick: () => openBrowser(cv.snapshot, cv.hidden, cv.name),
            }),
            button(t('library.editContent'), {
              icon: 'layers',
              title: t('library.editContentTitle'),
              onClick: () => navigate('generator', { cvId: cv.id }),
            }),
            button('', { icon: 'edit', title: t('common.rename'), onClick: () => rename(cv) }),
            button('', { icon: 'copy', title: t('common.duplicate'), onClick: () => duplicate(cv) }),
            button('', {
              icon: 'trash',
              title: t('common.delete'),
              variant: 'ghost-danger',
              onClick: () => remove(cv),
            }),
          ),
        ),
        outdated
          ? h(
              'div',
              { class: 'callout callout--warning' },
              uiIcon('refresh', 18),
              h('div', {}, h('strong', {}, t('library.outdated.title')), h('p', {}, t('library.outdated.message'))),
              button(t('library.outdated.update'), {
                icon: 'refresh',
                size: 'small',
                onClick: () => updateFromBase(cv),
              }),
            )
          : null,
        releasesSection(cv),
      ].filter(Boolean),
    );
    preview.update(cv.snapshot, { hidden: cv.hidden, immediate: true });
  }

  async function exportCv(cv, hidden, format, name) {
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

  async function openBrowser(cv, hidden, name) {
    try {
      await api.openInBrowser(renderExport(cv, hidden), name);
    } catch (error) {
      toast(t('library.openFailed', { error: errorMessage(error) }), { type: 'error', error });
    }
  }

  async function rename(cv) {
    const name = await promptDialog({
      title: t('library.rename.title'),
      label: t('library.rename.label'),
      value: cv.name,
      confirmLabel: t('common.rename'),
    });
    if (!name) return;
    await saveCv({ ...cv, name });
    toast(t('library.renamed'));
  }

  async function duplicate(cv) {
    const copy = {
      ...clone(cv),
      id: newId('cv'),
      name: t('library.copyName', { name: cv.name }),
      createdAt: new Date().toISOString(),
      releases: [],
    };
    const saved = await saveCv(copy);
    select(saved.id);
    toast(t('library.duplicated'));
  }

  async function remove(cv) {
    const ok = await confirmDialog({
      title: t('library.delete.title'),
      message: t('library.delete.message', { name: cv.name }),
      confirmLabel: t('common.delete'),
      danger: true,
    });
    if (!ok) return;
    await deleteCv(cv.id);
    selectedId = state.cvs[0]?.id || null;
    toast(t('library.deleted'));
  }

  /* -- Publication sur GitHub ------------------------------------------ */

  /** Moment de la dernière modification du contenu publié (nom exclu). */
  function contentChangedAfter(cv, iso) {
    return String(cv.contentUpdatedAt || cv.updatedAt) > String(iso);
  }

  function releasesSection(cv) {
    const releases = [...(cv.releases || [])].sort((a, b) =>
      String(b.publishedAt).localeCompare(String(a.publishedAt)),
    );
    const last = releases[0];
    const head = h(
      'div',
      { class: 'releases-head' },
      h('strong', {}, uiIcon('upload', 15), ` ${t('library.releases.title', { count: releases.length })}`),
      last && contentChangedAfter(cv, last.publishedAt)
        ? h('span', { class: 'badge badge--warning' }, t('library.releases.changed'))
        : null,
      button(t('library.releases.refresh'), {
        icon: 'refresh',
        size: 'small',
        title: t('library.releases.refreshTitle'),
        onClick: () => syncReleases(cv),
      }),
    );
    if (!releases.length) {
      return h('section', { class: 'releases' }, head, h('p', { class: 'muted' }, t('library.releases.none')));
    }
    return h(
      'section',
      { class: 'releases' },
      head,
      h(
        'ul',
        { class: 'release-list' },
        releases.map((release) =>
          h(
            'li',
            { class: 'release' },
            h(
              'div',
              { class: 'release-body' },
              h('a', { href: release.url, target: '_blank', rel: 'noopener' }, release.name),
              h('span', { class: 'muted' }, `${release.tag} · ${formatDate(release.publishedAt)}`),
            ),
            h(
              'div',
              { class: 'release-assets' },
              (release.assets || []).map((asset) =>
                h(
                  'a',
                  {
                    class: 'badge',
                    href: asset.url,
                    target: '_blank',
                    rel: 'noopener',
                    title: t('library.releases.download', { name: asset.name }),
                  },
                  asset.name.split('.').pop().toUpperCase(),
                ),
              ),
              button('', {
                icon: 'trash',
                size: 'small',
                title: t('library.releases.deleteTitle'),
                variant: 'ghost-danger',
                onClick: () => removeRelease(cv, release),
              }),
            ),
          ),
        ),
      ),
    );
  }

  async function publish(cv) {
    let remote = [];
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
    const { tag } = suggestTag(cv.name, taken);
    const fileStem = `CV-${slugify(cv.name)}`.replace(/^CV-cv-/i, 'CV-');

    const release = await openDialog((close) => {
      const fields = {
        name: h('input', {
          class: 'input',
          type: 'text',
          value: t('library.publish.defaultName', { name: cv.name, number: published + 1 }),
        }),
        tag: h('input', { class: 'input', type: 'text', value: tag, spellcheck: false }),
        file: h('input', { class: 'input', type: 'text', value: fileStem, spellcheck: false }),
        notes: h('textarea', {
          class: 'input',
          rows: 3,
          placeholder: t('library.publish.notesPlaceholder'),
        }),
        pdf: h('input', { type: 'checkbox', checked: true }),
        html: h('input', { type: 'checkbox', checked: true }),
      };
      const errorLine = h('p', { class: 'form-error', hidden: true });
      const progressLine = h('p', { class: 'muted', hidden: true });
      const submit = h(
        'button',
        { type: 'submit', class: 'btn btn--primary' },
        uiIcon('upload', 17),
        h('span', {}, t('library.publish')),
      );
      const cancel = button(t('common.cancel'), { onClick: () => close(null) });
      const stepLabel = (progress) =>
        ({
          files: t('library.publish.step.files'),
          release: t('library.publish.step.release'),
          upload: t('library.publish.step.upload', {
            name: progress.name,
            index: progress.index + 1,
            total: progress.total,
          }),
          publish: t('library.publish.step.publish'),
        })[progress.step] || '';

      async function onSubmit(event) {
        event.preventDefault();
        const tagValue = fields.tag.value.trim();
        const stem =
          fields.file.value
            .trim()
            .replace(/[<>:"/\\|?*\u0000-\u001f]/g, '')
            .replace(/\s+/g, '-') || fileStem;
        const problem =
          validateCvTag(tagValue) ||
          (taken.includes(tagValue) ? t('library.publish.tagTaken') : null) ||
          (!fields.pdf.checked && !fields.html.checked ? t('library.publish.chooseFile') : null);
        if (problem) {
          errorLine.textContent = t('library.publish.invalid', { problem });
          errorLine.hidden = false;
          return;
        }
        errorLine.hidden = true;
        submit.disabled = true;
        cancel.disabled = true;
        progressLine.hidden = false;
        const off = api.github.onProgress((progress) => {
          progressLine.textContent = stepLabel(progress);
        });
        try {
          const files = [];
          if (fields.pdf.checked)
            files.push({ kind: 'pdf', name: `${stem}.pdf`, html: renderPdf(cv.snapshot, cv.hidden) });
          if (fields.html.checked)
            files.push({ kind: 'html', name: `${stem}.html`, html: renderExport(cv.snapshot, cv.hidden) });
          const result = await api.github.publish({
            cvId: cv.id,
            revision: cv.baseRevision ?? null,
            tag: tagValue,
            name: fields.name.value.trim() || tagValue,
            notes: fields.notes.value,
            files,
          });
          close(result);
        } catch (error) {
          errorLine.textContent = t('library.publish.failed', { error: errorMessage(error) });
          errorLine.hidden = false;
          progressLine.hidden = true;
          submit.disabled = false;
          cancel.disabled = false;
        } finally {
          off();
        }
      }

      return h(
        'form',
        { method: 'dialog', class: 'dialog-body dialog-body--wide', onSubmit },
        h('h2', {}, t('library.publish.title')),
        h('p', { class: 'muted' }, t('library.publish.intro')),
        h(
          'div',
          { class: 'fields' },
          h('label', { class: 'field' }, h('span', { class: 'field-label' }, t('library.publish.name')), fields.name),
          h('label', { class: 'field' }, h('span', { class: 'field-label' }, t('library.publish.tag')), fields.tag),
          h('label', { class: 'field' }, h('span', { class: 'field-label' }, t('library.publish.files')), fields.file),
          h(
            'div',
            { class: 'row' },
            h('label', { class: 'field field--inline' }, fields.pdf, h('span', { class: 'field-label' }, 'PDF')),
            h(
              'label',
              { class: 'field field--inline' },
              fields.html,
              h('span', { class: 'field-label' }, t('library.publish.htmlPage')),
            ),
          ),
          h('label', { class: 'field' }, h('span', { class: 'field-label' }, t('report.description')), fields.notes),
        ),
        errorLine,
        progressLine,
        h('div', { class: 'dialog-actions' }, cancel, submit),
      );
    });
    if (!release) return;

    const latest = state.cvs.find((item) => item.id === cv.id) || cv;
    await saveCv({
      ...latest,
      releases: [...(latest.releases || []).filter((item) => item.tag !== release.tag), release],
    });
    toast(t('library.published', { tag: release.tag }));
  }

  async function syncReleases(cv) {
    try {
      const remote = (await api.github.releases()).filter((release) => release.cvId === cv.id);
      await saveCv({ ...cv, releases: remote });
      toast(remote.length ? t('library.releases.found', { count: remote.length }) : t('library.releases.notFound'));
    } catch (error) {
      toast(t('library.releases.readFailed', { error: errorMessage(error) }), { type: 'error', duration: 6000, error });
    }
  }

  async function removeRelease(cv, release) {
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
      toast(t('library.releases.deleteFailed', { error: errorMessage(error) }), {
        type: 'error',
        duration: 6000,
        error,
      });
    }
  }

  async function updateFromBase(cv) {
    await saveCv(refreshFromBase(cv));
    toast(t('library.updatedFromBase'));
  }

  if (!selectedId || (selectedId !== 'base' && !state.cvs.some((cv) => cv.id === selectedId))) {
    selectedId = state.cvs[0]?.id || 'base';
  }
  renderList();
  renderDetail();

  const offCvs = on('cvs', () => {
    renderList();
    renderDetail();
  });
  const offBase = on('base', () => {
    renderList();
    renderDetail();
  });
  return () => {
    offCvs();
    offBase();
    preview.destroy();
  };
}
