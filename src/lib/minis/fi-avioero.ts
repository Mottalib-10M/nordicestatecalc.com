import { avioero } from '../engine/fi';
import { validite } from '../engine/bareme';
import P from '../../data/pays-fi.json';
import { T, money, exemple, dateIn, isoV, ouiNon, dateLongue, valable } from './_kit';
import type { MiniSpec } from '../mini-types';
const eur = money('fi');
export default (l: string): MiniSpec => ({
  title: T(l, 'Milloin avioero voidaan tuomita?', 'When can the divorce be granted?'),
  cta: '', exemple: () => exemple(l, T(l, ', tässä puolisot hakevat avioeroa', ', here the spouses apply for divorce')),
  inputs: [
    ...dateIn(l, T(l, 'Hakemuksen jättöpäivä (päivä)', 'Application filed (day of the month)')),
    ouiNon(l, 'erillaan', T(l, 'Oletteko asuneet erillään keskeytyksettä viimeiset kaksi vuotta?', 'Have you lived apart without interruption for the last two years?')),
  ],
  run: (v) => {
    if (v.erillaan !== 1 && v.erillaan !== 2) return { head: ['', ''], rows: [], vide: true };
    const paiva = isoV(v), r = avioero(paiva, v.erillaan === 1);
    const maksu = r.maksu === null
      ? T(l, 'Tämän päivän maksua ei ole lähteissämme: katso tuomioistuimet.fi.', 'The fee for that date is not in our sources: see tuomioistuimet.fi.')
      : `${eur(r.maksu, l)}. ${valable(l, P.avioero.hakemusmaksu, paiva, P.avioero.maksutKk)}`
        // La seconde étape tombe après la fin de l'asetus : son montant n'est pas encore publié.
        + (r.viimeistaan && r.aikaisintaan > validite(P.avioero.jatkokasittely, paiva, P.avioero.maksutKk).jusqua ? T(l, ' Jatkokäsittely osuu myöhempään aikaan, jonka maksua ei ollut julkaistu, kun sivu tarkistettiin.', ' The second stage falls after that date, and its fee had not been published when this page was checked.') : '');
    return {
      head: [T(l, 'Avioero aikaisintaan', 'Divorce at the earliest'), r.viimeistaan ? dateLongue(r.aikaisintaan, l) : T(l, 'heti, ilman harkinta-aikaa', 'at once, with no reconsideration period')],
      rows: [...(r.viimeistaan ? [[T(l, 'Avioeroon tuomitsemista vaadittava ennen', 'Divorce to be requested before'), dateLongue(r.viimeistaan, l)] as [string, string]] : []), [T(l, 'Käräjäoikeuden maksut yhteensä', 'District court fees in total'), maksu]],
      note: r.viimeistaan
        ? T(l, 'Päivät on laskettu siitä, että harkinta-aika alkaa hakemuksen jättöpäivänä. Näin on, kun puolisot hakevat yhdessä; jos haet yksin, harkinta-aika alkaa vasta, kun hakemus on annettu tiedoksi puolisollesi. Harkinta-ajan jälkeen avioeroon tuomitsemista on vaadittava erikseen, muuten asia raukeaa.', 'The dates assume that the reconsideration period starts on the filing date. That is so on a joint application; on a sole application it starts only when the application has been served on your spouse. After the period the divorce must be requested separately, otherwise the case lapses.')
        : T(l, 'Erillään asuminen ilmenee yleensä väestötietojärjestelmästä, josta käräjäoikeus voi sen tarkistaa. Muuten siitä on toimitettava selvitys, esimerkiksi vuokrasopimus.', 'Living apart is usually shown by the population register, which the district court can check. Otherwise evidence must be supplied, for example a tenancy agreement.'),
      sources: T(l, 'Avioliittolaki 25–26 §; oikeusministeriön asetus 1021/2024 (maksut); tuomioistuimet.fi.', 'Marriage Act ss. 25–26; Ministry of Justice Decree 1021/2024 (fees); tuomioistuimet.fi.'),
    };
  },
});
