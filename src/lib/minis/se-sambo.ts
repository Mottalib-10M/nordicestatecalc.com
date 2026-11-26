import { samboDelning } from '../engine/se';
import P from '../../data/pays-se.json';
import { T, EX, money, exemple, amt, ouiNon, valable } from './_kit';
import { BUILD_TODAY } from '../today';
import type { MiniSpec } from '../mini-types';
const kr = money('se');
export default (l: string): MiniSpec => ({
  title: T(l, 'Vad delas mellan sambor?', 'What is shared between cohabitants?'),
  cta: '', exemple: () => exemple(l, T(l, ', här ett sambopar med gemensam bostad', ', here an unmarried couple with a joint home')),
  inputs: [
    amt('se', 'bo', T(l, 'Bostad och bohag köpta för gemensamt bruk', 'Home and household goods bought for joint use'), EX.se.estate),
    amt('se', 'skuld', T(l, 'Lån på den egendomen', 'Loans secured on that property'), EX.se.spouseOwn),
    ouiNon(l, 'dod', T(l, 'Tar samboskapet slut genom dödsfall?', 'Does the cohabitation end by death?')),
    ouiNon(l, 'avtal', T(l, 'Har ni samboavtal som undantar egendomen?', 'Do you have an agreement excluding this property?')),
  ],
  run: (v) => {
    const r = samboDelning(v.bo, v.skuld, v.dod === 1, BUILD_TODAY);
    if (v.avtal === 1) return { head: [T(l, 'Delas mellan er', 'Shared between you'), kr(0, l)], rows: [[T(l, 'Var och en behåller', 'Each keeps'), T(l, 'det hen själv äger', 'what they own')]], note: T(l, 'Med samboavtal görs ingen bodelning av det som avtalet undantar. Den som äger bostaden behåller den.', 'With an agreement there is no division of what it excludes. Whoever owns the home keeps it.'), sources: T(l, 'Sambolagen 9 §.', 'Cohabitees Act s. 9.') };
    return {
      head: [v.dod === 1 ? T(l, 'Efterlevande sambo får minst', 'The surviving cohabitant gets at least') : T(l, 'Var och en får', 'Each gets'), kr(v.dod === 1 ? r.efterlevande : r.netto / 2, l)],
      rows: [[T(l, 'Samboegendom efter skulder', 'Cohabitation property after debts'), kr(r.netto, l)], ...(v.dod === 1 ? [[T(l, `Lagens minimum (${P.sambo.minimumPbb} prisbasbelopp)`, `Statutory minimum (${P.sambo.minimumPbb} price base amounts)`), kr(r.minimum, l)] as [string, string]] : [])],
      note: T(l, 'Bara bostad och bohag som köpts för att användas gemensamt delas. Bil, sparande, fritidshus och det ni ägde innan delas inte. ' + (v.dod === 1 ? `Den efterlevande måste begära bodelning senast när bouppteckningen förrättas. Minimibeloppet räknas i prisbasbeloppet vid dödsfallet, här för ett dödsfall i dag. ${valable(l, P.prisbasbelopp)}` : `Bodelning måste begäras inom ${P.sambo.bodelningAr} år från det att samboförhållandet upphörde.`), 'Only a home and household goods bought for joint use are shared. Cars, savings, holiday homes and what you owned before are not. ' + (v.dod === 1 ? `The survivor must request the division no later than at the estate inventory. The minimum is counted in the price base amount at the death, here for a death today. ${valable(l, P.prisbasbelopp)}` : `A division must be requested within ${P.sambo.bodelningAr} year of the end of the relationship.`)),
      sources: T(l, 'Sambolagen 3, 4, 8 och 18 §§.', 'Cohabitees Act ss. 3, 4, 8 and 18.'),
    };
  },
});
