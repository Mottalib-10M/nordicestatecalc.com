import { defineHome, type Helpers } from '../../lib/guide-types';
const ex = (H: Helpers) => H.M.arv({ formue: H.ex.estate, aegtefaelle: true, boern: H.ex.children, egen: H.ex.spouseOwn, jour: H.today });
const bo = (H: Helpers, aar: string) => H.M.boafgift(H.ex.estate / 2, `${aar}-06-01`);
const S = (H: Helpers) => H.P.skilsmisse;
export default defineHome({
  pays: 'dk', mini: 'dk-start',
  sources: ['arveloven', 'arvBeloeb', 'doedsboskifteloven', 'boafgiftSatser', 'aegtefaelleloven', 'aegteskabsloven', 'gebyr2026', 'fremtidsfuldmagt'],
  texte: {
    title: 'Arv, dødsbo, boafgift og skilsmisse 2026: regn efter loven',
    description: 'Arv, testamente, dødsbo, boafgift, ægtepagt, fremtidsfuldmagt og skilsmisse 2026: beregn hvem der arver hvad, afgiften og fristerne efter lovens regler.',
    h1: 'Arv, dødsbo og skilsmisse: hvad gælder for dig?',
    intro: 'Arv, dødsbo, boafgift eller skilsmisse: vælg, hvad der er sket. Du får reglen, der gælder, fristen eller beløbet, og linket til den beregner, der regner på din situation.',
    resume: (H) => `Dette websted regner på de regler, der bestemmer, hvad der sker med penge og ejendele, når nogen dør, eller et par går fra hinanden. Efter arveloven arver ægtefællen halvdelen, når der er børn, og børnene deler resten: med ${H.kr(H.ex.estate)} og ${H.num(H.ex.children)} børn arver ægtefællen ${H.kr(ex(H).aegtefaelle)} og hvert barn ${H.kr(ex(H).perBarn)}. Ægtefællen kan altid udtage op til ${H.kr(H.M.suppleringsarv(H.today))} i alt og kan vælge uskiftet bo med fælles børn. Tvangsarven er en fjerdedel af arvelodden, så tre fjerdedele kan testamenteres frit. Af børnenes arv betales boafgift på ${H.pct(H.P.boafgift.sats, 0)} over et bundfradrag på ${H.kr(bo(H, '2026').bund)} i 2026 og ${H.kr(bo(H, '2027').bund)} i 2027; ægtefællen er fritaget. Små boer under ${H.kr(H.M.boudlaegGraense(H.today))} udlægges uden skifte. Ved skilsmisse deles formuen lige, medmindre en tinglyst ægtepagt har gjort den til særeje. Er I enige, kan I blive skilt straks, og gebyret er ${H.kr(S(H).gebyr[0].v)} i 2026.`,
    faqs: (H) => [
      { q: 'Hvad sker der først, når en pårørende dør?', a: 'Skifteretten får besked om dødsfaldet og tager kontakt til den nærmeste pårørende for at afklare, hvordan boet skal behandles. Skifteformen afhænger af boets størrelse og af, hvem der er arvinger: boudlæg, ægtefælleudlæg, uskiftet bo, privat skifte eller bobestyrer. Rør ikke afdødes konti, før skifteformen er afgjort.' },
      { q: 'Hvilke beløb ændres hvert år?', a: `Bundfradraget for boafgift, beløbsgrænsen for ægtefællens suppleringsarv, loftet for et barns tvangsarv, grænsen for boudlæg og gebyrerne til Familieretshuset. De reguleres pr. 1. januar. Beregnerne bruger de beløb, der gælder på den dato, du vælger, og viser 2027-tallene, hvor de er offentliggjort. Arveandele og frister står i loven og ændres ikke årligt.` },
      { q: 'Hvem betaler boafgift?', a: `Dødsboet betaler afgiften, før arven udloddes. Arv til ægtefællen er afgiftsfri. Børn, børnebørn, forældre og en samlever gennem to år betaler ${H.pct(H.P.boafgift.sats, 0)} af det, der overstiger bundfradraget for hele boet. Andre arvinger betaler desuden en tillægsboafgift på ${H.pct(H.P.boafgift.tillaeg, 0)}.` },
      { q: 'Hvad koster det hos myndighederne?', a: `Et privat skifte koster ${H.kr(H.P.doedsbo.skifteafgift)} i retsafgift og yderligere ${H.kr(H.P.doedsbo.skifteafgiftTillaeg)}, hvis arvebeholdningen overstiger ${H.kr(H.P.doedsbo.skifteafgiftGraense)}. En notarforretning, for eksempel ved testamente eller fremtidsfuldmagt, koster ${H.kr(H.P.notar.afgift)}. En anmodning om skilsmisse koster ${H.kr(S(H).gebyr[0].v)} i 2026 og ${H.kr(S(H).gebyr[1].v)} i 2027.` },
      { q: 'Hvad bør ugifte samlevende tænke på?', a: `At loven behandler samlevende helt anderledes end ægtefæller. En samlever arver intet uden testamente, har ingen ret til uskiftet bo og er ikke fritaget for boafgift. Har parret boet sammen i to år, betales dog kun den almindelige boafgift på ${H.pct(H.P.boafgift.sats, 0)}. Den, der vil sikre sin samlever, skal skrive testamente og gennemgå begunstigelserne på forsikringer og pensioner.` },
      { q: 'Kan jeg stole på beregnerne?', a: 'Beregnerne anvender lovens hovedregler på de oplysninger, du indtaster, og hver side angiver paragraffen og linker til lovteksten på Retsinformation. Et testamente, en ægtepagt eller tidligere gaver kan ændre resultatet, og beregneren siger til, hvor det har betydning. I en tvist er det skifteretten eller Familieretshuset, der afgør sagen.' },
    ],
    body: (H) => `
<h2>Arv, dødsbo og boafgift: når nogen dør</h2>
<p>${H.src('doedsboskifteloven', 'Dødsboskifteloven')} bestemmer, hvordan et ${H.a('dk-doedsbo', 'dødsbo')} behandles, og ${H.src('arveloven', 'arveloven')}, hvem der ${H.a('dk-arv', 'arver hvad')}. Den længstlevende ægtefælle kan vælge ${H.a('dk-uskiftet-bo', 'uskiftet bo')} med fælles børn.</p>
${H.table(['Beløb', '2026'], [['Ægtefællens suppleringsarv, i alt op til', H.kr(H.M.suppleringsarv(H.today))], ['Loft for et barns tvangsarv, hvis testamentet siger det', H.kr(H.M.tvangsarvLoft(H.today))], ['Boudlæg uden skifte, aktiver op til', H.kr(H.M.boudlaegGraense(H.today))], ['Retsafgift ved privat skifte', H.kr(H.P.doedsbo.skifteafgift)]], 'Beløbsgrænser ved dødsfald i 2026', ['l', 'r'])}
<p>Grænserne står i ${H.src('arvBeloeb', 'reguleringsbekendtgørelsen for arveloven')}; tallene for 2027 tilføjes, når de er udstedt.</p>
<h2>Testamente og boafgift</h2>
<p>Med et ${H.a('dk-testamente', 'testamente')} råder du over tre fjerdedele af din formue. ${H.a('dk-arveafgift', 'Boafgiften')} afhænger af, hvem der arver; ${H.src('boafgiftSatser', 'Skatteministeriet')} offentliggør satser og bundfradrag for både 2026 og 2027.</p>
${H.table(['', '2026', '2027'], [['Bundfradrag for boafgift', H.kr(bo(H, '2026').bund), H.kr(bo(H, '2027').bund)], ['Afgiftsfri gave til børn pr. år', H.kr(H.P.boafgift.gaveBundfradrag[0].v), H.kr(H.P.boafgift.gaveBundfradrag[1].v)], ['Gebyr for skilsmisse', H.kr(S(H).gebyr[0].v), H.kr(S(H).gebyr[1].v)]], 'Beløb, der er offentliggjort for begge år', ['l', 'r', 'r'])}
<h2>Par og skilsmisse</h2>
<p>${H.src('aegtefaelleloven', 'Lov om ægtefællers økonomiske forhold')} har ligedeling som udgangspunkt; en ${H.a('dk-aegtepagt', 'ægtepagt')} kan gøre formue til særeje og skal tinglyses. ${H.src('aegteskabsloven', 'Ægteskabsloven')} giver ret til ${H.a('dk-skilsmisse', 'skilsmisse')} straks ved enighed og ellers efter seks måneders separation. Gebyrerne står i ${H.src('gebyr2026', 'gebyrbekendtgørelsen')}.</p>
<h2>Fremtidsfuldmagt</h2>
<p>${H.src('fremtidsfuldmagt', 'Lov om fremtidsfuldmagter')} lader dig vælge, hvem der skal handle for dig, hvis du ikke længere selv kan. Se ${H.a('dk-fremtidsfuldmagt', 'hvad den koster, og hvordan den sættes i kraft')}.</p>
<h2>Sådan bruger du beregnerne</h2>
<p>Hver beregner begynder med det samme eksempel, en gift forælder, der dør og efterlader ægtefælle, to børn og et dødsbo, så du ser reglen, før du indtaster dine egne tal. Alt regnes ud i din browser; intet sendes eller gemmes hos os. Hver side viser, hvilken paragraf der bruges, og linker til lovteksten, så du selv kan kontrollere reglen. Beløb for næste år tilføjes først, når de er fastsat i en bekendtgørelse eller offentliggjort af ministeriet.</p>`,
  },
});
