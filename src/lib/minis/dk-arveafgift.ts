import { boafgift } from '../engine/dk';
import P from '../../data/pays-dk.json';
import { T, EX, money, pct, exemple, amt, N4 } from './_kit';
import { BUILD_TODAY } from '../today';
import type { MiniSpec } from '../mini-types';
const kr = money('dk');
export default (l: string): MiniSpec => ({
  title: T(l, 'Boafgift: hvad skal børnene betale?', 'Estate duty: what do the children pay?'),
  cta: '', exemple: () => exemple(l, T(l, ', børnene arver halvdelen', ', the children inherit half')),
  inputs: [
    amt('dk', 'arv', T(l, 'Arv til børn og andre nære (ikke ægtefællen)', 'Inheritance to children and other close relatives (not the spouse)'), EX.dk.estate / 2, { remember: 'nec-dk-arv' }),
    { id: 'boern', label: T(l, 'Antal arvinger der deler', 'Number of heirs sharing'), def: EX.dk.children, options: N4(l).slice(1) },
    { id: 'aar', label: T(l, 'Dødsår', 'Year of death'), def: 2026, options: [{ value: '2026', label: '2026' }, { value: '2027', label: '2027' }] },
  ],
  run: (v) => {
    const r = boafgift(v.arv, `${v.aar}-06-01`);
    const n = Math.max(1, v.boern);
    return {
      head: [T(l, 'Boafgift i alt', 'Estate duty in total'), kr(r.afgift, l)],
      rows: [[T(l, 'Bundfradrag for hele boet', 'Allowance for the whole estate'), kr(r.bund, l)], [T(l, 'Afgiftspligtigt beløb', 'Taxable amount'), kr(r.grundlag, l)], [T(l, 'Hver arving får efter afgift', 'Each heir receives after duty'), kr((v.arv - r.afgift) / n, l)]],
      note: T(l, `Ægtefællens arv er afgiftsfri. Arv til andre end nære slægtninge belægges desuden med en tillægsboafgift på ${pct(P.boafgift.tillaeg, l, 0)}, som ikke er regnet med her.`, `A spouse’s inheritance is free of duty. Inheritance going to people other than close relatives also bears an additional duty of ${pct(P.boafgift.tillaeg, l, 0)}, not included here.`),
      sources: T(l, 'Boafgiftsloven §§ 1, 3 og 6; Skatteministeriet, satser 2026 og 2027.', 'Estate Duty Act ss. 1, 3 and 6; Ministry of Taxation, rates for 2026 and 2027.'),
    };
  },
});
