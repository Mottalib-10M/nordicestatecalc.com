import { skilsmassa, betanketidKravs } from '../engine/se';
import P from '../../data/pays-se.json';
import { T, money, exemple, dateIn, isoV, JN, dateLongue } from './_kit';
import type { MiniSpec } from '../mini-types';
const kr = money('se');
export default (l: string): MiniSpec => ({
  title: T(l, 'När kan skilsmässan bli klar?', 'When can the divorce be final?'),
  cta: '', exemple: () => exemple(l, T(l, ', gemensam ansökan', ', joint application')),
  inputs: [
    ...dateIn(l, T(l, 'Ansökan lämnas in (dag i månaden)', 'Application filed (day of the month)')),
    { id: 'bada', label: T(l, 'Vill ni båda skiljas?', 'Do you both want the divorce?'), def: 1, options: JN(l) },
    { id: 'barn', label: T(l, `Bor barn under ${P.skilsmassa.barnAlder} år hemma?`, `Does a child under ${P.skilsmassa.barnAlder} live at home?`), def: 1, options: JN(l) },
    { id: 'isar', label: T(l, `Har ni levt åtskilda i minst ${P.skilsmassa.atskildaAr} år?`, `Have you lived apart for at least ${P.skilsmassa.atskildaAr} years?`), def: 0, options: JN(l), avance: true },
  ],
  run: (v) => {
    const bet = betanketidKravs(false, v.bada !== 1, v.barn === 1, v.isar === 1);
    const r = skilsmassa(isoV(v), bet);
    return {
      head: [T(l, 'Dom tidigast', 'Judgment at the earliest'), bet ? dateLongue(r.tidigast, l) : T(l, 'direkt, utan betänketid', 'at once, no waiting period')],
      rows: [...(bet && r.senastFullfoljd ? [[T(l, 'Begär dom senast', 'Ask for the judgment by'), dateLongue(r.senastFullfoljd, l)] as [string, string]] : []), [T(l, 'Ansökningsavgift till tingsrätten', 'Application fee to the district court'), kr(P.skilsmassa.ansokningsavgift, l)]],
      note: bet ? T(l, 'Efter betänketiden måste en av er själv begära att domen meddelas. Görs det inte inom ett år från starten faller ansökan.', 'After the waiting period one of you must ask for the judgment. If nobody does within a year of the start, the application lapses.') : T(l, 'Ni kan ändå begära betänketid om ni båda vill.', 'You may still ask for a waiting period if you both want one.'),
      sources: T(l, 'Äktenskapsbalken 5 kap. 1–4 §§; förordning (1987:452), avgiftslistan.', 'Marriage Code ch. 5 ss. 1–4; Ordinance (1987:452), fee list.'),
    };
  },
});
