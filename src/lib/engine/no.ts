/** Norge : fonctions pures (arveloven 2019, ekteskapsloven). Montants en NOK, paramètres de data/pays-no.json. */
import P from '../../data/pays-no.json';
import { enVigueur, plusMois, plusJours } from './bareme';
export const G = (jour: string) => enVigueur(P.G, jour).v;
/** Gebyr de tinglysing d'une ektepakt (brreg.no), fixé par année civile. */
export const ektepaktGebyr = (jour: string) => enVigueur(P.ektepakt.tinglysingGebyr, jour).v;

export interface ArvIn { formue: number; ektefelle: boolean; samboerFellesBarn: boolean; barn: number; foreldre: boolean; jour: string }
/** Arveloven §§ 8, 9, 12 : ektefelle 1/4 (min. 4 G) avec livsarvinger, 1/2 (min. 6 G) avec les parents, tout sinon ; samboer avec enfant commun 4 G. */
export function arv(i: ArvIn) {
  const g = G(i.jour); const a = P.arv;
  let partner = 0;
  if (i.ektefelle) partner = i.barn ? Math.max(i.formue * a.ektefelleAndelBarn, a.ektefelleMinG * g) : i.foreldre ? Math.max(i.formue * a.ektefelleAndelForeldre, a.ektefelleMinGForeldre * g) : i.formue;
  else if (i.samboerFellesBarn) partner = a.samboerG * g;
  partner = Math.min(partner, i.formue);
  const rest = i.formue - partner;
  return { partner, perBarn: i.barn ? rest / i.barn : 0, slekt: i.barn ? 0 : rest, g };
}
/** Pliktdel (§ 50) : 2/3 de la formue aux livsarvinger, jamais plus de 15 G par enfant (ou branche). */
export function pliktdel(formue: number, barn: number, jour: string) {
  if (!barn) return { perBarn: 0, totalt: 0, fritt: formue, tak: 0 };
  const tak = P.arv.pliktdelTakG * G(jour);
  const perBarn = Math.min((formue * P.arv.pliktdelAndel) / barn, tak);
  return { perBarn, totalt: perBarn * barn, fritt: formue - perBarn * barn, tak };
}
/** Uskifte (§ 19) : melding au tingrett dans les 60 jours après le décès. */
export const uskifteFrist = (dodsdag: string) => plusJours(dodsdag, P.arv.uskifteMeldingDager);
/** Skilsmisse (ekteskapsloven §§ 21, 22) : 1 an après la separasjon, ou 2 ans après la rupture de la vie commune. */
export const skilsmisseDato = (fra: string, separert: boolean) => plusMois(fra, 12 * (separert ? P.skilsmisse.separasjonAr : P.skilsmisse.bruddAr));
/** Likedeling (§ 58) : formues nettes (dettes déduites, plancher 0) partagées en deux, sans le særeie. */
export function likedeling(a: { formue: number; gjeld: number; saereie: number }, b: { formue: number; gjeld: number; saereie: number }) {
  const na = Math.max(0, a.formue - a.saereie - a.gjeld), nb = Math.max(0, b.formue - b.saereie - b.gjeld);
  const halv = (na + nb) / 2;
  return { a: halv + a.saereie, b: halv + b.saereie, aBetalerB: na - halv };
}
