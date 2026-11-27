import { ositus } from '../engine/fi';
import P from '../../data/pays-fi.json';
import { T, EX, money, amt, JN } from './_kit';
import type { MiniSpec } from '../mini-types';
const eur = money('fi');
// Divorce : tuomioistuimet.fi (reports/sources-brut/fi/tuomioistuimet-avioero.txt, « pesänjakajan määräämisestä osituksen toimittamiseksi »).
const ero = (l: string) => ({ texte: T(l, 'Sopikaa osituksesta keskenänne. Jos ette pääse sopuun, käräjäoikeudelta voi vaatia pesänjakajan määräämistä toimittamaan osituksen, myös avioerohakemuksen yhteydessä.', 'Agree on the division between yourselves. If you cannot, you may ask the district court to appoint an estate distributor (pesänjakaja) to carry it out, also together with the divorce application.'), lien: [T(l, 'Avioero ja ositus (tuomioistuimet.fi) →', 'Divorce and division (tuomioistuimet.fi, in Finnish) →'), P.sources.avioeroTuomioistuimet.url] as [string, string] });
// Après un décès : suomi.fi « Omaisuuden ositus ja erottelu puolison kuoltua », vero.fi « Perinnönjako » (reports/sources-brut/fi/).
const kuolema = (l: string) => ({ texte: T(l, 'Ositus tehdään ennen perinnönjakoa, ja siitä tehdään ositussopimus; sen voi sisällyttää perinnönjakokirjaan.', 'The division is made before the estate is distributed, in a division agreement, which may be included in the deed of distribution.'), lien: [T(l, 'Perinnönjako (vero.fi) →', 'Distributing the estate (vero.fi, in Finnish) →'), P.sources.veroPerinnonjako.url] as [string, string] });
export default (l: string): MiniSpec => ({
  title: T(l, 'Ositus: paljonko tasinkoa?', 'Property division: how much equalisation?'),
  cta: '', exemple: (v) => T(l, `Esimerkki: avioero; sinun omaisuutesi ${eur(v.a, l)}, puolisosi ${eur(v.b, l)}, ei velkoja`, `Example: a divorce; your property ${eur(v.a, l)}, your spouse’s ${eur(v.b, l)}, no debts`),
  ensuite: ero(l),
  inputs: [
    amt('fi', 'a', T(l, 'Sinun omaisuutesi', 'Your property'), EX.fi.estate + EX.fi.spouseOwn),
    amt('fi', 'va', T(l, 'Sinun velkasi', 'Your debts'), 0),
    amt('fi', 'b', T(l, 'Puolisosi omaisuus', 'Your spouse’s property'), EX.fi.spouseOwn),
    amt('fi', 'vb', T(l, 'Puolisosi velat', 'Your spouse’s debts'), 0),
    { id: 'kuolema', label: T(l, 'Toimitetaanko ositus puolison kuoleman jälkeen?', 'Is the division made after a spouse’s death?'), def: 0, options: JN(l), avance: true, decisif: true },
  ],
  run: (v) => {
    const r = ositus({ omaisuus: v.a, velat: v.va, vapaa: 0 }, { omaisuus: v.b, velat: v.vb, vapaa: 0 });
    const sinaMaksat = r.tasinkoAlleB >= 0;
    return {
      head: [sinaMaksat ? T(l, 'Maksat tasinkoa', 'You pay equalisation of') : T(l, 'Saat tasinkoa', 'You receive equalisation of'), eur(Math.abs(r.tasinkoAlleB), l)],
      rows: [[T(l, 'Kummankin osuus', 'Each spouse’s share'), eur(r.puolet, l)], [T(l, 'Sinun säästösi', 'Your net property'), eur(r.saastoA, l)], [T(l, 'Puolisosi säästö', 'Your spouse’s net property'), eur(r.saastoB, l)]],
      note: v.kuolema === 1 ? T(l, 'Osituksessa, joka toimitetaan puolison kuoleman jälkeen, eloonjäänyt puoliso ei ole velvollinen luovuttamaan omaisuuttaan ensiksi kuolleen puolison perillisille: lesken ei tarvitse maksaa tasinkoa. Ositus ei ole perintöä; perintö jaetaan vasta sen jälkeen.', 'In a division carried out after a spouse’s death, the surviving spouse is not obliged to hand over property to the heirs of the spouse who died first: a widow or widower need not pay equalisation. The division is not inheritance; the estate is distributed only afterwards.') : T(l, 'Jätä pois omaisuus, johon toisella ei ole avio-oikeutta avioehtosopimuksen taikka lahjakirjan tai testamentin määräyksen vuoksi. Ositusta voidaan sovitella, jos se muutoin johtaisi kohtuuttomaan lopputulokseen.', 'Leave out property in which the other has no marital right because of a prenup or a term in a deed of gift or a will. The division may be adjusted if it would otherwise lead to an unreasonable result.'),
      ensuite: v.kuolema === 1 ? kuolema(l) : ero(l),
      sources: T(l, 'Avioliittolaki 35, 99, 103 ja 103 b §.', 'Marriage Act ss. 35, 99, 103 and 103 b.'),
    };
  },
});
