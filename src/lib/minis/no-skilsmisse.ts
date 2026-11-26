import { skilsmisseDato } from '../engine/no';
import P from '../../data/pays-no.json';
import { T, exemple, dateIn, isoV, ouiNon, dateLongue } from './_kit';
import type { MiniSpec } from '../mini-types';
export default (l: string): MiniSpec => ({
  title: T(l, 'Når kan dere bli skilt?', 'When can you be divorced?'),
  cta: '', exemple: () => exemple(l),
  inputs: [
    ouiNon(l, 'sep', T(l, 'Er dere separert, eller skal dere søke om separasjon?', 'Are you legally separated, or are you going to apply for separation?')),
    ...dateIn(l, T(l, 'Dagen separasjonen ble gitt, eller dagen samlivet ble brutt', 'The day the separation was granted, or the day you stopped living together')),
    ouiNon(l, 'barn', T(l, `Har dere felles barn under ${P.skilsmisse.meklingBarnAlder} år?`, `Do you have joint children under ${P.skilsmisse.meklingBarnAlder}?`)),
  ],
  run: (v) => ({
    head: [T(l, 'Skilsmisse kan kreves fra', 'Divorce can be claimed from'), dateLongue(skilsmisseDato(isoV(v), v.sep === 1), l)],
    rows: [[T(l, 'Grunnlag', 'Basis'), v.sep === 1 ? T(l, `separert i minst ${P.skilsmisse.separasjonAr} år`, `separated for at least ${P.skilsmisse.separasjonAr} year`) : T(l, `samlivet brutt i minst ${P.skilsmisse.bruddAr} år`, `living apart for at least ${P.skilsmisse.bruddAr} years`)], [T(l, 'Mekling', 'Mediation'), v.barn !== 1 ? T(l, 'ikke påkrevd', 'not required') : v.sep === 1 ? T(l, 'ja, før saken om separasjon bringes inn', 'yes, before the separation case is brought') : T(l, 'ja, før saken om skilsmisse bringes inn', 'yes, before the divorce case is brought')]],
    note: T(l, 'Fortsetter dere eller gjenopptar dere samlivet, blir separasjonen uten rettsvirkning. Det gjelder ikke samliv i en overgangstid eller kortvarige forsøk på å gjenoppta samlivet.', 'If you continue or resume living together, the separation loses its legal effect. That does not apply to living together during a transitional period or to short attempts to resume living together.'),
    sources: T(l, 'Ekteskapsloven §§ 20, 21, 22, 26 og 27.', 'Marriage Act ss. 20, 21, 22, 26 and 27.'),
  }),
});
