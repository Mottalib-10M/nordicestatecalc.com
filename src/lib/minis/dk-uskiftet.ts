import { doedsboFrister } from '../engine/dk';
import { T, dateIn, isoV, ouiNon, dateLongue, lien } from './_kit';
import type { MiniSpec } from '../mini-types';
export default (l: string): MiniSpec => ({
  title: T(l, 'Kan du sidde i uskiftet bo?', 'Can you keep the estate undivided?'),
  cta: '', exemple: T(l, 'Eksempel: dødsdagen er i dag', 'Example: the death was today'),
  // Arveloven (reports/sources-brut/dk/lta-2021-1347.txt) : « Inden 6 måneder efter dødsfaldet skal den længstlevende ægtefælle til skifteretten indlevere en formueoversigt ».
  ensuite: { texte: T(l, 'Sidder du i uskiftet bo, skal du indlevere en formueoversigt til skifteretten inden 6 måneder efter dødsfaldet.', 'If you keep the estate undivided, you must file a statement of assets with the probate court within 6 months of the death.') },
  inputs: [
    ouiNon(l, 'saer', T(l, 'Havde afdøde børn, som ikke er dine?', 'Did the deceased have children who are not yours?')),
    ouiNon(l, 'sam', T(l, 'Giver de samtykke?', 'Do they consent?'), { showIf: (v) => v.saer === 1 }),
    ouiNon(l, 'gaeld', T(l, 'Kan du betale dine egne forpligtelser?', 'Can you meet your own obligations?')),
    ...dateIn(l, T(l, 'Dødsdag (dag i måneden)', 'Date of death (day of the month)')),
  ],
  run: (v) => {
    if (!v.saer || !v.gaeld || (v.saer === 1 && !v.sam)) return { head: ['', ''], rows: [], vide: true };
    const ok = (v.saer !== 1 || v.sam === 1) && v.gaeld === 1;
    const frist = dateLongue(doedsboFrister(isoV(v)).formueoversigt, l);
    return {
      reponse: ok ? T(l, 'Ja, uskiftet bo er muligt', 'Yes, you can keep it undivided') : v.gaeld !== 1 ? T(l, 'Som udgangspunkt nej', 'As a rule, no') : T(l, 'Nej, ikke uden særbørnenes samtykke', 'No, not without the stepchildren’s consent'),
      // Dødsboskifteloven § 7 (lta-2021-1807.txt) quand l'uskiftet bo n'est pas possible.
      ensuite: ok ? { texte: T(l, `Indlever formueoversigten til skifteretten senest ${frist}.`, `File the statement of assets with the probate court by ${frist}.`) } : { texte: T(l, `${v.gaeld !== 1 ? 'Tillader skifteretten ikke uskiftet bo, skal boet skiftes.' : 'Boet skal så skiftes.'} Skifteretten indkalder snarest muligt de nærmeste pårørende til et møde, hvor der tages stilling til, hvordan boet skal behandles.`, `${v.gaeld !== 1 ? 'If the probate court does not allow it, the estate must be divided.' : 'The estate must then be divided.'} The probate court calls the nearest relatives to a meeting as soon as possible, where it is decided how the estate is to be handled.`), lien: [T(l, 'Se skifteformerne →', 'See the forms of administration →'), lien(l, 'dk', 'doedsbo', 'estate-administration')] },
      head: ok ? [T(l, 'Formueoversigt til skifteretten senest', 'Statement of assets to the probate court by'), frist] : [T(l, 'Grund', 'Reason'), v.gaeld !== 1 ? T(l, 'insolvens', 'insolvency') : T(l, 'særbørnene giver ikke samtykke', 'the stepchildren do not consent')],
      rows: [[T(l, 'Hvis du gifter dig igen', 'If you remarry'), T(l, 'skal boet skiftes', 'the estate must be divided')]],
      note: v.gaeld !== 1
        ? T(l, 'Skifteretten kan dog tillade uskiftet bo, hvis insolvensen er ubetydelig, eller hvis afdødes livsarvinger samtykker efter at have fået den oplyst.', 'The probate court may still allow it if the insolvency is insignificant, or if the deceased’s descendants consent after being told of it.')
        : T(l, 'I uskiftet bo råder du som en ejer, men du bliver personligt ansvarlig for afdødes forpligtelser, og børnene kan kræve skifte ved misbrug.', 'In an undivided estate you dispose as an owner, but you become personally liable for the deceased’s obligations, and the children can demand division in case of abuse.'),
      sources: T(l, 'Arveloven §§ 17, 18, 19, 22, 24, 25, 26 og 29.', 'Inheritance Act ss. 17, 18, 19, 22, 24, 25, 26 and 29.'),
    };
  },
});
