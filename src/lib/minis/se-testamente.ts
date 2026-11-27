import { laglott } from '../engine/se';
import P from '../../data/pays-se.json';
import { T, EX, money, exemple, amt, N4 } from './_kit';
import type { MiniSpec } from '../mini-types';
const kr = money('se');
export default (l: string): MiniSpec => ({
  title: T(l, 'Laglott och vad du får testamentera bort', 'Reserved share and what you may leave by will'),
  cta: '', exemple: () => exemple(l),
  inputs: [
    amt('se', 'kvar', T(l, 'Din kvarlåtenskap', 'Your estate'), EX.se.estate, { remember: 'nec-se-kvar' }),
    { id: 'barn', label: T(l, 'Antal barn', 'Number of children'), def: EX.se.children, options: N4(l) },
  ],
  // ÄB 10 kap. 1 § (sources-brut/se/sfs-1958-637-ab.txt) ; domstol.se « Testamente » (dom-testamente.txt) : jämkning 6 mois.
  ensuite: { texte: T(l, `Skriv testamentet och skriv under det inför ${P.arv.testamentsvittnen} vittnen som är närvarande samtidigt och vet att det är ett testamente. Vittnena skriver sina namn på handlingen.`, `Write the will and sign it before ${P.arv.testamentsvittnen} witnesses who are present together and know it is a will. The witnesses sign the document.`), lien: [T(l, 'Ärvdabalken →', 'Inheritance Code (in Swedish) →'), P.sources.arvdabalken.url] },
  run: (v) => {
    const r = laglott(v.kvar, v.barn);
    return {
      head: [T(l, 'Fritt att testamentera', 'Free to leave by will'), kr(r.fritt, l)],
      rows: v.barn ? [[T(l, 'Laglott per barn', 'Reserved share per child'), kr(r.perBarn, l)], [T(l, 'Barnens laglott sammanlagt', 'Children’s reserved shares in total'), kr(r.totalt, l)]] : [],
      note: v.barn ? T(l, `Ett barn som fått mindre än sin laglott måste begära jämkning inom ${P.arv.jamkningManader} månader från det att hen fick del av testamentet. Är du gift går makens garanti på ${P.arv.makeMinimumPbb} prisbasbelopp före; räknaren tar inte med den.`, `A child left less than the reserved share must claim it within ${P.arv.jamkningManader} months of being served with the will. If you are married, the spouse’s minimum of ${P.arv.makeMinimumPbb} price base amounts ranks first; the calculator does not include it.`) : T(l, 'Utan barn finns ingen laglott: du kan testamentera bort allt.', 'With no children there is no reserved share: you may leave everything by will.'),
      sources: T(l, 'Ärvdabalken 7 kap. 1 och 3 §§, 10 kap. 1 §.', 'Inheritance Code ch. 7 ss. 1 and 3, ch. 10 s. 1.'),
    };
  },
});
