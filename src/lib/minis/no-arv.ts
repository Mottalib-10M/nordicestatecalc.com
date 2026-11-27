import { arv } from '../engine/no';
import P from '../../data/pays-no.json';
import { T, EX, money, exemple, amt, N4, ouiNon, valable } from './_kit';
import { BUILD_TODAY } from '../today';
import type { MiniSpec } from '../mini-types';
const kr = money('no');
export default (l: string): MiniSpec => ({
  // domstol.no, « Informasjon til arvinger » : « Send skjemaet innen 60 dager til den tingretten som behandler dødsfallet » (reports/sources-brut/no/domstol-hva-ma-arvinger-gjore.txt).
  ensuite: { texte: T(l, 'Få oversikt over verdiene og gjelden, og velg skifteform. Send skjemaet for privat skifte eller uskifte til tingretten som behandler dødsfallet innen 60 dager; ønsker dere offentlig skifte, gi tingretten beskjed. Den som overtar boet, blir ansvarlig for gjelden.', 'Get an overview of the assets and debts, and choose how the estate is settled. Send the form for a private settlement or an undivided estate to the district court dealing with the death within 60 days; if you want public administration, tell the court. Whoever takes over the estate becomes liable for the debts.'), lien: [T(l, 'Former for skifte (domstol.no) →', 'Forms of estate settlement (domstol.no, in Norwegian) →'), P.sources.domstolSkifte.url] as [string, string] },
  title: T(l, 'Hvem arver hva?', 'Who inherits what?'),
  cta: '', exemple: () => exemple(l),
  inputs: [
    amt('no', 'formue', T(l, 'Avdødes nettoformue etter delingen med ektefellen', 'The deceased’s net estate after the division with the spouse'), EX.no.estate, { remember: 'nec-no-formue' }),
    // Personnage d'exemple du site (parent marié, deux enfants) : valeurs d'avance gardées.
    { id: 'par', label: T(l, 'Avdøde etterlater seg', 'The deceased leaves'), def: 1, options: [{ value: '1', label: T(l, 'Ektefelle', 'A spouse') }, { value: '2', label: T(l, 'Samboer med felles barn', 'A cohabitant with a joint child') }, { value: '3', label: T(l, 'Ingen av delene', 'Neither') }] },
    { id: 'barn', label: T(l, 'Antall barn', 'Number of children'), def: EX.no.children, options: N4(l) },
    ouiNon(l, 'for', T(l, 'Lever foreldrene til avdøde, eller etterkommere etter dem (søsken, nieser, nevøer)?', 'Are the deceased’s parents, or descendants of theirs (siblings, nieces, nephews), alive?'), { showIf: (v) => v.barn === 0 && v.par === 1 }),
  ],
  run: (v) => {
    const r = arv({ formue: v.formue, ektefelle: v.par === 1, samboerFellesBarn: v.par === 2, barn: v.barn, foreldre: v.for === 1, jour: BUILD_TODAY });
    const rows: Array<[string, string]> = [];
    if (v.barn) rows.push([T(l, 'Hvert barn', 'Each child'), kr(r.perBarn, l)]);
    else if (r.slekt) rows.push([T(l, 'Foreldrene eller etterkommerne deres', 'The parents or their descendants'), kr(r.slekt, l)]);
    rows.push([T(l, 'Grunnbeløpet (G) i dag', 'Basic amount (G) today'), kr(r.g, l)]);
    const gyldig = valable(l, P.G);
    return {
      head: [v.par === 3 ? (v.barn ? T(l, 'Hvert barn arver', 'Each child inherits') : T(l, 'Til slekten', 'To the relatives')) : v.par === 1 ? T(l, 'Ektefellen arver', 'The spouse inherits') : T(l, 'Samboeren arver', 'The cohabitant inherits'), kr(v.par === 3 ? (v.barn ? r.perBarn : r.slekt) : r.partner, l)],
      rows: v.par === 3 && v.barn ? rows.slice(1) : rows,
      note: v.par === 1 ? T(l, `Ektefellen har uansett rett til minstearven, som regnes i grunnbeløpet på dødsdagen. ${gyldig} Ektefellen kan i stedet velge uskifte med felleseiet.`, `The spouse is always entitled to the minimum, counted in the basic amount on the day of death. ${gyldig} The spouse may instead choose to keep the community property undivided.`) : v.par === 2 ? T(l, `Samboerens arv regnes i grunnbeløpet på dødsdagen. ${gyldig} En samboer uten felles barn arver ikke uten testament.`, `The cohabitant’s inheritance is counted in the basic amount on the day of death. ${gyldig} A cohabitant without a joint child does not inherit without a will.`) : T(l, `Grunnbeløpet: ${gyldig}`, `Basic amount: ${gyldig}`),
      sources: T(l, 'Arveloven §§ 4, 5, 8, 9 og 12; NAV (grunnbeløpet).', 'Inheritance Act ss. 4, 5, 8, 9 and 12; NAV (basic amount).'),
    };
  },
});
