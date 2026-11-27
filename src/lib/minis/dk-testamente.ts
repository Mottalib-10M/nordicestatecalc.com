import { tvangsarv, tvangsarvLoft } from '../engine/dk';
import P from '../../data/pays-dk.json';
import { T, EX, money, exemple, amt, N4, JN, valable } from './_kit';
import { BUILD_TODAY } from '../today';
import type { MiniSpec } from '../mini-types';
const kr = money('dk');
export default (l: string): MiniSpec => ({
  title: T(l, 'Tvangsarv og den frie del', 'Forced share and the free part'),
  cta: '', exemple: () => exemple(l),
  // Arveloven, notartestamente og vidnetestamente (lta-2021-1347.txt).
  ensuite: { texte: T(l, 'Skriv testamentet, og underskriv det for en notar eller mens to vidner er til stede samtidig; vidnerne skriver straks deres navne på testamentet.', 'Write the will and sign it before a notary, or with two witnesses present at the same time; the witnesses sign their names on the will straight away.'), lien: [T(l, 'Arveloven →', 'The Inheritance Act (in Danish) →'), P.sources.arveloven.url] },
  inputs: [
    amt('dk', 'formue', T(l, 'Det, du efterlader dig', 'What you leave'), EX.dk.estate, { remember: 'nec-dk-formue' }),
    // Personnage d'exemple du site (marié, deux enfants) : valeurs d'avance gardées.
    { id: 'ae', label: T(l, 'Er du gift?', 'Are you married?'), def: 1, options: JN(l) },
    { id: 'boern', label: T(l, 'Antal børn', 'Number of children'), def: EX.dk.children, options: N4(l) },
  ],
  run: (v) => {
    const r = tvangsarv(v.formue, v.boern, v.ae === 1, BUILD_TODAY);
    return {
      head: [T(l, 'Frit at testamentere', 'Free to leave by will'), kr(r.frit, l)],
      rows: [...(v.boern ? [[T(l, 'Tvangsarv pr. barn', 'Forced share per child'), kr(r.perBarn, l)] as [string, string]] : []), ...(v.ae === 1 ? [[T(l, 'Ægtefællens tvangsarv', 'The spouse’s forced share'), kr(r.aegtefaelle, l)] as [string, string]] : []), [T(l, 'Loft pr. barn, hvis testamentet siger det', 'Cap per child, if the will says so'), kr(tvangsarvLoft(BUILD_TODAY), l)]],
      note: `${T(l, 'Tvangsarven er en fjerdedel af den arvelod, arvingen ville få uden testamente. Loftet pr. barn: ', 'The forced share is a quarter of what the heir would take with no will. The cap per child: ')}${valable(l, P.arv.tvangsarvLoft)}`,
      sources: T(l, 'Arveloven §§ 5, 10, 50, 63 og 64; bekendtgørelse om regulering af beløb i henhold til arveloven.', 'Inheritance Act ss. 5, 10, 50, 63 and 64; Order adjusting the amounts in the Inheritance Act.'),
    };
  },
});
