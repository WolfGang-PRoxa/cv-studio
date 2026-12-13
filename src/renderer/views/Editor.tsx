// Vue « CV de référence » : édition complète de la base.
// - Structure : en-tête, zones et blocs (glisser-déposer entre zones).
// - Formulaire : contenu du bloc sélectionné (listes réordonnables, composants…).
// - Animations et réglages du document.
// - Aperçu en direct, avec sélection d'un élément par clic.

import { useEffect, useLayoutEffect, useReducer, useRef, useState, type ReactNode } from 'react';

import { clone, cloneWithNewIds } from '../../shared/cv/ids';
import {
  ACTION_FIELDS,
  ANIMATION_FIELDS,
  BLOCK_TYPES,
  DOCUMENT_FIELDS,
  HERO_FIELDS,
  ZONES,
  blockChoices,
  findPathById,
  getAtPath,
} from '../../shared/cv/schema';
import type { Cv, CvBlock, FieldDef, ZoneKey } from '../../shared/cv/types';
import { t } from '../../shared/i18n';
import type { ViewProps } from '../App';
import { Fields, dropZone, moveItem, sortable, type ChangeKind, type FormContext } from '../components/Form';
import { Preview, type PreviewHandle } from '../components/Preview';
import { on, saveBase, state } from '../lib/state';
import { Button } from '../ui/Button';
import { debounce } from '../ui/debounce';
import { choiceDialog, confirmDialog } from '../ui/dialog';
import { errorMessage } from '../ui/errors';
import { Icon } from '../ui/Icon';
import type { UiIconName } from '../ui/icons';
import { toast } from '../ui/toast';

const BLOCK_ICONS: Record<string, UiIconName> = {
  timeline: 'doc',
  panel: 'layers',
  linkcard: 'external',
  score: 'check',
  banner: 'sparkles',
};
const HISTORY_LIMIT = 80;

type Selection = { kind: 'document' | 'animations' | 'hero' } | { kind: 'block'; id: string };

/** Élément ouvert à la dernière visite de la vue. */
let lastSelection: Selection = { kind: 'hero' };

/** Bloc sélectionné : sa zone, sa place et lui-même (null s'il n'existe plus). */
function findBlock(selection: Selection, cv: Cv): { zone: ZoneKey; index: number; block: CvBlock } | null {
  if (selection.kind !== 'block') return null;
  for (const zone of ZONES) {
    const index = cv.zones[zone.key].findIndex((block) => block.id === selection.id);
    if (index >= 0) return { zone: zone.key, index, block: cv.zones[zone.key][index] };
  }
  return null;
}

const exists = (selection: Selection | null | undefined, cv: Cv): selection is Selection =>
  Boolean(selection) && (selection!.kind !== 'block' || Boolean(findBlock(selection!, cv)));

const isTextField = (el: Element | null) =>
  el instanceof HTMLTextAreaElement ||
  (el instanceof HTMLInputElement && !['checkbox', 'radio', 'button', 'file'].includes(el.type));

function FormSection({
  title,
  description,
  fields,
  target,
  ctx,
}: {
  title: string;
  description?: string;
  fields: FieldDef[];
  target: object;
  ctx: FormContext;
}) {
  return (
    <section className="form-section">
      <h2>{title}</h2>
      {description ? <p className="muted">{description}</p> : null}
      <div className="fields">
        <Fields fields={fields} target={target} ctx={ctx} />
      </div>
    </section>
  );
}

export function Editor({ setDirty }: ViewProps) {
  // Copie de travail, modifiée sur place par le formulaire : chaque changement redessine la vue.
  const [initialDraft] = useState(() => clone(state.base));
  const draft = useRef<Cv>(initialDraft);
  const [, redraw] = useReducer((n: number) => n + 1, 0);
  const [selection, setSelection] = useState<Selection>(() =>
    exists(lastSelection, draft.current) ? lastSelection : { kind: 'hero' },
  );
  const [focusId, setFocusId] = useState<string | null>(null);
  const [previewVersion, setPreviewVersion] = useState(0);
  const [scrollRequest, setScrollRequest] = useState(0);
  const [dirty, setDirtyState] = useState(false);
  const [formReset, setFormReset] = useState(0);
  const preview = useRef<PreviewHandle>(null);
  const formEl = useRef<HTMLElement>(null);
  const saving = useRef(false);
  const selectionRef = useRef(selection);
  selectionRef.current = selection;
  const dirtyRef = useRef(dirty);
  dirtyRef.current = dirty;

  /* -- Historique (annuler / rétablir) ------------------------------- */
  const snapshot = () => JSON.stringify({ draft: draft.current, selection: selectionRef.current });
  const [initialHistory] = useState(() => ({ stack: [snapshot()], index: 0 }));
  const history = useRef(initialHistory);
  const [, historyChanged] = useReducer((n: number) => n + 1, 0);

  const markDirty = (value: boolean) => {
    setDirtyState(value);
    dirtyRef.current = value;
    setDirty(value);
  };
  const resetHistory = () => {
    history.current = { stack: [snapshot()], index: 0 };
    historyChanged();
  };
  const pushHistory = () => {
    const h = history.current;
    const current = snapshot();
    if (h.stack[h.index] === current) return;
    h.stack = h.stack.slice(0, h.index + 1);
    h.stack.push(current);
    if (h.stack.length > HISTORY_LIMIT) h.stack.shift();
    h.index = h.stack.length - 1;
    historyChanged();
  };
  // Une seule instance : pushHistory ne lit que des références.
  const [pushHistoryLater] = useState(() => debounce(() => pushHistory(), 600));

  const refreshAll = () => {
    redraw();
    setPreviewVersion((v) => v + 1);
  };
  const restore = (entry: string) => {
    const parsed = JSON.parse(entry) as { draft: Cv; selection: Selection };
    draft.current = parsed.draft;
    const next = exists(parsed.selection, parsed.draft) ? parsed.selection : { kind: 'hero' as const };
    setSelection(next);
    markDirty(JSON.stringify(draft.current) !== JSON.stringify(state.base));
    refreshAll();
  };
  const undo = () => {
    pushHistoryLater.flush();
    const h = history.current;
    if (h.index <= 0) return;
    h.index -= 1;
    restore(h.stack[h.index]);
    historyChanged();
  };
  const redo = () => {
    const h = history.current;
    if (h.index >= h.stack.length - 1) return;
    h.index += 1;
    restore(h.stack[h.index]);
    historyChanged();
  };

  /* -- Modifications -------------------------------------------------- */
  const [ctx] = useState<FormContext>(() => ({ expanded: new Set(), focusAfterRender: null, onChange: () => {} }));
  ctx.onChange = (kind: ChangeKind) => {
    markDirty(true);
    if (kind === 'structure') {
      pushHistoryLater.cancel();
      pushHistory();
    } else {
      pushHistoryLater();
    }
    refreshAll();
  };

  /* -- Sélection ----------------------------------------------------- */
  const select = (next: Selection, { scrollPreview = true } = {}) => {
    lastSelection = next;
    selectionRef.current = next;
    setSelection(next);
    setFocusId(next.kind === 'block' ? next.id : next.kind === 'hero' ? (draft.current.hero.id ?? null) : null);
    setFormReset((n) => n + 1);
    if (scrollPreview) setScrollRequest((n) => n + 1);
  };

  const selectFromPreview = (id: string) => {
    const cv = draft.current;
    const path = findPathById(cv, id);
    if (!path) return;
    let next: Selection;
    if (path[0] === 'hero') next = { kind: 'hero' };
    else if (path[0] === 'zones') next = { kind: 'block', id: getAtPath(cv, path.slice(0, 3)).id };
    else return;
    // Déplie toutes les fiches qui mènent à l'élément.
    for (let i = 1; i <= path.length; i += 1) {
      const value = getAtPath(cv, path.slice(0, i));
      if (value && !Array.isArray(value) && typeof value === 'object' && value.id) ctx.expanded.add(value.id);
    }
    lastSelection = next;
    selectionRef.current = next;
    setSelection(next);
    setFocusId(id);
    ctx.focusAfterRender = id;
    setFormReset((n) => n + 1);
  };

  // Premier affichage : l'élément ouvert à la dernière visite, sans faire défiler l'aperçu.
  useEffect(() => {
    select(selectionRef.current, { scrollPreview: false });
  }, []);

  // Nouvel élément affiché : formulaire remis en haut, élément demandé signalé.
  useLayoutEffect(() => {
    const form = formEl.current;
    if (!form) return;
    form.scrollTop = 0;
    const wanted = ctx.focusAfterRender;
    if (!wanted) return;
    ctx.focusAfterRender = null;
    const target = form.querySelector(`[data-item-id="${CSS.escape(wanted)}"]`);
    if (target) {
      target.scrollIntoView({ block: 'center' });
      target.classList.add('flash');
      window.setTimeout(() => target.classList.remove('flash'), 1400);
    }
  }, [formReset, ctx]);

  // Élément ajouté à une liste : il est montré et signalé, sans remettre le formulaire en haut.
  useLayoutEffect(() => {
    const wanted = ctx.focusAfterRender;
    if (!wanted || !formEl.current) return;
    const target = formEl.current.querySelector(`[data-item-id="${CSS.escape(wanted)}"]`);
    if (!target) return;
    ctx.focusAfterRender = null;
    target.scrollIntoView({ block: 'center' });
    target.classList.add('flash');
    window.setTimeout(() => target.classList.remove('flash'), 1400);
  });

  /* -- Blocs ---------------------------------------------------------- */
  const moveBlock = (...args: Parameters<typeof moveItem>) => {
    moveItem(...args);
    ctx.onChange('structure');
  };

  async function addBlock(zoneKey: ZoneKey) {
    const type = await choiceDialog({
      title: t('editor.addBlock'),
      message: t('editor.zoneIs', { zone: ZONES.find((z) => z.key === zoneKey)?.label }),
      choices: blockChoices().map((choice) => ({
        value: choice.value,
        label: choice.label,
        description: choice.description,
      })),
    });
    if (!type) return;
    const block = BLOCK_TYPES[type].create();
    draft.current.zones[zoneKey].push(block);
    ctx.onChange('structure');
    select({ kind: 'block', id: block.id as string });
  }

  function duplicateBlock(zoneKey: ZoneKey, index: number) {
    const copy = cloneWithNewIds(draft.current.zones[zoneKey][index]);
    draft.current.zones[zoneKey].splice(index + 1, 0, copy);
    ctx.onChange('structure');
    select({ kind: 'block', id: copy.id as string });
  }

  async function deleteBlock(zoneKey: ZoneKey, index: number) {
    const block = draft.current.zones[zoneKey][index];
    const label = BLOCK_TYPES[block.type as string]?.describe(block) || t('editor.thisBlock');
    const ok = await confirmDialog({
      title: t('editor.deleteBlock.title'),
      message: t('editor.deleteBlock.message', { label }),
      confirmLabel: t('common.delete'),
      danger: true,
    });
    if (!ok) return;
    draft.current.zones[zoneKey].splice(index, 1);
    if (selectionRef.current.kind === 'block' && selectionRef.current.id === block.id) {
      selectionRef.current = { kind: 'hero' };
      setSelection(selectionRef.current);
    }
    ctx.onChange('structure');
    setFormReset((n) => n + 1);
  }

  /* -- Enregistrement ------------------------------------------------- */
  async function save() {
    pushHistoryLater.flush();
    saving.current = true;
    try {
      const saved = await saveBase(draft.current);
      draft.current = clone(saved);
      resetHistory();
      markDirty(false);
      refreshAll();
      toast(t('editor.saved', { version: saved.revision }));
    } catch (error) {
      toast(t('editor.saveFailed', { error: errorMessage(error) }), { type: 'error', duration: 6000, error });
    } finally {
      saving.current = false;
    }
  }

  async function revert() {
    const ok = await confirmDialog({
      title: t('editor.revertConfirm.title'),
      message: t('editor.revertConfirm.message'),
      confirmLabel: t('editor.revert'),
      danger: true,
    });
    if (!ok) return;
    draft.current = clone(state.base);
    resetHistory();
    markDirty(false);
    refreshAll();
  }

  // Raccourcis clavier et base modifiée ailleurs : fonctions du dernier rendu.
  const latest = useRef({ save, undo, redo });
  latest.current = { save, undo, redo };

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (!(event.ctrlKey || event.metaKey) || event.altKey) return;
      const key = event.key.toLowerCase();
      if (key === 's') {
        event.preventDefault();
        if (dirtyRef.current) latest.current.save();
        return;
      }
      if (isTextField(document.activeElement)) return; // annulation native dans les champs de saisie
      if (key === 'z' && !event.shiftKey) {
        event.preventDefault();
        latest.current.undo();
      }
      if (key === 'y' || (key === 'z' && event.shiftKey)) {
        event.preventDefault();
        latest.current.redo();
      }
    }
    window.addEventListener('keydown', onKey);

    // Base modifiée depuis un autre poste (synchronisation) : rechargée si rien n'est en cours
    // d'édition, sinon signalée (l'enregistrement de ce poste l'emportera).
    const offBase = on('base', (base) => {
      if (saving.current || JSON.stringify(draft.current) === JSON.stringify(base)) return;
      if (dirtyRef.current) {
        toast(t('editor.changedElsewhere'), { type: 'error', duration: 7000 });
        return;
      }
      draft.current = clone(base);
      if (!exists(selectionRef.current, draft.current)) {
        selectionRef.current = { kind: 'hero' };
        setSelection(selectionRef.current);
      }
      history.current = { stack: [snapshot()], index: 0 };
      historyChanged();
      redraw();
      setPreviewVersion((v) => v + 1);
      toast(t('editor.updatedElsewhere'));
    });
    return () => {
      window.removeEventListener('keydown', onKey);
      offBase();
      pushHistoryLater.cancel();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* -- Rendu ------------------------------------------------------------ */
  const cv = draft.current;
  const h = history.current;

  const treeButton = (kind: 'document' | 'animations' | 'hero', label: string, sub: string, icon: UiIconName) => (
    <button
      key={kind}
      type="button"
      className={`structure-item${selection.kind === kind ? ' is-active' : ''}`}
      onClick={() => select({ kind })}
    >
      <Icon name={icon} size={16} />
      <span className="structure-text">
        <strong>{label}</strong>
        {sub ? <span>{sub}</span> : null}
      </span>
    </button>
  );

  const zone = (z: (typeof ZONES)[number]) => {
    const list = cv.zones[z.key];
    return (
      <div key={z.key} className="structure-group">
        <div className="structure-zone">
          <strong>{z.label}</strong>
          <span>{z.hint}</span>
        </div>
        {list.length ? (
          list.map((block, index) => {
            const def = BLOCK_TYPES[block.type as string];
            const drag = sortable({ list, index, group: 'zones', onMove: moveBlock });
            return (
              <div
                key={block.id}
                className={`structure-block${selection.kind === 'block' && selection.id === block.id ? ' is-active' : ''}`}
                onClick={(event) => {
                  if (!(event.target as Element).closest('.item-actions, .grip'))
                    select({ kind: 'block', id: block.id as string });
                }}
                {...drag.row}
              >
                <span className="grip" title={t('editor.dragBlock')} {...drag.handle}>
                  <Icon name="grip" size={15} />
                </span>
                <Icon name={BLOCK_ICONS[block.type as string] || 'doc'} size={15} />
                <span className="structure-text">
                  <strong>{def?.describe(block) || def?.label || block.type}</strong>
                  <span>{def?.label || ''}</span>
                </span>
                <div className="item-actions">
                  <button
                    type="button"
                    className="icon-btn"
                    title={t('common.duplicate')}
                    onClick={() => duplicateBlock(z.key, index)}
                  >
                    <Icon name="copy" size={14} />
                  </button>
                  <button
                    type="button"
                    className="icon-btn icon-btn--danger"
                    title={t('common.delete')}
                    onClick={() => deleteBlock(z.key, index)}
                  >
                    <Icon name="trash" size={14} />
                  </button>
                </div>
              </div>
            );
          })
        ) : (
          <p className="structure-empty">{t('editor.noBlock')}</p>
        )}
        <button
          type="button"
          className="structure-add"
          onClick={() => addBlock(z.key)}
          {...dropZone({ list, group: 'zones', onMove: moveBlock })}
        >
          <Icon name="plus" size={14} />
          <span>{t('editor.addBlock')}</span>
        </button>
      </div>
    );
  };

  let form: ReactNode;
  let extra: ReactNode = null;
  if (selection.kind === 'document') {
    form = (
      <>
        <FormSection
          title={t('editor.document')}
          description={t('editor.documentSub')}
          fields={DOCUMENT_FIELDS}
          target={cv.document}
          ctx={ctx}
        />
        <FormSection
          title={t('editor.actions')}
          description={t('editor.actionsSub')}
          fields={ACTION_FIELDS}
          target={cv.actions}
          ctx={ctx}
        />
      </>
    );
  } else if (selection.kind === 'animations') {
    form = (
      <>
        <FormSection
          title={t('editor.nav.animations')}
          description={t('editor.animationsSub')}
          fields={ANIMATION_FIELDS}
          target={cv.animations}
          ctx={ctx}
        />
        <div className="form-section">
          <p className="muted">{t('editor.animationsHint')}</p>
          <Button icon="play" onClick={() => preview.current?.replay()}>
            {t('editor.replay')}
          </Button>
        </div>
      </>
    );
  } else if (selection.kind === 'hero') {
    form = (
      <FormSection
        title={t('editor.nav.hero')}
        description={t('editor.heroSub')}
        fields={HERO_FIELDS}
        target={cv.hero}
        ctx={ctx}
      />
    );
  } else {
    const found = findBlock(selection, cv);
    if (found) {
      const { block, zone: zoneKey } = found;
      const def = BLOCK_TYPES[block.type as string];
      form = (
        <>
          <div className="block-head">
            <div>
              <span className="kicker">{def.label}</span>
              <h2>{def.describe(block) || def.label}</h2>
            </div>
            <label className="zone-picker">
              <span>{t('editor.zone')}</span>
              <select
                className="input input--small"
                aria-label={t('editor.blockZone')}
                value={zoneKey}
                onChange={(event) => {
                  const to = event.target.value as ZoneKey;
                  const from = findBlock(selectionRef.current, draft.current);
                  if (!from) return;
                  moveItem(cv.zones[from.zone], from.index, cv.zones[to], cv.zones[to].length);
                  ctx.onChange('structure');
                }}
              >
                {ZONES.map((z) => (
                  <option key={z.key} value={z.key}>
                    {z.label}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <div className="fields">
            <Fields key={block.id} fields={def.fields} target={block} ctx={ctx} />
          </div>
        </>
      );
      if (block.detail?.enabled && block.detail.components?.length) {
        extra = (
          <Button
            icon="window"
            size="small"
            variant="ghost"
            title={t('editor.detailTitle')}
            onClick={() => preview.current?.openDetail(block.id as string)}
          >
            {t('editor.detail')}
          </Button>
        );
      }
    } else {
      // Bloc disparu (annulation, suppression) : l'en-tête est affiché à la place.
      form = (
        <FormSection
          title={t('editor.nav.hero')}
          description={t('editor.heroSub')}
          fields={HERO_FIELDS}
          target={cv.hero}
          ctx={ctx}
        />
      );
    }
  }

  return (
    <>
      <header className="view-header view-header--compact">
        <div>
          <h1>{t('nav.editor')}</h1>
          <p className="muted">{t('editor.subtitle')}</p>
        </div>
        <div className="view-actions">
          <span className={`save-status${dirty ? ' is-dirty' : ''}`}>
            {dirty ? t('app.unsavedChanges') : t('editor.savedVersion', { version: state.base.revision || 1 })}
          </span>
          <Button icon="undo" title={t('editor.undo')} disabled={h.index <= 0} onClick={undo} />
          <Button icon="redo" title={t('editor.redo')} disabled={h.index >= h.stack.length - 1} onClick={redo} />
          <Button icon="x" variant="ghost" title={t('editor.revertTitle')} disabled={!dirty} onClick={revert}>
            {t('editor.revert')}
          </Button>
          <Button icon="save" variant="primary" title={t('editor.saveTitle')} disabled={!dirty} onClick={save}>
            {t('common.save')}
          </Button>
        </div>
      </header>
      <div className="editor">
        <nav className="structure" aria-label={t('editor.structure')}>
          <div className="structure-group">
            {treeButton('document', t('editor.nav.document'), t('editor.nav.documentSub'), 'settings')}
            {treeButton('animations', t('editor.nav.animations'), t('editor.nav.animationsSub'), 'sparkles')}
            {treeButton(
              'hero',
              t('editor.nav.hero'),
              [cv.hero.firstName, cv.hero.lastName].filter(Boolean).join(' '),
              'user',
            )}
          </div>
          {ZONES.map(zone)}
        </nav>
        <section ref={formEl} className="form-panel">
          {form}
        </section>
        <Preview
          ref={preview}
          cv={cv}
          version={previewVersion}
          focusId={focusId}
          scrollToFocus={scrollRequest}
          selectable
          onSelect={selectFromPreview}
          extra={extra}
        />
      </div>
    </>
  );
}
