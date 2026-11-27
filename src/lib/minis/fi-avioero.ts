import { avioero } from '../engine/fi';
import { validite } from '../engine/bareme';
import P from '../../data/pays-fi.json';
import { T, money, dateIn, isoV, ouiNon, dateLongue, valable } from './_kit';
import type { MiniSpec } from '../mini-types';
const eur = money('fi');
export default (l: string): MiniSpec => ({
  title: T(l, 'Milloin avioero voidaan tuomita?', 'When can the divorce be granted?'),
  cta: '', exemple: T(l, 'Esimerkki: hakemus jätetään tänään', 'Example: the application is filed today'),
  // tuomioistuimet.fi, « Avioeron hakeminen » (reports/sources-brut/fi/tuomioistuimet-avioero.txt).
  ensuite: { texte: T(l, 'Tehkää avioerohakemus OmaTuomioistuin-asiointipalvelussa jommankumman puolison kotikunnan käräjäoikeudelle. Jos et voi käyttää palvelua, jätä kirjallinen lomakehakemus käräjäoikeuden kansliaan tai lähetä se postitse tai sähköpostina.', 'File the divorce application in the OmaTuomioistuin online service, with the district court of either spouse’s home municipality. If you cannot use the service, hand a written application form in at the court office or send it by post or e-mail.'), lien: [T(l, 'Avioero (tuomioistuimet.fi) →', 'Divorce (tuomioistuimet.fi, in Finnish) →'), P.sources.avioeroTuomioistuimet.url] },
  inputs: [
    // Testeurs du 26/11 : la question décisive d'abord, la date ensuite.
    ouiNon(l, 'erillaan', T(l, 'Oletteko asuneet erillään keskeytyksettä viimeiset kaksi vuotta?', 'Have you lived apart without interruption for the last two years?')),
    ...dateIn(l, T(l, 'Hakemuksen jättöpäivä (päivä)', 'Application filed (day of the month)')),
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
      reponse: r.viimeistaan ? T(l, `Avioero aikaisintaan ${dateLongue(r.aikaisintaan, l)}`, `Divorce on ${dateLongue(r.aikaisintaan, l)} at the earliest`) : T(l, 'Avioero heti, ilman harkinta-aikaa', 'Divorce at once, with no reconsideration period'),
      head: r.viimeistaan ? [T(l, 'Avioeroon tuomitsemista vaadittava ennen', 'Divorce to be requested before'), dateLongue(r.viimeistaan, l)] : [T(l, 'Harkinta-aika', 'Reconsideration period'), T(l, 'ei tarvita', 'not needed')],
      rows: [[T(l, 'Käräjäoikeuden maksut yhteensä', 'District court fees in total'), maksu]],
      // tuomioistuimet.fi : « Vaatimus avioeroon tuomitsemisesta on tehtävä samalla tavoin kuin avioero laitettiin vireille. »
      ...(r.viimeistaan ? { ensuite: { texte: T(l, `Kun harkinta-aika on kulunut, tehkää vaatimus avioeroon tuomitsemisesta samalla tavalla kuin hakemus, ennen ${dateLongue(r.viimeistaan, l)}. Muuten asia raukeaa.`, `Once the period has passed, request the divorce in the same way as the application, before ${dateLongue(r.viimeistaan, l)}. Otherwise the case lapses.`), lien: [T(l, 'Avioero (tuomioistuimet.fi) →', 'Divorce (tuomioistuimet.fi, in Finnish) →'), P.sources.avioeroTuomioistuimet.url] as [string, string] } } : {}),
      note: r.viimeistaan
        ? T(l, 'Päivät on laskettu siitä, että harkinta-aika alkaa hakemuksen jättöpäivänä. Näin on, kun puolisot hakevat yhdessä; jos haet yksin, harkinta-aika alkaa vasta, kun hakemus on annettu tiedoksi puolisollesi. Harkinta-ajan jälkeen avioeroon tuomitsemista on vaadittava erikseen, muuten asia raukeaa.', 'The dates assume that the reconsideration period starts on the filing date. That is so on a joint application; on a sole application it starts only when the application has been served on your spouse. After the period the divorce must be requested separately, otherwise the case lapses.')
        : T(l, 'Erillään asuminen ilmenee yleensä väestötietojärjestelmästä, josta käräjäoikeus voi sen tarkistaa. Muuten siitä on toimitettava selvitys, esimerkiksi vuokrasopimus.', 'Living apart is usually shown by the population register, which the district court can check. Otherwise evidence must be supplied, for example a tenancy agreement.'),
      sources: T(l, 'Avioliittolaki 25–26 §; oikeusministeriön asetus 1021/2024 (maksut); tuomioistuimet.fi.', 'Marriage Act ss. 25–26; Ministry of Justice Decree 1021/2024 (fees); tuomioistuimet.fi.'),
    };
  },
});
