import { samboDelning } from '../engine/se';
import { T, money, exemple, amt, JN } from './_kit';
import { BUILD_TODAY } from '../today';
import type { MiniSpec } from '../mini-types';
const kr = money('se');
export default (l: string): MiniSpec => ({
  title: T(l, 'Vad delas mellan sambor?', 'What is shared between cohabitants?'),
  cta: '', exemple: () => exemple(l, T(l, ', här ett sambopar med gemensam bostad', ', here an unmarried couple with a joint home')),
  inputs: [
    amt('se', 'bo', T(l, 'Bostad och bohag köpta för gemensamt bruk', 'Home and household goods bought for joint use'), 2000000),
    amt('se', 'skuld', T(l, 'Lån på den egendomen', 'Loans secured on that property'), 1000000),
    { id: 'dod', label: T(l, 'Tar samboskapet slut genom dödsfall?', 'Does the cohabitation end by death?'), def: 0, options: JN(l) },
    { id: 'avtal', label: T(l, 'Har ni samboavtal som undantar egendomen?', 'Do you have an agreement excluding this property?'), def: 0, options: JN(l) },
  ],
  run: (v) => {
    const r = samboDelning(v.bo, v.skuld, v.dod === 1, BUILD_TODAY);
    if (v.avtal === 1) return { head: [T(l, 'Delas mellan er', 'Shared between you'), kr(0, l)], rows: [[T(l, 'Var och en behåller', 'Each keeps'), T(l, 'det hen själv äger', 'what they own')]], note: T(l, 'Med samboavtal görs ingen bodelning av det som avtalet undantar. Den som äger bostaden behåller den.', 'With an agreement there is no division of what it excludes. Whoever owns the home keeps it.'), sources: T(l, 'Sambolagen 9 §.', 'Cohabitees Act s. 9.') };
    return {
      head: [v.dod === 1 ? T(l, 'Efterlevande sambo får minst', 'The surviving cohabitant gets at least') : T(l, 'Var och en får', 'Each gets'), kr(v.dod === 1 ? r.efterlevande : r.netto / 2, l)],
      rows: [[T(l, 'Samboegendom efter skulder', 'Cohabitation property after debts'), kr(r.netto, l)], ...(v.dod === 1 ? [[T(l, 'Lagens minimum (2 prisbasbelopp)', 'Statutory minimum (2 price base amounts)'), kr(r.minimum, l)] as [string, string]] : [])],
      note: T(l, 'Bara bostad och bohag som köpts för att användas gemensamt delas. Bil, sparande, fritidshus och det ni ägde innan delas inte. Bodelning måste begäras inom ett år.', 'Only a home and household goods bought for joint use are shared. Cars, savings, holiday homes and what you owned before are not. A division must be requested within one year.'),
      sources: T(l, 'Sambolagen 3, 4, 8 och 18 §§.', 'Cohabitees Act ss. 3, 4, 8 and 18.'),
    };
  },
});
