import { avioero } from '../engine/fi';
import { T, money, exemple, dateIn, isoV, JN, dateLongue } from './_kit';
import type { MiniSpec } from '../mini-types';
const eur = money('fi');
export default (l: string): MiniSpec => ({
  title: T(l, 'Milloin avioero voidaan tuomita?', 'When can the divorce be granted?'),
  cta: '', exemple: () => exemple(l, T(l, ', tässä puolisot hakevat avioeroa', ', here the spouses apply for divorce')),
  inputs: [
    ...dateIn(l, T(l, 'Hakemus jätetään (päivä)', 'Application filed (day of the month)')),
    { id: 'erillaan', label: T(l, 'Oletteko asuneet erillään viimeiset kaksi vuotta?', 'Have you lived apart for the last two years?'), def: 0, options: JN(l) },
  ],
  run: (v) => {
    const r = avioero(isoV(v), v.erillaan === 1);
    return {
      head: [T(l, 'Avioero aikaisintaan', 'Divorce at the earliest'), r.viimeistaan ? dateLongue(r.aikaisintaan, l) : T(l, 'heti, ilman harkinta-aikaa', 'at once, with no waiting period')],
      rows: [...(r.viimeistaan ? [[T(l, 'Toinen vaihe haettava viimeistään', 'Second stage to be applied for by'), dateLongue(r.viimeistaan, l)] as [string, string]] : []), [T(l, 'Käräjäoikeuden maksut yhteensä', 'District court fees in total'), eur(r.maksu, l)]],
      note: r.viimeistaan ? T(l, 'Harkinta-ajan jälkeen avioeroa on vaadittava erikseen. Jos sitä ei tehdä vuoden kuluessa harkinta-ajan alkamisesta, hakemus raukeaa.', 'After the period the divorce must be requested separately. If that is not done within a year of the start, the application lapses.') : T(l, 'Erillään asuminen on osoitettava, esimerkiksi osoitetiedoilla.', 'Living apart must be shown, for example by address records.'),
      sources: T(l, 'Avioliittolaki 25–26 §; tuomioistuinten hakemusmaksut.', 'Marriage Act ss. 25–26; court application fees.'),
    };
  },
});
