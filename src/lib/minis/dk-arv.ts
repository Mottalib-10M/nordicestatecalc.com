import { arv, suppleringsarv } from '../engine/dk';
import P from '../../data/pays-dk.json';
import { T, EX, money, exemple, amt, N4, JN, valable, lien } from './_kit';
import { BUILD_TODAY } from '../today';
import type { MiniSpec } from '../mini-types';
const kr = money('dk');
export default (l: string): MiniSpec => ({
  title: T(l, 'Hvem arver hvad?', 'Who inherits what?'),
  cta: '', exemple: () => exemple(l),
  // Dødsboskifteloven § 7 (reports/sources-brut/dk/lta-2021-1807.txt) : « Skifteretten indkalder snarest muligt … til et møde ».
  ensuite: { texte: T(l, 'Skifteretten indkalder snarest muligt de nærmeste pårørende til et møde, hvor der tages stilling til, hvordan boet skal behandles.', 'The probate court (skifteretten) calls the nearest relatives to a meeting as soon as possible, where it is decided how the estate is to be handled.'), lien: [T(l, 'Se skifteformerne →', 'See the forms of administration →'), lien(l, 'dk', 'doedsbo', 'estate-administration')] },
  inputs: [
    amt('dk', 'formue', T(l, 'Afdødes del efter delingen med ægtefællen', 'The deceased’s share after the division with the spouse'), EX.dk.estate, { remember: 'nec-dk-formue' }),
    // Personnage d'exemple du site (marié, deux enfants) : valeurs d'avance gardées.
    { id: 'ae', label: T(l, 'Var afdøde gift?', 'Was the deceased married?'), def: 1, options: JN(l) },
    { id: 'boern', label: T(l, 'Antal børn', 'Number of children'), def: EX.dk.children, options: N4(l) },
    amt('dk', 'egen', T(l, 'Ægtefællens egen boslod og særeje', 'The spouse’s own share of the division, plus separate property'), EX.dk.spouseOwn, { avance: true, showIf: (v) => v.ae === 1 }),
  ],
  run: (v) => {
    const r = arv({ formue: v.formue, aegtefaelle: v.ae === 1, boern: v.boern, egen: v.egen, jour: BUILD_TODAY });
    const gift = v.ae === 1;
    const samlever = T(l, 'En ugift samlever arver ikke uden testamente.', 'An unmarried partner does not inherit without a will.');
    return {
      head: [gift ? T(l, 'Ægtefællen arver', 'The spouse inherits') : v.boern ? T(l, 'Hvert barn arver', 'Each child inherits') : T(l, 'Til forældre eller søskende', 'To parents or siblings'), kr(gift ? r.aegtefaelle : v.boern ? r.perBarn : r.slaegt, l)],
      rows: [...(gift && v.boern ? [[T(l, 'Hvert barn arver', 'Each child inherits'), kr(r.perBarn, l)] as [string, string]] : []), ...(gift ? [[T(l, 'Ægtefællen kan i alt udtage op til', 'The spouse can take in total up to'), kr(suppleringsarv(BUILD_TODAY), l)] as [string, string]] : [])],
      note: gift ? `${r.supplering ? T(l, 'Boet er så lille, at ægtefællen kan udtage mere end halvdelen (suppleringsarv).', 'The estate is small enough for the spouse to take more than half (the supplementary share).') : samlever} ${T(l, 'Beløbsgrænsen for suppleringsarv: ', 'The threshold for the supplementary share: ')}${valable(l, P.arv.suppleringsarv)}` : samlever,
      sources: T(l, 'Arveloven §§ 1, 2, 9 og 11; bekendtgørelse om regulering af beløb i henhold til arveloven.', 'Inheritance Act ss. 1, 2, 9 and 11; Order adjusting the amounts in the Inheritance Act.'),
    };
  },
});
