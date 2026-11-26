import { perinto, perintovero } from '../engine/fi';
import { T, EX, money, exemple, amt, N4, JN } from './_kit';
import type { MiniSpec } from '../mini-types';
const eur = money('fi');
export default (l: string): MiniSpec => ({
  title: T(l, 'Kuka perii ja kuinka paljon?', 'Who inherits, and how much?'),
  cta: '', exemple: () => exemple(l),
  inputs: [
    amt('fi', 'jaamisto', T(l, 'Vainajan jäämistö osituksen ja velkojen jälkeen', 'The deceased’s estate after the property division and debts'), EX.fi.estate, { remember: 'nec-fi-jaamisto' }),
    { id: 'puoliso', label: T(l, 'Oliko vainaja naimisissa?', 'Was the deceased married?'), def: 1, options: JN(l) },
    { id: 'lapset', label: T(l, 'Lasten lukumäärä', 'Number of children'), def: EX.fi.children, options: N4(l) },
  ],
  run: (v) => {
    const r = perinto({ jaamisto: v.jaamisto, puoliso: v.puoliso === 1, lapset: v.lapset });
    if (v.lapset) return {
      head: [T(l, 'Jokainen lapsi perii', 'Each child inherits'), eur(r.perLapsi, l)],
      rows: [[T(l, 'Perintövero lapselta (I veroluokka)', 'Inheritance tax per child (class I)'), eur(perintovero(r.perLapsi, 1).vero, l)], [T(l, 'Lapsen lakiosa testamenttia vastaan', 'A child’s reserved share against a will'), eur(r.lakiosa, l)], ...(v.puoliso === 1 ? [[T(l, 'Leski', 'The widow or widower'), T(l, 'ei peri, mutta saa pitää kodin hallinnassaan', 'does not inherit, but may keep possession of the home')] as [string, string]] : [])],
      note: v.puoliso === 1 ? T(l, 'Leski saa lisäksi osituksessa puolet puolisoiden avio-oikeuden alaisesta omaisuudesta, eikä hänen tarvitse luovuttaa omaansa perillisille.', 'The survivor also receives half of the spouses’ marital property in the division, and need not hand over their own to the heirs.') : undefined,
      sources: T(l, 'Perintökaari 2:1, 3:1 a ja 7:1; perintö- ja lahjaverolaki 14 §.', 'Code of Inheritance ch. 2 s. 1, ch. 3 s. 1 a, ch. 7 s. 1; Inheritance and Gift Tax Act s. 14.'),
    };
    return {
      head: [v.puoliso === 1 ? T(l, 'Puoliso perii', 'The spouse inherits') : T(l, 'Vanhemmille tai sisaruksille', 'To parents or siblings'), eur(v.puoliso === 1 ? r.puoliso : r.suku, l)],
      rows: v.puoliso === 1 ? [[T(l, 'Perintövero puolisovähennyksen jälkeen', 'Inheritance tax after the spouse’s deduction'), eur(perintovero(r.puoliso, 1, { puoliso: true }).vero, l)]] : [],
      note: v.puoliso === 1 ? T(l, 'Lesken kuoltua ensin kuolleen puolison osuus menee tämän sukulaisille, jollei testamentilla ole muuta määrätty.', 'When the survivor dies, the first spouse’s share goes to that spouse’s relatives unless a will provides otherwise.') : T(l, 'Vanhemmat perivät puoliksi; kuolleen vanhemman sijaan tulevat sisarukset.', 'The parents take half each; siblings take a dead parent’s place.'),
      sources: T(l, 'Perintökaari 2:2 ja 3:1; perintö- ja lahjaverolaki 12–14 §.', 'Code of Inheritance ch. 2 s. 2, ch. 3 s. 1; Inheritance and Gift Tax Act ss. 12–14.'),
    };
  },
});
