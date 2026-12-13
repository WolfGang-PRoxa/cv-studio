// Génération du HTML d'un CV à partir de ses données.
// Le résultat est une page autonome (styles et script intégrés), identique en
// structure au CV d'origine écrit à la main.

import { iconSvg } from './icons';
import { escapeAttr, escapeHtml, plain, rich, textOnly } from './markup';
import { normalizeCv } from './schema';
import { clone } from './ids';
import { cvText, cvTextLanguage, runtimeTexts, type CvTextKey } from './cv-text';

/** Nœud quelconque du CV parcouru par le masquage. */
type SchemaNode = SchemaValue;
import type { Cv, CvBlock, CvContact, CvObject, SchemaValue, ZoneKey } from './types';

/** Réglages de l'aperçu dans l'application (absents pour un CV exporté). */
export interface PreviewOptions {
  theme?: 'light' | 'dark' | null;
  initialScroll?: number;
  focusId?: string | null;
  scrollToFocus?: boolean;
  selectMode?: boolean;
  instant?: boolean;
}

export interface RenderOptions {
  /** Identifiants des éléments à masquer. */
  hidden?: Iterable<string>;
  /** Feuille de style du modèle. */
  css?: string;
  /** Script du modèle. */
  runtime?: string;
  preview?: PreviewOptions | null;
  /** Désactive les animations d'entrée (export PDF). */
  instant?: boolean;
}

interface RenderContext {
  preview: PreviewOptions | null;
  lang: string;
  text: (key: CvTextKey, vars?: Record<string, string | number>) => string;
  instant: boolean;
  mark: (id: string | undefined) => string;
}

/* ------------------------------------------------------------------ */
/* Masquage                                                           */
/* ------------------------------------------------------------------ */

/**
 * Renvoie une copie du CV sans les éléments masqués.
 * Une fenêtre détaillée masquée est simplement désactivée.
 */
export function pruneHidden(cv: Cv, hiddenIds: Iterable<string> = []): Cv {
  const hidden: Set<string> = hiddenIds instanceof Set ? hiddenIds : new Set(hiddenIds);
  const copy = clone(cv);
  if (!hidden.size) return copy;
  const visit = (node: SchemaNode): void => {
    if (Array.isArray(node)) {
      for (let i = node.length - 1; i >= 0; i -= 1) {
        const item = node[i];
        if (item && typeof item === 'object' && hidden.has(item.id)) node.splice(i, 1);
        else visit(item);
      }
      return;
    }
    if (!node || typeof node !== 'object') return;
    for (const [key, value] of Object.entries(node)) {
      if (value && typeof value === 'object' && !Array.isArray(value) && hidden.has((value as CvObject).id ?? '')) {
        if (key === 'detail') node.detail = { ...value, enabled: false };
        else if (key !== 'hero') delete node[key];
      } else {
        visit(value);
      }
    }
  };
  visit(copy);
  return copy;
}

/* ------------------------------------------------------------------ */
/* Outils de rendu                                                    */
/* ------------------------------------------------------------------ */

function createContext(options: { preview?: PreviewOptions | null; instant?: boolean; lang: string }): RenderContext {
  const preview = options.preview || null;
  return {
    preview,
    lang: cvTextLanguage(options.lang),
    /** Texte fixe du CV, dans la langue du CV. */
    text: (key, vars) => cvText(options.lang, key, vars),
    instant: Boolean(options.instant || preview?.instant),
    /** Attribut d'identification, seulement dans l'aperçu de l'éditeur. */
    mark: (id) => (preview && id ? ` data-cv-id="${escapeAttr(id)}"` : ''),
  };
}

const join = (parts: (string | null | undefined | false)[]): string => parts.filter(Boolean).join('\n');

function revealAttr(block: CvObject, cv: Cv): string {
  const value = block.animation && block.animation !== 'inherit' ? block.animation : cv.animations.reveal;
  return value && value !== 'fade-up' ? ` data-reveal="${escapeAttr(value)}"` : '';
}

/* ------------------------------------------------------------------ */
/* En-tête                                                            */
/* ------------------------------------------------------------------ */

function renderContact(contact: CvContact, ctx: RenderContext): string {
  const icon = `<span class="contact-icon" aria-hidden="true">${iconSvg(contact.icon, { strokeWidth: 2 })}</span>`;
  const value = plain(contact.value);
  const mark = ctx.mark(contact.id);
  switch (contact.type) {
    case 'phone':
    case 'email': {
      const label = ctx.text(contact.type === 'phone' ? 'copyPhone' : 'copyEmail');
      return `<button class="contact-item copy-button" type="button" data-copy="${escapeAttr(textOnly(contact.value))}" aria-label="${escapeAttr(label)}" title="${escapeAttr(ctx.text('clickToCopy'))}"${mark}>
            ${icon}
            <span class="contact-value">${value}</span>
            <span class="copy-feedback" aria-hidden="true">${escapeHtml(ctx.text('copied'))}</span>
          </button>`;
    }
    case 'location': {
      const query = contact.url?.trim() || `${textOnly(contact.value)}, France`;
      const href = /^https?:\/\//i.test(query)
        ? query
        : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
      return `<a class="contact-item location-link" href="${escapeAttr(href)}" target="_blank" rel="noopener noreferrer" aria-label="${escapeAttr(ctx.text('mapsLocation', { place: textOnly(contact.value) }))}" title="${escapeAttr(ctx.text('mapsOpen'))}"${mark}>
            ${icon}
            <span class="contact-value">${value}</span>
            <span class="location-arrow" aria-hidden="true">↗</span>
          </a>`;
    }
    case 'link':
      return `<a class="contact-item location-link" href="${escapeAttr(contact.url || '#')}" target="_blank" rel="noopener noreferrer"${mark}>
            ${icon}
            <span class="contact-value">${value}</span>
            <span class="location-arrow" aria-hidden="true">↗</span>
          </a>`;
    default:
      return `<div class="contact-item"${mark}>
            ${icon}
            <span>${value}</span>
          </div>`;
  }
}

function renderHero(cv: Cv, ctx: RenderContext): string {
  const hero = cv.hero;
  const contacts = hero.contacts || [];
  const photo = hero.photo
    ? `<div class="portrait-wrap">
          <img class="portrait" src="${escapeAttr(hero.photo)}" alt="${escapeAttr(hero.photoAlt || '')}">
        </div>`
    : '';
  // Sans photo, la grille de l'en-tête perd sa première colonne (voir .hero--no-photo).
  return `<header class="hero${photo ? '' : ' hero--no-photo'}"${ctx.mark(hero.id)}>
        ${photo}
        <div class="identity">
          <h1 id="cv-name">${plain(hero.firstName)}${hero.firstName && hero.lastName ? '<br>' : ''}${plain(hero.lastName)}</h1>
          ${hero.subtitle ? `<p class="subtitle">${plain(hero.subtitle)}</p>` : ''}
        </div>
        ${
          contacts.length
            ? `<nav class="contact-grid" aria-label="${escapeAttr(ctx.text('contactDetails'))}">
          ${contacts.map((c: CvContact) => renderContact(c, ctx)).join('\n          ')}
        </nav>`
            : ''
        }
      </header>`;
}

/* ------------------------------------------------------------------ */
/* Composants                                                         */
/* ------------------------------------------------------------------ */

function renderSummaryComponent(component: CvObject, ctx: RenderContext): string {
  const mark = ctx.mark(component.id);
  switch (component.type) {
    case 'bullets': {
      const hasLead = (component.items || []).some((item: CvObject) => item.lead);
      return `<ul class="plain-list${hasLead ? ' interests-list' : ''}"${mark}>
              ${(component.items || []).map((item: CvObject) => `<li${ctx.mark(item.id)}>${item.lead ? `<strong>${plain(item.lead)}</strong> ` : ''}${rich(item.text)}</li>`).join('\n              ')}
            </ul>`;
    }
    case 'subheading':
      return `<h3 class="section-heading"${mark}><span class="heading-mark"></span>${plain(component.text)}</h3>`;
    case 'divider':
      return `<div class="panel-divider"${mark}></div>`;
    case 'keyvalues':
      return (component.items || [])
        .map(
          (item: CvObject) =>
            `<div class="language-line"${ctx.mark(item.id)}><strong>${plain(item.key)}</strong><span>${plain(item.value)}</span></div>`,
        )
        .join('\n            ');
    case 'tags':
      return `<div class="software"${mark}>${(component.items || []).map((item: CvObject) => `<span${ctx.mark(item.id)}>${plain(item.text)}</span>`).join('')}</div>`;
    case 'paragraph':
      return `<p class="panel-text"${mark}>${rich(component.text)}</p>`;
    case 'image':
      return component.src
        ? `<img class="pix-image" src="${escapeAttr(component.src)}" alt="${escapeAttr(component.alt || '')}"${mark}>`
        : '';
    default:
      return '';
  }
}

function renderPills(items: CvObject[] | undefined, ctx: RenderContext): string {
  if (!items?.length) return '';
  return `<div class="interest-pills">${items.map((item: CvObject) => `<span${ctx.mark(item.id)}>${plain(item.text)}</span>`).join('')}</div>`;
}

function renderDetailComponent(component: CvObject, ctx: RenderContext): string {
  const mark = ctx.mark(component.id);
  switch (component.type) {
    case 'bullets':
      return `<ul class="plain-list${(component.items || []).some((i: CvObject) => i.lead) ? ' interests-list' : ''}"${mark}>
        ${(component.items || []).map((item: CvObject) => `<li${ctx.mark(item.id)}>${item.lead ? `<strong>${plain(item.lead)}</strong> ` : ''}${rich(item.text)}</li>`).join('\n        ')}
      </ul>`;
    case 'keyvalues':
      return `<div class="language-detail"${mark}>
        ${(component.items || []).map((item: CvObject) => `<div class="language-detail-item"${ctx.mark(item.id)}><strong>${plain(item.key)}</strong><span>${plain(item.value)}</span></div>`).join('\n        ')}
      </div>`;
    case 'tags':
      return `<div class="interest-pills"${mark}>${(component.items || []).map((item: CvObject) => `<span${ctx.mark(item.id)}>${plain(item.text)}</span>`).join('')}</div>`;
    case 'paragraph':
      return `<p class="detail-paragraph"${mark}>${rich(component.text)}</p>`;
    case 'note':
      return `<p class="detail-note"${mark}>${rich(component.text)}</p>`;
    case 'label':
      return `<h3 class="detail-section-label"${mark}>${plain(component.text)}</h3>`;
    case 'image':
      return component.src
        ? `<div class="detail-image-wrap"${mark}><img class="pix-detail-image" src="${escapeAttr(component.src)}" alt="${escapeAttr(component.alt || '')}"></div>`
        : '';
    case 'score':
      return `<div class="pix-detail-score"${mark}>${plain(component.label)} <strong>${plain(component.value)}</strong></div>`;
    case 'profile':
      return `<div class="detail-profile-strip"${mark}>
        <span class="detail-profile-mark" aria-hidden="true">
          ${iconSvg(component.icon, { strokeWidth: 1.8 })}
        </span>
        <div class="detail-profile-name"><strong>${plain(component.name)}</strong><span>${plain(component.subtitle)}</span></div>
        ${component.url ? `<a class="detail-external-link" href="${escapeAttr(component.url)}" target="_blank" rel="noopener noreferrer">${plain(component.linkLabel || ctx.text('open'))} ${iconSvg('external', { strokeWidth: 2 })}</a>` : ''}
      </div>`;
    case 'projects':
      return `<div class="detail-projects"${mark}>
        ${(component.items || [])
          .map(
            (project: CvObject) => `<article class="detail-project"${ctx.mark(project.id)}>
          <div class="project-top">
            <span class="project-mark${project.accent === 'violet' ? ' project-mark--undercover' : ''}" aria-hidden="true">
              ${iconSvg(project.icon, { strokeWidth: 1.75 })}
            </span>
            <div>${project.kind ? `<span class="project-kind">${plain(project.kind)}</span>` : ''}<h3 class="project-title">${plain(project.title)}</h3></div>
          </div>
          ${project.text ? `<p>${rich(project.text)}</p>` : ''}
          ${project.tags?.length ? `<div class="project-tags">${project.tags.map((tag: CvObject) => `<span${ctx.mark(tag.id)}>${plain(tag.text)}</span>`).join('')}</div>` : ''}
          ${project.url ? `<a class="project-link" href="${escapeAttr(project.url)}" target="_blank" rel="noopener noreferrer">${plain(project.linkLabel || ctx.text('viewProject'))} ${iconSvg('arrow-up-right', { strokeWidth: 2 })}</a>` : ''}
        </article>`,
          )
          .join('\n        ')}
      </div>`;
    case 'tiles':
      return `<div class="software-grid"${mark}>
        ${(component.items || [])
          .map(
            (tile: CvObject) => `<article class="software-tile"${ctx.mark(tile.id)}>
          <span class="software-logo" aria-hidden="true">
            ${iconSvg(tile.logo, { strokeWidth: 1.8 })}
          </span>
          <div class="software-copy"><strong>${plain(tile.title)}</strong>${tile.subtitle ? `<span>${plain(tile.subtitle)}</span>` : ''}</div>
        </article>`,
          )
          .join('\n        ')}
      </div>`;
    case 'infopanels':
      return `<div class="skills-detail-grid"${mark}>
        ${(component.items || [])
          .map(
            (panel: CvObject) => `<section class="detail-info-panel"${ctx.mark(panel.id)}>
          <h3>${iconSvg(panel.icon, { strokeWidth: 1.9 })}${plain(panel.title)}</h3>
          ${
            panel.chips?.length
              ? `<div class="skill-chip-list">
            ${panel.chips.map((chip: CvObject) => `<span class="skill-chip"${ctx.mark(chip.id)}>${plain(chip.text)}</span>`).join('')}
          </div>`
              : ''
          }
          ${
            panel.lines?.length
              ? `<div class="language-detail">
            ${panel.lines.map((line: CvObject) => `<div class="language-detail-item"${ctx.mark(line.id)}><strong>${plain(line.key)}</strong><span>${plain(line.value)}</span></div>`).join('\n            ')}
          </div>`
              : ''
          }
          ${panel.note ? `<p class="detail-context">${rich(panel.note)}</p>` : ''}
        </section>`,
          )
          .join('\n        ')}
      </div>`;
    case 'cards':
      return `<div class="interest-detail-grid"${mark}>
        ${(component.items || [])
          .map(
            (
              card: CvObject,
            ) => `<article class="interest-detail-card${card.wide ? ' interest-detail-card--wide' : ''}"${ctx.mark(card.id)}>
          <span class="interest-icon" aria-hidden="true">${iconSvg(card.icon, { strokeWidth: 1.8 })}</span>
          <h3>${plain(card.title)}</h3>
          ${card.text ? `<p>${rich(card.text)}</p>` : ''}
          ${
            card.timeline?.length
              ? `<ol class="interest-timeline">
            ${card.timeline.map((step: CvObject) => `<li${ctx.mark(step.id)}><span class="interest-years">${plain(step.period)}</span><strong>${plain(step.label)}</strong></li>`).join('\n            ')}
          </ol>`
              : ''
          }
          ${renderPills(card.pills, ctx)}
          ${
            card.entries?.length
              ? `<div class="volunteer-list">
            ${card.entries
              .map(
                (entry: CvObject) => `<div class="volunteer-item"${ctx.mark(entry.id)}>
              <div class="volunteer-head"><strong>${plain(entry.title)}</strong>${entry.badge ? `<span class="volunteer-badge">${plain(entry.badge)}</span>` : ''}</div>
              ${entry.text ? `<p>${rich(entry.text)}</p>` : ''}
              ${renderPills(entry.pills, ctx)}
            </div>`,
              )
              .join('\n            ')}
          </div>`
              : ''
          }
        </article>`,
          )
          .join('\n        ')}
      </div>`;
    default:
      return '';
  }
}

/* ------------------------------------------------------------------ */
/* Blocs                                                              */
/* ------------------------------------------------------------------ */

function hasDetail(block: CvObject): boolean {
  return Boolean(block.detail && block.detail.enabled !== false && block.detail.components?.length);
}

function interactiveAttrs(block: CvObject, labelText: string, ctx: RenderContext): string {
  if (!hasDetail(block)) return '';
  const title = textOnly(block.detail.title || labelText);
  return ` role="button" tabindex="0" aria-haspopup="dialog" aria-controls="detail-modal" aria-expanded="false" aria-label="${escapeAttr(ctx.text('openDetail', { title }))}" data-detail="${escapeAttr(block.id)}"`;
}

function renderBlock(block: CvBlock, cv: Cv, ctx: RenderContext): string {
  const mark = ctx.mark(block.id);
  const reveal = revealAttr(block, cv);
  const interactive = hasDetail(block);
  switch (block.type) {
    case 'banner':
      return `<section class="availability reveal"${reveal} aria-label="${escapeAttr(textOnly(block.label) || ctx.text('information'))}"${mark}>
        <div class="availability-icon" aria-hidden="true">${iconSvg(block.icon, { strokeWidth: 2 })}</div>
        <div>${block.label ? `<span class="availability-label">${plain(block.label)}</span>` : ''}<p>${rich(block.text)}</p></div>
      </section>`;
    case 'timeline':
      return `<section class="section reveal"${reveal} aria-labelledby="${block.id}-title"${mark}>
            <h2 class="section-heading" id="${block.id}-title"><span class="heading-mark"></span>${plain(block.title)}</h2>
            <div class="timeline">
              ${(block.items || [])
                .map(
                  (item: CvObject) => `<article class="timeline-item"${ctx.mark(item.id)}>
                <div class="date">${rich(item.date)}</div>
                <div class="item-body">
                  <h3 class="item-title">${plain(item.title)}</h3>
                  ${item.meta ? `<p class="item-meta">${plain(item.meta)}</p>` : ''}
                  ${item.details?.length ? `<div class="item-extra">${item.details.map((d: CvObject) => `<p${ctx.mark(d.id)}>${rich(d.text)}</p>`).join('')}</div>` : ''}
                </div>
              </article>`,
                )
                .join('\n              ')}
            </div>
          </section>`;
    case 'panel':
      return `<section class="side-panel reveal${interactive ? ' interactive-box' : ''}"${reveal}${interactiveAttrs(block, block.title, ctx)} aria-labelledby="${block.id}-title"${mark}>
            <h2 class="section-heading" id="${block.id}-title"><span class="heading-mark"></span>${plain(block.title)}</h2>
            ${(block.components || [])
              .map((c: CvObject) => renderSummaryComponent(c, ctx))
              .filter(Boolean)
              .join('\n            ')}
          </section>`;
    case 'linkcard': {
      const inner = `
            <span class="github-label">${block.kicker ? `<small>${plain(block.kicker)}</small>` : ''}<strong>${plain(block.label)}</strong></span>
            <span class="github-icon" aria-hidden="true">${iconSvg(block.icon, { strokeWidth: 1.9 })}</span>
          `;
      if (interactive) {
        return `<div class="side-panel github-card reveal interactive-box"${reveal}${interactiveAttrs(block, block.label, ctx)}${mark}>${inner}</div>`;
      }
      if (block.url) {
        return `<a class="side-panel github-card reveal"${reveal} href="${escapeAttr(block.url)}" target="_blank" rel="noopener noreferrer"${mark}>${inner}</a>`;
      }
      return `<div class="side-panel github-card reveal"${reveal}${mark}>${inner}</div>`;
    }
    case 'score':
      return `<section class="side-panel reveal${interactive ? ' interactive-box' : ''}"${reveal}${interactiveAttrs(block, block.title, ctx)} aria-labelledby="${block.id}-title"${mark}>
            <div class="pix-head"><h3 id="${block.id}-title">${plain(block.title)}</h3>${block.score ? `<span class="pix-score">${plain(block.score)}</span>` : ''}</div>
            ${block.image ? `<img class="pix-image" src="${escapeAttr(block.image)}" alt="${escapeAttr(block.imageAlt || '')}">` : ''}
          </section>`;
    default:
      return '';
  }
}

function renderZone(cv: Cv, zone: ZoneKey, ctx: RenderContext): string[] {
  return (cv.zones[zone] || []).map((block: CvBlock) => renderBlock(block, cv, ctx)).filter(Boolean);
}

function renderTopZone(cv: Cv, ctx: RenderContext): string {
  // Les bandeaux gardent leur placement d'origine ; les autres blocs sont alignés
  // sur les marges de la carte.
  const parts: string[] = [];
  let group: string[] = [];
  const flush = () => {
    if (group.length) parts.push(`<div class="zone-top">\n${group.join('\n')}\n</div>`);
    group = [];
  };
  for (const block of cv.zones.top || []) {
    const html = renderBlock(block, cv, ctx);
    if (!html) continue;
    if (block.type === 'banner') {
      flush();
      parts.push(html);
    } else group.push(html);
  }
  flush();
  return parts.join('\n');
}

function renderTemplates(cv: Cv, ctx: RenderContext): string {
  const blocks = [...cv.zones.top, ...cv.zones.main, ...cv.zones.side].filter(hasDetail);
  return blocks
    .map((block: CvObject) => {
      const detail = block.detail;
      return `<template id="detail-${escapeAttr(block.id)}" data-kicker="${escapeAttr(detail.kicker || '')}" data-title="${escapeAttr(detail.title || '')}" data-subtitle="${escapeAttr(detail.subtitle || '')}">
      ${(detail.components || [])
        .map((c: CvObject) => renderDetailComponent(c, ctx))
        .filter(Boolean)
        .join('\n      ')}
    </template>`;
    })
    .join('\n\n    ');
}

const modal = (ctx: RenderContext): string => `<div class="detail-overlay" id="detail-modal" aria-hidden="true">
      <section class="detail-dialog" role="dialog" aria-modal="true" aria-labelledby="detail-title" aria-describedby="detail-subtitle" tabindex="-1">
        <header class="detail-header">
          <div class="detail-heading-copy">
            <span class="detail-kicker" id="detail-kicker">${escapeHtml(ctx.text('detailKicker'))}</span>
            <h2 class="detail-title" id="detail-title">${escapeHtml(ctx.text('details'))}</h2>
            <p class="detail-subtitle" id="detail-subtitle">${escapeHtml(ctx.text('moreInformation'))}</p>
          </div>
          <button class="detail-close" id="detail-close" type="button" aria-label="${escapeAttr(ctx.text('closeDetail'))}">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="m18 6-12 12M6 6l12 12"/></svg>
          </button>
        </header>
        <div class="detail-body" id="detail-body"></div>
        <footer class="detail-footer">
          <span></span>
          <button class="detail-back" id="detail-back" type="button">
            ${escapeHtml(ctx.text('back'))}
          </button>
        </footer>
      </section>
    </div>`;

function renderRail(cv: Cv, ctx: RenderContext): string {
  const { download, theme } = cv.actions;
  if (!download && !theme) return '';
  return `<aside class="action-rail" aria-label="${escapeAttr(ctx.text('actions'))}">
        ${
          download
            ? `<button class="rail-button" id="download-pdf" type="button" title="${escapeAttr(ctx.text('download'))}" aria-label="${escapeAttr(ctx.text('download'))}">
          <span class="rail-label">${escapeHtml(ctx.text('download'))}</span>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12m0 0 4-4m-4 4-4-4"/><path d="M5 16v3a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-3"/></svg>
        </button>`
            : ''
        }
        ${
          theme
            ? `<button class="rail-button theme-button" id="toggle-theme" type="button" title="${escapeAttr(ctx.text('switchToDark'))}" aria-label="${escapeAttr(ctx.text('switchToDark'))}" aria-pressed="false">
          <span class="rail-label">${escapeHtml(ctx.text('darkMode'))}</span>
          <svg class="moon-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.8 14.1A8.7 8.7 0 0 1 9.9 3.2 8.8 8.8 0 1 0 20.8 14.1Z"/></svg>
          <svg class="sun-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" hidden><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/></svg>
        </button>`
            : ''
        }
      </aside>`;
}

function htmlAttributes(cv: Cv, ctx: RenderContext): string {
  const a = cv.animations;
  const attrs = [`lang="${escapeAttr(cv.document.lang || 'fr')}"`];
  const data: Record<string, string | number | null | undefined> = {
    reveal: a.reveal,
    'reveal-stagger': a.revealStagger,
    tilt: a.tilt ? null : 'off',
    'tilt-x': a.tilt ? a.tiltX : null,
    'tilt-y': a.tilt ? a.tiltY : null,
    'card-arrive': a.cardArrive ? null : 'off',
    hover: a.hover ? null : 'off',
    'modal-anim': a.modal && a.modal !== 'depth' ? a.modal : null,
  };
  const theme = ctx.preview?.theme || (cv.actions.defaultTheme === 'dark' ? 'dark' : null);
  if (theme) data.theme = theme;
  if (ctx.preview) {
    if (ctx.preview.initialScroll) data['initial-scroll'] = Math.round(ctx.preview.initialScroll);
    if (ctx.preview.focusId) data['focus-id'] = ctx.preview.focusId;
    if (ctx.preview.scrollToFocus) data['scroll-to-focus'] = 'yes';
  }
  for (const [key, value] of Object.entries(data)) {
    if (value !== null && value !== undefined && value !== '') attrs.push(`data-${key}="${escapeAttr(value)}"`);
  }
  const classes: string[] = [];
  if (ctx.preview) classes.push('cv-preview');
  if (ctx.instant) classes.push('cv-instant');
  if (ctx.preview?.selectMode) classes.push('cv-preview-select');
  if (classes.length) attrs.push(`class="${classes.join(' ')}"`);
  attrs.push(
    `style="--reveal-duration: ${Number(a.revealDuration) || 650}ms; --card-arrive-duration: ${Number(a.cardArriveDuration) || 850}ms"`,
  );
  return attrs.join(' ');
}

/**
 * Produit la page HTML complète d'un CV.
 * `cvInput` : données du CV (base ou instantané d'un CV généré).
 */
export function renderCvHtml(
  cvInput: Partial<Cv>,
  { hidden = [], css = '', runtime = '', preview = null, instant = false }: RenderOptions = {},
): string {
  const cv = pruneHidden(normalizeCv(cvInput), hidden);
  const ctx = createContext({ preview, instant, lang: cv.document.lang });
  const anyDetail = [...cv.zones.top, ...cv.zones.main, ...cv.zones.side].some(hasDetail);
  const footer =
    cv.document.footerLeft || cv.document.footerRight
      ? `<footer class="footer"><span class="footer-mark">${plain(cv.document.footerLeft)}</span><span>${plain(cv.document.footerRight)}</span></footer>`
      : '';

  return `<!doctype html>
<html ${htmlAttributes(cv, ctx)}>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="color-scheme" content="light dark">
  ${cv.document.description ? `<meta name="description" content="${escapeAttr(cv.document.description)}">` : ''}
  <title>${escapeHtml(cv.document.title || 'CV')}</title>
  <style>
${css}
  </style>
</head>
<body>
  <main class="page">
    <div class="cv-layout">
      <article class="resume" aria-labelledby="cv-name">
      ${renderHero(cv, ctx)}

      ${renderTopZone(cv, ctx)}

      <div class="content">
        <div class="main-column">
          ${join(renderZone(cv, 'main', ctx))}
        </div>

        <aside class="side-column" aria-label="${escapeAttr(ctx.text('sideColumn'))}">
          ${join(renderZone(cv, 'side', ctx))}
        </aside>
      </div>
      ${footer}
      </article>
      ${renderRail(cv, ctx)}
    </div>

    ${anyDetail ? modal(ctx) : ''}

    ${renderTemplates(cv, ctx)}
  </main>
  <script type="application/json" id="cv-texts">${JSON.stringify(runtimeTexts(cv.document.lang)).replace(/</g, '\\u003c')}</script>
  <script>
${runtime}
  </script>
</body>
</html>
`;
}
