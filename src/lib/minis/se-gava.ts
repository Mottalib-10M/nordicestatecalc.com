import { stampelskatt } from '../engine/se';
import P from '../../data/pays-se.json';
import { T, EX, money, pct, amt } from './_kit';
import type { MiniSpec } from '../mini-types';
const kr = money('se');
export default (l: string): MiniSpec => ({
  title: T(l, 'Gåva av fastighet: blir det stämpelskatt?', 'Gift of real property: is stamp duty due?'),
  cta: '', exemple: T(l, 'Exempel: en förälder ger huset till ett barn som tar över lånet', 'Example: a parent gives the house to a child who takes over the loan'),
  inputs: [
    amt('se', 'tax', T(l, 'Taxeringsvärde året före lagfarten', 'Tax-assessed value for the year before registration'), EX.se.estate),
    amt('se', 'ved', T(l, 'Vad mottagaren betalar eller tar över i lån', 'What the recipient pays or takes over in loans'), EX.se.spouseOwn),
  ],
  // Lantmäteriet « Ansökan vid gåva » (sources-brut/se/lm-gava.txt) ; jordabalken 20:2 (délai).
  ensuite: { texte: T(l, `Mottagaren ansöker om lagfart hos Lantmäteriet, via e-tjänst eller per post, med gåvobrevet i original, inom ${P.lagfartManader} månader från gåvobrevet. Tar mottagaren över lån skickas en handling med som visar att villkoret är uppfyllt.`, `The recipient applies to Lantmäteriet for registration of title, online or by post, with the original deed of gift, within ${P.lagfartManader} months of the deed. If the recipient takes over loans, a document showing that condition is met goes with it.`), lien: [T(l, 'Ansökan vid gåva (Lantmäteriet) →', 'Application after a gift (Lantmäteriet, in Swedish) →'), P.sources.lmGava.url] },
  run: (v) => {
    const r = stampelskatt(v.ved, v.tax);
    return {
      reponse: r.pliktig ? T(l, 'Ja, stämpelskatt på hela värdet', 'Yes, stamp duty on the full value') : T(l, 'Nej, ingen stämpelskatt', 'No stamp duty'),
      head: [T(l, 'Stämpelskatt', 'Stamp duty'), kr(r.skatt, l)],
      rows: [[T(l, `Gräns: ${pct(P.stampel.gavaGrans, l, 0)} av taxeringsvärdet`, `Threshold: ${pct(P.stampel.gavaGrans, l, 0)} of the assessed value`), kr(r.grans, l)], [T(l, 'Ersättningen', 'The consideration'), kr(v.ved, l)], [T(l, 'Räknas hos Lantmäteriet som', 'Treated by the land registry as'), r.pliktig ? T(l, 'stämpelskattepliktig gåva: skatt på hela värdet', 'a gift subject to stamp duty: duty on the full value') : T(l, 'gåva: ingen stämpelskatt', 'a gift: no stamp duty')]],
      note: T(l, `Lagfart ska sökas inom ${P.lagfartManader} månader från gåvobrevet. Lantmäteriet tar dessutom alltid ut en expeditionsavgift: se deras prislista.`, `Registration of title must be applied for within ${P.lagfartManader} months of the deed. The land registry also always charges a handling fee: see its price list.`),
      sources: T(l, 'Lag (1984:404) om stämpelskatt 5, 8 och 9 §§; jordabalken 20 kap. 2 §.', 'Stamp Duty Act (1984:404) ss. 5, 8 and 9; Land Code ch. 20 s. 2.'),
    };
  },
});
