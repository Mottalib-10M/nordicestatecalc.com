/** Suomi : fonctions pures (perintökaari, avioliittolaki, perintö- ja lahjaverolaki). Montants en EUR, paramètres de
 *  data/pays-fi.json (lus le 2026-11-26). */
import P from '../../data/pays-fi.json';
import { enVigueur, plusMois } from './bareme';
/** Perimys (PK 2:1-2, 3:1) : les rintaperilliset héritent tout à parts égales (le conjoint garde l'usage du logement,
 *  3:1 a) ; sans enfant, le conjoint hérite tout ; lakiosa (7:1) = la moitié de la part légale. */
export function perinto(i: { jaamisto: number; puoliso: boolean; lapset: number }) {
  const perLapsi = i.lapset ? i.jaamisto / i.lapset : 0;
  const lakiosa = perLapsi * P.perinto.lakiosaAndel;
  return { puoliso: !i.lapset && i.puoliso ? i.jaamisto : 0, perLapsi, lakiosa, vapaa: i.jaamisto - lakiosa * i.lapset, suku: !i.lapset && !i.puoliso ? i.jaamisto : 0 };
}
/** Perintövero (PerVL 12-14 §) : déductions (conjoint, héritier mineur), franchise, barème de la classe I ou II. */
export function perintovero(osuus: number, luokka: 1 | 2, vahennys: { puoliso?: boolean; alaikainen?: boolean } = {}) {
  const v = P.perintovero;
  const verotettava = Math.max(0, osuus - (vahennys.puoliso ? v.puolisovahennys : 0) - (vahennys.alaikainen ? v.alaikaisyysvahennys : 0));
  if (verotettava < v.kynnys) return { verotettava, vero: 0 };
  const t = luokka === 1 ? v.luokka1 : v.luokka2;
  const r = [...t].reverse().find((x) => verotettava >= x.alaraja)!;
  return { verotettava, vero: r.vakio + (verotettava - r.alaraja) * r.pros };
}
/** Perunkirjoitus (PK 20:1) dans les 3 mois ; perukirja à Verohallinto dans le mois qui suit (PerVL 29 §). */
export function perunkirjoitus(kuolinpaiva: string) {
  const viimeistaan = plusMois(kuolinpaiva, P.perinto.perunkirjoitusKk);
  return { viimeistaan, verolle: plusMois(viimeistaan, P.perinto.verolleKk) };
}
/** Avioero (AL 25-26 §) : harkinta-aika de 6 mois, seconde étape à demander avant 1 an ; frais du käräjäoikeus. */
export function avioero(vireille: string, erillaanKaksiVuotta: boolean) {
  const a = P.avioero;
  if (erillaanKaksiVuotta) return { aikaisintaan: vireille, viimeistaan: null as string | null, maksu: a.hakemusmaksu };
  return { aikaisintaan: plusMois(vireille, a.harkintaKk), viimeistaan: plusMois(vireille, a.takarajaKk), maksu: a.hakemusmaksu + a.jatkokasittely };
}
/** Ositus (AL 35, 99-100 §) : säästö de chacun (dettes déduites, plancher 0, hors biens exclus de l'avio-oikeus), moitié
 *  chacun ; tasinko = ce que le plus riche verse. */
export function ositus(a: { omaisuus: number; velat: number; vapaa: number }, b: { omaisuus: number; velat: number; vapaa: number }) {
  const sa = Math.max(0, a.omaisuus - a.vapaa - a.velat), sb = Math.max(0, b.omaisuus - b.vapaa - b.velat);
  const puolet = (sa + sb) / 2;
  return { saastoA: sa, saastoB: sb, puolet, tasinkoAlleB: sa - puolet, a: puolet + a.vapaa, b: puolet + b.vapaa };
}
export const avioehtoMaksu = (paiva: string) => enVigueur(P.avioehto.rekisterointi, paiva).v;
