import { ligedeling } from '../engine/dk';
import { T, EX, money, exemple, amt } from './_kit';
import type { MiniSpec } from '../mini-types';
const kr = money('dk');
export default (l: string): MiniSpec => ({
  title: T(l, 'Deling med og uden særeje', 'Division with and without separate property'),
  cta: '', exemple: () => exemple(l, T(l, ', her sammenlignes en skilsmisse med og uden ægtepagt', ', here a divorce is compared with and without an agreement')),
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
