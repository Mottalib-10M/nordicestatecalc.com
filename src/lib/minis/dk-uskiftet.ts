import { doedsboFrister } from '../engine/dk';
import { T, exemple, dateIn, isoV, JN, dateLongue } from './_kit';
import type { MiniSpec } from '../mini-types';
export default (l: string): MiniSpec => ({
  title: T(l, 'Kan du sidde i uskiftet bo?', 'Can you keep the estate undivided?'),
  cta: '', exemple: () => exemple(l),
  inputs: [
    { id: 'saer', label: T(l, 'Havde afdøde børn, som ikke er dine?', 'Did the deceased have children who are not yours?'), def: 0, options: JN(l) },
    { id: 'sam', label: T(l, 'Giver de samtykke?', 'Do they consent?'), def: 0, options: JN(l), showIf: (v) => v.saer === 1 },
    { id: 'gaeld', label: T(l, 'Kan du betale dine egne forpligtelser?', 'Can you meet your own obligations?'), def: 1, options: JN(l) },
    ...dateIn(l, T(l, 'Dødsdag (dag i måneden)', 'Date of death (day of the month)')),
  ],
  run: (v) => {
    const ok = (v.saer !== 1 || v.sam === 1) && v.gaeld === 1;
    return {
      verdict: true,
      head: [T(l, 'Uskiftet bo', 'Undivided estate'), ok ? T(l, 'muligt', 'possible') : v.gaeld !== 1 ? T(l, 'ikke muligt: insolvens', 'not possible: insolvency') : T(l, 'kræver særbørnenes samtykke', 'needs the stepchildren’s consent')],
      rows: [[T(l, 'Formueoversigt til skifteretten senest', 'Statement of assets to the probate court by'), dateLongue(doedsboFrister(isoV(v)).formueoversigt, l)], [T(l, 'Hvis du gifter dig igen', 'If you remarry'), T(l, 'skal boet skiftes', 'the estate must be divided')]],
      note: T(l, 'I uskiftet bo råder du som ejer, men du hæfter personligt for afdødes gæld, og børnene kan kræve skifte ved misbrug.', 'In an undivided estate you dispose as an owner, but you are personally liable for the deceased’s debts, and the children can demand division in case of abuse.'),
      sources: T(l, 'Arveloven §§ 17, 18, 19, 22, 24, 25 og 26.', 'Inheritance Act ss. 17, 18, 19, 22, 24, 25 and 26.'),
    };
  },
});
