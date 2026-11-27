import { ligedeling } from '../engine/dk';
import P from '../../data/pays-dk.json';
import { T, EX, money, amt } from './_kit';
import type { MiniSpec } from '../mini-types';
const kr = money('dk');
export default (l: string): MiniSpec => ({
  title: T(l, 'Deling med og uden særeje', 'Division with and without separate property'),
  cta: '', exemple: T(l, 'Eksempel: et ægtepar sammenligner en skilsmisse med og uden ægtepagt', 'Example: a married couple compares a divorce with and without an agreement'),
  // Lov om ægtefællers økonomiske forhold (lta-2019-774.txt) : « kun gyldig, når den er underskrevet af begge ægtefæller og tinglyst i personbogen ».
  ensuite: { texte: T(l, 'Skriv ægtepagten under begge to, og få den tinglyst i personbogen: først da er den gyldig. Hver af jer kan anmode om tinglysningen.', 'Both of you sign the agreement, then have it registered in the Register of Persons (personbogen): only then is it valid. Either of you can ask for the registration.'), lien: [T(l, 'Loven om ægtefællers økonomiske forhold →', 'The Act on the Property Relations of Spouses (in Danish) →'), P.sources.aegtefaelleloven.url] },
  inputs: [
    amt('dk', 'a', T(l, 'Din formue efter gæld', 'Your assets after debts'), EX.dk.estate + EX.dk.spouseOwn),
    amt('dk', 'sa', T(l, 'heraf særeje efter ægtepagten', 'of which separate property under the agreement'), EX.dk.spouseOwn),
    amt('dk', 'b', T(l, 'Din ægtefælles formue efter gæld', 'Your spouse’s assets after debts'), EX.dk.spouseOwn),
    amt('dk', 'sb', T(l, 'heraf særeje efter ægtepagten', 'of which separate property under the agreement'), 0, { avance: true }),
  ],
  run: (v) => {
    const med = ligedeling({ formue: v.a, gaeld: 0, saereje: Math.min(v.sa, v.a) }, { formue: v.b, gaeld: 0, saereje: Math.min(v.sb, v.b) });
    const uden = ligedeling({ formue: v.a, gaeld: 0, saereje: 0 }, { formue: v.b, gaeld: 0, saereje: 0 });
    return {
      head: [T(l, 'Du beholder med ægtepagt', 'You keep with the agreement'), kr(med.a, l)],
      rows: [[T(l, 'Du beholder uden ægtepagt', 'You keep without an agreement'), kr(uden.a, l)], [T(l, 'Din ægtefælle får med ægtepagt', 'Your spouse gets with the agreement'), kr(med.b, l)], [T(l, 'Din ægtefælle får uden ægtepagt', 'Your spouse gets without an agreement'), kr(uden.b, l)]],
      note: T(l, 'Ægtepagten er kun gyldig, når den er underskrevet af jer begge og tinglyst i personbogen. Fremgangsmåden og afgiften for tinglysningen oplyses af Tinglysningsretten.', 'The agreement is only valid once signed by both of you and registered in the Register of Persons (personbogen). The Land Registration Court (Tinglysningsretten) gives the procedure and the registration duty.'),
      sources: T(l, 'Lov om ægtefællers økonomiske forhold §§ 5, 12, 20 og 26.', 'Act on the Property Relations of Spouses ss. 5, 12, 20 and 26.'),
    };
  },
});
