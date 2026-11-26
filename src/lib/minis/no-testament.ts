import { pliktdel } from '../engine/no';
import P from '../../data/pays-no.json';
import { T, EX, money, exemple, amt, N4, num, valable } from './_kit';
import { BUILD_TODAY } from '../today';
import type { MiniSpec } from '../mini-types';
const kr = money('no');
export default (l: string): MiniSpec => ({
  title: T(l, 'Pliktdel og fri del', 'Reserved share and free part'),
  cta: '', exemple: () => exemple(l),
  inputs: [
    amt('no', 'formue', T(l, 'Nettoformuen din', 'Your net estate'), EX.no.estate, { remember: 'nec-no-formue' }),
    { id: 'barn', label: T(l, 'Antall barn', 'Number of children'), def: EX.no.children, options: N4(l) },
  ],
  run: (v) => {
    const r = pliktdel(v.formue, v.barn, BUILD_TODAY);
    const tak = num(P.arv.pliktdelTakG, l);
    return {
      head: [T(l, 'Fritt til testament', 'Free to leave by will'), kr(r.fritt, l)],
      rows: v.barn ? [[T(l, 'Pliktdel per barn', 'Reserved share per child'), kr(r.perBarn, l)], [T(l, 'Pliktdel i alt', 'Reserved shares in total'), kr(r.totalt, l)], [T(l, `Tak per barn (${tak} G)`, `Cap per child (${tak} G)`), kr(r.tak, l)]] : [],
      note: v.barn ? T(l, `Taket regnes i grunnbeløpet på dødsdagen. ${valable(l, P.G)} Er du gift, har ektefellen også rett til arv og minstearv etter loven. Kalkulatoren tar ikke hensyn til det.`, `The cap is counted in the basic amount on the day of death. ${valable(l, P.G)} If you are married, your spouse also has a statutory right to an inheritance and a minimum. The calculator does not take that into account.`) : T(l, 'Uten barn eller andre livsarvinger er det ingen pliktdel.', 'With no children or other descendants there is no reserved share.'),
      sources: T(l, 'Arveloven §§ 8, 9, 10, 42 og 50; NAV (grunnbeløpet).', 'Inheritance Act ss. 8, 9, 10, 42 and 50; NAV (basic amount).'),
    };
  },
});
