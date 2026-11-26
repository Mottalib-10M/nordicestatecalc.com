/** Petits outils communs aux mini-outils (fichier ignoré par le registre : préfixe « _ »). */
import { formatMoney, formatPercent, formatNumber, displayDate } from '../format';
import { PAYS, type Pays } from '../pays';
import { EX } from '../engine/params';
import { P } from '../engine/params';
import { LANG_TAGS } from '../../data/site-config';
export { EX };
/** Texte local ou anglais : `T(l, 'Skuld', 'Debt')`. */
export const T = <A>(l: string, local: A, en: A) => (l === 'en' ? en : local);
/** Montant dans la monnaie du pays de l'outil, au format de la langue de la page. */
export const money = (pays: Pays) => (x: number, l: string, d = 0) => formatMoney(x, d, l, PAYS[pays].currency);
export const pct = (x: number, l: string, d = 1) => formatPercent(x, d, l);
export const num = (x: number, l: string, d = 0) => formatNumber(x, d, l);
export const dateLongue = (iso: string, l: string) => displayDate(iso, LANG_TAGS[l as keyof typeof LANG_TAGS] ?? 'en-GB');
/** Unité des champs montant : « kr » ou « € ». */

export const unite = (pays: Pays) => PAYS[pays].unit;
/** Phrase d'exemple du site (« Example for a single parent with one child aged 8 ») + précisions propres à l'outil. */
export const exemple = (l: string, suite = '') => `${(P.exemple.description as Record<string, string>)[l] ?? P.exemple.description.en}${suite}`;
/** Jour de référence (AAAA-MM-JJ) → nombre de jours depuis l'époque, et retour : pour les dates saisies en AAAAMMJJ. */
export const jourDe = (aaaammjj: number) => { const s = String(aaaammjj); return `${s.slice(0, 4)}-${s.slice(4, 6)}-${s.slice(6, 8)}`; };
import type { MiniInput, MiniSpec, MiniOut } from '../mini-types';
import { BUILD_TODAY } from '../today';
const OUI: Record<string, [string, string]> = { sv: ['Ja', 'Nej'], nb: ['Ja', 'Nei'], da: ['Ja', 'Nej'], fi: ['Kyllä', 'Ei'], en: ['Yes', 'No'] };
/** Oui (1) / non (0) dans la langue. */
export const JN = (l: string) => [{ value: '1', label: (OUI[l] ?? OUI.en)[0] }, { value: '0', label: (OUI[l] ?? OUI.en)[1] }];
const AUCUN: Record<string, string> = { sv: 'Inga', nb: 'Ingen', da: 'Ingen', fi: 'Ei yhtään', en: 'None' };
/** 0 à 4 (boutons). */
export const N4 = (l: string) => [0, 1, 2, 3, 4].map((n) => ({ value: String(n), label: n ? String(n) : (AUCUN[l] ?? AUCUN.en) }));
const DATE: Record<string, [string, string]> = { sv: ['Månad', 'År'], nb: ['Måned', 'År'], da: ['Måned', 'År'], fi: ['Kuukausi', 'Vuosi'], en: ['Month', 'Year'] };
const tag = (l: string) => LANG_TAGS[l as keyof typeof LANG_TAGS] ?? 'en-GB';
// Date d'exemple : le jour du build (année, mois, jour), pour que l'exemple ne vieillisse pas.
const AUJ = BUILD_TODAY.split('-').map(Number) as [number, number, number];
/** Trois champs pour une date (jour, mois, année) ; `isoV(v)` rend AAAA-MM-JJ (jour ramené à la fin du mois). */
export const dateIn = (l: string, jour: string, annees: [number, number] = [AUJ[0] - 1, AUJ[0] + 1]): MiniInput[] => [
  { id: 'dag', label: jour, def: AUJ[2], max: 31 },
  { id: 'm', label: (DATE[l] ?? DATE.en)[0], def: AUJ[1], options: Array.from({ length: 12 }, (_, i) => ({ value: String(i + 1), label: new Intl.DateTimeFormat(tag(l), { month: 'long', timeZone: 'UTC' }).format(new Date(Date.UTC(2026, i, 1))) })) },
  { id: 'a', label: (DATE[l] ?? DATE.en)[1], def: AUJ[0], options: Array.from({ length: annees[1] - annees[0] + 1 }, (_, i) => ({ value: String(annees[0] + i), label: String(annees[0] + i) })) },
];
export const isoV = (v: Record<string, number>) => { const fin = new Date(Date.UTC(v.a, v.m, 0)).getUTCDate(); return `${v.a}-${String(v.m).padStart(2, '0')}-${String(Math.min(fin, Math.max(1, Math.round(v.dag) || 1))).padStart(2, '0')}`; };
/** Champ montant dans la monnaie du pays. */
export const amt = (pays: Pays, id: string, label: string, def: number, extra: Partial<MiniInput> = {}): MiniInput => ({ id, label, def, unit: PAYS[pays].unit, max: 1000000000, ...extra });
/** Chemin d'une page du pays dans la langue de l'outil (liens `go` : chemins en dur, sans le routeur). */
export const lien = (l: string, pays: Pays, local: string, en: string) => (l === 'en' ? `/en/${PAYS[pays].segmentEn}/${en}/` : `/${PAYS[pays].lang}/${local}/`);
/** Outil d'accueil : une question à boutons (≤ 5 situations), la règle qui s'applique et le lien vers la page. */
export const start = (l: string, title: string, question: string, cas: Array<{ label: string; out: MiniOut }>): MiniSpec => ({
  title, cta: '', exemple: () => exemple(l),
  // Choix décisif (§17.1) : aucun cas réglé d'avance, des boutons ; pas de résultat tant que rien n'est choisi.
  inputs: [{ id: 'sit', label: question, def: 0, choisir: question, options: cas.map((c, i) => ({ value: String(i + 1), label: c.label })) }],
  run: (v) => (v.sit >= 1 && v.sit <= cas.length ? cas[v.sit - 1].out : { head: ['', ''], rows: [], vide: true }),
});
