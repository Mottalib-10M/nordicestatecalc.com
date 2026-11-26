/** Suomi : fonctions pures (perintökaari, avioliittolaki, perintö- ja lahjaverolaki). Montants en EUR, paramètres de
 *  data/pays-fi.json (relus mot pour mot le 2026-11-26, copies dans reports/sources-brut/fi/). */
import P from '../../data/pays-fi.json';
import { enVigueur, plusMois } from './bareme';
import { BUILD_TODAY } from '../today';
/** Perimys (PK 2:1-2, 3:1) : les rintaperilliset héritent tout à parts égales (le conjoint N'HÉRITE PAS s'il y a des
 *  descendants ; il garde la possession du logement, 3:1 a, et sa part à l'ositus, qui n'est pas un héritage) ; sans
 *  descendant, le conjoint hérite tout ; lakiosa (7:1) = la moitié de la part légale. */
export function perinto(i: { jaamisto: number; puoliso: boolean; lapset: number }) {
  const perLapsi = i.lapset ? i.jaamisto / i.lapset : 0;
  const lakiosa = perLapsi * P.perinto.lakiosaAndel;
  return { puoliso: !i.lapset && i.puoliso ? i.jaamisto : 0, perLapsi, lakiosa, vapaa: i.jaamisto - lakiosa * i.lapset, suku: !i.lapset && !i.puoliso ? i.jaamisto : 0 };
}
/** Barème de perintövero applicable à un jour de décès (PerVL 13-14 § ; laki 1349/2025 : l'ancien barème reste
 *  applicable aux décès d'avant le 1.1.2026). `null` : décès antérieur au plus ancien barème lu (1.1.2017). */
export const asteikko = (kuolinpaiva: string = BUILD_TODAY) => (kuolinpaiva < P.perintovero.asteikot[0].from ? null : enVigueur(P.perintovero.asteikot, kuolinpaiva));
/** Perintövero (PerVL 12-14 §) : déductions (conjoint, héritier mineur), franchise, barème de la classe I ou II du
 *  jour du décès (par défaut : aujourd'hui). */
export function perintovero(osuus: number, luokka: 1 | 2, vahennys: { puoliso?: boolean; alaikainen?: boolean } = {}, kuolinpaiva: string = BUILD_TODAY) {
  const v = P.perintovero, a = asteikko(kuolinpaiva) ?? v.asteikot[0];
  const verotettava = Math.max(0, osuus - (vahennys.puoliso ? v.puolisovahennys : 0) - (vahennys.alaikainen ? v.alaikaisyysvahennys : 0));
  if (verotettava < a.kynnys) return { verotettava, vero: 0 };
  const t = luokka === 1 ? a.luokka1 : a.luokka2;
  const r = [...t].reverse().find((x) => verotettava >= x.alaraja)!;
  return { verotettava, vero: r.vakio + (verotettava - r.alaraja) * r.pros };
}
/** Perunkirjoitus (PK 20:1) dans les 3 mois ; perukirja à Verohallinto dans le mois qui suit (PerVL 29 §). */
export function perunkirjoitus(kuolinpaiva: string) {
  const viimeistaan = plusMois(kuolinpaiva, P.perinto.perunkirjoitusKk);
  return { viimeistaan, verolle: plusMois(viimeistaan, P.perinto.verolleKk) };
}
/** Frais du käräjäoikeus pour une demande déposée ce jour-là (OM asetus 1021/2024 : 1.1.2025-31.12.2027). `null` :
 *  jour hors de la période lue (avant le premier `from`, ou après la fin sans montant suivant publié). */
export function avioeroMaksut(paiva: string = BUILD_TODAY) {
  const a = P.avioero, h = enVigueur(a.hakemusmaksu, paiva), j = enVigueur(a.jatkokasittely, paiva);
  const suivant = a.hakemusmaksu[a.hakemusmaksu.indexOf(h) + 1];
  if (paiva < h.from || (!suivant && paiva >= plusMois(h.from, a.maksutKk))) return null;
  return { hakemus: h.v, jatko: j.v };
}
/** Avioero (AL 25-26 §) : harkinta-aika de 6 mois, seconde étape à demander avant 1 an ; `maksu` : frais du
 *  käräjäoikeus (null si le montant de ce jour-là n'est pas publié). */
export function avioero(vireille: string, erillaanKaksiVuotta: boolean) {
  const a = P.avioero, m = avioeroMaksut(vireille);
  if (erillaanKaksiVuotta) return { aikaisintaan: vireille, viimeistaan: null as string | null, maksu: m ? m.hakemus : null };
  return { aikaisintaan: plusMois(vireille, a.harkintaKk), viimeistaan: plusMois(vireille, a.takarajaKk), maksu: m ? m.hakemus + m.jatko : null };
}
/** Ositus (AL 35, 99-100 §) : säästö de chacun (dettes déduites, plancher 0, hors biens exclus de l'avio-oikeus), moitié
 *  chacun ; tasinko = ce que le plus riche verse. */
export function ositus(a: { omaisuus: number; velat: number; vapaa: number }, b: { omaisuus: number; velat: number; vapaa: number }) {
  const sa = Math.max(0, a.omaisuus - a.vapaa - a.velat), sb = Math.max(0, b.omaisuus - b.vapaa - b.velat);
  const puolet = (sa + sb) / 2;
  return { saastoA: sa, saastoB: sb, puolet, tasinkoAlleB: sa - puolet, a: puolet + a.vapaa, b: puolet + b.vapaa };
}
export const avioehtoMaksu = (paiva: string) => enVigueur(P.avioehto.rekisterointi, paiva).v;
