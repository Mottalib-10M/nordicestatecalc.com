import { ositus, avioehtoMaksu } from '../engine/fi';
import P from '../../data/pays-fi.json';
import { T, EX, money, exemple, amt, valable } from './_kit';
import { BUILD_TODAY } from '../today';
import type { MiniSpec } from '../mini-types';
const eur = money('fi');
export default (l: string): MiniSpec => ({
  title: T(l, 'Ositus avioehdolla ja ilman', 'The division with and without a prenup'),
  cta: '', exemple: () => exemple(l, T(l, ', tässä verrataan eroa avioehdolla ja ilman', ', here a divorce is compared with and without a prenup')),
  inputs: [
    amt('fi', 'a', T(l, 'Omaisuutesi velkojen jälkeen', 'Your assets after debts'), EX.fi.estate + EX.fi.spouseOwn),
    amt('fi', 'va', T(l, 'josta avioehdolla suljettu avio-oikeuden ulkopuolelle', 'of which excluded by the prenup'), EX.fi.spouseOwn),
    amt('fi', 'b', T(l, 'Puolisosi omaisuus velkojen jälkeen', 'Your spouse’s assets after debts'), EX.fi.spouseOwn),
    amt('fi', 'vb', T(l, 'josta avioehdolla suljettu avio-oikeuden ulkopuolelle', 'of which excluded by the prenup'), 0, { avance: true }),
  ],
  run: (v) => {
    const med = ositus({ omaisuus: v.a, velat: 0, vapaa: Math.min(v.va, v.a) }, { omaisuus: v.b, velat: 0, vapaa: Math.min(v.vb, v.b) });
    const ilman = ositus({ omaisuus: v.a, velat: 0, vapaa: 0 }, { omaisuus: v.b, velat: 0, vapaa: 0 });
    return {
      head: [T(l, 'Sinulle jää avioehdolla', 'You keep with the prenup'), eur(med.a, l)],
      rows: [[T(l, 'Sinulle jää ilman avioehtoa', 'You keep without a prenup'), eur(ilman.a, l)], [T(l, 'Puolisosi saa avioehdolla', 'Your spouse gets with the prenup'), eur(med.b, l)], [T(l, 'Puolisosi saa ilman avioehtoa', 'Your spouse gets without a prenup'), eur(ilman.b, l)], [T(l, 'Rekisteröinti (Digi- ja väestötietovirasto)', 'Registration (Digital and Population Data Services Agency)'), `${eur(avioehtoMaksu(BUILD_TODAY), l)}. ${valable(l, P.avioehto.rekisterointi)}`]],
      note: T(l, 'Avioehtosopimus tulee voimaan vasta, kun se on rekisteröity Digi- ja väestötietovirastossa. Laskelma olettaa, ettei kummallakaan ole velkaa.', 'The agreement takes effect only once it has been registered by the Digital and Population Data Services Agency. The figures assume that neither spouse has debts.'),
      sources: T(l, 'Avioliittolaki 35, 41–44 ja 66 §; Digi- ja väestötietovirasto (maksu).', 'Marriage Act ss. 35, 41–44 and 66; Digital and Population Data Services Agency (fee).'),
    };
  },
});
