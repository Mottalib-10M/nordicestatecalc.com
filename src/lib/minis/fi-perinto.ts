import { perinto, perintovero, asteikko } from '../engine/fi';
import P from '../../data/pays-fi.json';
import { T, EX, money, exemple, amt, N4, JN, dateLongue } from './_kit';
import type { MiniSpec } from '../mini-types';
const eur = money('fi');
// Deux barèmes lus (PerVL 13-14 §, vero.fi) : le choix « 2 » = décès avant l'entrée en vigueur du barème courant.
const AST = P.perintovero.asteikot, UUSI = AST[AST.length - 1], VANHA = AST[AST.length - 2];
const eilen = (iso: string) => new Date(Date.parse(`${iso}T00:00:00Z`) - 864e5).toISOString().slice(0, 10);
export default (l: string): MiniSpec => ({
  title: T(l, 'Kuka perii ja kuinka paljon?', 'Who inherits, and how much?'),
  cta: '', exemple: () => exemple(l),
  // vero.fi « Perinnönjako » ja « Perintö » (reports/sources-brut/fi/vero-perinnonjako.txt, vero-perinto.txt).
  ensuite: { texte: T(l, 'Pesän voi jakaa heti, kun perunkirjoitus on toimitettu ja mahdollinen ositus tehty: perintöverotuspäätöstä ei tarvitse odottaa. Kun kopio perinnönjakokirjasta on lähetetty Verohallintoon, kuolinpesä lakkaa.', 'The estate can be distributed as soon as the inventory has been held and any property division made: there is no need to wait for the inheritance tax decision. Once a copy of the deed of distribution has been sent to the Tax Administration, the estate ceases to exist.'), lien: [T(l, 'Perinnönjako (vero.fi) →', 'Distributing the estate (vero.fi, in Finnish) →'), P.sources.veroPerinnonjako.url] },
  inputs: [
    amt('fi', 'jaamisto', T(l, 'Vainajan jäämistö osituksen ja velkojen jälkeen', 'The deceased’s estate after the property division and debts'), EX.fi.estate, { remember: 'nec-fi-jaamisto' }),
    { id: 'puoliso', label: T(l, 'Oliko vainaja naimisissa?', 'Was the deceased married?'), def: 1, options: JN(l) },
    { id: 'lapset', label: T(l, 'Lasten lukumäärä', 'Number of children'), def: EX.fi.children, options: N4(l) },
    // Personnage d'exemple : le décès a lieu aujourd'hui ; un décès plus ancien suit l'ancien barème (laki 1349/2025).
    { id: 'kuoli', label: T(l, 'Milloin vainaja kuoli?', 'When did the person die?'), def: 1, decisif: true, options: [{ value: '1', label: T(l, `${dateLongue(UUSI.from, l)} tai sen jälkeen`, `On or after ${dateLongue(UUSI.from, l)}`) }, { value: '2', label: T(l, `${dateLongue(eilen(UUSI.from), l)} tai aiemmin`, `On or before ${dateLongue(eilen(UUSI.from), l)}`) }] },
  ],
  run: (v) => {
    const r = perinto({ jaamisto: v.jaamisto, puoliso: v.puoliso === 1, lapset: v.lapset });
    const paiva = v.kuoli === 2 ? VANHA.from : UUSI.from, a = asteikko(paiva)!;
    const taulukko = v.kuoli === 2
      ? T(l, `Vero on laskettu taulukolla, jota sovelletaan ${dateLongue(VANHA.from, l)}–${dateLongue(eilen(UUSI.from), l)} sattuneisiin kuolemiin (verovapaa alle ${eur(a.kynnys, l)}). Sitä aiemmista kuolemista laskuri ei laske veroa.`, `The tax uses the scale for deaths from ${dateLongue(VANHA.from, l)} to ${dateLongue(eilen(UUSI.from), l)} (tax-free below ${eur(a.kynnys, l)}). The tool does not work out the tax for earlier deaths.`)
      : T(l, `Vero on laskettu taulukolla, jota sovelletaan ${dateLongue(UUSI.from, l)} tai sen jälkeen sattuneisiin kuolemiin (verovapaa alle ${eur(a.kynnys, l)}). Taulukkoon ei ollut säädetty muutosta, kun sivu tarkistettiin ${dateLongue(P.retrieved_at, l)}.`, `The tax uses the scale for deaths on or after ${dateLongue(UUSI.from, l)} (tax-free below ${eur(a.kynnys, l)}). No change to the scale had been enacted when this page was checked on ${dateLongue(P.retrieved_at, l)}.`);
    if (v.lapset) return {
      head: [T(l, 'Jokainen lapsi perii', 'Each child inherits'), eur(r.perLapsi, l)],
      rows: [[T(l, 'Perintövero lapselta (I veroluokka)', 'Inheritance tax per child (class I)'), eur(perintovero(r.perLapsi, 1, {}, paiva).vero, l)], [T(l, 'Lapsen lakiosa testamenttia vastaan', 'A child’s reserved share against a will'), eur(r.lakiosa, l)], ...(v.puoliso === 1 ? [[T(l, 'Leski', 'The widow or widower'), T(l, 'ei peri; saa pitää yhteisen kodin hallinnassaan', 'does not inherit; may keep possession of the shared home')] as [string, string]] : [])],
      note: (v.puoliso === 1 ? T(l, 'Leski ei peri, kun vainajalla on lapsia. Osituksessa, joka ei ole perintöä, hän saa avio-oikeuden nojalla puolet puolisoiden omaisuuden säästöstä, eikä hänen tarvitse luovuttaa omaa omaisuuttaan perillisille. ', 'The surviving spouse does not inherit where the deceased has children. In the property division, which is not inheritance, the survivor receives half of the spouses’ net property by virtue of the marital right, and need not hand over their own property to the heirs. ') : '') + taulukko,
      sources: T(l, 'Perintökaari 2:1, 3:1, 3:1 a ja 7:1; avioliittolaki 35 ja 103 §; perintö- ja lahjaverolaki 13–14 §.', 'Code of Inheritance ch. 2 s. 1, ch. 3 ss. 1 and 1 a, ch. 7 s. 1; Marriage Act ss. 35 and 103; Inheritance and Gift Tax Act ss. 13–14.'),
    };
    return {
      head: [v.puoliso === 1 ? T(l, 'Puoliso perii', 'The spouse inherits') : T(l, 'Vanhemmille tai sisaruksille', 'To parents or siblings'), eur(v.puoliso === 1 ? r.puoliso : r.suku, l)],
      rows: v.puoliso === 1 ? [[T(l, 'Perintövero puolisovähennyksen jälkeen', 'Inheritance tax after the spouse’s deduction'), eur(perintovero(r.puoliso, 1, { puoliso: true }, paiva).vero, l)]] : [],
      note: (v.puoliso === 1 ? T(l, 'Kun leski myöhemmin kuolee, puolet hänen pesästään menee ensiksi kuolleen puolison vanhemmille, sisaruksille tai sisarusten jälkeläisille, jos heitä on elossa; leski ei voi määrätä tästä osasta testamentilla. ', 'When the survivor later dies, half of the survivor’s estate goes to the first spouse’s parents, siblings or siblings’ descendants, if any are alive; the survivor cannot dispose of that half by will. ') : T(l, 'Vanhemmat perivät kumpikin puolet; kuolleen vanhemman osan jakavat vainajan sisarukset. Sisarukset kuuluvat II veroluokkaan, joten heidän veroaan laskuri ei näytä. ', 'The parents take half each; a dead parent’s half is shared by the deceased’s siblings. Siblings are in tax class II, so the tool does not show their tax. ')) + (v.puoliso === 1 ? taulukko : ''),
      sources: T(l, 'Perintökaari 2:2 ja 3:1; perintö- ja lahjaverolaki 11–14 §.', 'Code of Inheritance ch. 2 s. 2, ch. 3 s. 1; Inheritance and Gift Tax Act ss. 11–14.'),
    };
  },
});
