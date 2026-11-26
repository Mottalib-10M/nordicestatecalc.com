import { kapitalvinst } from '../engine/se';
import { T, EX, money, pct, exemple, amt } from './_kit';
import type { MiniSpec } from '../mini-types';
const kr = money('se');
export default (l: string): MiniSpec => ({
  title: T(l, 'Skatt när du säljer ett ärvt hus', 'Tax when you sell an inherited house'),
  cta: '', exemple: () => exemple(l, T(l, ', huset säljs av arvingarna', ', the heirs sell the house')),
  inputs: [
    amt('se', 'pris', T(l, 'Försäljningspris', 'Sale price'), EX.se.estate, { remember: 'nec-se-kvar' }),
    amt('se', 'kop', T(l, 'Vad den döde en gång betalade', 'What the deceased once paid'), EX.se.spouseOwn),
    amt('se', 'forb', T(l, 'Förbättringar (ny-, till- och ombyggnad)', 'Improvements (new building, extensions)'), 0),
    amt('se', 'kost', T(l, 'Mäklare och andra säljkostnader', 'Estate agent and other selling costs'), 0, { avance: true }),
  ],
  run: (v) => {
    const r = kapitalvinst(v.pris, v.kop, v.forb, v.kost);
    return {
      head: [T(l, 'Skatt på vinsten', 'Tax on the gain'), kr(r.skatt, l)],
      rows: [[T(l, 'Arvsskatt', 'Inheritance tax'), kr(0, l)], [T(l, 'Vinst', 'Gain'), kr(r.vinst, l)], [T(l, 'Skatt i procent av vinsten', 'Tax as a share of the gain'), pct(r.effektiv, l, 0)]],
      note: T(l, 'Du tar över den dödes inköpspris: vinsten räknas från vad hen betalade, inte från värdet när du ärvde.', 'You take over the deceased’s purchase price: the gain is counted from what they paid, not from the value when you inherited.'),
      sources: T(l, 'Inkomstskattelagen 44 kap. 21 §, 45 kap. 33 §, 65 kap. 7 §.', 'Income Tax Act ch. 44 s. 21, ch. 45 s. 33, ch. 65 s. 7.'),
    };
  },
});
