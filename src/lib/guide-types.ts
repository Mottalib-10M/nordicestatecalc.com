/**
 * Une page de contenu = UN fichier dans `src/content/<pays>/<slug>.ts`. Il porte le texte dans la langue du pays
 * (`local`) et en anglais (`en`), la FAQ, les sources et le mini-outil ; routes, menus, sitemap, hreflang et schémas
 * le lisent seuls.
 */
import type { Pays } from './pays';
import type { Exemple } from './engine/params';

export type Lang = 'en' | 'sv' | 'nb' | 'da' | 'fi';
/** Rubrique du menu (≤ 7 liens par rubrique) : après un décès, héritage et testament, couple et divorce, procuration. */
export type Rubrique = 'deces' | 'arv' | 'par' | 'fullmakt';
export interface FAQ { q: string; a: string }

/** Outils d'écriture passés au texte : liens, nombres et montants au format de la langue, MONNAIE DU PAYS, moteur. */
export interface Helpers {
  lang: Lang;
  pays: Pays;
  /** Lien interne vers une page du site (id). */
  a: (id: string, text: string) => string;
  /** Montant dans la monnaie du pays (SEK, NOK, DKK, EUR), au format de la langue de la page. */
  kr: (n: number, decimals?: number) => string;
  num: (n: number, decimals?: number) => string;
  /** 0.1 → « 10 % » / « 10% ». */
  pct: (x: number, decimals?: number) => string;
  date: (iso: string) => string;
  table: (headers: string[], rows: Array<Array<string | number>>, caption?: string, align?: Array<'l' | 'r'>) => string;
  /** Lien vers une source officielle du pays (clé de `sources` dans `data/pays-<pays>.json`). */
  src: (key: string, text?: string) => string;
  /** Paramètres du pays de la page (`data/pays-<pays>.json`). */
  P: any; // eslint-disable-line @typescript-eslint/no-explicit-any
  /** Moteur du pays de la page (`lib/engine/<pays>.ts`). */
  M: any; // eslint-disable-line @typescript-eslint/no-explicit-any
  /** Le personnage d'exemple du site, valeurs du pays de la page. */
  ex: Exemple;
  today: string;
  /** « Ce montant vaut jusqu'au … » pour un montant daté des paramètres (`H.P.arv.tvangsarvLoft`) ; `mois` = 12. */
  valable: (liste: Array<{ from: string; v: number }>, mois?: number) => string;
}

export interface PageText {
  slug: string;
  /** Libellé court du menu (≤ 28 caractères). */
  nav: string;
  card: string;
  /** 50 à 60 caractères, terme-clé en tête, année comprise (RECETTE §11). */
  title: string;
  /** 150 à 160 caractères. */
  description: string;
  h1: string;
  intro: string | ((h: Helpers) => string);
  /** Bloc citable : UN paragraphe d'au moins 120 mots (RECETTE §21). */
  resume: (h: Helpers) => string;
  faqs: (h: Helpers) => FAQ[];
  /** Texte de fond (replié dans <Fond>) ; `<!--mini:kind-->` insère un second mini-outil. */
  body: (h: Helpers) => string;
  /** Exemple chiffré PROPRE à la page (trame 2026-11-27) : sous l'outil, dans <Exemple>, replié dès la 1re saisie.
   *  Jamais de date calculée « si c'était aujourd'hui » ici ni dans `resume` : les dates n'ont qu'une source, l'outil. */
  exemple?: (h: Helpers) => { titre: string; texte: string };
}

export interface PageDef {
  id: string;
  pays: Pays;
  rubrique: Rubrique;
  order: number;
  /** Le mini-outil de la page (`src/lib/minis/<mini>.ts`). */
  mini: string;
  /** Valeurs données par la page à l'outil. */
  outil?: Record<string, number>;
  related: string[];
  /** Clés de `sources` du pays. */
  sources: string[];
  local: PageText;
  en: PageText;
}
export const defineGuide = (g: PageDef): PageDef => g;

/** Accueil d'une langue locale (`/sv/`, `/nb/`, `/da/`, `/fi/`) : `src/content/home/<pays>.ts`. Page pilier : ≥ 800 mots
 *  (index), ≥ 3 liens vers des textes officiels dans le corps, un outil propre (« quelle procédure me concerne ? »). */
export interface HomeDef {
  pays: Pays;
  mini: string;
  outil?: Record<string, number>;
  sources: string[];
  /** `avant` : bloc visible sous l'outil, avant la liste des pages (accueil anglais : le tableau des quatre pays). */
  texte: Omit<PageText, 'slug' | 'nav' | 'card'> & { avant?: (h: Helpers) => string };
}
export const defineHome = (h: HomeDef): HomeDef => h;
/** Chiffres clés d'un pays pour la comparaison de l'accueil anglais : chaque moteur exporte `synthese()`. */
export interface Synthese {
  /** Part du conjoint marié quand il y a des enfants communs (texte court : « all, with efterarv », « 1/4, min. 4 G »). */
  conjoint: string;
  /** Part réservée aux enfants (0.5 = la moitié), plafond éventuel en texte. */
  reserve: number; reserveNote: string;
  /** Témoins exigés pour un testament. */
  temoins: number;
}
