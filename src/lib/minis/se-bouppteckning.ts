import { bouppteckningFrister, dodsboanmalanMojlig } from '../engine/se';
import P from '../../data/pays-se.json';
import { T, EX, money, dateIn, isoV, amt, ouiNon, dateLongue } from './_kit';
import type { MiniSpec } from '../mini-types';
const kr = money('se');
// Skatteverket « Bouppteckning » (sources-brut/se/skv-bouppteckning.txt) : bouppgivare, deux förrättningspersoner, original, SKV 461 ; dödsboanmälan : socialkontoret.
const steg = (l: string, sista?: string, anm = false) => anm
  ? { texte: T(l, 'Kontakta socialkontoret i den dödes hemkommun: där prövas om en dödsboanmälan kan göras i stället för en bouppteckning.', 'Contact the social services office in the deceased’s home municipality: it decides whether an estate notification can replace the inventory.'), lien: [T(l, 'Bouppteckning (Skatteverket) →', 'Estate inventory (Skatteverket, in Swedish) →'), P.sources.skvBouppteckning.url] as [string, string] }
  : { texte: T(l, `Utse en bouppgivare och två utomstående förrättningspersoner som inte ärver, och skicka bouppteckningen i original till Skatteverket${sista ? ` senast ${sista}` : ''}. Blanketten heter Bouppteckning (SKV 461).`, `Choose an informant (bouppgivare) and two outside inventory officials who do not inherit, and send the original inventory to the Tax Agency${sista ? ` by ${sista}` : ''}. The form is Bouppteckning (SKV 461).`), lien: [T(l, 'Bouppteckning (Skatteverket) →', 'Estate inventory (Skatteverket, in Swedish) →'), P.sources.skvBouppteckning.url] as [string, string] };
export default (l: string): MiniSpec => ({
  title: T(l, 'Bouppteckning eller dödsboanmälan, och sista dag', 'Estate inventory or estate notification, and the last day'),
  cta: '', exemple: (v) => T(l, `Exempel: dödsdagen är i dag och tillgångarna är ${kr(v.till, l)}`, `Example: the death was today and the assets are ${kr(v.till, l)}`),
  inputs: [
    ...dateIn(l, T(l, 'Dödsdag (dag i månaden)', 'Date of death (day of the month)')),
    amt('se', 'till', T(l, 'Dödsboets tillgångar', 'Assets of the estate'), EX.se.estate, { remember: 'nec-se-kvar' }),
    amt('se', 'begr', T(l, 'Begravningskostnad och andra utgifter för dödsfallet', 'Funeral costs and other expenses of the death'), 40000),
    ouiNon(l, 'fast', T(l, 'Finns fastighet eller tomträtt?', 'Is there real property or a site leasehold?')),
  ],
  ensuite: steg(l),
  run: (v) => {
    const f = bouppteckningFrister(isoV(v));
    const anm = dodsboanmalanMojlig(v.till, v.begr, v.fast === 1);
    return {
      head: [T(l, 'Bouppteckningen förrättas senast', 'The inventory meeting must be held by'), dateLongue(f.forrattning, l)],
      rows: [[T(l, 'Lämnas till Skatteverket senast', 'Filed with the Tax Agency by'), dateLongue(f.inlamning, l)], [T(l, 'Dödsboanmälan i stället?', 'Estate notification instead?'), anm ? T(l, 'Möjlig: fråga socialnämnden', 'Possible: ask the social welfare board') : T(l, 'Nej, bouppteckning krävs', 'No, an inventory is required')]],
      note: anm ? T(l, 'Tillgångarna räcker bara till begravningen och ingen fastighet finns: socialnämnden kan göra en dödsboanmälan, och då behövs ingen bouppteckning. Var den döde gift ska även hens andel i makens giftorättsgods räknas med i tillgångarna.', 'The assets only cover the funeral and there is no real property: the social welfare board can file an estate notification, and no inventory is then needed. If the deceased was married, their share of the spouse’s marital property must be counted in the assets too.') : T(l, 'Datumet för inlämning räknas från den sista dagen för förrättningen; förrättas den tidigare ska den lämnas in inom en månad från den dagen.', 'The filing date is counted from the last day for the meeting; if the meeting is held earlier, file within one month of that day.'),
      ensuite: steg(l, anm ? undefined : dateLongue(f.inlamning, l), anm),
      sources: T(l, 'Ärvdabalken 20 kap. 1, 8 och 8 a §§.', 'Inheritance Code ch. 20 ss. 1, 8 and 8 a.'),
    };
  },
});
