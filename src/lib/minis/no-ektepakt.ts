import { likedeling } from '../engine/no';
import P from '../../data/pays-no.json';
import { T, EX, money, exemple, amt } from './_kit';
import type { MiniSpec } from '../mini-types';
const kr = money('no');
export default (l: string): MiniSpec => ({
  title: T(l, 'Deling med og uten særeie', 'Division with and without separate property'),
  cta: '', exemple: () => exemple(l, T(l, ', her sammenlignes en skilsmisse med og uten ektepakt', ', here a divorce is compared with and without an agreement')),
  inputs: [
    amt('no', 'a', T(l, 'Din formue etter gjeld', 'Your assets after debts'), EX.no.estate + EX.no.spouseOwn),
    amt('no', 'sa', T(l, 'herav særeie etter ektepakten', 'of which separate property under the agreement'), EX.no.spouseOwn),
    amt('no', 'b', T(l, 'Ektefellens formue etter gjeld', 'Your spouse’s assets after debts'), EX.no.spouseOwn),
    amt('no', 'sb', T(l, 'herav særeie etter ektepakten', 'of which separate property under the agreement'), 0, { avance: true }),
  ],
  run: (v) => {
    const med = likedeling({ formue: v.a, gjeld: 0, saereie: Math.min(v.sa, v.a) }, { formue: v.b, gjeld: 0, saereie: Math.min(v.sb, v.b) });
    const uten = likedeling({ formue: v.a, gjeld: 0, saereie: 0 }, { formue: v.b, gjeld: 0, saereie: 0 });
    return {
      head: [T(l, 'Du beholder med ektepakt', 'You keep with the agreement'), kr(med.a, l)],
      rows: [[T(l, 'Du beholder uten ektepakt', 'You keep without an agreement'), kr(uten.a, l)], [T(l, 'Ektefellen får med ektepakt', 'Your spouse gets with the agreement'), kr(med.b, l)], [T(l, 'Ektefellen får uten ektepakt', 'Your spouse gets without an agreement'), kr(uten.b, l)], [T(l, 'Tinglysing i Ektepaktregisteret', 'Registration in the Marital Agreements Register'), kr(P.ektepakt.tinglysingGebyr, l)]],
      note: T(l, 'Uten ektepakt kan du likevel kreve skjevdeling av det du hadde før ekteskapet eller har arvet eller fått i gave.', 'Without an agreement you may still ask to keep out what you owned before the marriage or received by inheritance or gift.'),
      sources: T(l, 'Ekteskapsloven §§ 42, 54, 55, 58 og 59; Brønnøysundregistrene (gebyr).', 'Marriage Act ss. 42, 54, 55, 58 and 59; Brønnøysund Register Centre (fee).'),
    };
  },
});
