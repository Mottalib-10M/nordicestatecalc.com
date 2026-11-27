/** Petits outils communs aux mini-outils (fichier ignoré par le registre : préfixe « _ »). */
import { formatMoney, formatPercent, formatNumber, displayDate } from '../format';
import { PAYS, type Pays } from '../pays';
import { EX } from '../engine/params';
import { validite } from '../engine/bareme';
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
/** Choix décisif sans valeur d'avance (§17.1) : oui = 1, non = 2 (0 = pas encore répondu), rendu en boutons. */
export const ouiNon = (l: string, id: string, label: string, extra: Partial<MiniInput> = {}): MiniInput => ({ id, label, def: 0, choisir: label, options: [{ value: '1', label: (OUI[l] ?? OUI.en)[0] }, { value: '2', label: (OUI[l] ?? OUI.en)[1] }], ...extra });
const VALABLE: Record<string, [string, string]> = {
  en: ['This amount applies until {d}.', 'This amount applied until {d}; the next one had not been published when this page was last checked.'],
  sv: ['Beloppet gäller till och med {d}.', 'Beloppet gällde till och med {d}; nästa belopp var inte publicerat när sidan senast kontrollerades.'],
  nb: ['Beløpet gjelder til og med {d}.', 'Beløpet gjaldt til og med {d}; det neste beløpet var ikke kunngjort da siden sist ble kontrollert.'],
  da: ['Beløbet gælder til og med {d}.', 'Beløbet gjaldt til og med {d}; det næste beløb var ikke offentliggjort, da siden sidst blev kontrolleret.'],
  fi: ['Määrä on voimassa {d} asti.', 'Määrä oli voimassa {d} asti; seuraavaa määrää ei ollut julkaistu, kun sivu viimeksi tarkistettiin.'],
};
/** Phrase « ce montant vaut jusqu'au … » d'un montant daté (`from`) ; `mois` : durée de sa période (12 ; G norvégien : 12
 *  depuis le 1er mai). Si la période est finie sans montant suivant publié, la phrase le dit. */
export const valable = (l: string, liste: Array<{ from: string; v: number }>, jour: string = BUILD_TODAY, mois = 12) => {
  const x = validite(liste, jour, mois);
  return (VALABLE[l] ?? VALABLE.en)[x.perime ? 1 : 0].replace('{d}', dateLongue(x.jusqua, l));
};
const AUCUN: Record<string, string> = { sv: 'Inga', nb: 'Ingen', da: 'Ingen', fi: 'Ei yhtään', en: 'None' };
/** 0 à 4 (boutons). */
export const N4 = (l: string) => [0, 1, 2, 3, 4].map((n) => ({ value: String(n), label: n ? String(n) : (AUCUN[l] ?? AUCUN.en) }));
const DATE: Record<string, [string, string]> = { sv: ['Månad', 'År'], nb: ['Måned', 'År'], da: ['Måned', 'År'], fi: ['Kuukausi', 'Vuosi'], en: ['Month', 'Year'] };
const tag = (l: string) => LANG_TAGS[l as keyof typeof LANG_TAGS] ?? 'en-GB';
// Date d'exemple : le jour du build dans le HTML, puis le jour du lecteur après hydratation (`dateExemple`, trame 27/11).
const AUJ = BUILD_TODAY.split('-').map(Number) as [number, number, number];
/** Trois champs pour une date (jour, mois, année) ; `isoV(v)` rend AAAA-MM-JJ (jour ramené à la fin du mois). */
export const dateIn = (l: string, jour: string, annees: [number, number] = [AUJ[0] - 4, AUJ[0] + 1]): MiniInput[] => [
  { id: 'dag', label: jour, def: AUJ[2], max: 31, dateExemple: { joursAvant: 0, partie: 'j' } },
  { id: 'm', label: (DATE[l] ?? DATE.en)[0], def: AUJ[1], dateExemple: { joursAvant: 0, partie: 'm' }, options: Array.from({ length: 12 }, (_, i) => ({ value: String(i + 1), label: new Intl.DateTimeFormat(tag(l), { month: 'long', timeZone: 'UTC' }).format(new Date(Date.UTC(2026, i, 1))) })) },
  { id: 'a', label: (DATE[l] ?? DATE.en)[1], def: AUJ[0], dateExemple: { joursAvant: 0, partie: 'a' }, options: Array.from({ length: annees[1] - annees[0] + 1 }, (_, i) => ({ value: String(annees[0] + i), label: String(annees[0] + i) })) },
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
