import { T, exemple } from './_kit';
import type { MiniSpec } from '../mini-types';
export default (l: string): MiniSpec => ({
  title: T(l, 'Mitä kuolinpesän valtakirjaan tarvitaan?', 'What does the estate’s power of attorney need?'),
  cta: '', exemple: () => exemple(l, T(l, ', osakkaita on kolme', ', there are three parties')),
  inputs: [
    { id: 'n', label: T(l, 'Kuolinpesän osakkaiden lukumäärä', 'Number of parties to the estate'), def: 3, max: 30 },
    { id: 'val', label: T(l, 'Valtuutettu on', 'The attorney is'), def: 1, options: [{ value: '1', label: T(l, 'Yksi osakkaista', 'One of the parties') }, { value: '2', label: T(l, 'Ulkopuolinen', 'An outsider') }] },
    { id: 'asia', label: T(l, 'Mitä varten?', 'For what?'), def: 1, options: [{ value: '1', label: T(l, 'Pankkiasiat ja laskut', 'Banking and bills') }, { value: '2', label: T(l, 'Asunnon myynti', 'Selling the home') }, { value: '3', label: T(l, 'Kaikki pesän asiat', 'All estate matters') }] },
  ],
  run: (v) => {
    const n = Math.max(1, Math.round(v.n));
    const allek = v.val === 1 ? Math.max(0, n - 1) : n;
    const sis = [T(l, 'vainajan nimi ja kuolinpäivä', 'the deceased’s name and date of death'), T(l, 'valtuutetun nimi ja henkilötunnus', 'the attorney’s name and identity number'), v.asia === 1 ? T(l, 'tilit ja laskut, joita valtuutus koskee', 'the accounts and bills covered') : v.asia === 2 ? T(l, 'myytävä kohde ja oikeus allekirjoittaa kauppakirja', 'the property to be sold and authority to sign the deed of sale') : T(l, 'maininta, että valtuutus koskee kaikkia pesän asioita', 'a statement that it covers all estate matters'), T(l, 'päiväys ja jokaisen valtuuttajan allekirjoitus', 'the date and every donor’s signature')];
    return {
      head: [T(l, 'Valtakirjan allekirjoittaa', 'The power must be signed by'), T(l, `${allek} osakasta`, `${allek} of the parties`)],
      rows: [[T(l, 'Valtakirjaan kirjataan', 'It must state'), sis.join('; ')], [T(l, 'Liitteeksi', 'Attach'), T(l, 'perukirja tai sukuselvitys osakkaista', 'the inventory deed or proof of who the parties are')]],
      note: v.asia === 2 ? T(l, 'Kiinteistön myyntiä varten valtakirjan on oltava yksilöity; kysy pankilta tai kaupanvahvistajalta, vaaditaanko todistajat.', 'For selling real property the power must be specific; ask the bank or the notary whether witnesses are required.') : T(l, 'Pesän puolesta voi toimia vain kaikkien osakkaiden yhteisellä päätöksellä, joten jokaisen osakkaan valtuutus tarvitaan.', 'The estate can act only by a joint decision of all parties, so every party’s authority is needed.'),
      sources: T(l, 'Perintökaari 18:2.', 'Code of Inheritance ch. 18 s. 2.'),
    };
  },
});
