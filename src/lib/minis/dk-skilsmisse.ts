import { skilsmisse, connu } from '../engine/dk';
import P from '../../data/pays-dk.json';
import { T, money, dateIn, isoV, ouiNon, dateLongue, valable } from './_kit';
import { BUILD_TODAY } from '../today';
import type { MiniSpec } from '../mini-types';
const kr = money('dk');
const AAR = Number(BUILD_TODAY.slice(0, 4));
export default (l: string): MiniSpec => ({
  title: T(l, 'Hvornår kan I blive skilt, og hvad koster det?', 'When can you be divorced, and what does it cost?'),
  cta: '', exemple: T(l, 'Eksempel: ansøgningen sendes i dag', 'Example: the application is sent today'),
  inputs: [
    // Testeurs du 26/11 : les deux questions décisives d'abord, la date ensuite.
    ouiNon(l, 'enige', T(l, 'Er I enige om at blive skilt?', 'Do you both agree to divorce?')),
    // Aide : borger.dk, « Separation og skilsmisse » (reports/sources-brut/dk/borger-skilsmisse.txt).
    ouiNon(l, 'vf', T(l, 'Skal Familieretshuset holde vilkårsforhandling?', 'Will Familieretshuset hold a meeting on the terms?'), { help: T(l, 'Vilkårsforhandling er et møde i Familieretshuset om vilkårene, fx ægtefællebidrag og hvem der bliver boende i en lejebolig. Er I enige om det, behøver I ikke komme til mødet.', 'A vilkårsforhandling is a meeting at Familieretshuset on the terms, such as spousal maintenance and who keeps a rented home. If you agree on these, you need not attend.') }),
    // Le gebyr dépend du jour de la demande : seules l'année en cours et la suivante ont un sens ici.
    ...dateIn(l, T(l, 'Ansøgningen sendes (dag i måneden)', 'Application sent (day of the month)'), [AAR, AAR + 1]),
  ],
  // borger.dk : « I skal ansøge om separation eller skilsmisse digitalt » (reports/sources-brut/dk/borger-skilsmisse.txt).
  ensuite: { texte: T(l, 'Send ansøgningen digitalt til Familieretshuset. Kan I ikke selv bruge nettet, hjælper Familieretshuset og kommunens borgerservice (bestil tid).', 'Send the application online to Familieretshuset. If you cannot use the online service yourselves, Familieretshuset and the local citizen service centre can help (book a time).'), lien: [T(l, 'Separation og skilsmisse (borger.dk) →', 'Separation and divorce (borger.dk, in Danish) →'), P.sources.borgerSkilsmisse.url] },
  run: (v) => {
    if (!v.enige || !v.vf) return { head: ['', ''], rows: [], vide: true };
    const jour = isoV(v), enige = v.enige === 1, s = P.skilsmisse;
    const r = skilsmisse(jour, enige, v.vf === 1);
    const ok = connu(s.gebyr, jour);
    return {
      head: [T(l, 'Skilsmisse tidligst', 'Divorce at the earliest'), enige ? T(l, 'uden ventetid og uden separation', 'no waiting time, no separation') : T(l, `${s.separationManeder} måneder efter separationen`, `${s.separationManeder} months after the separation`)],
      rows: [
        ...(enige ? [] : [[T(l, 'Hvis separationen gives på ansøgningsdagen', 'If the separation is granted on the day you apply'), dateLongue(r.tidligst, l)] as [string, string]]),
        [T(l, 'Gebyr til Familieretshuset i alt', 'Fees to Familieretshuset in total'), ok ? kr(r.gebyr, l) : T(l, 'ikke offentliggjort for det år', 'not published for that year')],
      ],
      note: `${ok ? valable(l, s.gebyr, jour) : ''} ${enige ? T(l, 'Er I også enige om vilkårene, giver Familieretshuset skilsmissen ved bevilling.', 'If you also agree on the terms, Familieretshuset grants the divorce by administrative licence.') : T(l, `De ${s.separationManeder} måneder regnes fra separationen, ikke fra ansøgningen. Uden separation kan en ægtefælle kræve skilsmisse efter ${s.adskiltAar} års adskillelse på grund af uoverensstemmelser, eller ved utroskab eller vold.`, `The ${s.separationManeder} months run from the separation, not from the application. Without a separation a spouse may claim divorce after living apart for ${s.adskiltAar} years because of disagreement, or in cases of adultery or violence.`)}`.trim(),
      sources: T(l, 'Ægteskabsloven §§ 29, 30, 32-34 og 39; bekendtgørelser om størrelsen af gebyrer på det familieretlige område i 2026 og i 2027.', 'Marriage Act ss. 29, 30, 32-34 and 39; Orders on the family-law fees for 2026 and for 2027.'),
    };
  },
});
