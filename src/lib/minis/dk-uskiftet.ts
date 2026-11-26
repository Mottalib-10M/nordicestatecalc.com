import { doedsboFrister } from '../engine/dk';
import { T, exemple, dateIn, isoV, ouiNon, dateLongue } from './_kit';
import type { MiniSpec } from '../mini-types';
export default (l: string): MiniSpec => ({
  title: T(l, 'Kan du sidde i uskiftet bo?', 'Can you keep the estate undivided?'),
  cta: '', exemple: () => exemple(l),
  inputs: [
    ouiNon(l, 'saer', T(l, 'Havde afdøde børn, som ikke er dine?', 'Did the deceased have children who are not yours?')),
    ouiNon(l, 'sam', T(l, 'Giver de samtykke?', 'Do they consent?'), { showIf: (v) => v.saer === 1 }),
    ouiNon(l, 'gaeld', T(l, 'Kan du betale dine egne forpligtelser?', 'Can you meet your own obligations?')),
    ...dateIn(l, T(l, 'Dødsdag (dag i måneden)', 'Date of death (day of the month)')),
  ],
  run: (v) => {
    if (!v.saer || !v.gaeld || (v.saer === 1 && !v.sam)) return { head: ['', ''], rows: [], vide: true };
    const ok = (v.saer !== 1 || v.sam === 1) && v.gaeld === 1;
    return {
      head: [T(l, 'Uskiftet bo', 'Undivided estate'), ok ? T(l, 'muligt', 'possible') : v.gaeld !== 1 ? T(l, 'som udgangspunkt ikke muligt: insolvens', 'as a rule not possible: insolvency') : T(l, 'kræver særbørnenes samtykke', 'needs the stepchildren’s consent')],
      rows: [[T(l, 'Formueoversigt til skifteretten senest', 'Statement of assets to the probate court by'), dateLongue(doedsboFrister(isoV(v)).formueoversigt, l)], [T(l, 'Hvis du gifter dig igen', 'If you remarry'), T(l, 'skal boet skiftes', 'the estate must be divided')]],
      note: v.gaeld !== 1
        ? T(l, 'Skifteretten kan dog tillade uskiftet bo, hvis insolvensen er ubetydelig, eller hvis afdødes livsarvinger samtykker efter at have fået den oplyst.', 'The probate court may still allow it if the insolvency is insignificant, or if the deceased’s descendants consent after being told of it.')
        : T(l, 'I uskiftet bo råder du som en ejer, men du bliver personligt ansvarlig for afdødes forpligtelser, og børnene kan kræve skifte ved misbrug.', 'In an undivided estate you dispose as an owner, but you become personally liable for the deceased’s obligations, and the children can demand division in case of abuse.'),
      sources: T(l, 'Arveloven §§ 17, 18, 19, 22, 24, 25, 26 og 29.', 'Inheritance Act ss. 17, 18, 19, 22, 24, 25, 26 and 29.'),
    };
  },
});
