// Formulaires générés à partir du schéma du CV.
// Chaque modification met à jour l'objet ciblé (copie de travail de l'éditeur) puis appelle
// `ctx.onChange(kind)` :
//   kind = 'input'      saisie de texte (l'aperçu suit, l'historique est regroupé)
//   kind = 'structure'  ajout, suppression, déplacement, case à cocher… (étape d'historique)

import { useEffect, useReducer, useRef, useState, type DragEvent, type ReactNode } from 'react';

import { iconChoices, iconSvg } from '../../shared/cv/icons';
import { cloneWithNewIds } from '../../shared/cv/ids';
import { COMPONENT_TYPES, componentChoices } from '../../shared/cv/schema';
import type { CvObject, FieldDef } from '../../shared/cv/types';
import { t } from '../../shared/i18n';
import { Icon } from '../ui/Icon';
import { toast } from '../ui/toast';

export type ChangeKind = 'input' | 'structure';

export interface FormContext {
  onChange: (kind: ChangeKind) => void;
  /** Fiches de liste ouvertes (par identifiant). */
  expanded: Set<string>;
  /** Élément à faire défiler et à signaler après le prochain rendu. */
  focusAfterRender: string | null;
}

type Item = CvObject;
type List = Item[];

/* ------------------------------------------------------------------ */
/* Glisser-déposer dans une liste                                     */
/* ------------------------------------------------------------------ */

let drag: { list: List; index: number; group: string | null } | null = null;

/** Déplace un élément entre deux tableaux (ou dans le même). */
export function moveItem(fromList: List, fromIndex: number, toList: List, toIndex: number): void {
  const [item] = fromList.splice(fromIndex, 1);
  let target = toIndex;
  if (fromList === toList && fromIndex < toIndex) target -= 1;
  toList.splice(target, 0, item);
}

type MoveHandler = (fromList: List, fromIndex: number, toList: List, toIndex: number) => void;

const accepts = (list: List, group: string | null) =>
  Boolean(drag && (drag.list === list || (group && drag.group === group)));

/**
 * Élément déplaçable par sa poignée, au sein de `list` (ou d'un groupe de listes). Les classes du
 * glisser-déposer sont posées directement sur l'élément : elles ne durent que le temps du geste.
 */
export function sortable({
  list,
  index,
  group = null,
  onMove,
}: {
  list: List;
  index: number;
  group?: string | null;
  onMove: MoveHandler;
}) {
  const row = (event: { currentTarget: EventTarget }) => event.currentTarget as HTMLElement;
  return {
    handle: {
      onPointerDown: (event: { currentTarget: EventTarget }) => {
        const owner = (event.currentTarget as HTMLElement).closest<HTMLElement>('[data-sortable]');
        if (owner) owner.draggable = true;
      },
      onPointerUp: (event: { currentTarget: EventTarget }) => {
        const owner = (event.currentTarget as HTMLElement).closest<HTMLElement>('[data-sortable]');
        if (owner) owner.draggable = false;
      },
    },
    row: {
      'data-sortable': '',
      onDragStart: (event: DragEvent) => {
        const element = row(event);
        if (!element.draggable) return;
        event.stopPropagation();
        drag = { list, index, group };
        event.dataTransfer.effectAllowed = 'move';
        event.dataTransfer.setData('text/plain', '');
        requestAnimationFrame(() => element.classList.add('is-dragging'));
      },
      onDragEnd: (event: DragEvent) => {
        const element = row(event);
        element.draggable = false;
        element.classList.remove('is-dragging');
        document
          .querySelectorAll('.drop-before, .drop-after')
          .forEach((el) => el.classList.remove('drop-before', 'drop-after'));
        drag = null;
      },
      onDragOver: (event: DragEvent) => {
        if (!accepts(list, group)) return;
        event.preventDefault();
        event.stopPropagation();
        const element = row(event);
        const rect = element.getBoundingClientRect();
        const after = event.clientY > rect.top + rect.height / 2;
        element.classList.toggle('drop-after', after);
        element.classList.toggle('drop-before', !after);
      },
      onDragLeave: (event: DragEvent) => row(event).classList.remove('drop-before', 'drop-after'),
      onDrop: (event: DragEvent) => {
        if (!accepts(list, group) || !drag) return;
        event.preventDefault();
        event.stopPropagation();
        const element = row(event);
        const after = element.classList.contains('drop-after');
        element.classList.remove('drop-before', 'drop-after');
        onMove(drag.list, drag.index, list, index + (after ? 1 : 0));
      },
    },
  };
}

/** Zone de dépôt en fin de liste (utile pour une liste vide). */
export function dropZone({ list, group = null, onMove }: { list: List; group?: string | null; onMove: MoveHandler }) {
  return {
    onDragOver: (event: DragEvent) => {
      if (!accepts(list, group)) return;
      event.preventDefault();
      (event.currentTarget as HTMLElement).classList.add('is-drop-target');
    },
    onDragLeave: (event: DragEvent) => (event.currentTarget as HTMLElement).classList.remove('is-drop-target'),
    onDrop: (event: DragEvent) => {
      if (!accepts(list, group) || !drag) return;
      event.preventDefault();
      (event.currentTarget as HTMLElement).classList.remove('is-drop-target');
      onMove(drag.list, drag.index, list, list.length);
    },
  };
}

/* ------------------------------------------------------------------ */
/* Champs simples                                                     */
/* ------------------------------------------------------------------ */

interface FieldProps {
  field: FieldDef;
  target: Item;
  ctx: FormContext;
}

function FieldWrapper({ field, inline = false, children }: { field: FieldDef; inline?: boolean; children: ReactNode }) {
  return (
    <label className={`field${inline ? ' field--inline' : ''}`}>
      {inline ? children : null}
      <span className="field-label">{field.label}</span>
      {inline ? null : children}
      {field.hint ? <span className="field-hint">{field.hint}</span> : null}
    </label>
  );
}

function TextField({ field, target, ctx }: FieldProps) {
  const url = field.type === 'url';
  return (
    <FieldWrapper field={field}>
      <input
        className="input"
        type={url ? 'url' : 'text'}
        value={target[field.key] ?? ''}
        placeholder={field.placeholder || (url ? 'https://…' : '')}
        spellCheck={!url}
        onChange={(event) => {
          target[field.key] = event.target.value;
          ctx.onChange('input');
        }}
      />
    </FieldWrapper>
  );
}

function TextareaField({ field, target, ctx }: FieldProps) {
  const rich = field.type === 'rich';
  return (
    <FieldWrapper field={rich ? { ...field, hint: field.hint || t('form.richHint') } : field}>
      <textarea
        className="input"
        rows={field.rows || (rich ? 3 : 2)}
        value={target[field.key] ?? ''}
        onChange={(event) => {
          target[field.key] = event.target.value;
          ctx.onChange('input');
        }}
      />
    </FieldWrapper>
  );
}

function NumberField({ field, target, ctx }: FieldProps) {
  const value = target[field.key];
  // Texte saisi gardé tel quel (champ vidé, nombre en cours de saisie) ; la valeur suit s'il est valide.
  const [text, setText] = useState(value ?? '');
  useEffect(() => {
    if (Number.parseFloat(String(text)) !== value) setText(value ?? '');
    // Seulement quand la valeur change ailleurs (annuler, rétablir…).
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);
  return (
    <FieldWrapper field={field}>
      <div className="input-with-unit">
        <input
          className="input input--number"
          type="number"
          min={field.min}
          max={field.max}
          step={field.step || 1}
          value={text}
          onChange={(event) => {
            setText(event.target.value);
            const parsed = Number.parseFloat(event.target.value);
            if (Number.isFinite(parsed)) {
              target[field.key] = parsed;
              ctx.onChange('input');
            }
          }}
        />
        {field.unit ? <span className="unit">{field.unit}</span> : null}
      </div>
    </FieldWrapper>
  );
}

function CheckboxField({ field, target, ctx }: FieldProps) {
  return (
    <FieldWrapper field={field} inline>
      <input
        type="checkbox"
        className="switch"
        checked={Boolean(target[field.key])}
        onChange={(event) => {
          target[field.key] = event.target.checked;
          ctx.onChange('structure');
        }}
      />
    </FieldWrapper>
  );
}

function SelectField({ field, target, ctx }: FieldProps) {
  const options = field.options ?? [];
  const value = target[field.key] ?? field.default ?? options[0]?.value;
  return (
    <FieldWrapper field={field}>
      <select
        className="input"
        value={value}
        onChange={(event) => {
          target[field.key] = event.target.value;
          ctx.onChange('structure');
        }}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </FieldWrapper>
  );
}

/* -- Icône ---------------------------------------------------------- */

function IconField({ field, target, ctx }: FieldProps) {
  const current: string = target[field.key] || '';
  const isCustom = current.trim().startsWith('<svg');
  const choices = iconChoices({ logos: field.logos !== false });
  const label = isCustom ? t('form.customSvg') : choices.find((c) => c.value === current)?.label || t('form.none');
  const details = useRef<HTMLDetailsElement>(null);
  const choose = (value: string) => {
    target[field.key] = value;
    // Le choix fait, la grille se referme.
    if (details.current) details.current.open = false;
    ctx.onChange('structure');
  };
  return (
    <div className="field">
      <span className="field-label">{field.label}</span>
      <details ref={details} className="icon-picker">
        <summary>
          <span className="icon-preview" dangerouslySetInnerHTML={{ __html: iconSvg(current, { strokeWidth: 1.9 }) }} />
          <span>{label}</span>
          <span className="icon-picker-hint">{t('form.change')}</span>
        </summary>
        <div className="icon-grid">
          {choices.map((choice) => (
            <button
              key={choice.value}
              type="button"
              className={`icon-choice${choice.value === current ? ' is-selected' : ''}`}
              title={choice.label}
              aria-label={choice.label}
              dangerouslySetInnerHTML={{ __html: iconSvg(choice.value, { strokeWidth: 1.9 }) }}
              onClick={() => choose(choice.value)}
            />
          ))}
        </div>
        <label className="field">
          <span className="field-label">{t('form.pasteSvg')}</span>
          <textarea
            key={isCustom ? current : ''}
            className="input input--code"
            rows={3}
            placeholder={'<svg viewBox="0 0 24 24">…</svg>'}
            defaultValue={isCustom ? current : ''}
            onBlur={(event) => {
              // Comme l'événement « change » : seulement si le texte a changé.
              const value = event.target.value.trim();
              if (value === (isCustom ? current.trim() : '')) return;
              if (value && !value.startsWith('<svg')) {
                toast(t('form.svgMustStart'), { type: 'error' });
                return;
              }
              choose(value);
            }}
          />
        </label>
      </details>
    </div>
  );
}

/* -- Image ---------------------------------------------------------- */

const MAX_IMAGE_BYTES = 10 * 1024 * 1024;

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
}

function ImageField({ field, target, ctx }: FieldProps) {
  const value: string = target[field.key] || '';
  const fileInput = useRef<HTMLInputElement>(null);
  const size = value ? t('form.sizeKb', { size: Math.round((value.length * 0.75) / 1024) }) : '';
  return (
    <div className="field">
      <span className="field-label">{field.label}</span>
      <div className="image-field">
        {value ? (
          <img className="image-thumb" src={value} alt="" />
        ) : (
          <div className="image-thumb image-thumb--empty">
            <Icon name="upload" size={20} />
          </div>
        )}
        <div className="image-actions">
          <button type="button" className="btn btn--secondary btn--small" onClick={() => fileInput.current?.click()}>
            <Icon name="upload" size={14} />
            <span>{value ? t('form.replace') : t('form.chooseImage')}</span>
          </button>
          {value ? (
            <button
              type="button"
              className="btn btn--ghost btn--small"
              onClick={() => {
                target[field.key] = '';
                ctx.onChange('structure');
              }}
            >
              <Icon name="trash" size={14} />
              <span>{t('form.remove')}</span>
            </button>
          ) : null}
          {size ? <span className="field-hint">{size}</span> : null}
        </div>
        <input
          ref={fileInput}
          type="file"
          accept="image/png,image/jpeg,image/webp,image/gif,image/svg+xml"
          hidden
          onChange={async (event) => {
            const file = event.target.files?.[0];
            event.target.value = '';
            if (!file) return;
            if (file.size > MAX_IMAGE_BYTES) {
              toast(t('form.imageTooLarge'), { type: 'error' });
              return;
            }
            target[field.key] = await readFileAsDataUrl(file);
            ctx.onChange('structure');
          }}
        />
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Listes et composants                                               */
/* ------------------------------------------------------------------ */

interface ItemCardProps {
  item: Item;
  index: number;
  list: List;
  ctx: FormContext;
  body: ReactNode;
  title?: string;
  subtitle?: string;
  compact?: boolean;
  group?: string | null;
}

function ItemCard({ item, index, list, ctx, body, title, subtitle, compact = false, group = null }: ItemCardProps) {
  const id = item.id as string;
  const [, toggled] = useReducer((n: number) => n + 1, 0);
  const move: MoveHandler = (...args) => {
    moveItem(...args);
    ctx.onChange('structure');
  };
  const drag = sortable({ list, index, group: compact ? null : group, onMove: move });
  const grip = (
    <span className="grip" title={t('form.dragToMove')} {...drag.handle}>
      <Icon name="grip" size={16} />
    </span>
  );
  const actions = (
    <div className="item-actions">
      <button
        type="button"
        className="icon-btn"
        title={t('common.duplicate')}
        onClick={(event) => {
          event.stopPropagation();
          list.splice(index + 1, 0, cloneWithNewIds(item));
          ctx.onChange('structure');
        }}
      >
        <Icon name="copy" size={15} />
      </button>
      <button
        type="button"
        className="icon-btn icon-btn--danger"
        title={t('common.delete')}
        onClick={(event) => {
          event.stopPropagation();
          list.splice(index, 1);
          ctx.onChange('structure');
        }}
      >
        <Icon name="trash" size={15} />
      </button>
    </div>
  );

  if (compact) {
    return (
      <div className="item-row" data-item-id={id} {...drag.row}>
        {grip}
        {body}
        {actions}
      </div>
    );
  }
  return (
    <div className={`item-card${ctx.expanded.has(id) ? ' is-open' : ''}`} data-item-id={id} {...drag.row}>
      <div
        className="item-header"
        onClick={(event) => {
          if ((event.target as Element).closest('.item-actions, .grip')) return;
          if (ctx.expanded.has(id)) ctx.expanded.delete(id);
          else ctx.expanded.add(id);
          toggled();
        }}
      >
        {grip}
        <span className="chevron">
          <Icon name="chevron" size={14} />
        </span>
        <div className="item-title">
          <strong>{title}</strong>
          {subtitle ? <span>{subtitle}</span> : null}
        </div>
        {actions}
      </div>
      <div className="item-body">{body}</div>
    </div>
  );
}

function ListField({ field, target, ctx }: FieldProps) {
  if (!Array.isArray(target[field.key])) target[field.key] = [];
  const list: List = target[field.key];
  const itemLabel = field.itemLabel ?? '';
  const move: MoveHandler = (...args) => {
    moveItem(...args);
    ctx.onChange('structure');
  };
  return (
    <div className="field field--list">
      <span className="field-label">
        {field.label}
        <span className="count">{String(list.length)}</span>
      </span>
      <div className={`list${field.compact ? ' list--compact' : ''}`}>
        {list.map((item, index) =>
          field.compact ? (
            <ItemCard
              key={item.id ?? index}
              item={item}
              index={index}
              list={list}
              ctx={ctx}
              compact
              body={
                <input
                  className="input"
                  value={item.text ?? ''}
                  onChange={(event) => {
                    item.text = event.target.value;
                    ctx.onChange('input');
                  }}
                />
              }
            />
          ) : (
            <ItemCard
              key={item.id ?? index}
              item={item}
              index={index}
              list={list}
              ctx={ctx}
              title={field.describe ? field.describe(item) : `${itemLabel} ${index + 1}`}
              subtitle={itemLabel}
              body={
                <div className="fields">
                  <Fields fields={field.fields ?? []} target={item} ctx={ctx} />
                </div>
              }
            />
          ),
        )}
      </div>
      <button
        type="button"
        className="btn btn--dashed btn--small"
        onClick={() => {
          const item = field.create!();
          list.push(item);
          if (!field.compact) ctx.expanded.add(item.id as string);
          ctx.focusAfterRender = item.id as string;
          ctx.onChange('structure');
        }}
        {...dropZone({ list, onMove: move })}
      >
        <Icon name="plus" size={14} />
        <span>{t('form.addItem', { item: itemLabel.toLowerCase() })}</span>
      </button>
    </div>
  );
}

function ComponentsField({ field, target, ctx }: FieldProps) {
  if (!Array.isArray(target[field.key])) target[field.key] = [];
  const list: List = target[field.key];
  const context = field.context ?? 'summary';
  const group = `components-${context}`;
  const choices = componentChoices(context);
  const select = useRef<HTMLSelectElement>(null);
  const move: MoveHandler = (...args) => {
    moveItem(...args);
    ctx.onChange('structure');
  };
  return (
    <div className="field field--list">
      <span className="field-label">
        {field.label}
        <span className="count">{String(list.length)}</span>
      </span>
      <div className="list list--components">
        {list.map((component, index) => {
          const def = COMPONENT_TYPES[component.type as string];
          if (!def) return null;
          return (
            <ItemCard
              key={component.id ?? index}
              item={component}
              index={index}
              list={list}
              ctx={ctx}
              title={def.label}
              subtitle={def.describe(component)}
              group={group}
              body={
                def.fields.length ? (
                  <div className="fields">
                    <Fields fields={def.fields} target={component} ctx={ctx} />
                  </div>
                ) : (
                  <p className="muted">{t('form.noSettings')}</p>
                )
              }
            />
          );
        })}
      </div>
      <div className="add-component" {...dropZone({ list, group, onMove: move })}>
        <select ref={select} className="input input--small" aria-label={t('form.componentType')}>
          {choices.map((choice) => (
            <option key={choice.value} value={choice.value}>
              {choice.label}
            </option>
          ))}
        </select>
        <button
          type="button"
          className="btn btn--dashed btn--small"
          onClick={() => {
            const component = COMPONENT_TYPES[select.current!.value].create();
            list.push(component);
            ctx.expanded.add(component.id as string);
            ctx.focusAfterRender = component.id as string;
            ctx.onChange('structure');
          }}
        >
          <Icon name="plus" size={14} />
          <span>{t('form.addComponent')}</span>
        </button>
      </div>
    </div>
  );
}

function GroupField({ field, target, ctx }: FieldProps) {
  if (!target[field.key] || typeof target[field.key] !== 'object') target[field.key] = {};
  const value: Item = target[field.key];
  const all = field.fields ?? [];
  const enabledField = all.find((f) => f.key === 'enabled');
  const enabled = !enabledField || value.enabled !== false;
  const fields = enabledField && !enabled ? [enabledField] : all;
  return (
    <fieldset className={`group${enabled ? '' : ' is-disabled'}`} data-item-id={value.id || undefined}>
      <legend>{field.label}</legend>
      <div className="fields">
        <Fields fields={fields} target={value} ctx={ctx} />
      </div>
    </fieldset>
  );
}

/* ------------------------------------------------------------------ */
/* Point d'entrée                                                     */
/* ------------------------------------------------------------------ */

const RENDERERS: Record<FieldDef['type'], (props: FieldProps) => ReactNode> = {
  text: TextField,
  url: TextField,
  textarea: TextareaField,
  rich: TextareaField,
  number: NumberField,
  checkbox: CheckboxField,
  select: SelectField,
  icon: IconField,
  image: ImageField,
  list: ListField,
  components: ComponentsField,
  group: GroupField,
};

/** Champs d'un objet, d'après leurs définitions dans le schéma ; l'objet est modifié directement. */
export function Fields({ fields, target, ctx }: { fields: FieldDef[]; target: Item; ctx: FormContext }) {
  return fields
    .filter((field) => !field.showIf || field.showIf(target))
    .map((field) => {
      const Renderer = RENDERERS[field.type] || TextField;
      return <Renderer key={field.key} field={field} target={target} ctx={ctx} />;
    });
}
