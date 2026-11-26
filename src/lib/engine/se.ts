/** Sverige : fonctions pures (ärvdabalken, äktenskapsbalken, sambolagen). Montants en SEK, paramètres de data/pays-se.json. */
import P from '../../data/pays-se.json';
import { enVigueur, plusMois } from './bareme';
export const pbb = (jour: string) => enVigueur(P.prisbasbelopp, jour).v;

export interface ArvIn { kvarlatenskap: number; gift: boolean; gemensammaBarn: number; sarkullbarn: number; egenDel?: number; jour: string }
/**
 * Arvsordning (ÄB 2:1, 3:1) : sans conjoint, les enfants à parts égales ; marié, le conjoint hérite tout avec fri
 * förfoganderätt, les enfants communs attendent l'efterarv, chaque särkullbarn reçoit tout de suite sa part (arvslott).
 * Garantie du conjoint (ÄB 3:1 al. 2) : 4 prisbasbelopp avec ses biens propres de bodelning et enskild (`egenDel`),
 * prise sur la part des särkullbarn (elle prime leur arvslott, laglott comprise). `efterarvPerBarn` : la part de la
 * kvarlåtenskap qui revient à chaque enfant commun au décès du second conjoint (ÄB 3:2), en valeur du jour.
 */
export function arv(i: ArvIn) {
  const barn = i.gemensammaBarn + i.sarkullbarn;
  if (!i.gift) return { make: 0, perBarn: barn ? i.kvarlatenskap / barn : 0, efterarvPerBarn: 0, sarkullPerBarn: 0, garanti: 0 };
  if (!barn) return { make: i.kvarlatenskap, perBarn: 0, efterarvPerBarn: 0, sarkullPerBarn: 0, garanti: 0 };
  const arvslott = i.kvarlatenskap / barn;
  const garanti = P.arv.makeMinimumPbb * pbb(i.jour);
  let sarkull = arvslott * i.sarkullbarn;
  let make = i.kvarlatenskap - sarkull;
  const brist = Math.max(0, garanti - (i.egenDel ?? 0) - make);
  const tas = Math.min(brist, sarkull);
  sarkull -= tas; make += tas;
  return { make, perBarn: 0, efterarvPerBarn: i.gemensammaBarn ? arvslott : 0, sarkullPerBarn: i.sarkullbarn ? sarkull / i.sarkullbarn : 0, garanti };
}
/** Laglott (ÄB 7:1) : la moitié de l'arvslott de chaque bröstarvinge ; le reste est la quotité libre. */
export function laglott(kvarlatenskap: number, barn: number) {
  const perBarn = barn ? (kvarlatenskap / barn) * P.arv.laglottAndel : 0;
  return { perBarn, totalt: perBarn * barn, fritt: kvarlatenskap - perBarn * barn };
}
/** Bouppteckning (ÄB 20:1, 20:8) : förrättning au plus tard 3 mois après le décès, dépôt dans le mois qui suit. */
export function bouppteckningFrister(dodsdag: string) {
  const forrattning = plusMois(dodsdag, P.bouppteckning.forrattningManader);
  return { forrattning, inlamning: plusMois(forrattning, P.bouppteckning.inlamningManader) };
}
/** Dödsboanmälan (ÄB 20:8 a) : actifs ne couvrant que les frais d'obsèques et sans fast egendom ni tomträtt. */
export const dodsboanmalanMojlig = (tillgangar: number, begravning: number, fastEgendom: boolean) => tillgangar <= begravning && !fastEgendom;
/** Skilsmässa (ÄktB 5:1-4) : avec betänketid, jugement au plus tôt après 6 mois, demande caduque après 1 an. */
export function skilsmassa(start: string, betanketid: boolean) {
  if (!betanketid) return { tidigast: start, senastFullfoljd: null as string | null };
  return { tidigast: plusMois(start, P.skilsmassa.betanketidManader), senastFullfoljd: plusMois(start, P.skilsmassa.fullfoljdManader) };
}
export const betanketidKravs = (bada: boolean, enVill: boolean, barnUnder16: boolean, atskildaTvaAr: boolean) => !atskildaTvaAr && (enVill || bada || barnUnder16);
/** Bodelning (ÄktB 11:1-3) : chacun déduit ses dettes de son giftorättsgods (plancher 0), la somme est partagée en deux. */
export function bodelning(a: { gods: number; skulder: number }, b: { gods: number; skulder: number }) {
  const na = Math.max(0, a.gods - a.skulder), nb = Math.max(0, b.gods - b.skulder);
  const lott = (na + nb) / 2;
  return { andelA: na, andelB: nb, lott, aBetalarB: na - lott };
}
/** Sambo (sambolagen 3, 18 §) : samboegendom partagée par moitié ; au décès, le survivant garde au moins 2 prisbasbelopp. */
export function samboDelning(samboegendom: number, skulder: number, dodsfall: boolean, jour: string) {
  const netto = Math.max(0, samboegendom - skulder);
  const halva = netto / 2;
  const minimum = dodsfall ? Math.min(netto, P.sambo.minimumPbb * pbb(jour)) : 0;
  return { netto, efterlevande: Math.max(halva, minimum), minimum };
}
/** Stämpelskatt (lag 1984:404, 5, 8, 9 §§) : une gåva est imposée si la contrepartie atteint 85 % de la valeur ; 15 kr par
 *  millier entier de la plus haute de la contrepartie et du taxeringsvärde, minimum 50 kr (personne physique). */
export function stampelskatt(vederlag: number, taxeringsvarde: number) {
  const s = P.stampel;
  const pliktig = taxeringsvarde > 0 ? vederlag >= s.gavaGrans * taxeringsvarde : vederlag > 0;
  const underlag = Math.max(vederlag, taxeringsvarde);
  return { pliktig, grans: s.gavaGrans * taxeringsvarde, underlag, skatt: pliktig ? Math.max(s.minimum, Math.floor(underlag / 1000) * s.perTusen) : 0 };
}
/** Plus-value d'une privatbostadsfastighet héritée (IL 44:21, 45:33, 65:7) : l'héritier reprend le prix d'acquisition du
 *  défunt ; 22/30 du gain sont imposés à 30 %. */
export function kapitalvinst(forsaljning: number, anskaffning: number, forbattring: number, kostnader: number) {
  const vinst = Math.max(0, forsaljning - anskaffning - forbattring - kostnader);
  const k = P.kapitalvinst;
  return { vinst, skatt: vinst * k.andelPrivatbostad * k.skatt, effektiv: k.andelPrivatbostad * k.skatt };
}
