import { T, exemple, ouiNon, N4, lien } from './_kit';
import type { MiniSpec } from '../mini-types';
export default (l: string): MiniSpec => ({
  title: T(l, 'Vilka är dödsbodelägare?', 'Who are the parties to the estate?'),
  cta: '', exemple: () => exemple(l),
  inputs: [
    { id: 'par', label: T(l, 'Den döde var', 'The deceased was'), def: 1, options: [{ value: '1', label: T(l, 'Gift', 'Married') }, { value: '2', label: T(l, 'Sambo', 'Cohabiting') }, { value: '3', label: T(l, 'Ensamstående', 'Single') }] },
    { id: 'barn', label: T(l, 'Barn till den döde', 'Children of the deceased'), def: 2, options: N4(l) },
    { id: 'sar', label: T(l, 'varav barn som inte är makens (särkullbarn)', 'of which children who are not the spouse’s'), def: 0, options: N4(l), showIf: (v) => v.par === 1 && v.barn > 0 },
    ouiNon(l, 'test', T(l, 'Testamente till någon som ärver allt eller en andel?', 'A will leaving everything or a share to someone?')),
  ],
  // Skatteverket « Bouppteckning » (sources-brut/se/skv-bouppteckning.txt) ; ÄB 20:1 (3 mois).
  ensuite: { texte: T(l, 'Nästa steg är bouppteckningen, inom tre månader efter dödsfallet: delägarna utser en bouppgivare och två utomstående förrättningspersoner, och alla delägare kallas.', 'The next step is the estate inventory, within three months of the death: the parties choose an informant and two outside inventory officials, and every party is invited.'), lien: [T(l, 'Bouppteckning och sista dag →', 'Estate inventory and deadlines →'), lien(l, 'se', 'bouppteckning', 'estate-inventory')] },
  run: (v) => {
    const test = v.test === 1;
    // Sambon n'est délägare que si elle demande la bodelning (ÄB 18:1, sambolagen 18 §) : comptée à part.
    // Marié : les enfants communs attendent l'efterarv et ne sont pas délägare (ÄB 18:1 al. 3) ; les särkullbarn le sont.
    const sar = v.par === 1 ? Math.min(v.sar, v.barn) : 0, barnDel = v.par === 1 ? sar : v.barn;
    const n = (v.par === 1 ? 1 : 0) + barnDel + (test ? 1 : 0);
    const rows: Array<[string, string]> = [];
    if (v.par === 1) rows.push([T(l, 'Efterlevande make', 'Surviving spouse'), T(l, 'delägare tills bodelningen är gjord, och som arvinge', 'party until the property division is done, and as an heir')]);
    if (v.par === 2) rows.push([T(l, 'Efterlevande sambo', 'Surviving cohabitant'), T(l, 'delägare om hen begär bodelning, tills den är gjord', 'party if they request a division, until it is done')]);
    if (v.par === 1 && v.barn - sar > 0) rows.push([T(l, 'Gemensamma barn', 'Joint children'), T(l, 'inte delägare: de får efterarv när maken dör, men kallas till bouppteckningen', 'not parties: they inherit when the spouse dies, but are invited to the estate inventory')]);
    if (v.par === 1 && sar > 0) rows.push([T(l, 'Särkullbarn', 'Children from another relationship'), T(l, `${sar} delägare`, sar === 1 ? '1 party' : `${sar} parties`)]);
    if (v.par !== 1 || !v.barn) rows.push([T(l, 'Barn', 'Children'), v.barn ? T(l, `${v.barn} delägare`, v.barn === 1 ? '1 party' : `${v.barn} parties`) : v.par === 1 ? T(l, 'inga: maken ärver', 'none: the spouse inherits') : T(l, 'inga: föräldrar eller syskon ärver, om inget testamente säger annat', 'none: parents or siblings inherit, unless a will says otherwise')]);
    if (test) rows.push([T(l, 'Universell testamentstagare', 'Residuary beneficiary under the will'), T(l, 'delägare', 'party')]);
    return {
      head: [T(l, 'Dödsbodelägare som ska vara överens', 'Parties who must agree'), (n ? String(n) : T(l, 'släktingarna', 'the relatives')) + (v.par === 2 ? T(l, ', och sambon om hen begär bodelning', ', plus the cohabitant if they request a division') : '')],
      rows,
      note: T(l, 'Delägarna förvaltar dödsboet gemensamt och måste vara överens om det som görs. Åtgärder som inte tål att skjutas upp får göras utan en delägare vars samtycke inte kan inhämtas. Ett testamente kan ändra vilka som är delägare.', 'The parties administer the estate together and must agree on what is done. Measures that cannot wait may be taken without a party whose consent cannot be obtained. A will can change who the parties are.'),
      sources: T(l, 'Ärvdabalken 3 kap. 1 §, 18 kap. 1 §, 19 kap. 1 §; sambolagen 18 §.', 'Inheritance Code ch. 3 s. 1, ch. 18 s. 1, ch. 19 s. 1; Cohabitees Act s. 18.'),
    };
  },
});
