import { T, exemple, JN, N4 } from './_kit';
import type { MiniSpec } from '../mini-types';
export default (l: string): MiniSpec => ({
  title: T(l, 'Vilka är dödsbodelägare?', 'Who are the parties to the estate?'),
  cta: '', exemple: () => exemple(l),
  inputs: [
    { id: 'par', label: T(l, 'Den döde var', 'The deceased was'), def: 1, options: [{ value: '1', label: T(l, 'Gift', 'Married') }, { value: '2', label: T(l, 'Sambo', 'Cohabiting') }, { value: '3', label: T(l, 'Ensamstående', 'Single') }] },
    { id: 'barn', label: T(l, 'Barn till den döde', 'Children of the deceased'), def: 2, options: N4(l) },
    { id: 'test', label: T(l, 'Testamente till någon som ärver allt eller en andel?', 'A will leaving everything or a share to someone?'), def: 0, options: JN(l) },
  ],
  run: (v) => {
    const n = (v.par < 3 ? 1 : 0) + v.barn + (v.test ? 1 : 0);
    const rows: Array<[string, string]> = [];
    if (v.par === 1) rows.push([T(l, 'Efterlevande make', 'Surviving spouse'), T(l, 'delägare tills bodelningen är gjord, och som arvinge', 'party until the property division is done, and as an heir')]);
    if (v.par === 2) rows.push([T(l, 'Efterlevande sambo', 'Surviving cohabitant'), T(l, 'delägare om hen begär bodelning, tills den är gjord', 'party if they request a division, until it is done')]);
    rows.push([T(l, 'Barn', 'Children'), v.barn ? T(l, `${v.barn} delägare`, `${v.barn} parties`) : T(l, 'inga: föräldrar eller syskon ärver', 'none: parents or siblings inherit')]);
    if (v.test) rows.push([T(l, 'Universell testamentstagare', 'Residuary beneficiary under the will'), T(l, 'delägare', 'party')]);
    return {
      head: [T(l, 'Dödsbodelägare som ska vara överens', 'Parties who must agree'), v.barn || v.par < 3 || v.test ? String(n) : T(l, 'släktingarna', 'the relatives')],
      rows,
      note: T(l, 'Delägarna förvaltar dödsboet gemensamt: alla skriver under när något säljs eller ett konto avslutas. Brådskande åtgärder får göras utan en delägare som inte kan nås.', 'The parties administer the estate together: all of them sign when something is sold or an account is closed. Urgent measures may be taken without a party who cannot be reached.'),
      sources: T(l, 'Ärvdabalken 18 kap. 1 §, 19 kap. 1 §.', 'Inheritance Code ch. 18 s. 1, ch. 19 s. 1.'),
    };
  },
});
