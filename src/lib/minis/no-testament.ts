import { pliktdel } from '../engine/no';
import { T, EX, money, exemple, amt, N4 } from './_kit';
import { BUILD_TODAY } from '../today';
import type { MiniSpec } from '../mini-types';
const kr = money('no');
export default (l: string): MiniSpec => ({
  title: T(l, 'Pliktdel og fri del', 'Reserved share and free part'),
  cta: '', exemple: () => exemple(l),
  inputs: [
    amt('no', 'formue', T(l, 'Din nettoformue', 'Your net estate'), EX.no.estate, { remember: 'nec-no-formue' }),
    { id: 'barn', label: T(l, 'Antall barn', 'Number of children'), def: EX.no.children, options: N4(l) },
  ],
  run: (v) => {
    const r = pliktdel(v.formue, v.barn, BUILD_TODAY);
    return {
      head: [T(l, 'Fritt til testament', 'Free to leave by will'), kr(r.fritt, l)],
      rows: v.barn ? [[T(l, 'Pliktdel per barn', 'Reserved share per child'), kr(r.perBarn, l)], [T(l, 'Pliktdel i alt', 'Reserved shares in total'), kr(r.totalt, l)], [T(l, 'Tak per barn (15 G)', 'Cap per child (15 G)'), kr(r.tak, l)]] : [],
      note: v.barn ? T(l, 'Ektefellens minstearv og retten til uskifte kommer i tillegg og kan ikke fjernes uten at ektefellen får vite om testamentet.', 'The spouse’s minimum inheritance and right to an undivided estate come on top and cannot be removed unless the spouse is told of the will.') : T(l, 'Uten barn er det ingen pliktdel.', 'With no children there is no reserved share.'),
      sources: T(l, 'Arveloven §§ 42 og 50.', 'Inheritance Act ss. 42 and 50.'),
    };
  },
});
