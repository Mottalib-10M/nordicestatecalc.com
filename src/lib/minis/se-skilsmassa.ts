import { skilsmassa, betanketidKravs } from '../engine/se';
import P from '../../data/pays-se.json';
import { T, money, dateIn, isoV, JN, ouiNon, dateLongue } from './_kit';
import type { MiniSpec } from '../mini-types';
const kr = money('se');
const steg = (l: string, fullfoljd?: string) => ({ texte: fullfoljd
  ? T(l, `Skicka ansökan till tingsrätten (blankett eller e-tjänst) och betala ansökningsavgiften ${kr(P.skilsmassa.ansokningsavgift, l)}. Efter betänketiden begär en av er fullföljd, senast ${fullfoljd}: det exakta datumet står i tingsrättens beslut.`, `Send the application to the district court (form or e-service) and pay the ${kr(P.skilsmassa.ansokningsavgift, l)} fee. After the waiting period, one of you asks for the divorce to be completed, by ${fullfoljd}: the exact date is in the court’s decision.`)
  : T(l, `Skicka ansökan till tingsrätten (blankett eller e-tjänst) och betala ansökningsavgiften ${kr(P.skilsmassa.ansokningsavgift, l)}. Domen skickas till er båda.`, `Send the application to the district court (form or e-service) and pay the ${kr(P.skilsmassa.ansokningsavgift, l)} fee. The judgment is sent to you both.`),
  lien: [T(l, 'Att skilja sig (Sveriges Domstolar) →', 'Getting divorced (Swedish courts, in Swedish) →'), P.sources.domSkilsmassa.url] as [string, string] });
export default (l: string): MiniSpec => ({
  title: T(l, 'När kan skilsmässan bli klar?', 'When can the divorce be final?'),
  cta: '', exemple: T(l, 'Exempel: ni ansöker gemensamt i dag', 'Example: you apply together today'),
  inputs: [
    ouiNon(l, 'bada', T(l, 'Vill ni båda skiljas?', 'Do you both want the divorce?')),
    ouiNon(l, 'barn', T(l, `Bor någon av er varaktigt med ett eget barn under ${P.skilsmassa.barnAlder} år som hen har vårdnaden om?`, `Does either of you live permanently with a child of your own under ${P.skilsmassa.barnAlder} in your custody?`)),
    { id: 'isar', label: T(l, `Har ni levt åtskilda i minst ${P.skilsmassa.atskildaAr} år?`, `Have you lived apart for at least ${P.skilsmassa.atskildaAr} years?`), def: 0, options: JN(l), avance: true, decisif: true },
    ...dateIn(l, T(l, 'Ansökan lämnas in (dag i månaden)', 'Application filed (day of the month)')),
  ],
  // domstol.se « Att skilja sig » (sources-brut/se/dom-att-skilja-sig.txt) : ansökan à la tingsrätt, 900 kr, fullföljd.
  ensuite: steg(l),
  run: (v) => {
    const bet = betanketidKravs(false, v.bada === 2, v.barn === 1, v.isar === 1);
    const r = skilsmassa(isoV(v), bet);
    return {
      head: [T(l, 'Dom tidigast', 'Judgment at the earliest'), bet ? dateLongue(r.tidigast, l) : T(l, 'direkt, utan betänketid', 'at once, no waiting period')],
      rows: [...(bet && r.senastFullfoljd ? [[T(l, 'Begär dom senast', 'Ask for the judgment by'), dateLongue(r.senastFullfoljd, l)] as [string, string]] : []), [T(l, 'Ansökningsavgift till tingsrätten', 'Application fee to the district court'), kr(P.skilsmassa.ansokningsavgift, l)]],
      note: bet ? T(l, 'Betänketiden räknas från den dag tingsrätten tog emot er gemensamma ansökan. Ansöker en av er ensam räknas den från den dag den andra tog emot stämningen, och båda datumen blir då senare. Efter betänketiden måste en av er själv begära att domen meddelas. Görs det inte inom ett år från starten faller ansökan.', 'The waiting period runs from the day the district court received your joint application. If one of you applies alone, it runs from the day the other was served, and both dates are then later. After the waiting period one of you must ask for the judgment. If nobody does within a year of the start, the application lapses.') : T(l, 'Ni kan ändå begära betänketid om ni båda vill.', 'You may still ask for a waiting period if you both want one.'),
      ensuite: steg(l, bet && r.senastFullfoljd ? dateLongue(r.senastFullfoljd, l) : undefined),
      sources: T(l, 'Äktenskapsbalken 5 kap. 1–4 §§; förordning (1987:452), avgiftslistan.', 'Marriage Code ch. 5 ss. 1–4; Ordinance (1987:452), fee list.'),
    };
  },
});
