import { skilsmisseDato } from '../engine/no';
import P from '../../data/pays-no.json';
import { T, exemple, dateIn, isoV, JN, dateLongue } from './_kit';
import type { MiniSpec } from '../mini-types';
export default (l: string): MiniSpec => ({
  title: T(l, 'Når kan dere bli skilt?', 'When can you be divorced?'),
  cta: '', exemple: () => exemple(l, T(l, ', her med separasjonsbevilling', ', here with a separation licence')),
  inputs: [
    { id: 'sep', label: T(l, 'Har dere, eller søker dere, separasjon?', 'Do you have, or are you applying for, a separation?'), def: 1, options: JN(l) },
    ...dateIn(l, T(l, 'Separasjonen ble gitt, eller samlivet ble brutt (dag)', 'Separation granted, or cohabitation ended (day)')),
    { id: 'barn', label: T(l, `Har dere felles barn under ${P.skilsmisse.meklingBarnAlder} år?`, `Do you have joint children under ${P.skilsmisse.meklingBarnAlder}?`), def: 1, options: JN(l) },
  ],
  run: (v) => ({
    head: [T(l, 'Skilsmisse kan kreves fra', 'Divorce can be claimed from'), dateLongue(skilsmisseDato(isoV(v), v.sep === 1), l)],
    rows: [[T(l, 'Grunnlag', 'Basis'), v.sep === 1 ? T(l, `separert i ${P.skilsmisse.separasjonAr} år`, `separated for ${P.skilsmisse.separasjonAr} year`) : T(l, `ikke bodd sammen på ${P.skilsmisse.bruddAr} år`, `not lived together for ${P.skilsmisse.bruddAr} years`)], [T(l, 'Mekling før søknaden', 'Mediation before applying'), v.barn === 1 ? T(l, 'ja, meklingsattest kreves', 'yes, a mediation certificate is required') : T(l, 'nei', 'no')]],
    note: T(l, 'Flytter dere sammen igjen i separasjonstiden, faller separasjonen bort, bortsett fra korte forsøk på å gjenoppta samlivet.', 'If you move back in together during the separation, it lapses, apart from short attempts to resume living together.'),
    sources: T(l, 'Ekteskapsloven §§ 20, 21, 22 og 26.', 'Marriage Act ss. 20, 21, 22 and 26.'),
  }),
});
