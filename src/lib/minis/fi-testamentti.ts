import { perinto } from '../engine/fi';
import { T, EX, money, exemple, amt, N4 } from './_kit';
import type { MiniSpec } from '../mini-types';
const eur = money('fi');
export default (l: string): MiniSpec => ({
  title: T(l, 'Lakiosa ja vapaa osa', 'Reserved share and free part'),
  cta: '', exemple: () => exemple(l),
  inputs: [
    amt('fi', 'jaamisto', T(l, 'Jäämistösi', 'Your estate'), EX.fi.estate, { remember: 'nec-fi-jaamisto' }),
    { id: 'lapset', label: T(l, 'Lasten lukumäärä', 'Number of children'), def: EX.fi.children, options: N4(l) },
  ],
  run: (v) => {
    const r = perinto({ jaamisto: v.jaamisto, puoliso: false, lapset: v.lapset });
    return {
      head: [T(l, 'Voit testamentata vapaasti', 'Free to leave by will'), eur(r.vapaa, l)],
      rows: v.lapset ? [[T(l, 'Lakiosa lasta kohden', 'Reserved share per child'), eur(r.lakiosa, l)], [T(l, 'Lakiosat yhteensä', 'Reserved shares in total'), eur(r.lakiosa * v.lapset, l)]] : [],
      note: v.lapset ? T(l, 'Lapsen on vaadittava lakiosaansa testamentin saajalta kuuden kuukauden kuluessa siitä, kun testamentti on annettu hänelle tiedoksi.', 'A child must claim the reserved share from the beneficiary within six months of being served with the will.') : T(l, 'Ilman rintaperillisiä lakiosaa ei ole: voit testamentata kaiken.', 'With no descendants there is no reserved share: you may leave everything.'),
      sources: T(l, 'Perintökaari 7:1, 7:5 ja 10:1.', 'Code of Inheritance ch. 7 ss. 1 and 5, ch. 10 s. 1.'),
    };
  },
});
