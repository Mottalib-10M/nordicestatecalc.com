import { defineHome, type Helpers } from '../../lib/guide-types';
const g = (H: Helpers, n: number) => H.kr(n * H.M.G(H.today));
const ex = (H: Helpers) => H.M.arv({ formue: H.ex.estate, ektefelle: true, samboerFellesBarn: false, barn: H.ex.children, foreldre: false, jour: H.today });
const A = (H: Helpers) => H.P.arv;
export default defineHome({
  pays: 'no', mini: 'no-start',
  sources: ['arveloven', 'ekteskapsloven', 'vergemalsloven', 'grunnbelop', 'arveavgift', 'ektepaktGebyr'],
  texte: {
    title: 'Arv, testament, uskifte og skilsmisse 2026: regn etter loven',
    description: 'Arv, testament, uskifte, ektepakt, fremtidsfullmakt og skilsmisse 2026: regn ut hvem som arver hva, pliktdelen og fristene etter arveloven og ekteskapsloven.',
    h1: 'Arv, uskifte og skilsmisse: hva gjelder for deg?',
    intro: 'Arv, testament, uskifte eller skilsmisse: velg hva som har skjedd. Du får regelen som gjelder, fristen eller beløpet, og lenken til kalkulatoren som regner på din situasjon.',
    resume: (H) => `Dette nettstedet regner på reglene som bestemmer hva som skjer med penger og eiendeler når noen dør eller et par går fra hverandre. Etter arveloven arver barna likt, og ektefellen har rett til en firedel, men minst ${H.num(A(H).ektefelleMinG)} ganger grunnbeløpet, i dag ${g(H, A(H).ektefelleMinG)}. Med ${H.kr(H.ex.estate)} og ${H.num(H.ex.children)} barn arver ektefellen ${H.kr(ex(H).partner)} og hvert barn ${H.kr(ex(H).perBarn)}. Ektefellen kan i stedet sitte i uskifte med felleseiet, og må da melde fra til tingretten innen ${H.num(A(H).uskifteMeldingDager)} dager. Barna har alltid rett til pliktdelen, to tredeler av formuen, men høyst ${g(H, A(H).pliktdelTakG)} hver. En samboer arver bare ${H.num(A(H).samboerG)} G, og bare når paret har felles barn. Ved skilsmisse deles formuen likt, om ikke ektepakt om særeie sier noe annet, og skilsmisse kan kreves etter ${H.num(H.P.skilsmisse.separasjonAr)} års separasjon. Arveavgiften er fjernet. Med en fremtidsfullmakt bestemmer du selv hvem som skal handle for deg hvis du ikke lenger kan.`,
    faqs: (H) => [
      { q: 'Hva må gjøres først når ektefellen dør?', a: `Ta stilling til om du vil sitte i uskifte eller skifte boet. Vil du bruke retten til uskifte, skal meldingen sendes til tingretten innen ${H.num(A(H).uskifteMeldingDager)} dager etter dødsfallet. Har avdøde særkullsbarn, trenger du samtykket deres. Velger dere skifte, fordeles arven etter arveloven eller testamentet, og ektefellen har sin minstearv.` },
      { q: 'Hvilke beløp endres hvert år?', a: `Grunnbeløpet i folketrygden, G. Det reguleres med virkning fra første mai og er nå ${H.kr(H.M.G(H.today))}. Ektefellens minstearv, samboerens arv og taket på pliktdelen regnes alle i G ved dødsfallet. Tinglysingsgebyret for ektepakt fastsettes også for hvert år. Andeler og frister står i loven og endres ikke årlig.` },
      { q: 'Må jeg betale skatt når jeg arver?', a: 'Ikke arveavgift: den er fjernet, og du skal ikke sende arvemelding. Arv er heller ikke skattepliktig inntekt. Du overtar derimot avdødes inngangsverdi på det du arver, og gevinsten kan bli skattepliktig når du selger. For bolig og fritidsbolig som avdøde kunne solgt skattefritt, settes inngangsverdien til markedsverdien.' },
      { q: 'Hva koster det hos myndighetene?', a: `Tinglysing av ektepakt i Ektepaktregisteret koster ${H.kr(H.P.ektepakt.tinglysingGebyr)}. Et testament og en fremtidsfullmakt kan du lage uten offentlige gebyrer, så lenge formkravene er oppfylt. Hva en advokat tar for å skrive dokumentene, er ikke regulert. Satser som ikke er publisert av myndighetene, viser vi ikke.` },
      { q: 'Hva bør samboere tenke på?', a: `At loven behandler samboere helt annerledes enn ektefeller. En samboer arver bare når paret har, har hatt eller venter barn sammen, og da ${H.num(A(H).samboerG)} ganger grunnbeløpet. Samboere har ingen rett til uskifte med alt og ingen likedeling ved brudd. Den som vil sikre samboeren ut over dette, må skrive testament og en samboeravtale.` },
      { q: 'Kan jeg stole på kalkulatorene?', a: 'Kalkulatorene bruker lovens hovedregler på opplysningene du skriver inn, og hver side oppgir paragrafen og lenker til lovteksten på Lovdata. Et testament, en ektepakt, tidligere gaver eller skjevdeling kan endre resultatet, og kalkulatoren sier fra der det har betydning. I en tvist er det retten som avgjør.' },
    ],
    body: (H) => `
<h2>Arv, testament og uskifte: når noen dør</h2>
<p>${H.src('arveloven', 'Arveloven')} bestemmer hvem som arver og hvor mye. Se ${H.a('no-arv', 'hvem som arver hva')}, og om du kan sitte i ${H.a('no-uskiftet-bo', 'uskiftet bo')} i stedet for å skifte. Minstearven og taket på pliktdelen følger ${H.src('grunnbelop', 'grunnbeløpet')}.</p>
${H.table(['Regel', 'I dag'], [['Ektefellens minstearv med barn (4 G)', g(H, A(H).ektefelleMinG)], ['Ektefellens minstearv uten barn (6 G)', g(H, A(H).ektefelleMinGForeldre)], ['Samboer med felles barn (4 G)', g(H, A(H).samboerG)], ['Tak på pliktdelen per barn (15 G)', g(H, A(H).pliktdelTakG)], ['Frist for melding om uskifte', `${H.num(A(H).uskifteMeldingDager)} dager`]], 'Beløp og frister etter arveloven', ['l', 'r'])}
<h2>Testament og arveavgift</h2>
<p>I et ${H.a('no-testament', 'testament')} kan du råde over det som ikke er barnas pliktdel eller ektefellens minstearv. ${H.src('arveavgift', 'Skatteetaten')} bekrefter at arveavgiften er fjernet; hva som skjer med skatten ved et senere salg, står under ${H.a('no-arveavgift', 'arveavgift og gevinst')}.</p>
<h2>Par og skilsmisse</h2>
<p>${H.src('ekteskapsloven', 'Ekteskapsloven')} har likedeling som hovedregel. En ${H.a('no-ektepakt', 'ektepakt')} kan gjøre formue til særeie, og gebyret for tinglysing står hos ${H.src('ektepaktGebyr', 'Brønnøysundregistrene')}. ${H.a('no-skilsmisse', 'Skilsmisse')} kan kreves etter ett års separasjon eller to års samlivsbrudd, og foreldre med barn under ${H.num(H.P.skilsmisse.meklingBarnAlder)} år må møte til mekling.</p>
<h2>Fremtidsfullmakt</h2>
<p>${H.src('vergemalsloven', 'Vergemålsloven')} lar deg peke ut hvem som skal ta seg av økonomien og personlige forhold hvis du selv ikke lenger kan. ${H.a('no-fremtidsfullmakt', 'Sjekk formkravene')}: skriftlig, to vitner til stede sammen, og fullmektigen kan ikke være vitne.</p>
<h2>Slik bruker du kalkulatorene</h2>
<p>Hver kalkulator starter med det samme eksemplet, en gift forelder som dør og etterlater ektefelle, to barn og et dødsbo, slik at du ser regelen før du skriver inn egne tall. Alt regnes ut i nettleseren din; ingenting sendes eller lagres hos oss. Hver side viser hvilken paragraf som brukes, og lenker til lovteksten, så du kan kontrollere regelen selv. Beløp som følger grunnbeløpet, oppdateres når det nye beløpet trer i kraft første mai, og satser for neste år legges inn først når de er vedtatt.</p>`,
  },
});
