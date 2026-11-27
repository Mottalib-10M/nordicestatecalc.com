import { bodelning } from '../engine/se';
import P from '../../data/pays-se.json';
import { T, EX, money, amt } from './_kit';
import type { MiniSpec } from '../mini-types';
const kr = money('se');
export default (l: string): MiniSpec => ({
  title: T(l, 'Bodelning med och utan äktenskapsförord', 'Division with and without a prenuptial agreement'),
  cta: '', exemple: T(l, 'Exempel: ett gift par jämför en skilsmässa med och utan förord', 'Example: a married couple compares a divorce with and without an agreement'),
  inputs: [
    amt('se', 'a', T(l, 'Dina tillgångar efter skulder', 'Your assets after debts'), EX.se.estate + EX.se.spouseOwn),
    amt('se', 'ea', T(l, 'varav enskild egendom enligt förordet', 'of which separate property under the agreement'), EX.se.spouseOwn),
    amt('se', 'b', T(l, 'Din makes tillgångar efter skulder', 'Your spouse’s assets after debts'), EX.se.spouseOwn),
    amt('se', 'eb', T(l, 'varav enskild egendom enligt förordet', 'of which separate property under the agreement'), 0, { avance: true }),
  ],
  // Skatteverket « Äktenskapsförord » (sources-brut/se/skv-aktenskapsforord.txt) : écrit, signé par les deux, original envoyé, 275 kr.
  ensuite: { texte: T(l, `Skriv förordet (det finns ingen särskild blankett), skriv under båda två och skicka det i original till Skatteverket med ansökningsavgiften ${kr(P.forord.registreringsavgift, l)}. Ni får originalet tillbaka efter registreringen.`, `Write the agreement (there is no set form), both sign it, and send the original to the Tax Agency with the ${kr(P.forord.registreringsavgift, l)} fee. The original is returned after registration.`), lien: [T(l, 'Äktenskapsförord (Skatteverket) →', 'Prenuptial agreement (Skatteverket, in Swedish) →'), P.sources.skvForord.url] },
  run: (v) => {
    const ea = Math.min(v.ea, v.a), eb = Math.min(v.eb, v.b);
    const utan = bodelning({ gods: v.a, skulder: 0 }, { gods: v.b, skulder: 0 });
    const med = bodelning({ gods: v.a - ea, skulder: 0 }, { gods: v.b - eb, skulder: 0 });
    return {
      head: [T(l, 'Du behåller med förord', 'You keep with the agreement'), kr(med.lott + ea, l)],
      rows: [[T(l, 'Du behåller utan förord', 'You keep without an agreement'), kr(utan.lott, l)], [T(l, 'Din make får med förord', 'Your spouse gets with the agreement'), kr(med.lott + eb, l)], [T(l, 'Din make får utan förord', 'Your spouse gets without an agreement'), kr(utan.lott, l)], [T(l, 'Registrering hos Skatteverket', 'Registration with the Tax Agency'), kr(P.forord.registreringsavgift, l)]],
      note: T(l, 'Är ni gifta gäller förordet från den dag det ges in till Skatteverket. Ett förord mellan blivande makar gäller från vigseln om det ges in inom en månad efter den, annars från den dag det ges in. Det ska vara skriftligt, daterat och undertecknat av er båda. Avgiften är den som Skatteverket anger; den är inte knuten till något kalenderår.', 'If you are married, the agreement takes effect from the day it is submitted to the Tax Agency. An agreement between future spouses applies from the wedding if it is submitted within one month after it, otherwise from the day it is submitted. It must be in writing, dated and signed by both of you. The fee is the one the Tax Agency states; it is not tied to a calendar year.'),
      sources: T(l, 'Äktenskapsbalken 7 kap. 2–3 §§, 11 kap. 3 §; Skatteverket (ansökningsavgift).', 'Marriage Code ch. 7 ss. 2–3, ch. 11 s. 3; Swedish Tax Agency (application fee).'),
    };
  },
});
