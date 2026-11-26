import { tvangsarv, tvangsarvLoft } from '../engine/dk';
import { T, EX, money, exemple, amt, N4, JN } from './_kit';
import { BUILD_TODAY } from '../today';
import type { MiniSpec } from '../mini-types';
const kr = money('dk');
export default (l: string): MiniSpec => ({
  title: T(l, 'Tvangsarv og den frie del', 'Forced share and the free part'),
  cta: '', exemple: () => exemple(l),
  inputs: [
    amt('dk', 'formue', T(l, 'Det du efterlader dig', 'What you leave'), EX.dk.estate, { remember: 'nec-dk-formue' }),
    { id: 'ae', label: T(l, 'Er du gift?', 'Are you married?'), def: 1, options: JN(l) },
    { id: 'boern', label: T(l, 'Antal børn', 'Number of children'), def: EX.dk.children, options: N4(l) },
  ],
  run: (v) => {
    const r = tvangsarv(v.formue, v.boern, v.ae === 1, BUILD_TODAY);
    return {
      head: [T(l, 'Frit at testamentere', 'Free to leave by will'), kr(r.frit, l)],
      rows: [...(v.boern ? [[T(l, 'Tvangsarv pr. barn', 'Forced share per child'), kr(r.perBarn, l)] as [string, string]] : []), ...(v.ae === 1 ? [[T(l, 'Ægtefællens tvangsarv', 'The spouse’s forced share'), kr(r.aegtefaelle, l)] as [string, string]] : []), [T(l, 'Loft for et barns tvangsarv, hvis testamentet siger det', 'Cap on a child’s forced share, if the will says so'), kr(tvangsarvLoft(BUILD_TODAY), l)]],
      note: T(l, 'Tvangsarven er en fjerdedel af den arvelod, arvingen ville få uden testamente.', 'The forced share is a quarter of what the heir would take with no will.'),
      sources: T(l, 'Arveloven §§ 5, 10, 63 og 64; bekendtgørelse nr. 1416 af 24. november 2025.', 'Inheritance Act ss. 5, 10, 63 and 64; Order no. 1416 of 24 November 2025.'),
    };
  },
});
