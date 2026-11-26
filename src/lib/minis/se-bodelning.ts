import { bodelning } from '../engine/se';
import { T, EX, money, exemple, amt } from './_kit';
import type { MiniSpec } from '../mini-types';
const kr = money('se');
export default (l: string): MiniSpec => ({
  title: T(l, 'Bodelning: vad får var och en?', 'Property division: what does each spouse get?'),
  cta: '', exemple: () => exemple(l, T(l, ', här delar makarna giftorättsgodset', ', here the spouses divide their marital property')),
  inputs: [
    amt('se', 'ga', T(l, 'Ditt giftorättsgods', 'Your marital property'), EX.se.estate + EX.se.spouseOwn),
    amt('se', 'sa', T(l, 'Dina skulder', 'Your debts'), 0),
    amt('se', 'gb', T(l, 'Din makes giftorättsgods', 'Your spouse’s marital property'), EX.se.spouseOwn),
    amt('se', 'sb', T(l, 'Din makes skulder', 'Your spouse’s debts'), 0),
  ],
  run: (v) => {
    const r = bodelning({ gods: v.ga, skulder: v.sa }, { gods: v.gb, skulder: v.sb });
    const till = r.aBetalarB >= 0;
    return {
      head: [T(l, 'Var och en får', 'Each spouse receives'), kr(r.lott, l)],
      rows: [[till ? T(l, 'Du lämnar till din make', 'You hand over to your spouse') : T(l, 'Din make lämnar till dig', 'Your spouse hands over to you'), kr(Math.abs(r.aBetalarB), l)], [T(l, 'Ditt netto före delning', 'Your net before division'), kr(r.andelA, l)], [T(l, 'Din makes netto före delning', 'Your spouse’s net before division'), kr(r.andelB, l)]],
      note: T(l, 'Enskild egendom, personliga saker och de flesta pensionsrätter räknas inte med. En make med större skulder än tillgångar räknas som noll, inte som minus.', 'Separate property, personal belongings and most pension rights are left out. A spouse with more debts than assets counts as zero, not as a negative.'),
      sources: T(l, 'Äktenskapsbalken 10 kap. 1–3 §§, 11 kap. 1–3 §§.', 'Marriage Code ch. 10 ss. 1–3, ch. 11 ss. 1–3.'),
    };
  },
});
