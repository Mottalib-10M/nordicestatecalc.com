import { defineGuide, type Helpers } from '../../lib/guide-types';
const S = (H: Helpers) => H.P.skilsmisse;
export default defineGuide({
  id: 'no-skilsmisse', pays: 'no', rubrique: 'par', order: 31, mini: 'no-skilsmisse',
  related: ['no-ektepakt', 'no-arv', 'no-testament'], sources: ['ekteskapsloven'],
  local: {
    slug: 'skilsmisse', nav: 'Skilsmisse: når og hvordan', card: 'Datoen dere tidligst kan bli skilt, etter separasjon eller samlivsbrudd.',
    title: 'Skilsmisse 2026: separasjon, ventetid og dato for skilsmisse',
    description: 'Skilsmisse 2026: regn ut datoen dere tidligst kan kreve skilsmisse, etter ett års separasjon eller to års samlivsbrudd, og se når mekling er påkrevd. Gratis.',
    h1: 'Skilsmisse: når kan dere bli skilt?',
    intro: 'Skriv inn datoen for separasjonen eller for samlivsbruddet, og om dere har felles barn under 16 år. Kalkulatoren viser datoen skilsmisse tidligst kan kreves.',
    resume: (H) => `I Norge går veien til skilsmisse som regel gjennom separasjon. En ektefelle som ikke finner å kunne fortsette samlivet, kan kreve separasjon, og det trengs ingen begrunnelse. Når dere har vært separert i minst ${H.num(S(H).separasjonAr)} år, kan hver av dere kreve skilsmisse. Gis separasjonen i dag, ${H.date(H.today)}, kan skilsmisse altså kreves fra ${H.date(H.M.skilsmisseDato(H.today, true))}. Det er også mulig å bli skilt uten separasjon når samlivet har vært brutt i minst ${H.num(S(H).bruddAr)} år: et brudd i dag gir rett til skilsmisse fra ${H.date(H.M.skilsmisseDato(H.today, false))}. Har dere felles barn under ${H.num(S(H).meklingBarnAlder)} år, må dere møte til mekling og få meklingsattest før saken kan sendes inn. Søknaden går til statsforvalteren. Flytter dere sammen igjen i separasjonstiden, blir separasjonen uten virkning, bortsett fra kortvarige forsøk på å gjenoppta samlivet. Formuen deles etter stillingen den dagen begjæringen kom inn.`,
    faqs: (H) => [
      { q: 'Hvor lenge må vi være separert før skilsmisse?', a: `Minst ${H.num(S(H).separasjonAr)} år. Tiden regnes fra separasjonen ble gitt, ikke fra søknaden ble sendt. Etter det kan hver av dere kreve skilsmisse, også om den andre ikke vil. Skilsmissen kommer ikke av seg selv: en av dere må søke statsforvalteren om skilsmisse når året er gått.` },
      { q: 'Kan vi bli skilt uten å søke separasjon først?', a: `Ja, hvis samlivet faktisk har vært brutt i minst ${H.num(S(H).bruddAr)} år. Da kan hver av dere kreve skilsmisse direkte. Dere må kunne sannsynliggjøre når bruddet skjedde, for eksempel med ulike adresser i Folkeregisteret. De fleste velger separasjon fordi det halverer ventetiden og gir en klar dato.` },
      { q: 'Når er mekling påkrevd?', a: `Ektefeller med felles barn under ${H.num(S(H).meklingBarnAlder)} år skal møte til mekling før saken om separasjon eller skilsmisse bringes inn for statsforvalteren eller retten. Formålet er en avtale om foreldreansvar, samvær og hvor barna skal bo fast. Meklingsattesten legges ved søknaden. Uten felles barn under denne alderen trengs ingen mekling.` },
      { q: 'Hva skjer om vi flytter sammen igjen?', a: 'En separasjon blir uten rettsvirkning dersom ektefellene fortsetter eller gjenopptar samlivet. Da må dere søke separasjon på nytt, og ventetiden starter forfra. Loven gjør unntak for samliv i en overgangstid inntil samlivet blir brutt, og for kortvarige forsøk på å gjenoppta samlivet.' },
    ],
    body: (H) => `
<h2>To veier til skilsmisse</h2>
${H.table(['Grunnlag', 'Ventetid', 'Lovhjemmel'], [['Separasjon', 'ett år fra separasjonen', '§ 21'], ['Faktisk samlivsbrudd', 'to år fra bruddet', '§ 22']], 'Ekteskapsloven kapittel 4', ['l', 'l', 'l'])}
<p>Etter ${H.src('ekteskapsloven', 'ekteskapsloven')} § 20 kan en ektefelle som ikke finner å kunne fortsette samlivet, kreve separasjon. § 21 gir hver av ektefellene rett til skilsmisse når de har vært separert i minst ett år, og § 22 når samlivet har vært brutt i minst to år.</p>
<h2>Mekling</h2>
<p>§ 26 pålegger ektefeller med felles barn under 16 år å møte til mekling før saken bringes inn. Meklingen skjer ved familievernkontoret eller hos en annen godkjent mekler, og attesten er gyldig i en begrenset tid: søk kort tid etter at dere har fått den. Meklingen handler om barna, ikke om pengene eller om hvem som har skylden for bruddet.</p>
<h2>Delingen av formuen</h2>
<p>Det som skal deles, er etter § 60 formuen hver av dere hadde da begjæringen om separasjon eller skilsmisse kom inn til statsforvalteren, eller da samlivet ble brutt dersom det skjedde først. Det dere tjener etterpå, deles ikke. Hovedregelen er likedeling, med mindre dere har ${H.a('no-ektepakt', 'ektepakt om særeie')} eller krever skjevdeling. Husk også å se over ${H.a('no-testament', 'testamentet')}: en fraskilt ektefelle arver ikke etter loven.</p>`,
  },
  en: {
    slug: 'divorce', nav: 'Divorce: when and how', card: 'The earliest date you can divorce in Norway, after separation or living apart.',
    title: 'Divorce in Norway 2026: separation, waiting time and dates',
    description: 'Divorce in Norway for 2026: work out the earliest date you can claim a divorce, after one year of separation or two years apart, and when mediation is required.',
    h1: 'Divorce in Norway: when can you be divorced?',
    intro: 'Divorce in Norway: enter the date of the separation or of the break-up, and whether you have joint children under 16. The calculator shows the earliest date a divorce can be claimed.',
    resume: (H) => `In Norway the usual route to divorce goes through a legal separation. A spouse who finds they cannot continue living together may claim separation, and no reason is needed. Once you have been separated for at least ${H.num(S(H).separasjonAr)} year, either of you can claim a divorce. If the separation is granted today, ${H.date(H.today)}, divorce can be claimed from ${H.date(H.M.skilsmisseDato(H.today, true))}. It is also possible to divorce without a separation where you have in fact lived apart for at least ${H.num(S(H).bruddAr)} years: a break-up today gives the right to divorce from ${H.date(H.M.skilsmisseDato(H.today, false))}. If you have joint children under ${H.num(S(H).meklingBarnAlder)}, you must attend mediation and obtain a certificate before applying. The application goes to the County Governor (statsforvalteren). If you move back in together during the separation, it loses its effect, apart from short attempts to resume living together. Property is divided as it stood on the day the application was received.`,
    faqs: (H) => [
      { q: 'How long must we be separated before divorce in Norway?', a: `At least ${H.num(S(H).separasjonAr)} year. Time runs from the date the separation was granted, not from when you applied. After that either of you can claim a divorce, even if the other does not want it. The divorce does not happen by itself: one of you must apply to the County Governor once the year has passed.` },
      { q: 'Can we divorce in Norway without a separation first?', a: `Yes, if you have in fact lived apart for at least ${H.num(S(H).bruddAr)} years. Either of you can then claim a divorce directly. You must be able to show when the break-up happened, for example with different registered addresses. Most couples choose separation because it halves the waiting time and gives a clear date.` },
      { q: 'When is mediation required in Norway?', a: `Spouses with joint children under ${H.num(S(H).meklingBarnAlder)} must attend mediation before a separation or divorce case is brought before the County Governor or the court. The aim is an agreement on parental responsibility, contact and where the children live. The mediation certificate is attached to the application. Without joint children under that age, no mediation is needed.` },
      { q: 'What happens if we move back in together?', a: 'A separation has no legal effect if the spouses continue or resume living together. You then have to apply for separation again, and the waiting time starts afresh. The Act makes an exception for living together during a transitional period until the break-up, and for short attempts to resume living together.' },
    ],
    body: (H) => `
<h2>Divorce in Norway: two routes to divorce</h2>
${H.table(['Basis', 'Waiting time', 'Section'], [['Separation', 'one year from the separation', 's. 21'], ['Living apart in fact', 'two years from the break-up', 's. 22']], 'Marriage Act, chapter 4', ['l', 'l', 'l'])}
<p>Under the ${H.src('ekteskapsloven', 'Marriage Act')} s. 20 a spouse who finds they cannot continue living together may claim separation. S. 21 entitles either spouse to a divorce after at least one year of separation, and s. 22 after at least two years of living apart.</p>
<h2>Mediation</h2>
<p>S. 26 requires spouses with joint children under 16 to attend mediation before the case is brought. It takes place at a family counselling office or with another approved mediator, and the certificate is valid for a limited time: apply soon after you receive it. Mediation is about the children, not about money or about who is to blame.</p>
<h2>Dividing the property</h2>
<p>Under s. 60 what is divided is what each of you owned when the application for separation or divorce reached the County Governor, or when you stopped living together if that came first. What you earn afterwards is not shared. The main rule is equal division, unless you have a ${H.a('no-ektepakt', 'marital agreement on separate property')} or claim unequal division. Review your ${H.a('no-testament', 'will')} too: a divorced spouse does not inherit by law.</p>`,
  },
});
