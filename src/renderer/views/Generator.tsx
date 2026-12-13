// Vue de génération : création (ou modification) d'un CV à partir de la base,
// en choisissant les éléments à masquer et en modifiant, si besoin, leurs textes dans ce CV seulement.

import { useEffect, useRef, useState, type ReactNode } from 'react';

import { cleanEdits, textFieldsOf, textValue, type TextField } from '../../shared/cv/edits';
import { clone, newId } from '../../shared/cv/ids';
import { buildTree } from '../../shared/cv/schema';
import type { Cv, CvEdits, GeneratedCv, TreeNode } from '../../shared/cv/types';
import { t } from '../../shared/i18n';
import type { ViewProps } from '../App';
import { Preview } from '../components/Preview';
import { saveCv, state } from '../lib/state';
import { Button } from '../ui/Button';
import { confirmDialog } from '../ui/dialog';
import { Icon } from '../ui/Icon';
import { toast } from '../ui/toast';

/** Copies de travail : rien ne change dans la liste des CV avant l'enregistrement. */
interface Draft {
  existing: GeneratedCv | null;
  snapshot: Cv;
  /** Textes avant les modifications de cette séance. */
  original: Cv;
  hidden: Set<string>;
  /** Textes modifiés dans ce CV : { id: { champ: texte } }. */
  edits: CvEdits;
  tree: TreeNode[];
  collapsed: Set<string>;
  /** Éléments dont les textes sont ouverts. */
  editing: Set<string>;
}

function startDraft(cvId: unknown): Draft {
  const existing = typeof cvId === 'string' ? state.cvs.find((cv) => cv.id === cvId) || null : null;
  const snapshot = clone(existing ? existing.snapshot : state.base);
  const tree = buildTree(snapshot);
  const collapsed = new Set<string>();
  // Par défaut, seuls les blocs et l'en-tête sont dépliés.
  const collapseDeep = (nodes: TreeNode[], depth: number) =>
    nodes.forEach((node) => {
      if (depth >= 1 && node.children.length) collapsed.add(node.id);
      collapseDeep(node.children, depth + 1);
    });
  collapseDeep(tree, 0);
  return {
    existing,
    snapshot,
    original: clone(snapshot),
    hidden: new Set(existing?.hidden || []),
    edits: clone(existing?.edits || {}),
    tree,
    collapsed,
    editing: new Set(),
  };
}

export function Generator({ params, navigate, setDirty }: ViewProps) {
  const [draft] = useState(() => startDraft(params.cvId));
  const { existing, snapshot, original, hidden, edits, collapsed, editing } = draft;
  // Compteurs de modification : l'arbre (affichage) et le contenu du CV (aperçu).
  const [, setTreeVersion] = useState(0);
  const [cvVersion, setCvVersion] = useState(0);
  const [filterText, setFilterText] = useState('');
  const filter = filterText.trim().toLowerCase();
  const nameInput = useRef<HTMLInputElement>(null);
  const notesInput = useRef<HTMLTextAreaElement>(null);

  const redraw = () => setTreeVersion((v) => v + 1);
  /** Arbre reconstruit : les noms des éléments suivent les textes modifiés. */
  const refreshLabels = () => {
    draft.tree = buildTree(snapshot);
    redraw();
  };
  const changed = () => {
    setDirty(true);
    redraw();
    setCvVersion((v) => v + 1);
  };

  useEffect(() => {
    const timer = window.setTimeout(() => nameInput.current?.focus(), 50);
    return () => window.clearTimeout(timer);
  }, []);

  const backToLibrary = () => navigate('library', existing ? { cvId: existing.id } : {});

  async function save() {
    const name = nameInput.current!.value.trim();
    if (!name) {
      toast(t('generator.nameRequired'), { type: 'error' });
      nameInput.current!.focus();
      return;
    }
    if (!existing && state.cvs.some((cv) => cv.name.toLowerCase() === name.toLowerCase())) {
      const ok = await confirmDialog({
        title: t('generator.nameTaken.title'),
        message: t('generator.nameTaken.message', { name }),
        confirmLabel: t('generator.nameTaken.confirm'),
      });
      if (!ok) return;
    }
    const now = new Date().toISOString();
    const kept = cleanEdits(snapshot, edits);
    const notes = notesInput.current!.value.trim();
    const record: GeneratedCv = existing
      ? { ...existing, name, notes, hidden: [...hidden], snapshot, edits: kept }
      : {
          id: newId('cv'),
          name,
          notes,
          createdAt: now,
          baseRevision: state.base.revision || 1,
          hidden: [...hidden],
          snapshot,
          edits: kept,
        };
    const saved = await saveCv(record);
    setDirty(false);
    toast(existing ? t('generator.saved') : t('generator.created'));
    navigate('library', { cvId: saved.id });
  }

  const matches = (node: TreeNode): boolean =>
    !filter || `${node.label} ${node.kind}`.toLowerCase().includes(filter) || node.children.some(matches);

  /** Textes d'un élément, modifiables pour ce CV seulement. */
  function textPanel(node: TreeNode, texts: TextField[], depth: number) {
    return (
      <div key={`${node.id}|texts`} className="tree-texts" style={{ marginLeft: `${30 + depth * 18}px` }}>
        <p className="field-hint">{t('generator.editedOnlyHere')}</p>
        {texts.map(({ key, field, owner }) => {
          const isEdited = edits[node.id]?.[key] !== undefined;
          const reference = textValue(state.base, node.id, key) ?? textValue(original, node.id, key);
          const multiline = field.type === 'textarea' || field.type === 'rich';
          const inputProps = {
            className: 'input input--small',
            value: owner[field.key] ?? '',
            placeholder: field.placeholder || '',
            spellCheck: true,
            'data-text-key': `${node.id}|${key}`,
            onChange: (event: { target: { value: string } }) => {
              owner[field.key] = event.target.value;
              (edits[node.id] ||= {})[key] = event.target.value;
              changed();
            },
          };
          return (
            <label key={key} className="field">
              <span className="field-label">
                {field.label || key}
                {isEdited ? (
                  <button
                    type="button"
                    className="link-btn"
                    title={
                      reference ? t('generator.referenceTextIs', { text: reference }) : t('generator.referenceText')
                    }
                    onClick={(event) => {
                      event.preventDefault();
                      owner[field.key] = reference ?? '';
                      delete edits[node.id][key];
                      if (!Object.keys(edits[node.id]).length) delete edits[node.id];
                      changed();
                    }}
                  >
                    {t('generator.useReference')}
                  </button>
                ) : null}
              </span>
              {multiline ? <textarea rows={field.rows || 3} {...inputProps} /> : <input type="text" {...inputProps} />}
              {field.type === 'rich' ? <span className="field-hint">{t('generator.boldHint')}</span> : null}
            </label>
          );
        })}
      </div>
    );
  }

  function renderNode(node: TreeNode, depth: number, ancestorsHidden: boolean): ReactNode[] {
    if (!matches(node)) return [];
    const selfHidden = hidden.has(node.id);
    const effectivelyHidden = ancestorsHidden || selfHidden;
    const isCollapsed = collapsed.has(node.id) && !filter;
    const hasChildren = node.children.length > 0;
    const texts = textFieldsOf(snapshot, node);
    const isEditing = editing.has(node.id);
    const editedCount = Object.keys(edits[node.id] || {}).length;
    const row = (
      <div
        key={node.id}
        className={`tree-row${effectivelyHidden ? ' is-hidden' : ''}${isEditing ? ' is-editing' : ''}`}
        style={{ paddingLeft: `${8 + depth * 18}px` }}
        role="treeitem"
      >
        {hasChildren ? (
          <button
            type="button"
            className={`tree-toggle${isCollapsed ? '' : ' is-open'}`}
            aria-label={isCollapsed ? t('generator.expand') : t('generator.collapse')}
            onClick={() => {
              if (collapsed.has(node.id)) collapsed.delete(node.id);
              else collapsed.add(node.id);
              redraw();
            }}
          >
            <Icon name="chevron" size={13} />
          </button>
        ) : (
          <span className="tree-toggle-spacer" />
        )}
        <label className="tree-label">
          <input
            type="checkbox"
            checked={!selfHidden}
            disabled={ancestorsHidden || node.locked}
            title={node.locked ? t('generator.heroLocked') : undefined}
            aria-label={t('generator.showElement', { label: node.label })}
            onChange={(event) => {
              if (event.target.checked) hidden.delete(node.id);
              else hidden.add(node.id);
              changed();
            }}
          />
          <span className="tree-text">{node.label || t('common.untitled')}</span>
          {editedCount ? (
            <span className="tree-edited" title={t('generator.editedTitle')}>
              {t('generator.edited')}
            </span>
          ) : null}
          <span className="tree-kind">{node.kind}</span>
        </label>
        {texts.length ? (
          <button
            type="button"
            className={`icon-btn tree-edit${isEditing ? ' is-active' : ''}`}
            title={isEditing ? t('generator.closeTexts') : t('generator.editTexts')}
            aria-expanded={isEditing}
            onClick={() => {
              if (editing.has(node.id)) editing.delete(node.id);
              else editing.add(node.id);
              refreshLabels();
            }}
          >
            <Icon name="edit" size={14} />
          </button>
        ) : (
          <span className="tree-edit-spacer" />
        )}
      </div>
    );
    const panel = isEditing && texts.length ? textPanel(node, texts, depth) : null;
    const children =
      hasChildren && !isCollapsed
        ? node.children.flatMap((child) => renderNode(child, depth + 1, effectivelyHidden))
        : [];
    return panel ? [row, panel, ...children] : [row, ...children];
  }

  const editedTotal = Object.values(edits).reduce((total, fields) => total + Object.keys(fields).length, 0);
  const hiddenText = t('generator.hiddenCount', { count: hidden.size });
  const counter = editedTotal ? `${hiddenText} · ${t('generator.editedCount', { count: editedTotal })}` : hiddenText;

  return (
    <>
      <header className="view-header">
        <div>
          <button type="button" className="back-link" onClick={backToLibrary}>
            <Icon name="arrowLeft" size={15} />
            <span>{t('nav.library')}</span>
          </button>
          <h1>{existing ? t('generator.contentTitle', { name: existing.name }) : t('library.newCv')}</h1>
          <p className="muted">{existing ? t('generator.introExisting') : t('generator.introNew')}</p>
        </div>
        <div className="view-actions">
          <Button onClick={backToLibrary}>{t('common.cancel')}</Button>
          <Button icon="save" variant="primary" onClick={save}>
            {existing ? t('common.save') : t('generator.create')}
          </Button>
        </div>
      </header>
      <div className="generator">
        <section className="generator-form">
          <label className="field">
            <span className="field-label">{t('generator.name')}</span>
            <input
              ref={nameInput}
              className="input"
              type="text"
              defaultValue={existing?.name || ''}
              placeholder={t('generator.namePlaceholder')}
              onInput={() => setDirty(true)}
            />
          </label>
          <label className="field">
            <span className="field-label">{t('generator.notes')}</span>
            <textarea
              ref={notesInput}
              className="input"
              rows={2}
              defaultValue={existing?.notes || ''}
              placeholder={t('generator.notesPlaceholder')}
              onInput={() => setDirty(true)}
            />
          </label>
          <div className="tree-toolbar">
            <strong>{t('generator.elements')}</strong>
            <span className="badge">{counter}</span>
            <div className="spacer" />
            <Button
              size="small"
              variant="ghost"
              icon="eye"
              onClick={() => {
                hidden.clear();
                changed();
              }}
            >
              {t('generator.showAll')}
            </Button>
            <Button
              size="small"
              variant="ghost"
              onClick={() => {
                draft.tree.forEach((node) => collapsed.add(node.id));
                editing.clear();
                refreshLabels();
              }}
            >
              {t('generator.collapseAll')}
            </Button>
          </div>
          <input
            className="input input--small"
            type="search"
            placeholder={t('generator.filterPlaceholder')}
            value={filterText}
            onChange={(event) => setFilterText(event.target.value)}
          />
          <div className="hide-tree" role="tree">
            {draft.tree.flatMap((node) => renderNode(node, 0, false))}
          </div>
        </section>
        <Preview cv={snapshot} hiddenIds={[...hidden]} version={cvVersion} immediate={cvVersion === 0} />
      </div>
    </>
  );
}
