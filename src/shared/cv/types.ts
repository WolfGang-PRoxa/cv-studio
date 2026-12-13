// Types du CV et de son schéma.
//
// Le contenu des blocs et des composants est décrit à l'exécution par le schéma (schema.ts) : chaque
// type de bloc liste ses champs, et l'éditeur, l'arbre des éléments et le rendu les parcourent. Leur
// type statique reste donc ouvert (`CvObject`) ; les parties fixes du CV (document, en-tête, réglages)
// sont, elles, entièrement typées.

import type { CvRelease } from '../api';

/** Valeur d'un champ décrit par le schéma (texte, nombre, booléen, liste, objet…). */
// eslint-disable-next-line @typescript-eslint/no-explicit-any -- forme décrite par le schéma à l'exécution
export type SchemaValue = any;

/** Objet du CV décrit par le schéma (bloc, composant, entrée de liste, groupe). */
export interface CvObject {
  id?: string;
  type?: string;
  [field: string]: SchemaValue;
}

/** Bloc d'une zone du CV. */
export interface CvBlock extends CvObject {
  id: string;
  type: string;
}

export type ZoneKey = 'top' | 'main' | 'side';

export interface CvDocument {
  title: string;
  description: string;
  lang: string;
  footerLeft: string;
  footerRight: string;
}

export interface CvAnimations {
  cardArrive: boolean;
  cardArriveDuration: number;
  reveal: string;
  revealDuration: number;
  revealStagger: number;
  tilt: boolean;
  tiltX: number;
  tiltY: number;
  hover: boolean;
  modal: string;
}

export interface CvActions {
  download: boolean;
  theme: boolean;
  defaultTheme: 'light' | 'dark';
}

export interface CvContact extends CvObject {
  id: string;
  type: string;
  value: string;
  url?: string;
  icon?: string;
}

export interface CvHero {
  id: string;
  photo: string;
  photoAlt: string;
  firstName: string;
  lastName: string;
  subtitle: string;
  contacts: CvContact[];
  [field: string]: SchemaValue;
}

/** CV complet : le CV de référence, ou l'instantané d'un CV généré. */
export interface Cv {
  schemaVersion: number;
  revision: number;
  document: CvDocument;
  animations: CvAnimations;
  actions: CvActions;
  hero: CvHero;
  zones: Record<ZoneKey, CvBlock[]>;
  [field: string]: SchemaValue;
}

/** Textes modifiés dans un CV généré : identifiant d'élément → chemin du champ → texte. */
export type CvEdits = Record<string, Record<string, string>>;

/** CV généré, tel qu'il est enregistré dans cvs/<id>.json. */
export interface GeneratedCv {
  id: string;
  name: string;
  notes?: string;
  snapshot: Cv;
  hidden: string[];
  edits?: CvEdits;
  createdAt?: string;
  updatedAt?: string;
  baseRevision?: number;
  /** Dernière modification du contenu (nom exclu). */
  contentUpdatedAt?: string;
  /** Publications sur GitHub. */
  releases?: CvRelease[];
  [field: string]: SchemaValue;
}

/* -- Schéma ---------------------------------------------------------- */

export type FieldType =
  | 'text'
  | 'textarea'
  | 'rich'
  | 'url'
  | 'number'
  | 'checkbox'
  | 'select'
  | 'icon'
  | 'image'
  | 'list'
  | 'components'
  | 'group';

export interface FieldOption {
  value: string;
  label: string;
  description?: string;
}

/** Champ éditable décrit par le schéma. */
export interface FieldDef {
  key: string;
  label: string;
  type: FieldType;
  placeholder?: string;
  hint?: string;
  default?: SchemaValue;
  options?: FieldOption[];
  rows?: number;
  min?: number;
  max?: number;
  step?: number;
  unit?: string;
  /** Icône : logos en couleurs proposés. */
  logos?: boolean;
  /** Champ affiché seulement si la condition est vraie pour l'objet qui le porte. */
  showIf?: (owner: CvObject) => boolean;
  /* Listes */
  itemLabel?: string;
  compact?: boolean;
  fields?: FieldDef[];
  create?: () => CvObject;
  describe?: (item: CvObject) => string;
  /* Composants */
  context?: ComponentContext;
  /* Groupes */
  hideable?: boolean;
}

export type ComponentContext = 'summary' | 'detail';

/** Type de composant (contenu des encadrés et des fenêtres détaillées). */
export interface ComponentDef {
  label: string;
  contexts: ComponentContext[];
  fields: FieldDef[];
  create: () => CvObject;
  describe: (component: CvObject) => string;
}

/** Type de bloc d'une zone. */
export interface BlockDef {
  label: string;
  description?: string;
  zones?: ZoneKey[];
  fields: FieldDef[];
  create: () => CvBlock;
  describe: (block: CvObject) => string;
}

/** Nœud de l'arbre des éléments identifiés du CV (buildTree). */
export interface TreeNode {
  id: string;
  label: string;
  kind: string;
  path: (string | number)[];
  fields: FieldDef[];
  children: TreeNode[];
  zone?: ZoneKey;
  locked?: boolean;
}

export interface IndexedTreeNode extends TreeNode {
  parent: string | null;
}
