import { likedeling, ektepaktGebyr } from '../engine/no';
import P from '../../data/pays-no.json';
import { T, EX, money, exemple, amt, valable } from './_kit';
import { BUILD_TODAY } from '../today';
import type { MiniSpec } from '../mini-types';
const kr = money('no');
export default (l: string): MiniSpec => ({
  title: T(l, 'Deling med og uten særeie', 'Division with and without separate property'),
  cta: '', exemple: () => exemple(l, T(l, ', her sammenlignes en skilsmisse med og uten ektepakt', ', here a divorce is compared with and without an agreement')),
  inputs: [
    amt('no', 'a', T(l, 'Formuen din etter fradrag for gjeld', 'Your assets after debts'), EX.no.estate + EX.no.spouseOwn),
    amt('no', 'sa', T(l, 'Hvor mye av dette er særeie etter ektepakten?', 'How much of this is separate property under the agreement?'), EX.no.spouseOwn),
    amt('no', 'b', T(l, 'Ektefellens formue etter fradrag for gjeld', 'Your spouse’s assets after debts'), EX.no.spouseOwn),
    amt('no', 'sb', T(l, 'Hvor mye av ektefellens formue er særeie?', 'How much of your spouse’s assets is separate property?'), 0, { avance: true }),
  ],
  run: (v) => {
    const med = likedeling({ formue: v.a, gjeld: 0, saereie: Math.min(v.sa, v.a) }, { formue: v.b, gjeld: 0, saereie: Math.min(v.sb, v.b) });
    const uten = likedeling({ formue: v.a, gjeld: 0, saereie: 0 }, { formue: v.b, gjeld: 0, saereie: 0 });
    return {
      head: [T(l, 'Du beholder med ektepakt', 'You keep with the agreement'), kr(med.a, l)],
      rows: [[T(l, 'Du beholder uten ektepakt', 'You keep without an agreement'), kr(uten.a, l)], [T(l, 'Ektefellen får med ektepakt', 'Your spouse gets with the agreement'), kr(med.b, l)], [T(l, 'Ektefellen får uten ektepakt', 'Your spouse gets without an agreement'), kr(uten.b, l)], [T(l, 'Gebyr for tinglysing i Ektepaktregisteret', 'Fee for registration in the Marital Agreements Register'), kr(ektepaktGebyr(BUILD_TODAY), l)]],
      note: T(l, `Gebyret: ${valable(l, P.ektepakt.tinglysingGebyr)} Også uten ektepakt kan du kreve å holde utenfor delingen verdier som klart kan føres tilbake til det du hadde før ekteskapet eller senere har arvet eller fått i gave fra andre enn ektefellen (skjevdeling).`, `The fee: ${valable(l, P.ektepakt.tinglysingGebyr)} Even without an agreement you may claim to keep out of the division values clearly traceable to what you owned before the marriage or later inherited or received as a gift from someone other than your spouse (skjevdeling).`),
      sources: T(l, 'Ekteskapsloven §§ 42, 54, 55, 58 og 59; Brønnøysundregistrene (gebyr).', 'Marriage Act ss. 42, 54, 55, 58 and 59; Brønnøysund Register Centre (fee).'),
    };
  },
});
