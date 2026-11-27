import { perinto } from '../engine/fi';
import P from '../../data/pays-fi.json';
import { T, EX, money, exemple, amt, N4 } from './_kit';
import type { MiniSpec } from '../mini-types';
const eur = money('fi');
export default (l: string): MiniSpec => ({
  title: T(l, 'Lakiosa ja vapaa osa', 'Reserved share and free part'),
  cta: '', exemple: () => exemple(l),
  // Perintökaari 10:1 (reports/sources-brut/fi/finlex-1965-40.txt).
  ensuite: { texte: T(l, 'Kirjoita testamentti ja allekirjoita se kahden todistajan ollessa yhtaikaa läsnä; he todistavat sen nimikirjoituksillaan. Heidän on tiedettävä, että asiakirja on testamentti, mutta sisältöä ei tarvitse kertoa heille.', 'Write the will and sign it with two witnesses present together; they then sign it as witnesses. They must know the document is a will, but you need not tell them what it says.'), lien: [T(l, 'Perintökaari 10 luku (finlex.fi) →', 'Code of Inheritance ch. 10 (finlex.fi, in Finnish) →'), P.sources.perintokaari.url] },
  inputs: [
    amt('fi', 'jaamisto', T(l, 'Jäämistösi', 'Your estate'), EX.fi.estate, { remember: 'nec-fi-jaamisto' }),
    { id: 'lapset', label: T(l, 'Lasten lukumäärä', 'Number of children'), def: EX.fi.children, options: N4(l) },
  ],
  run: (v) => {
    const r = perinto({ jaamisto: v.jaamisto, puoliso: false, lapset: v.lapset });
    return {
      head: [T(l, 'Voit määrätä testamentilla vapaasti', 'Free to leave by will'), eur(r.vapaa, l)],
      rows: v.lapset ? [[T(l, 'Lakiosa lasta kohden', 'Reserved share per child'), eur(r.lakiosa, l)], [T(l, 'Lakiosat yhteensä', 'Reserved shares in total'), eur(r.lakiosa * v.lapset, l)]] : [],
      note: v.lapset ? T(l, `Lapsen on ilmoitettava lakiosavaatimuksensa testamentin saajalle ${P.perinto.lakiosaVaatimusKk} kuukauden kuluessa siitä, kun testamentti on annettu hänelle tiedoksi. Laskelmassa ei ole otettu huomioon ennakkoperintöjä eikä lahjoja.`, `A child must notify the beneficiary of the claim for the reserved share within ${P.perinto.lakiosaVaatimusKk} months of being served with the will. The figures ignore advancements and lifetime gifts.`) : T(l, 'Kun rintaperillisiä ei ole, lakiosaakaan ei ole: voit määrätä testamentilla koko omaisuudestasi.', 'With no descendants there is no reserved share: you may leave everything.'),
      sources: T(l, 'Perintökaari 7:1, 7:3, 7:5 ja 10:1.', 'Code of Inheritance ch. 7 ss. 1, 3 and 5, ch. 10 s. 1.'),
    };
  },
});
