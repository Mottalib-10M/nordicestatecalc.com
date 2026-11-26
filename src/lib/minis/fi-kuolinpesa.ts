import { T, exemple, JN, N4 } from './_kit';
import type { MiniSpec } from '../mini-types';
export default (l: string): MiniSpec => ({
  title: T(l, 'Ketkä ovat kuolinpesän osakkaita?', 'Who are the parties to the estate?'),
  cta: '', exemple: () => exemple(l),
  inputs: [
    { id: 'puoliso', label: T(l, 'Jäikö vainajalta aviopuoliso?', 'Did the deceased leave a spouse?'), def: 1, options: JN(l) },
    { id: 'ositus', label: T(l, 'Onko ositus jo tehty, tai onko avio-oikeus suljettu pois avioehdolla?', 'Has the property division been made, or is the marital right excluded by a prenup?'), def: 0, options: JN(l), showIf: (v) => v.puoliso === 1 },
    { id: 'lapset', label: T(l, 'Lasten lukumäärä', 'Number of children'), def: 2, options: N4(l) },
    { id: 'test', label: T(l, 'Onko yleistestamentin saajaa?', 'Is there a residuary beneficiary under a will?'), def: 0, options: JN(l) },
  ],
  run: (v) => {
    const leski = v.puoliso === 1 && (v.ositus !== 1 || v.lapset === 0);
    const n = (leski ? 1 : 0) + v.lapset + (v.test ? 1 : 0);
    const rows: Array<[string, string]> = [];
    if (v.puoliso === 1) rows.push([T(l, 'Leski', 'The widow or widower'), leski ? (v.lapset === 0 ? T(l, 'osakas perillisenä', 'a party as heir') : T(l, 'osakas ositukseen asti', 'a party until the division')) : T(l, 'ei osakas', 'not a party')]);
    rows.push([T(l, 'Lapset', 'Children'), v.lapset ? T(l, `${v.lapset} osakasta`, `${v.lapset} parties`) : T(l, 'ei lapsia', 'none')]);
    if (v.test) rows.push([T(l, 'Yleistestamentin saaja', 'Residuary beneficiary'), T(l, 'osakas', 'a party')]);
    return {
      head: [T(l, 'Osakkaita, joiden on toimittava yhdessä', 'Parties who must act together'), n ? String(n) : T(l, 'sukulaiset', 'the relatives')],
      rows,
      note: T(l, 'Osakkaat hallitsevat pesän omaisuutta yhdessä: myyntiin tai tilin lopettamiseen tarvitaan kaikkien suostumus tai valtakirja. Kiireellisen toimen saa tehdä, vaikka yhden suostumusta ei saada.', 'The parties administer the estate together: a sale or closing an account needs everyone’s consent or a power of attorney. An urgent measure may be taken even if one consent cannot be obtained.'),
      sources: T(l, 'Perintökaari 18:1–2 ja 19:1.', 'Code of Inheritance ch. 18 ss. 1–2, ch. 19 s. 1.'),
    };
  },
});
