import P from '../../data/pays-fi.json';
import { T } from './_kit';
import type { MiniSpec } from '../mini-types';
export default (l: string): MiniSpec => ({
  title: T(l, 'Ketkä allekirjoittavat kuolinpesän valtakirjan?', 'Who signs the estate’s power of attorney?'),
  cta: '', exemple: T(l, 'Esimerkki: kuolinpesässä on kolme osakasta', 'Example: the estate has three parties'),
  // suomi.fi « Kuolinpesän omaisuuden hoitaminen » (reports/sources-brut/fi/suomifi-kuolinpesan-omaisuuden-hoitaminen.txt).
  ensuite: { texte: T(l, 'Asioiden hoito on helpompaa, kun osakkaat valtuuttavat jonkun osakkaista tai muun asianhoitajan hoitamaan kuolinpesän asioita.', 'Things are easier when the parties authorise one of them, or another agent, to handle the estate’s affairs.'), lien: [T(l, 'Kuolinpesän omaisuus (suomi.fi) →', 'Managing the estate (suomi.fi, in Finnish) →'), P.sources.suomifiKuolinpesa.url] },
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
      ensuite: v.asia === 3
        // vero.fi « Valtakirja kuolinpesän veroasioiden hoitoon » ; lomake 3630 : vero-perunkirjoitus_ja_perukirj.txt.
        ? { texte: T(l, 'Täyttäkää Verohallinnon valtakirjalomake 3630 paperilla; kaikkien osakkaiden täytyy allekirjoittaa se. Valtakirja on suositeltavaa tehdä jo perunkirjoitustilaisuudessa.', 'Fill in the Tax Administration’s paper form 3630; every party must sign it. It is best done at the inventory meeting.'), lien: [T(l, 'Valtakirja veroasioihin (vero.fi) →', 'Power for tax matters (vero.fi, in Finnish) →'), P.sources.veroValtakirja.url] as [string, string] }
        : v.asia === 2
          // suomi.fi « Kuolinpesän omaisuuden hoitaminen » (selvennyslainhuuto).
          ? { texte: T(l, 'Hakekaa perunkirjoituksen jälkeen Maanmittauslaitokselta kuolinpesälle selvennyslainhuuto: siitä näkyvät kaikki osakkaat, eikä ostajalle tarvitse antaa perukirjaa. Myyntiin ennen perinnönjakoa tarvitaan kaikkien osakkaiden allekirjoitus tai valtakirja.', 'After the inventory, apply to the National Land Survey for a clarifying title registration (selvennyslainhuuto): it shows all the parties, so the buyer needs no inventory deed. A sale before distribution needs every party’s signature or power of attorney.'), lien: [T(l, 'Kuolinpesän omaisuus (suomi.fi) →', 'Managing the estate (suomi.fi, in Finnish) →'), P.sources.suomifiKuolinpesa.url] as [string, string] }
          // suomi.fi « Käytännön asiat kuolemantapauksessa » : « Pankki ei lopeta vainajan tilejä, vaan ne ovat jatkossa kuolinpesän tilejä. »
          : { texte: T(l, 'Kysykää pankilta etukäteen, millaisen valtakirjan se vaatii. Pankki ei lopeta vainajan tilejä: niistä tulee kuolinpesän tilejä.', 'Ask the bank in advance what kind of power it requires. The bank does not close the deceased’s accounts: they become the estate’s accounts.'), lien: [T(l, 'Käytännön asiat (suomi.fi) →', 'Practical matters (suomi.fi, in Finnish) →'), P.sources.suomifiKaytannonAsiat.url] as [string, string] },
      note: T(l, 'Laskuri kertoo, kenen allekirjoitus lain mukaan tarvitaan. Se ei laadi valtakirjaa eikä takaa, että pankki tai muu vastaanottaja hyväksyy sen: kysy vastaanottajalta etukäteen, millaisen valtakirjan se vaatii. Leski on osakas, kunnes ositus on toimitettu.', 'The tool says whose signature the law requires. It does not draw up the document and cannot guarantee that a bank or other recipient will accept it: ask the recipient in advance what it requires. The surviving spouse is a party until the property division has been carried out.'),
      sources: T(l, 'Perintökaari 18:1–2; maakaari 2:3; vero.fi (valtakirja kuolinpesän veroasioiden hoitoon); suomi.fi (käytännön asiat kuolemantapauksessa).', 'Code of Inheritance ch. 18 ss. 1–2; Code of Real Estate ch. 2 s. 3; vero.fi (power of attorney for an estate’s tax matters); suomi.fi (practical matters after a death).'),
    };
  },
});
