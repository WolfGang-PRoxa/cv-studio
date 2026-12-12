// Vue de génération : création (ou modification) d'un CV à partir de la base,
// en choisissant les éléments à masquer et en modifiant, si besoin, leurs textes dans ce CV seulement.

import { h, button, uiIcon, toast, confirmDialog } from '../lib/dom.js';
import { state, saveCv } from '../lib/state.js';
import { createPreview } from '../components/preview.js';
import { buildTree } from '../../shared/cv/schema.js';
import { clone, newId } from '../../shared/cv/ids.js';
import { cleanEdits, textFieldsOf, textValue } from '../../shared/cv/edits.js';
import { t } from '../../shared/i18n.js';

export function mount(container, params, { navigate, setDirty }) {
  const existing = params?.cvId ? state.cvs.find((cv) => cv.id === params.cvId) : null;
  // Copies de travail : rien ne change dans la liste des CV avant l'enregistrement.
  const snapshot = clone(existing ? existing.snapshot : state.base);
  const original = clone(snapshot); // textes avant les modifications de cette séance
  const hidden = new Set(existing?.hidden || []);
  const edits = clone(existing?.edits || {}); // textes modifiés dans ce CV : { id: { champ: texte } }
  let tree = buildTree(snapshot);
  const collapsed = new Set();
  const editing = new Set(); // éléments dont les textes sont ouverts
  let filter = '';

  // Par défaut, seuls les blocs et l'en-tête sont dépliés.
  const collapseDeep = (nodes, depth) =>
    nodes.forEach((node) => {
      if (depth >= 1 && node.children.length) collapsed.add(node.id);
      collapseDeep(node.children, depth + 1);
    });
  collapseDeep(tree, 0);

  const nameInput = h('input', {
    class: 'input',
    type: 'text',
    value: existing?.name || '',
    placeholder: t('generator.namePlaceholder'),
    onInput: () => setDirty(true),
  });
  const notesInput = h('textarea', {
    class: 'input',
    rows: 2,
    value: existing?.notes || '',
    placeholder: t('generator.notesPlaceholder'),
    onInput: () => setDirty(true),
  });
  const treeEl = h('div', { class: 'hide-tree', role: 'tree' });
  const counter = h('span', { class: 'badge' });
  const preview = createPreview();

  const searchInput = h('input', {
    class: 'input input--small',
    type: 'search',
    placeholder: t('generator.filterPlaceholder'),
    onInput: (event) => {
      filter = event.target.value.trim().toLowerCase();
      renderTree();
    },
  });

  container.append(
    h(
      'header',
      { class: 'view-header' },
      h(
        'div',
        {},
        h(
          'button',
          {
            type: 'button',
            class: 'back-link',
            onClick: () => navigate('library', existing ? { cvId: existing.id } : {}),
          },
          uiIcon('arrowLeft', 15),
          h('span', {}, t('nav.library')),
        ),
        h('h1', {}, existing ? t('generator.contentTitle', { name: existing.name }) : t('library.newCv')),
        h('p', { class: 'muted' }, existing ? t('generator.introExisting') : t('generator.introNew')),
      ),
      h(
        'div',
        { class: 'view-actions' },
        button(t('common.cancel'), { onClick: () => navigate('library', existing ? { cvId: existing.id } : {}) }),
        button(existing ? t('common.save') : t('generator.create'), {
          icon: 'save',
          variant: 'primary',
          onClick: save,
        }),
      ),
    ),
    h(
      'div',
      { class: 'generator' },
      h(
        'section',
        { class: 'generator-form' },
        h('label', { class: 'field' }, h('span', { class: 'field-label' }, t('generator.name')), nameInput),
        h('label', { class: 'field' }, h('span', { class: 'field-label' }, t('generator.notes')), notesInput),
        h(
          'div',
          { class: 'tree-toolbar' },
          h('strong', {}, t('generator.elements')),
          counter,
          h('div', { class: 'spacer' }),
          button(t('generator.showAll'), {
            size: 'small',
            variant: 'ghost',
            icon: 'eye',
            onClick: () => {
              hidden.clear();
              changed();
            },
          }),
          button(t('generator.collapseAll'), {
            size: 'small',
            variant: 'ghost',
            onClick: () => {
              tree.forEach((node) => collapsed.add(node.id));
              editing.clear();
              refreshLabels();
            },
          }),
        ),
        searchInput,
        treeEl,
      ),
      preview.element,
    ),
  );

  function isEffectivelyHidden(node, ancestorsHidden) {
    return ancestorsHidden || hidden.has(node.id);
  }

  function matches(node) {
    if (!filter) return true;
    return `${node.label} ${node.kind}`.toLowerCase().includes(filter) || node.children.some(matches);
  }

  function renderNode(node, depth, ancestorsHidden) {
    if (!matches(node)) return null;
    const selfHidden = hidden.has(node.id);
    const effectivelyHidden = isEffectivelyHidden(node, ancestorsHidden);
    const isCollapsed = collapsed.has(node.id) && !filter;
    const hasChildren = node.children.length > 0;
    const checkbox = h('input', {
      type: 'checkbox',
      checked: !selfHidden,
      disabled: ancestorsHidden || node.locked,
      title: node.locked ? t('generator.heroLocked') : null,
      'aria-label': `Afficher : ${node.label}`,
      onChange: (event) => {
        if (event.target.checked) hidden.delete(node.id);
        else hidden.add(node.id);
        changed();
      },
    });
    const texts = textFieldsOf(snapshot, node);
    const isEditing = editing.has(node.id);
    const editedCount = Object.keys(edits[node.id] || {}).length;
    const row = h(
      'div',
      {
        class: `tree-row${effectivelyHidden ? ' is-hidden' : ''}${isEditing ? ' is-editing' : ''}`,
        style: { paddingLeft: `${8 + depth * 18}px` },
        role: 'treeitem',
      },
      hasChildren
        ? h(
            'button',
            {
              type: 'button',
              class: `tree-toggle${isCollapsed ? '' : ' is-open'}`,
              'aria-label': isCollapsed ? t('generator.expand') : t('generator.collapse'),
              onClick: () => {
                if (collapsed.has(node.id)) collapsed.delete(node.id);
                else collapsed.add(node.id);
                renderTree();
              },
            },
            uiIcon('chevron', 13),
          )
        : h('span', { class: 'tree-toggle-spacer' }),
      h(
        'label',
        { class: 'tree-label' },
        checkbox,
        h('span', { class: 'tree-text' }, node.label || t('common.untitled')),
        editedCount
          ? h('span', { class: 'tree-edited', title: t('generator.editedTitle') }, t('generator.edited'))
          : null,
        h('span', { class: 'tree-kind' }, node.kind),
      ),
      texts.length
        ? h(
            'button',
            {
              type: 'button',
              class: `icon-btn tree-edit${isEditing ? ' is-active' : ''}`,
              title: isEditing ? t('generator.closeTexts') : t('generator.editTexts'),
              'aria-expanded': String(isEditing),
              onClick: () => {
                if (editing.has(node.id)) editing.delete(node.id);
                else editing.add(node.id);
                refreshLabels();
              },
            },
            uiIcon('edit', 14),
          )
        : h('span', { class: 'tree-edit-spacer' }),
    );
    const panel = isEditing && texts.length ? textPanel(node, texts, depth) : null;
    const children =
      hasChildren && !isCollapsed
        ? node.children.flatMap((child) => renderNode(child, depth + 1, effectivelyHidden) || [])
        : [];
    return panel ? [row, panel, ...children] : [row, ...children];
  }

  /** Textes d'un élément, modifiables pour ce CV seulement. */
  function textPanel(node, texts, depth) {
    const fields = texts.map(({ key, field, owner }) => {
      const isEdited = edits[node.id]?.[key] !== undefined;
      const onInput = (event) => {
        owner[field.key] = event.target.value;
        (edits[node.id] ||= {})[key] = event.target.value;
        if (!isEdited) {
          // Premier changement : le repère « modifié » et le bouton pour revenir au texte de référence apparaissent.
          setDirty(true);
          renderTree();
          const again = treeEl.querySelector(`[data-text-key="${CSS.escape(`${node.id}|${key}`)}"]`);
          again?.focus();
          if (again?.setSelectionRange) again.setSelectionRange(again.value.length, again.value.length);
        }
        changed({ tree: false });
      };
      const multiline = field.type === 'textarea' || field.type === 'rich';
      const input = h(multiline ? 'textarea' : 'input', {
        class: 'input input--small',
        ...(multiline ? { rows: field.rows || 3 } : { type: 'text' }),
        value: owner[field.key] ?? '',
        placeholder: field.placeholder || '',
        spellcheck: 'true',
        'data-text-key': `${node.id}|${key}`,
        onInput,
      });
      const reference = textValue(state.base, node.id, key) ?? textValue(original, node.id, key);
      return h(
        'label',
        { class: 'field' },
        h(
          'span',
          { class: 'field-label' },
          field.label || key,
          isEdited
            ? h(
                'button',
                {
                  type: 'button',
                  class: 'link-btn',
                  title: reference ? t('generator.referenceTextIs', { text: reference }) : t('generator.referenceText'),
                  onClick: (event) => {
                    event.preventDefault();
                    owner[field.key] = reference ?? '';
                    delete edits[node.id][key];
                    if (!Object.keys(edits[node.id]).length) delete edits[node.id];
                    setDirty(true);
                    changed();
                  },
                },
                t('generator.useReference'),
              )
            : null,
        ),
        input,
        field.type === 'rich' ? h('span', { class: 'field-hint' }, t('generator.boldHint')) : null,
      );
    });
    return h(
      'div',
      { class: 'tree-texts', style: { marginLeft: `${30 + depth * 18}px` } },
      h('p', { class: 'field-hint' }, t('generator.editedOnlyHere')),
      ...fields,
    );
  }

  function updateCounter() {
    const edited = Object.values(edits).reduce((total, fields) => total + Object.keys(fields).length, 0);
    const hiddenText = t('generator.hiddenCount', { count: hidden.size });
    counter.textContent = edited ? `${hiddenText} · ${t('generator.editedCount', { count: edited })}` : hiddenText;
  }

  function renderTree() {
    const scroll = treeEl.scrollTop;
    treeEl.replaceChildren(...tree.flatMap((node) => renderNode(node, 0, false) || []));
    treeEl.scrollTop = scroll;
    updateCounter();
  }

  /** Arbre reconstruit : les noms des éléments suivent les textes modifiés. */
  function refreshLabels() {
    tree = buildTree(snapshot);
    renderTree();
  }

  function changed({ tree: redraw = true } = {}) {
    setDirty(true);
    if (redraw) renderTree();
    else updateCounter();
    preview.update(snapshot, { hidden: [...hidden] });
  }

  async function save() {
    const name = nameInput.value.trim();
    if (!name) {
      toast(t('generator.nameRequired'), { type: 'error' });
      nameInput.focus();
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
    const record = existing
      ? { ...existing, name, notes: notesInput.value.trim(), hidden: [...hidden], snapshot, edits: kept }
      : {
          id: newId('cv'),
          name,
          notes: notesInput.value.trim(),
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

  renderTree();
  preview.update(snapshot, { hidden: [...hidden], immediate: true });
  setTimeout(() => nameInput.focus(), 50);

  return () => preview.destroy();
}
