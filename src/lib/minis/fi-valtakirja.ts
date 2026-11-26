import { T, exemple } from './_kit';
import type { MiniSpec } from '../mini-types';
export default (l: string): MiniSpec => ({
  title: T(l, 'Ketkä allekirjoittavat kuolinpesän valtakirjan?', 'Who signs the estate’s power of attorney?'),
  cta: '', exemple: () => exemple(l, T(l, ', osakkaita on kolme', ', there are three parties')),
  inputs: [
    { id: 'n', label: T(l, 'Kuolinpesän osakkaiden lukumäärä', 'Number of parties to the estate'), def: 3, max: 30 },
    { id: 'val', label: T(l, 'Valtuutettu on', 'The attorney is'), def: 0, choisir: T(l, 'Valtuutettu on', 'The attorney is'), options: [{ value: '1', label: T(l, 'Yksi osakkaista', 'One of the parties') }, { value: '2', label: T(l, 'Ulkopuolinen', 'An outsider') }] },
    { id: 'asia', label: T(l, 'Mitä varten?', 'For what?'), def: 0, choisir: T(l, 'Mitä varten?', 'For what?'), options: [{ value: '1', label: T(l, 'Pankkiasiat ja laskut', 'Banking and bills') }, { value: '2', label: T(l, 'Kiinteistön myynti', 'Selling real property') }, { value: '3', label: T(l, 'Veroasiat', 'Tax matters') }] },
  ],
  run: (v) => {
    if (!(v.val >= 1 && v.asia >= 1)) return { head: ['', ''], rows: [], vide: true };
    const n = Math.max(1, Math.round(v.n) || 1);
    // Verohallinto : « Kaikkien osakkaiden täytyy allekirjoittaa valtakirja » (formulaire papier), même si l'un d'eux est le mandataire.
    const allek = v.val === 1 && v.asia !== 3 ? Math.max(0, n - 1) : n;
    const kuka = allek === 0 ? T(l, 'ei kukaan: ainoa osakas toimii itse', 'no one: a sole party acts in person') : T(l, allek === 1 ? '1 osakas' : `${allek} osakasta`, allek === 1 ? '1 party' : `${allek} parties`);
    const ohje: [string, string] = v.asia === 1
      ? [T(l, 'Pankki', 'The bank'), T(l, 'valtakirjapohjan saa pankilta; käytännöt vaihtelevat pankeittain', 'the bank supplies its own form; practice differs from bank to bank')]
      : v.asia === 2
        ? [T(l, 'Laki vaatii', 'The law requires'), T(l, 'kirjallisen valtakirjan, jonka myyjät allekirjoittavat ja josta käyvät ilmi asiamies ja myytävä kiinteistö', 'a written power signed by the sellers that names the agent and the property to be sold')]
        : [T(l, 'Verohallinto', 'The Tax Administration'), T(l, 'valtuutus annetaan Verohallinnon paperilomakkeella, jonka kaikki osakkaat allekirjoittavat', 'the authority is given on the Tax Administration’s paper form, signed by all the parties')];
    return {
      head: [T(l, 'Valtakirjan allekirjoittaa', 'The power must be signed by'), kuka],
      rows: [ohje, [T(l, 'Osakkaat osoitetaan', 'Who the parties are is shown by'), T(l, 'perukirjalla; ennen perunkirjoitusta sukuselvityksellä', 'the inventory deed; before the inventory, a family record (sukuselvitys)')]],
      note: T(l, 'Laskuri kertoo, kenen allekirjoitus lain mukaan tarvitaan. Se ei laadi valtakirjaa eikä takaa, että pankki tai muu vastaanottaja hyväksyy sen: kysy vastaanottajalta etukäteen, millaisen valtakirjan se vaatii. Leski on osakas, kunnes ositus on toimitettu.', 'The tool says whose signature the law requires. It does not draw up the document and cannot guarantee that a bank or other recipient will accept it: ask the recipient in advance what it requires. The surviving spouse is a party until the property division has been carried out.'),
      sources: T(l, 'Perintökaari 18:1–2; maakaari 2:3; vero.fi (valtakirja kuolinpesän veroasioiden hoitoon); suomi.fi (käytännön asiat kuolemantapauksessa).', 'Code of Inheritance ch. 18 ss. 1–2; Code of Real Estate ch. 2 s. 3; vero.fi (power of attorney for an estate’s tax matters); suomi.fi (practical matters after a death).'),
    };
  },
});
