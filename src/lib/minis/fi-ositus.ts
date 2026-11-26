import { ositus } from '../engine/fi';
import { T, EX, money, exemple, amt, JN } from './_kit';
import type { MiniSpec } from '../mini-types';
const eur = money('fi');
export default (l: string): MiniSpec => ({
  title: T(l, 'Ositus: paljonko tasinkoa?', 'Property division: how much equalisation?'),
  cta: '', exemple: () => exemple(l, T(l, ', tässä puolisot osittavat omaisuutensa', ', here the spouses divide their property')),
  inputs: [
    amt('fi', 'a', T(l, 'Sinun omaisuutesi', 'Your property'), EX.fi.estate + EX.fi.spouseOwn),
    amt('fi', 'va', T(l, 'Sinun velkasi', 'Your debts'), 0),
    amt('fi', 'b', T(l, 'Puolisosi omaisuus', 'Your spouse’s property'), EX.fi.spouseOwn),
    amt('fi', 'vb', T(l, 'Puolisosi velat', 'Your spouse’s debts'), 0),
    { id: 'kuolema', label: T(l, 'Tehdäänkö ositus puolison kuoleman jälkeen?', 'Is the division made after a spouse’s death?'), def: 0, options: JN(l), avance: true },
  ],
  run: (v) => {
    const r = ositus({ omaisuus: v.a, velat: v.va, vapaa: 0 }, { omaisuus: v.b, velat: v.vb, vapaa: 0 });
    const sinaMaksat = r.tasinkoAlleB >= 0;
    return {
      head: [sinaMaksat ? T(l, 'Maksat tasinkoa', 'You pay equalisation of') : T(l, 'Saat tasinkoa', 'You receive equalisation of'), eur(Math.abs(r.tasinkoAlleB), l)],
      rows: [[T(l, 'Kummankin osuus', 'Each spouse’s share'), eur(r.puolet, l)], [T(l, 'Sinun säästösi', 'Your net property'), eur(r.saastoA, l)], [T(l, 'Puolisosi säästö', 'Your spouse’s net property'), eur(r.saastoB, l)]],
      note: v.kuolema === 1 ? T(l, 'Eloonjäänyt puoliso ei ole velvollinen luovuttamaan omaisuuttaan ensiksi kuolleen puolison perillisille: lesken ei tarvitse maksaa tasinkoa.', 'The surviving spouse is not obliged to hand over property to the heirs of the spouse who died first: a widow or widower need not pay equalisation.') : T(l, 'Avioehdolla, lahjakirjan tai testamentin määräyksellä avio-oikeudesta vapaa omaisuus jätetään pois. Kohtuutonta lopputulosta voidaan sovitella.', 'Property excluded from the marital right by a prenup, a deed of gift or a will is left out. An unreasonable result can be adjusted.'),
      sources: T(l, 'Avioliittolaki 35, 99, 103 ja 103 b §.', 'Marriage Act ss. 35, 99, 103 and 103 b.'),
    };
  },
});
