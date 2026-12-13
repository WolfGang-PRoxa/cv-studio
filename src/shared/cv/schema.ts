// Schéma du CV : types de blocs, composants et champs éditables.
// Ce schéma sert à la fois :
// - à l'éditeur (formulaires générés automatiquement) ;
// - à l'arbre des éléments (sélection, masquage dans les CV générés) ;
// - à la création de nouveaux éléments avec des valeurs par défaut.

import { newId } from './ids';
import { textOnly } from './markup';
import { getLanguage, t } from '../i18n';
import type {
  BlockDef,
  ComponentContext,
  ComponentDef,
  Cv,
  CvActions,
  CvAnimations,
  CvBlock,
  CvObject,
  FieldDef,
  FieldOption,
  IndexedTreeNode,
  TreeNode,
  ZoneKey,
} from './types';

export type * from './types';

export const SCHEMA_VERSION = 1;

/* ------------------------------------------------------------------ */
/* Options partagées                                                  */
/* ------------------------------------------------------------------ */

export const REVEAL_OPTIONS: FieldOption[] = [
  { value: 'fade-up', label: t('schema.fadeUp') },
  { value: 'fade', label: t('schema.fade') },
  { value: 'zoom', label: 'Zoom' },
  { value: 'slide', label: t('schema.slide') },
  { value: 'none', label: t('schema.noneF') },
];

const BLOCK_ANIMATION_FIELD: FieldDef = {
  key: 'animation',
  label: t('schema.revealAnimation'),
  type: 'select',
  options: [{ value: 'inherit', label: t('schema.cvSetting') }, ...REVEAL_OPTIONS],
  default: 'inherit',
};

export const ZONES: { key: ZoneKey; label: string; hint: string }[] = [
  { key: 'top', label: t('schema.zone.top'), hint: t('schema.zone.topHint') },
  { key: 'main', label: t('schema.zone.main'), hint: t('schema.zone.mainHint') },
  { key: 'side', label: t('schema.zone.side'), hint: t('schema.zone.sideHint') },
];

/* ------------------------------------------------------------------ */
/* Fabriques de champs                                                */
/* ------------------------------------------------------------------ */

const textList = (key: string, label: string, itemLabel = t('schema.element')): FieldDef => ({
  key,
  label,
  type: 'list',
  compact: true,
  itemLabel,
  fields: [{ key: 'text', label: t('schema.text'), type: 'text' }],
  create: () => ({ id: newId('t'), text: '' }),
  describe: (item) => textOnly(item.text) || t('schema.empty'),
});

const keyValueList = (key: string, label: string): FieldDef => ({
  key,
  label,
  type: 'list',
  itemLabel: t('schema.line'),
  fields: [
    { key: 'key', label: t('schema.label'), type: 'text' },
    { key: 'value', label: t('schema.value'), type: 'text' },
  ],
  create: () => ({ id: newId('kv'), key: t('schema.label'), value: t('schema.value') }),
  describe: (item) => [textOnly(item.key), textOnly(item.value)].filter(Boolean).join(' : ') || t('schema.empty'),
});

/* ------------------------------------------------------------------ */
/* Composants (contenu des encadrés et des fenêtres détaillées)       */
/* ------------------------------------------------------------------ */

export const COMPONENT_TYPES: Record<string, ComponentDef> = {
  /* -- Résumé (dans l'encadré du CV) -- */
  bullets: {
    label: t('schema.bullets'),
    contexts: ['summary', 'detail'],
    fields: [
      {
        key: 'items',
        label: t('schema.bulletItems'),
        type: 'list',
        itemLabel: t('schema.bullet'),
        fields: [
          { key: 'lead', label: t('schema.lead'), type: 'text', placeholder: t('schema.leadPlaceholder') },
          { key: 'text', label: t('schema.text'), type: 'rich' },
        ],
        create: () => ({ id: newId('b'), lead: '', text: t('schema.newBullet') }),
        describe: (item) => [textOnly(item.lead), textOnly(item.text)].filter(Boolean).join(' ') || t('schema.empty'),
      },
    ],
    create: () => ({
      id: newId('c'),
      type: 'bullets',
      items: [{ id: newId('b'), lead: '', text: t('schema.newBullet') }],
    }),
    describe: (c) => t('schema.bulletCount', { count: c.items?.length || 0 }),
  },
  keyvalues: {
    label: t('schema.keyvalues'),
    contexts: ['summary', 'detail'],
    fields: [keyValueList('items', t('schema.lines'))],
    create: () => ({
      id: newId('c'),
      type: 'keyvalues',
      items: [{ id: newId('kv'), key: t('schema.label'), value: t('schema.value') }],
    }),
    describe: (c) => (c.items || []).map((i: CvObject) => textOnly(i.key)).join(', '),
  },
  tags: {
    label: t('schema.tags'),
    contexts: ['summary', 'detail'],
    fields: [textList('items', t('schema.tags'), t('schema.tag'))],
    create: () => ({ id: newId('c'), type: 'tags', items: [{ id: newId('t'), text: t('schema.tag') }] }),
    describe: (c) => (c.items || []).map((i: CvObject) => textOnly(i.text)).join(', '),
  },
  subheading: {
    label: t('schema.subtitle'),
    contexts: ['summary'],
    fields: [{ key: 'text', label: t('schema.text'), type: 'text' }],
    create: () => ({ id: newId('c'), type: 'subheading', text: t('schema.subtitle') }),
    describe: (c) => textOnly(c.text),
  },
  divider: {
    label: t('schema.divider'),
    contexts: ['summary'],
    fields: [],
    create: () => ({ id: newId('c'), type: 'divider' }),
    describe: () => '',
  },
  paragraph: {
    label: t('schema.paragraph'),
    contexts: ['summary', 'detail'],
    fields: [{ key: 'text', label: t('schema.text'), type: 'rich' }],
    create: () => ({ id: newId('c'), type: 'paragraph', text: t('schema.newParagraph') }),
    describe: (c) => textOnly(c.text).slice(0, 60),
  },
  image: {
    label: 'Image',
    contexts: ['summary', 'detail'],
    fields: [
      { key: 'src', label: 'Image', type: 'image' },
      { key: 'alt', label: t('schema.imageAlt'), type: 'text' },
    ],
    create: () => ({ id: newId('c'), type: 'image', src: '', alt: '' }),
    describe: (c) => textOnly(c.alt),
  },

  /* -- Fenêtre détaillée -- */
  label: {
    label: t('schema.sectionLabel'),
    contexts: ['detail'],
    fields: [{ key: 'text', label: t('schema.text'), type: 'text' }],
    create: () => ({ id: newId('c'), type: 'label', text: t('schema.heading') }),
    describe: (c) => textOnly(c.text),
  },
  note: {
    label: t('schema.note'),
    contexts: ['detail'],
    fields: [{ key: 'text', label: t('schema.text'), type: 'rich' }],
    create: () => ({ id: newId('c'), type: 'note', text: 'Note' }),
    describe: (c) => textOnly(c.text).slice(0, 60),
  },
  profile: {
    label: t('schema.profileBanner'),
    contexts: ['detail'],
    fields: [
      { key: 'icon', label: t('schema.icon'), type: 'icon' },
      { key: 'name', label: t('schema.name'), type: 'text' },
      { key: 'subtitle', label: t('schema.subtitle'), type: 'text' },
      { key: 'url', label: t('schema.link'), type: 'url' },
      { key: 'linkLabel', label: t('schema.linkLabel'), type: 'text' },
    ],
    create: () => ({
      id: newId('c'),
      type: 'profile',
      icon: 'github',
      name: t('schema.profileName'),
      subtitle: t('schema.publicProfile'),
      url: 'https://',
      linkLabel: t('schema.openProfile'),
    }),
    describe: (c) => textOnly(c.name),
  },
  projects: {
    label: t('schema.projects'),
    contexts: ['detail'],
    fields: [
      {
        key: 'items',
        label: t('schema.projects'),
        type: 'list',
        itemLabel: t('schema.project'),
        fields: [
          { key: 'icon', label: t('schema.icon'), type: 'icon', logos: false },
          {
            key: 'accent',
            label: t('schema.iconColor'),
            type: 'select',
            options: [
              { value: 'blue', label: t('schema.blue') },
              { value: 'violet', label: 'Violet' },
            ],
            default: 'blue',
          },
          { key: 'kind', label: t('schema.category'), type: 'text' },
          { key: 'title', label: t('schema.title'), type: 'text' },
          { key: 'text', label: 'Description', type: 'rich' },
          textList('tags', t('schema.tags'), t('schema.tag')),
          { key: 'url', label: t('schema.link'), type: 'url' },
          { key: 'linkLabel', label: t('schema.linkLabel'), type: 'text' },
        ],
        create: () => ({
          id: newId('p'),
          icon: 'cube',
          accent: 'blue',
          kind: t('schema.category'),
          title: t('schema.newProject'),
          text: '',
          tags: [],
          url: '',
          linkLabel: t('schema.viewRepository'),
        }),
        describe: (item) => textOnly(item.title) || t('schema.untitled'),
      },
    ],
    create: () => ({ id: newId('c'), type: 'projects', items: [] }),
    describe: (c) => (c.items || []).map((i: CvObject) => textOnly(i.title)).join(', '),
  },
  tiles: {
    label: t('schema.logoTiles'),
    contexts: ['detail'],
    fields: [
      {
        key: 'items',
        label: t('schema.tiles'),
        type: 'list',
        itemLabel: t('schema.tile'),
        fields: [
          { key: 'logo', label: 'Logo', type: 'icon', logos: true },
          { key: 'title', label: t('schema.title'), type: 'text' },
          { key: 'subtitle', label: t('schema.subtitle'), type: 'text' },
        ],
        create: () => ({ id: newId('tile'), logo: 'monitor', title: t('schema.newSoftware'), subtitle: '' }),
        describe: (item) => textOnly(item.title) || t('schema.untitled'),
      },
    ],
    create: () => ({ id: newId('c'), type: 'tiles', items: [] }),
    describe: (c) => (c.items || []).map((i: CvObject) => textOnly(i.title)).join(', '),
  },
  infopanels: {
    label: t('schema.infoPanels'),
    contexts: ['detail'],
    fields: [
      {
        key: 'items',
        label: t('schema.panels'),
        type: 'list',
        itemLabel: t('schema.panel'),
        fields: [
          { key: 'icon', label: t('schema.icon'), type: 'icon', logos: false },
          { key: 'title', label: t('schema.title'), type: 'text' },
          textList('chips', t('schema.chips'), t('schema.chip')),
          keyValueList('lines', t('schema.keyvalues')),
          { key: 'note', label: t('schema.optionalNote'), type: 'rich' },
        ],
        create: () => ({ id: newId('ip'), icon: 'info', title: t('schema.newPanel'), chips: [], lines: [], note: '' }),
        describe: (item) => textOnly(item.title) || t('schema.untitled'),
      },
    ],
    create: () => ({ id: newId('c'), type: 'infopanels', items: [] }),
    describe: (c) => (c.items || []).map((i: CvObject) => textOnly(i.title)).join(', '),
  },
  cards: {
    label: t('schema.cards'),
    contexts: ['detail'],
    fields: [
      {
        key: 'items',
        label: t('schema.cardItems'),
        type: 'list',
        itemLabel: t('schema.card'),
        fields: [
          { key: 'icon', label: t('schema.icon'), type: 'icon', logos: false },
          { key: 'title', label: t('schema.title'), type: 'text' },
          { key: 'text', label: t('schema.text'), type: 'rich' },
          { key: 'wide', label: t('schema.fullWidth'), type: 'checkbox' },
          {
            key: 'timeline',
            label: t('schema.timeline'),
            type: 'list',
            itemLabel: t('schema.period'),
            fields: [
              { key: 'period', label: t('schema.period'), type: 'text' },
              { key: 'label', label: t('schema.heading'), type: 'text' },
            ],
            create: () => ({ id: newId('tl'), period: '2020 – 2021', label: t('schema.heading') }),
            describe: (item) => [item.period, item.label].filter(Boolean).join(' · '),
          },
          textList('pills', t('schema.chips'), t('schema.chip')),
          {
            key: 'entries',
            label: t('schema.subcards'),
            type: 'list',
            itemLabel: t('schema.subcard'),
            fields: [
              { key: 'title', label: t('schema.title'), type: 'text' },
              { key: 'badge', label: 'Badge', type: 'text' },
              { key: 'text', label: t('schema.text'), type: 'rich' },
              textList('pills', t('schema.chips'), t('schema.chip')),
            ],
            create: () => ({ id: newId('ent'), title: t('schema.newSubcard'), badge: '', text: '', pills: [] }),
            describe: (item) => textOnly(item.title) || t('schema.untitled'),
          },
        ],
        create: () => ({
          id: newId('card'),
          icon: 'star',
          title: t('schema.newCard'),
          text: '',
          wide: false,
          timeline: [],
          pills: [],
          entries: [],
        }),
        describe: (item) => textOnly(item.title) || t('schema.untitled'),
      },
    ],
    create: () => ({ id: newId('c'), type: 'cards', items: [] }),
    describe: (c) => (c.items || []).map((i: CvObject) => textOnly(i.title)).join(', '),
  },
  score: {
    label: t('schema.score'),
    contexts: ['detail'],
    fields: [
      { key: 'label', label: t('schema.label'), type: 'text' },
      { key: 'value', label: t('schema.value'), type: 'text' },
    ],
    create: () => ({ id: newId('c'), type: 'score', label: 'Score', value: '100' }),
    describe: (c) => [c.label, c.value].filter(Boolean).join(' '),
  },
};

export function componentChoices(context: ComponentContext): FieldOption[] {
  return Object.entries(COMPONENT_TYPES)
    .filter(([, def]) => def.contexts.includes(context))
    .map(([value, def]) => ({ value, label: def.label }));
}

/* ------------------------------------------------------------------ */
/* Fenêtre détaillée                                                  */
/* ------------------------------------------------------------------ */

const DETAIL_FIELD: FieldDef = {
  key: 'detail',
  label: t('schema.detail'),
  type: 'group',
  hideable: true,
  fields: [
    { key: 'enabled', label: t('schema.detailEnabled'), type: 'checkbox' },
    { key: 'kicker', label: t('schema.kicker'), type: 'text' },
    { key: 'title', label: t('schema.title'), type: 'text' },
    { key: 'subtitle', label: t('schema.subtitle'), type: 'text' },
    { key: 'components', label: t('schema.detailContent'), type: 'components', context: 'detail' },
  ],
};

const newDetail = (title: string): CvObject => ({
  id: newId('detail'),
  enabled: false,
  kicker: '',
  title,
  subtitle: '',
  components: [],
});

/* ------------------------------------------------------------------ */
/* Blocs (rubriques placées dans les zones du CV)                     */
/* ------------------------------------------------------------------ */

export const BLOCK_TYPES: Record<string, BlockDef> = {
  timeline: {
    label: t('schema.timelineBlock'),
    description: t('schema.timelineBlockHint'),
    fields: [
      { key: 'title', label: t('schema.sectionTitle'), type: 'text' },
      {
        key: 'items',
        label: t('schema.entries'),
        type: 'list',
        itemLabel: t('schema.entry'),
        fields: [
          { key: 'date', label: t('schema.date'), type: 'textarea', rows: 2 },
          { key: 'title', label: t('schema.heading'), type: 'text' },
          { key: 'meta', label: t('schema.meta'), type: 'text' },
          textList('details', t('schema.details'), t('schema.detailItem')),
        ],
        create: () => ({
          id: newId('item'),
          date: t('schema.year'),
          title: t('schema.newEntry'),
          meta: '',
          details: [],
        }),
        describe: (item) =>
          [textOnly(item.date), textOnly(item.title)].filter(Boolean).join(' · ') || t('schema.empty'),
      },
      BLOCK_ANIMATION_FIELD,
    ],
    create: () => ({
      id: newId('blk'),
      type: 'timeline',
      title: t('schema.newSection'),
      items: [],
      animation: 'inherit',
    }),
    describe: (b) => textOnly(b.title),
  },
  panel: {
    label: t('schema.box'),
    description: t('schema.boxHint'),
    fields: [
      { key: 'title', label: t('schema.boxTitle'), type: 'text' },
      { key: 'components', label: t('schema.boxContent'), type: 'components', context: 'summary' },
      DETAIL_FIELD,
      BLOCK_ANIMATION_FIELD,
    ],
    create: () => ({
      id: newId('blk'),
      type: 'panel',
      title: t('schema.newBox'),
      components: [],
      detail: newDetail(t('schema.newBox')),
      animation: 'inherit',
    }),
    describe: (b) => textOnly(b.title),
  },
  linkcard: {
    label: t('schema.linkCard'),
    description: t('schema.linkCardHint'),
    fields: [
      { key: 'kicker', label: t('schema.smallHeading'), type: 'text' },
      { key: 'label', label: t('schema.mainText'), type: 'text' },
      { key: 'icon', label: t('schema.icon'), type: 'icon', logos: false },
      { key: 'url', label: t('schema.linkNoDetail'), type: 'url' },
      DETAIL_FIELD,
      BLOCK_ANIMATION_FIELD,
    ],
    create: () => ({
      id: newId('blk'),
      type: 'linkcard',
      kicker: t('schema.profile'),
      label: t('schema.nameArrow'),
      icon: 'link',
      url: '',
      detail: newDetail(t('schema.profile')),
      animation: 'inherit',
    }),
    describe: (b) => [textOnly(b.kicker), textOnly(b.label)].filter(Boolean).join(' · '),
  },
  score: {
    label: t('schema.certification'),
    description: t('schema.certificationHint'),
    fields: [
      { key: 'title', label: t('schema.title'), type: 'text' },
      { key: 'score', label: t('schema.scoreMention'), type: 'text' },
      { key: 'image', label: t('schema.picture'), type: 'image' },
      { key: 'imageAlt', label: t('schema.pictureAlt'), type: 'text' },
      DETAIL_FIELD,
      BLOCK_ANIMATION_FIELD,
    ],
    create: () => ({
      id: newId('blk'),
      type: 'score',
      title: 'Certification',
      score: '',
      image: '',
      imageAlt: '',
      detail: newDetail('Certification'),
      animation: 'inherit',
    }),
    describe: (b) => [textOnly(b.title), textOnly(b.score)].filter(Boolean).join(' · '),
  },
  banner: {
    label: t('schema.banner'),
    description: t('schema.bannerHint'),
    fields: [
      { key: 'icon', label: t('schema.icon'), type: 'icon', logos: false },
      { key: 'label', label: t('schema.heading'), type: 'text' },
      { key: 'text', label: t('schema.text'), type: 'rich' },
      BLOCK_ANIMATION_FIELD,
    ],
    create: () => ({
      id: newId('blk'),
      type: 'banner',
      icon: 'info',
      label: t('schema.heading'),
      text: t('schema.bannerText'),
      animation: 'inherit',
    }),
    describe: (b) => textOnly(b.text).slice(0, 60),
  },
};

export function blockChoices(): FieldOption[] {
  return Object.entries(BLOCK_TYPES).map(([value, def]) => ({ value, label: def.label, description: def.description }));
}

/* ------------------------------------------------------------------ */
/* En-tête, document, animations, actions                             */
/* ------------------------------------------------------------------ */

export const CONTACT_TYPES: (FieldOption & { icon: string })[] = [
  { value: 'phone', label: t('schema.contact.phone'), icon: 'phone' },
  { value: 'email', label: t('schema.contact.email'), icon: 'mail' },
  { value: 'location', label: t('schema.contact.location'), icon: 'pin' },
  { value: 'link', label: t('schema.link'), icon: 'link' },
  { value: 'text', label: t('schema.contact.text'), icon: 'license' },
];

export const HERO_FIELDS: FieldDef[] = [
  { key: 'photo', label: 'Photo', type: 'image' },
  { key: 'photoAlt', label: t('schema.photoAlt'), type: 'text' },
  { key: 'firstName', label: t('schema.firstName'), type: 'text' },
  { key: 'lastName', label: t('schema.lastName'), type: 'text' },
  { key: 'subtitle', label: t('schema.subtitle'), type: 'text' },
  {
    key: 'contacts',
    label: t('schema.contacts'),
    type: 'list',
    itemLabel: t('schema.contact'),
    fields: [
      {
        key: 'type',
        label: 'Type',
        type: 'select',
        options: CONTACT_TYPES.map(({ value, label }) => ({ value, label })),
      },
      { key: 'value', label: t('schema.displayedText'), type: 'text' },
      {
        key: 'url',
        label: t('schema.contactUrl'),
        type: 'text',
        showIf: (item) => item.type === 'link' || item.type === 'location',
      },
      { key: 'icon', label: t('schema.icon'), type: 'icon', logos: false },
    ],
    create: () => ({ id: newId('contact'), type: 'text', value: t('schema.newContact'), url: '', icon: 'info' }),
    describe: (item) => textOnly(item.value) || t('schema.empty'),
  },
];

export const DOCUMENT_FIELDS: FieldDef[] = [
  { key: 'title', label: t('schema.pageTitle'), type: 'text' },
  { key: 'description', label: t('schema.metaDescription'), type: 'textarea', rows: 2 },
  {
    key: 'lang',
    label: t('schema.documentLanguage'),
    type: 'select',
    options: [
      { value: 'fr', label: t('schema.french') },
      { value: 'en', label: t('schema.english') },
    ],
  },
  { key: 'footerLeft', label: t('schema.footerLeft'), type: 'text' },
  { key: 'footerRight', label: t('schema.footerRight'), type: 'text' },
];

export const ACTION_FIELDS: FieldDef[] = [
  { key: 'download', label: t('schema.showDownload'), type: 'checkbox' },
  { key: 'theme', label: t('schema.showTheme'), type: 'checkbox' },
  {
    key: 'defaultTheme',
    label: t('schema.openingTheme'),
    type: 'select',
    options: [
      { value: 'light', label: t('schema.day') },
      { value: 'dark', label: t('schema.night') },
    ],
  },
];

export const ANIMATION_FIELDS: FieldDef[] = [
  { key: 'cardArrive', label: t('schema.cardArrive'), type: 'checkbox' },
  {
    key: 'cardArriveDuration',
    label: t('schema.cardArriveDuration'),
    type: 'number',
    min: 100,
    max: 3000,
    step: 50,
    unit: 'ms',
    showIf: (a) => a.cardArrive,
  },
  { key: 'reveal', label: t('schema.reveal'), type: 'select', options: REVEAL_OPTIONS },
  {
    key: 'revealDuration',
    label: t('schema.revealDuration'),
    type: 'number',
    min: 100,
    max: 3000,
    step: 50,
    unit: 'ms',
    showIf: (a) => a.reveal !== 'none',
  },
  {
    key: 'revealStagger',
    label: t('schema.revealStagger'),
    type: 'number',
    min: 0,
    max: 500,
    step: 5,
    unit: 'ms',
    showIf: (a) => a.reveal !== 'none',
  },
  { key: 'tilt', label: t('schema.tilt'), type: 'checkbox' },
  {
    key: 'tiltX',
    label: t('schema.tiltX'),
    type: 'number',
    min: 0,
    max: 10,
    step: 0.1,
    unit: '°',
    showIf: (a) => a.tilt,
  },
  {
    key: 'tiltY',
    label: t('schema.tiltY'),
    type: 'number',
    min: 0,
    max: 10,
    step: 0.1,
    unit: '°',
    showIf: (a) => a.tilt,
  },
  { key: 'hover', label: t('schema.hover'), type: 'checkbox' },
  {
    key: 'modal',
    label: t('schema.modal'),
    type: 'select',
    options: [
      { value: 'depth', label: t('schema.depth') },
      { value: 'fade', label: t('schema.fade') },
      { value: 'none', label: t('schema.instant') },
    ],
  },
];

export const DEFAULT_ANIMATIONS: CvAnimations = {
  cardArrive: true,
  cardArriveDuration: 850,
  reveal: 'fade-up',
  revealDuration: 650,
  revealStagger: 65,
  tilt: true,
  tiltX: 1.6,
  tiltY: 2.2,
  hover: true,
  modal: 'depth',
};

export const DEFAULT_ACTIONS: CvActions = { download: true, theme: true, defaultTheme: 'light' };

/** CV vide, point de départ d'une nouvelle base. */
export function createEmptyCv(): Cv {
  return {
    schemaVersion: SCHEMA_VERSION,
    revision: 1,
    document: { title: 'CV', description: '', lang: getLanguage(), footerLeft: '', footerRight: '' },
    animations: { ...DEFAULT_ANIMATIONS },
    actions: { ...DEFAULT_ACTIONS },
    hero: {
      id: 'hero',
      photo: '',
      photoAlt: '',
      firstName: t('schema.firstNameDefault'),
      lastName: t('schema.name'),
      subtitle: '',
      contacts: [],
    },
    zones: { top: [], main: [], side: [] },
  };
}

/** Complète un CV chargé avec les valeurs par défaut manquantes. */
export function normalizeCv(cv: Partial<Cv>): Cv {
  const base = createEmptyCv();
  const result: Cv = { ...base, ...cv };
  result.document = { ...base.document, ...(cv.document || {}) };
  result.animations = { ...DEFAULT_ANIMATIONS, ...(cv.animations || {}) };
  result.actions = { ...DEFAULT_ACTIONS, ...(cv.actions || {}) };
  result.hero = { ...base.hero, ...(cv.hero || {}) };
  result.zones = { top: [], main: [], side: [], ...(cv.zones || {}) };
  return result;
}

/* ------------------------------------------------------------------ */
/* Parcours de l'arbre des éléments                                   */
/* ------------------------------------------------------------------ */

/**
 * Construit l'arbre des éléments identifiés du CV.
 * Chaque nœud : { id, label, kind, path, fields, children } ; `fields` : champs du schéma de l'objet.
 * `path` désigne l'objet dans le CV (suite de clés), ce qui permet de l'éditer.
 */
export function buildTree(cv: Cv): TreeNode[] {
  const nodes: TreeNode[] = [];

  const listChildren = (
    fields: FieldDef[] | undefined,
    owner: CvObject | undefined,
    path: TreeNode['path'],
  ): TreeNode[] => {
    const children: TreeNode[] = [];
    for (const field of fields || []) {
      const value = owner?.[field.key];
      if (field.type === 'list' && Array.isArray(value)) {
        value.forEach((item: CvObject, index: number) => {
          if (!item?.id) return;
          children.push({
            id: item.id,
            label: field.describe ? field.describe(item) : (field.itemLabel ?? ''),
            kind: field.itemLabel ?? '',
            path: [...path, field.key, index],
            fields: field.compact ? [{ key: 'text', label: field.itemLabel ?? '', type: 'text' }] : field.fields || [],
            children: listChildren(field.fields, item, [...path, field.key, index]),
          });
        });
      } else if (field.type === 'components' && Array.isArray(value)) {
        value.forEach((component: CvObject, index: number) => {
          const def = COMPONENT_TYPES[component.type ?? ''];
          if (!def || !component.id) return;
          const componentPath = [...path, field.key, index];
          children.push({
            id: component.id,
            label: def.describe(component) || def.label,
            kind: def.label,
            path: componentPath,
            fields: def.fields || [],
            children: listChildren(def.fields, component, componentPath),
          });
        });
      } else if (field.type === 'group' && value && typeof value === 'object') {
        const groupPath = [...path, field.key];
        const groupChildren = listChildren(field.fields, value, groupPath);
        if (field.hideable && value.id) {
          if (value.enabled === false) continue;
          children.push({
            id: value.id,
            label: value.title || field.label,
            kind: field.label,
            path: groupPath,
            fields: field.fields || [],
            children: groupChildren,
          });
        } else {
          children.push(...groupChildren);
        }
      }
    }
    return children;
  };

  nodes.push({
    id: cv.hero.id || 'hero',
    label: [cv.hero.firstName, cv.hero.lastName].filter(Boolean).join(' ') || t('schema.hero'),
    kind: t('schema.hero'),
    locked: true, // l'en-tête reste toujours affiché ; ses coordonnées peuvent être masquées
    path: ['hero'],
    fields: HERO_FIELDS,
    children: listChildren(HERO_FIELDS, cv.hero, ['hero']),
  });

  for (const zone of ZONES) {
    (cv.zones[zone.key] || []).forEach((block: CvBlock, index: number) => {
      const def = BLOCK_TYPES[block.type];
      if (!def) return;
      const path: TreeNode['path'] = ['zones', zone.key, index];
      nodes.push({
        id: block.id,
        label: def.describe(block) || def.label,
        kind: def.label,
        zone: zone.key,
        path,
        fields: def.fields || [],
        children: listChildren(def.fields, block, path),
      });
    });
  }
  return nodes;
}

/** Index id → nœud de l'arbre (avec parent). */
export function indexTree(nodes: TreeNode[]): Map<string, IndexedTreeNode> {
  const index = new Map<string, IndexedTreeNode>();
  const visit = (node: TreeNode, parent: TreeNode | null): void => {
    index.set(node.id, { ...node, parent: parent?.id || null });
    node.children.forEach((child) => visit(child, node));
  };
  nodes.forEach((node) => visit(node, null));
  return index;
}

/** Lit la valeur désignée par un chemin. */
// eslint-disable-next-line @typescript-eslint/no-explicit-any -- chemin dans un objet décrit par le schéma
export function getAtPath(object: unknown, path: readonly (string | number)[]): any {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return path.reduce<any>((value, key) => (value == null ? undefined : value[key]), object);
}

/** Recherche le chemin d'un élément à partir de son identifiant. */
export function findPathById(cv: unknown, id: string): (string | number)[] | null {
  let found: (string | number)[] | null = null;
  const visit = (node: unknown, path: (string | number)[]): void => {
    if (found || !node || typeof node !== 'object') return;
    if (!Array.isArray(node) && (node as { id?: unknown }).id === id) {
      found = path;
      return;
    }
    for (const [key, value] of Object.entries(node)) {
      if (value && typeof value === 'object') visit(value, [...path, Array.isArray(node) ? Number(key) : key]);
    }
  };
  visit(cv, []);
  return found;
}
