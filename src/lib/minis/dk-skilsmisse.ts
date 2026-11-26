import { skilsmisse } from '../engine/dk';
import P from '../../data/pays-dk.json';
import { T, money, exemple, dateIn, isoV, JN, dateLongue } from './_kit';
import type { MiniSpec } from '../mini-types';
const kr = money('dk');
export default (l: string): MiniSpec => ({
  title: T(l, 'Hvornår kan I blive skilt, og hvad koster det?', 'When can you be divorced, and what does it cost?'),
  cta: '', exemple: () => exemple(l, T(l, ', her søger et par skilsmisse', ', here a couple applies for divorce')),
  inputs: [
    ...dateIn(l, T(l, 'Ansøgningen sendes (dag i måneden)', 'Application sent (day of the month)')),
    { id: 'enige', label: T(l, 'Er I enige om at blive skilt?', 'Do you both agree to divorce?'), def: 1, options: JN(l) },
    { id: 'vf', label: T(l, 'Skal Familieretshuset holde vilkårsforhandling?', 'Will Familieretshuset hold a meeting on the terms?'), def: 0, options: JN(l) },
  ],
  run: (v) => {
    const r = skilsmisse(isoV(v), v.enige === 1, v.vf === 1);
    return {
      head: [T(l, 'Skilsmisse tidligst', 'Divorce at the earliest'), v.enige === 1 ? T(l, 'straks, uden separation', 'at once, no separation') : dateLongue(r.tidligst, l)],
      rows: [[T(l, 'Gebyr til Familieretshuset', 'Fee to Familieretshuset'), kr(r.gebyr, l)], ...(v.enige !== 1 ? [[T(l, 'Vejen', 'The route'), T(l, `separation, derefter ${P.skilsmisse.separationManeder} måneder`, `separation, then ${P.skilsmisse.separationManeder} months`)] as [string, string]] : [])],
      note: T(l, `Uden separation kan en ægtefælle også kræve skilsmisse efter ${P.skilsmisse.adskiltAar} års adskillelse, eller straks ved utroskab eller vold.`, `Without a separation a spouse may also claim divorce after living apart for ${P.skilsmisse.adskiltAar} years, or at once in cases of adultery or violence.`),
      sources: T(l, 'Ægteskabsloven §§ 29, 30 og 32; bekendtgørelser om gebyrer på det familieretlige område 2026 og 2027.', 'Marriage Act ss. 29, 30 and 32; Orders on family-law fees for 2026 and 2027.'),
    };
  },
});
