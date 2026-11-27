import P from '../../data/pays-fi.json';
import { T, exemple, JN, N4, ouiNon } from './_kit';
import type { MiniSpec } from '../mini-types';
export default (l: string): MiniSpec => ({
  title: T(l, 'Ketkä ovat kuolinpesän osakkaita?', 'Who are the parties to the estate?'),
  cta: '', exemple: () => exemple(l),
  // suomi.fi « Kuolinpesän omaisuuden hoitaminen » ; vero.fi « Perintö » (3 kk) (reports/sources-brut/fi/).
  ensuite: { texte: T(l, 'Perunkirjoitus on pidettävä 3 kuukauden kuluessa kuolemasta. Asioiden hoito on helpompaa, kun osakkaat valtuuttavat jonkun osakkaista tai muun asianhoitajan hoitamaan kuolinpesän asioita.', 'The estate inventory must be held within 3 months of the death. Things are easier when the parties authorise one of them, or another agent, to handle the estate’s affairs.'), lien: [T(l, 'Kuolinpesän omaisuus (suomi.fi) →', 'Managing the estate (suomi.fi, in Finnish) →'), P.sources.suomifiKuolinpesa.url] },
  inputs: [
    { id: 'puoliso', label: T(l, 'Jäikö vainajalta aviopuoliso?', 'Did the deceased leave a spouse?'), def: 1, options: JN(l) },
    ouiNon(l, 'ositus', T(l, 'Onko ositus jo toimitettu, tai onko avio-oikeus suljettu pois avioehdolla?', 'Has the property division been carried out, or is the marital right excluded by a prenup?'), { showIf: (v) => v.puoliso === 1 }),
    { id: 'lapset', label: T(l, 'Lasten lukumäärä', 'Number of children'), def: 2, options: N4(l) },
    { id: 'test', label: T(l, 'Onko yleistestamentin saajaa (saa koko jäämistön tai osuuden siitä)?', 'Is there a residuary beneficiary under a will (takes the whole estate or a share of it)?'), def: 0, options: JN(l), avance: true, decisif: true },
  ],
  run: (v) => {
    if (v.puoliso === 1 && v.ositus !== 1 && v.ositus !== 2) return { head: ['', ''], rows: [], vide: true };
    // PK 18:1 : le conjoint est osakas jusqu'à l'ositus ; après (ou sans avio-oikeus), seulement s'il est héritier.
    const leski = v.puoliso === 1 && (v.ositus === 2 || v.lapset === 0);
    const n = (leski ? 1 : 0) + v.lapset + (v.test === 1 ? 1 : 0);
    const rows: Array<[string, string]> = [];
    if (v.puoliso === 1) rows.push([T(l, 'Leski', 'The widow or widower'), leski ? (v.lapset === 0 ? T(l, 'osakas perillisenä', 'a party as heir') : T(l, 'osakas, kunnes ositus on toimitettu', 'a party until the division has been carried out')) : T(l, 'ei osakas; kutsutaan silti perunkirjoitukseen', 'not a party; still notified of the inventory')]);
    rows.push([T(l, 'Lapset', 'Children'), v.lapset ? T(l, v.lapset === 1 ? '1 osakas' : `${v.lapset} osakasta`, v.lapset === 1 ? '1 party' : `${v.lapset} parties`) : T(l, 'ei lapsia', 'none')]);
    if (v.test === 1) rows.push([T(l, 'Yleistestamentin saaja', 'Residuary beneficiary'), T(l, 'osakas', 'a party')]);
    return {
      reponse: n > 1 ? T(l, `${n} osakasta, jotka toimivat yhdessä`, `${n} parties, who act together`) : n === 1 ? T(l, '1 osakas', '1 party') : T(l, 'Vainajan vanhemmat tai sisarukset', 'The deceased’s parents or siblings'),
      head: [T(l, 'Osakkaita, joiden on toimittava yhdessä', 'Parties who must act together'), n ? String(n) : T(l, 'vainajan sukulaiset', 'the deceased’s relatives')],
      rows,
      note: (n ? '' : T(l, 'Kun puolisoa, lapsia tai yleistestamentin saajaa ei ole, osakkaita ovat vanhemmat tai heidän sijastaan sisarukset. ', 'With no spouse, children or residuary beneficiary, the parties are the parents or, in their place, the siblings. ')) + T(l, 'Osakkaat hallitsevat pesän omaisuutta yhteisesti: omaisuuden myyntiin tai tilin lopettamiseen tarvitaan kaikkien suostumus tai valtakirja. Toimenpide, joka ei siedä viivytystä, voidaan tehdä, vaikka kaikkien suostumusta ei saada.', 'The parties administer the estate jointly: selling property or closing an account needs everyone’s consent or a power of attorney. A measure that cannot wait may be taken even if not everyone’s consent can be obtained.'),
      sources: T(l, 'Perintökaari 2:2, 18:1–2 ja 20:2; suomi.fi (kuolinpesän omaisuuden hoitaminen).', 'Code of Inheritance ch. 2 s. 2, ch. 18 ss. 1–2, ch. 20 s. 2; suomi.fi (managing the estate’s property).'),
    };
  },
});
