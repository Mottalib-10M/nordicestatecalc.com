import P from '../../data/pays-dk.json';
import { T, money, ouiNon } from './_kit';
import type { MiniSpec } from '../mini-types';
const kr = money('dk');
export default (l: string): MiniSpec => ({
  title: T(l, 'Fremtidsfuldmagt: hvad mangler, og hvad koster det?', 'Lasting power of attorney: what is missing, and what does it cost?'),
  cta: '', exemple: T(l, 'Eksempel: en fremtidsfuldmagt oprettes', 'Example: a lasting power of attorney is set up'),
  // Familieretshuset, « Hvis du vil sætte en fremtidsfuldmagt i kraft » (reports/sources-brut/dk/frh-hvis-du-vil-saette-en-fremtidsfuldmagt-i-kraft.txt).
  ensuite: { texte: T(l, 'Fuldmagten ligger uvirksom i registret, til der bliver brug for den. Så søger du eller fremtidsfuldmægtigen Familieretshuset om at sætte den i kraft, med en lægeerklæring og gebyret.', 'The power stays dormant in the register until it is needed. Then you or your attorney apply to Familieretshuset to bring it into force, with a medical certificate and the fee.'), lien: [T(l, 'Sæt en fremtidsfuldmagt i kraft (Familieretshuset) →', 'Bringing a power into force (Familieretshuset, in Danish) →'), P.sources.familieretshusetIkraft.url] },
  inputs: [
    ouiNon(l, 'reg', T(l, 'Er den oprettet i Fremtidsfuldmagtsregistret?', 'Has it been created in the Register of Lasting Powers of Attorney?')),
    ouiNon(l, 'notar', T(l, 'Har du vedkendt dig den for en notar?', 'Have you acknowledged it before a notary?')),
    ouiNon(l, 'fm', T(l, 'Er den, du udpeger, fyldt 18 år?', 'Is the person you appoint 18 or over?')),
  ],
  run: (v) => {
    if (!v.reg || !v.notar || !v.fm) return { head: ['', ''], rows: [], vide: true };
    const mangler: string[] = [];
    if (v.reg !== 1) mangler.push(T(l, 'oprettelse i registret', 'creation in the register'));
    if (v.notar !== 1) mangler.push(T(l, 'vedkendelse for en notar', 'acknowledgement before a notary'));
    if (v.fm !== 1) mangler.push(T(l, 'en fuldmægtig, der er fyldt 18 år', 'an attorney who is 18 or over'));
    // Familieretshuset, « Værd at vide om fremtidsfuldmagter » (frh-vaerd-at-vide-om-fremtidsfuldmagter.txt) ; lov om fremtidsfuldmagter § 1 (lta-2016-618.txt).
    const trin = v.reg !== 1 ? T(l, 'Opret fuldmagten digitalt i Fremtidsfuldmagtsregistret, og vedkend den derefter for en notar. Er du fritaget for Digital Post, går det gennem Familieretshuset.', 'Create the power online in the Register of Lasting Powers of Attorney, then acknowledge it before a notary. If you are exempt from Digital Post, this goes through Familieretshuset.')
      : v.notar !== 1 ? T(l, 'Vedkend fuldmagten for en notar: først da er den gyldigt oprettet.', 'Acknowledge the power before a notary: only then is it validly made.')
      : v.fm !== 1 ? T(l, 'Udpeg en fremtidsfuldmægtig, der er fyldt 18 år.', 'Appoint an attorney who is 18 or over.') : '';
    return {
      reponse: mangler.length ? T(l, 'Ikke på plads endnu', 'Not in place yet') : T(l, 'Ja, fuldmagten er oprettet', 'Yes, the power is set up'),
      ...(trin ? { ensuite: { texte: trin } } : {}),
      head: [T(l, 'Retsafgift for notarens påtegning', 'Court fee for the notary’s endorsement'), kr(P.notar.afgift, l)],
      rows: [[T(l, 'Mangler', 'Still to do'), mangler.length ? mangler.join(', ') : T(l, 'intet: fuldmagten er oprettet', 'nothing: the power is set up')], [T(l, 'Sættes i kraft', 'Brought into force'), T(l, 'af Familieretshuset, med lægeerklæring', 'by Familieretshuset, with a medical certificate')], [T(l, 'Gebyr for ikraftsættelse, betales senere', 'Fee to bring it into force, paid later'), kr(P.fremtidsfuldmagt.ikraftsaettelseGebyr, l)]],
      note: T(l, 'Begge beløb står i loven og bekendtgørelsen og reguleres ikke automatisk hvert år. En advokats honorar for at skrive fuldmagten kommer oveni og er ikke reguleret. Er du fritaget for Digital Post, oprettes fuldmagten gennem Familieretshuset.', 'Both amounts are fixed by statute and executive order and are not adjusted automatically each year. A lawyer’s fee for drafting the document comes on top and is not regulated. If you are exempt from Digital Post, the power is created through Familieretshuset.'),
      sources: T(l, 'Lov om fremtidsfuldmagter §§ 1, 3, 4, 5 og 7; bekendtgørelse om fremtidsfuldmagter § 23; lov om retsafgifter § 33.', 'Act on Lasting Powers of Attorney ss. 1, 3, 4, 5 and 7; Order on lasting powers of attorney s. 23; Court Fees Act s. 33.'),
    };
  },
});
