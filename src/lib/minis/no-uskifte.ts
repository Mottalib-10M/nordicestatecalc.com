import { uskifteFrist } from '../engine/no';
import { T, exemple, dateIn, isoV, JN, ouiNon, dateLongue } from './_kit';
import type { MiniSpec } from '../mini-types';
export default (l: string): MiniSpec => ({
  title: T(l, 'Kan du sitte i uskifte, og hva er fristen?', 'Can you keep the estate undivided, and by when?'),
  cta: '', exemple: () => exemple(l),
  inputs: [
    ...dateIn(l, T(l, 'Dødsdag (dag i måneden)', 'Date of death (day of the month)')),
    ouiNon(l, 'sar', T(l, 'Hadde avdøde særkullsbarn (barn som ikke er dine)?', 'Did the deceased have children who are not yours (særkullsbarn)?')),
    ouiNon(l, 'sam', T(l, 'Samtykker særkullsbarna til uskifte?', 'Do those children consent to an undivided estate?'), { showIf: (v) => v.sar === 1 }),
    { id: 'saereie', label: T(l, 'Hadde avdøde særeie?', 'Did the deceased have separate property?'), def: 0, options: JN(l), avance: true },
  ],
  run: (v) => {
    const ok = v.sar !== 1 || v.sam === 1;
    return {
      verdict: true,
      head: [T(l, 'Rett til uskifte', 'Right to an undivided estate'), ok ? T(l, 'ja, med felleseiet', 'yes, for the community property') : T(l, 'ikke med særkullsbarna uten samtykke', 'not against those children without consent')],
      rows: [[T(l, 'Melding til tingretten senest', 'Notice to the district court by'), dateLongue(uskifteFrist(isoV(v)), l)], ...(v.saereie === 1 ? [[T(l, 'Særeiet', 'The separate property'), T(l, 'bare etter ektepakt, bestemmelse fra giver eller testator, eller med arvingenes samtykke', 'only under a marital agreement, a donor’s or testator’s provision, or with the heirs’ consent')] as [string, string]] : [])],
      note: ok ? T(l, 'I uskifte rår du som en eier over formuen, men du kan ikke uten arvingenes samtykke gi gaver som står i misforhold til den. Du blir ansvarlig for avdødes gjeld. Gifter du deg igjen, faller retten til uskifte bort. Tingretten kan forlenge eller forkorte fristen.', 'In an undivided estate you dispose of the assets as an owner, but without the heirs’ consent you may not make gifts out of proportion to them. You become liable for the deceased’s debts. If you remarry, the right lapses. The district court may extend or shorten the deadline.') : T(l, 'Uten samtykke må du skifte med særkullsbarna. Du mister ikke retten til uskifte med de andre arvingene. Tingretten kan forlenge eller forkorte fristen.', 'Without consent you must settle with those children. You do not lose the right to keep the estate undivided against the other heirs. The district court may extend or shorten the deadline.'),
      sources: T(l, 'Arveloven §§ 14, 15, 16, 19, 20, 22, 23, 27 og 96.', 'Inheritance Act ss. 14, 15, 16, 19, 20, 22, 23, 27 and 96.'),
    };
  },
});
