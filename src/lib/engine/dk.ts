/** Danmark : fonctions pures (arveloven, dødsboskifteloven, boafgiftsloven, lov om ægtefællers økonomiske forhold,
 *  ægteskabsloven). Montants en DKK, paramètres de data/pays-dk.json (lus le 2026-11-26). */
import P from '../../data/pays-dk.json';
import { enVigueur, plusMois, validite } from './bareme';
type Liste = Array<{ from: string; v: number }>;
const v = (l: Liste, jour: string) => enVigueur(l, jour).v;
/** Le montant de ce jour est-il dans les paramètres ? Faux avant la première ligne, ou après la fin de la dernière
 *  période annuelle sans ligne suivante publiée : l'outil doit alors le dire au lieu de montrer un autre millésime. */
export const connu = (l: Liste, jour: string) => jour >= l[0].from && !validite(l, jour).perime;
export const tvangsarvLoft = (jour: string) => v(P.arv.tvangsarvLoft, jour);
export const suppleringsarv = (jour: string) => v(P.arv.suppleringsarv, jour);
export const bundfradrag = (jour: string) => v(P.boafgift.bundfradrag, jour);
export const boudlaegGraense = (jour: string) => v(P.doedsbo.boudlaeg, jour);

/** Arv (arveloven §§ 1, 9, 11) : l'ægtefælle hérite la moitié avec des livsarvinger, tout sinon ; il peut toujours prendre
 *  assez pour atteindre, avec sa boslod, son arvelod et son særeje (`egen`), le montant de suppleringsarv. */
export function arv(i: { formue: number; aegtefaelle: boolean; boern: number; egen?: number; jour: string }) {
  if (!i.aegtefaelle) return { aegtefaelle: 0, perBarn: i.boern ? i.formue / i.boern : 0, slaegt: i.boern ? 0 : i.formue, supplering: false };
  if (!i.boern) return { aegtefaelle: i.formue, perBarn: 0, slaegt: 0, supplering: false };
  const halv = i.formue * P.arv.aegtefaelleAndel;
  const op = Math.min(i.formue, Math.max(0, suppleringsarv(i.jour) - (i.egen ?? 0)));
  const ae = Math.max(halv, op);
  return { aegtefaelle: ae, perBarn: (i.formue - ae) / i.boern, slaegt: 0, supplering: op > halv };
}
/** Tvangsarv (§§ 5, 10) : un quart de l'arvelod ; par testament, plafond par enfant (§ 5, stk. 2, montant indexé). */
export function tvangsarv(formue: number, boern: number, aegtefaelle: boolean, jour: string) {
  const a = P.arv;
  const lodAe = aegtefaelle ? (boern ? formue * a.aegtefaelleAndel : formue) : 0;
  const lodBarn = boern ? (formue - lodAe) / boern : 0;
  const perBarn = Math.min(lodBarn * a.tvangsarvAndel, tvangsarvLoft(jour));
  const ae = lodAe * a.tvangsarvAndel;
  return { perBarn, aegtefaelle: ae, frit: formue - perBarn * boern - ae };
}
/** Boafgift (boafgiftsloven §§ 1, 3, 6) : 15 % de ce qui dépasse le bundfradrag ; la part de l'ægtefælle est exonérée. */
export function boafgift(arvTilAndre: number, jour: string) {
  const bund = bundfradrag(jour);
  const grundlag = Math.max(0, arvTilAndre - bund);
  return { bund, grundlag, afgift: grundlag * P.boafgift.sats };
}
/** Retsafgift d'un bo en privat skifte ou bobestyrerbo (lov om retsafgifter) : 1 500 kr, + 9 000 kr au-delà de 1,5 mio. */
export const skifteafgift = (arvebeholdning: number) => P.doedsbo.skifteafgift + (arvebeholdning > P.doedsbo.skifteafgiftGraense ? P.doedsbo.skifteafgiftTillaeg : 0);
/** Forme de skifte (dødsboskifteloven §§ 18, 22, 25 ; arveloven § 17) : 'boudlaeg' | 'aegtefaelleudlaeg' | 'uskiftet' | 'privat'. */
export function skifteform(i: { netto: number; aegtefaelle: boolean; faellesBoern: boolean; saerBoern: boolean; egen: number; jour: string }) {
  if (i.netto <= boudlaegGraense(i.jour)) return 'boudlaeg' as const;
  if (i.aegtefaelle && i.netto + i.egen <= suppleringsarv(i.jour)) return 'aegtefaelleudlaeg' as const;
  if (i.aegtefaelle && i.faellesBoern && !i.saerBoern) return 'uskiftet' as const;
  return 'privat' as const;
}
export const doedsboFrister = (doedsdag: string) => ({ skaeringsdag: plusMois(doedsdag, P.doedsbo.skaeringsdagManeder), boopgoerelse: plusMois(doedsdag, P.doedsbo.boopgoerelseManeder), formueoversigt: plusMois(doedsdag, P.uskiftet.formueoversigtManeder) });
/** Ligedeling (lov om ægtefællers økonomiske forhold § 5) : delingsformues nettes (plancher 0) partagées en deux, hors særeje. */
export function ligedeling(a: { formue: number; gaeld: number; saereje: number }, b: { formue: number; gaeld: number; saereje: number }) {
  const na = Math.max(0, a.formue - a.saereje - a.gaeld), nb = Math.max(0, b.formue - b.saereje - b.gaeld);
  const halv = (na + nb) / 2;
  return { a: halv + a.saereje, b: halv + b.saereje, aBetalerB: na - halv };
}
/** Skilsmisse (ægteskabsloven §§ 29, 30, 32 ; § 42 a abrogé : plus de délai de réflexion) : d'accord → sans délai ;
 *  sinon séparation, puis droit au divorce après 6 mois DE SÉPARATION (`dato` = jour de la séparation) ; gebyr daté
 *  par le jour de la demande (BEK gebyrer, § 6, stk. 2). */
export function skilsmisse(dato: string, enige: boolean, vilkaarsforhandling: boolean) {
  const s = P.skilsmisse;
  return { tidligst: enige ? dato : plusMois(dato, s.separationManeder), gebyr: v(s.gebyr, dato) + (vilkaarsforhandling ? v(s.vilkaarsforhandling, dato) : 0) };
}
