import { uskifteFrist } from '../engine/no';
import { T, exemple, dateIn, isoV, JN, dateLongue } from './_kit';
import type { MiniSpec } from '../mini-types';
export default (l: string): MiniSpec => ({
  title: T(l, 'Kan du sitte i uskifte, og innen når?', 'Can you keep the estate undivided, and by when?'),
  cta: '', exemple: () => exemple(l),
  inputs: [
    ...dateIn(l, T(l, 'Dødsdag (dag i måneden)', 'Date of death (day of the month)')),
    { id: 'sar', label: T(l, 'Hadde avdøde særkullsbarn?', 'Did the deceased have children from another relationship?'), def: 0, options: JN(l) },
    { id: 'sam', label: T(l, 'Samtykker særkullsbarna?', 'Do those children consent?'), def: 0, options: JN(l), showIf: (v) => v.sar === 1 },
    { id: 'saereie', label: T(l, 'Hadde dere særeie?', 'Did you have separate property?'), def: 0, options: JN(l), avance: true },
  ],
  run: (v) => {
    const ok = v.sar !== 1 || v.sam === 1;
    return {
      verdict: true,
      head: [T(l, 'Rett til uskifte', 'Right to an undivided estate'), ok ? T(l, 'ja, med felleseiet', 'yes, for the community property') : T(l, 'ikke uten samtykke', 'not without consent')],
      rows: [[T(l, 'Melding til tingretten senest', 'Notice to the district court by'), dateLongue(uskifteFrist(isoV(v)), l)], ...(v.saereie === 1 ? [[T(l, 'Særeiet', 'The separate property'), T(l, 'bare med ektepakt, testament eller arvingenes samtykke', 'only by marital agreement, will or the heirs’ consent')] as [string, string]] : [])],
      note: ok ? T(l, 'I uskifte rår du over boet som eier, men kan ikke gi bort gaver som står i misforhold til formuen. Gifter du deg igjen, må boet skiftes.', 'In an undivided estate you dispose of it as owner, but may not make gifts out of proportion to it. If you remarry, the estate must be divided.') : T(l, 'Uten samtykke må særkullsbarnets arv skiftes ut; resten kan du sitte i uskifte med.', 'Without consent that child’s inheritance must be paid out; you may keep the rest undivided.'),
      sources: T(l, 'Arveloven §§ 14, 15, 19, 23 og 26.', 'Inheritance Act ss. 14, 15, 19, 23 and 26.'),
    };
  },
});
