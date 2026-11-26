import { defineGuide, type Helpers } from '../../lib/guide-types';
const r = (H: Helpers) => H.M.pliktdel(H.ex.estate, H.ex.children, H.today);
const A = (H: Helpers) => H.P.arv;
export default defineGuide({
  id: 'no-testament', pays: 'no', rubrique: 'arv', order: 20, mini: 'no-testament',
  related: ['no-arv', 'no-uskiftet-bo', 'no-arveavgift'], sources: ['arveloven', 'grunnbelop'],
  local: {
    slug: 'testament', nav: 'Testament og pliktdel', card: 'Barnas pliktdel og hvor mye du fritt kan testamentere bort.',
    title: 'Testament 2026: pliktdelsarv og hva du kan bestemme selv',
    description: 'Testament 2026: regn ut barnas pliktdelsarv etter arveloven, to tredeler med tak på 15 G per barn, og hvor mye du fritt kan testamentere bort. Med formkravene.',
    h1: 'Testament: hvor mye kan du bestemme over?',
    intro: 'Skriv inn nettoformuen din og antall barn. Kalkulatoren viser pliktdelen til hvert barn og den delen du kan testamentere til hvem du vil.',
    resume: (H) => `Med testament bestemmer du hvem som skal arve deg, innenfor to grenser: barnas pliktdel og ektefellens minstearv. Pliktdelen er to tredeler av formuen du etterlater deg, men aldri mer enn ${H.num(A(H).pliktdelTakG)} ganger folketrygdens grunnbeløp til hvert barn eller hvert barns linje, i dag ${H.kr(r(H).tak)}. Med en formue på ${H.kr(H.ex.estate)} og ${H.num(H.ex.children)} barn er pliktdelen ${H.kr(r(H).perBarn)} til hvert barn, og du kan fritt råde over ${H.kr(r(H).fritt)}. I store formuer gjør taket at den frie delen blir større enn en tredel. Har du ingen barn, finnes ingen pliktdel. Testamentet må være skriftlig, og du må skrive under eller vedkjenne deg underskriften mens ${H.num(A(H).testamentsvitner)} vitner er til stede, sammen eller hver for seg. Vitnene må være fylt atten år og skal skrive under mens du er til stede. Ektefellens arv kan bare begrenses i testament hvis ektefellen har fått vite om testamentet før du dør.`,
    faqs: (H) => [
      { q: 'Hvor stor er pliktdelsarven?', a: `To tredeler av formuen arvelateren etterlater seg, fordelt likt på barna. Pliktdelen er likevel aldri større enn ${H.num(A(H).pliktdelTakG)} ganger grunnbeløpet ved arvefallet til hvert av barna eller hvert barns linje, i dag ${H.kr(r(H).tak)}. Det du eier ut over dette, kan du testamentere bort, også når det er mer enn en tredel.` },
      { q: 'Hvem kan være testamentsvitner?', a: `Du trenger ${H.num(A(H).testamentsvitner)} vitner som er fylt atten år, som er til stede når du skriver under eller vedkjenner deg underskriften, sammen eller hver for seg, og som vet at dokumentet er et testament. De trenger ikke kjenne innholdet. En disposisjon til fordel for et vitne, eller for vitnets ektefelle, samboer eller nære slekt, er ugyldig: velg vitner som ikke får noe selv.` },
      { q: 'Kan jeg testamentere bort ektefellens arv?', a: 'Ja, men bare hvis ektefellen har fått kunnskap om testamentet før du dør. Uten slikt varsel beholder ektefellen sin lovbestemte arv. Minstearven på fire eller seks ganger grunnbeløpet kan ikke tas bort uten at ektefellen er varslet. Retten til uskifte med felleseiet kan heller ikke fjernes uten videre.' },
      { q: 'Må testamentet registreres?', a: 'Nei, testamentet er gyldig når formkravene er oppfylt. Du kan likevel levere det til oppbevaring i tingretten, slik at det blir funnet når du dør. Retten opplyser ikke andre enn deg om at den har testamentet. Et testament som ligger hjemme, er like gyldig, men kan bli borte eller oversett.' },
    ],
    body: (H) => `
<h2>Testament: pliktdelen: to tredeler, med tak</h2>
<p>Etter ${H.src('arveloven', 'arveloven')} § 50 er to tredeler av formuen arvelateren etterlater seg, pliktdelsarv for livsarvingene, men pliktdelsarven er aldri større enn 15 ganger folketrygdens grunnbeløp til hvert av arvelaterens barn eller hvert barns linje. Grunnbeløpet finner du hos ${H.src('grunnbelop', 'NAV')}.</p>
${H.table(['Formue per barn', 'Pliktdel', 'Fri del'], [['Under 22,5 G', 'to tredeler', 'en tredel'], ['Over 22,5 G', '15 G per barn', 'resten']], 'Når taket på 15 G slår inn', ['l', 'l', 'l'])}
<h2>Formkravene</h2>
<p>§ 42 krever at testamentet er skriftlig, og at testator skriver under eller vedkjenner seg underskriften mens to vitner er til stede, sammen eller hver for seg. Vitnene skal vite at dokumentet er et testament og skrive under mens testator er til stede. De må være fylt atten år.</p>
<h2>Ektefellen og samboeren</h2>
<p>Etter § 10 kan ektefellens arv bare begrenses når ektefellen har fått kunnskap om testamentet. Etter § 13 kan en samboer gjennom minst fem år tilgodeses med inntil fire ganger grunnbeløpet uten hensyn til pliktdelen. Hvordan arven fordeles uten testament, ser du på siden om ${H.a('no-arv', 'arv')}.</p>`,
  },
  en: {
    slug: 'will-forced-share', nav: 'Wills and the reserved share', card: 'The children’s reserved share and what you may leave freely in Norway.',
    title: 'Wills in Norway 2026: the reserved share (pliktdel) and you',
    description: 'Wills in Norway for 2026: work out the children’s reserved share under the Inheritance Act, two thirds capped at 15 G per child, and what you may leave freely.',
    h1: 'A will in Norway: how much can you decide?',
    intro: 'Wills in Norway: enter your net estate and the number of children. The calculator shows each child’s reserved share and the part you may leave to anyone you like.',
    resume: (H) => `A will lets you decide who inherits from you in Norway, within two limits: the children’s reserved share (pliktdel) and the spouse’s minimum inheritance. The reserved share is two thirds of the estate you leave, but never more than ${H.num(A(H).pliktdelTakG)} times the National Insurance basic amount (G) for each child or each child’s line, today ${H.kr(r(H).tak)}. With an estate of ${H.kr(H.ex.estate)} and ${H.num(H.ex.children)} children, the reserved share is ${H.kr(r(H).perBarn)} per child and you are free to dispose of ${H.kr(r(H).fritt)}. In large estates the cap makes the free part bigger than one third. With no children there is no reserved share. The will must be in writing, and you must sign it or acknowledge your signature while ${H.num(A(H).testamentsvitner)} witnesses are present, together or one at a time. They must be at least eighteen and sign in your presence. A spouse’s inheritance can only be limited by will if the spouse learned of the will before your death.`,
    faqs: (H) => [
      { q: 'How large is the reserved share in Norway?', a: `Two thirds of the estate the deceased leaves, shared equally between the children. It is never more than ${H.num(A(H).pliktdelTakG)} times the basic amount at the death for each child or each child’s line, today ${H.kr(r(H).tak)}. Whatever you own beyond that can be left by will, even when it is more than one third.` },
      { q: 'Who can witness a will in Norway?', a: `You need ${H.num(A(H).testamentsvitner)} witnesses aged at least eighteen, present when you sign or acknowledge your signature, together or one at a time, who know that the document is a will. They need not know what it says. A gift in the will to a witness, or to the witness’s spouse, cohabitant or close relatives, is invalid: choose witnesses who receive nothing.` },
      { q: 'Can I leave my spouse’s share to someone else?', a: 'Yes, but only if your spouse learned of the will before you die. Without that notice the spouse keeps the statutory inheritance. The minimum of four or six times the basic amount cannot be removed unless the spouse has been told. Nor can the right to keep the community property undivided simply be taken away.' },
      { q: 'Must a Norwegian will be registered?', a: 'No, a will is valid once the formal requirements are met. You may still deposit it with the district court for safekeeping, so that it is found when you die. The court tells nobody but you that it holds the will. A will kept at home is just as valid, but may be lost or overlooked.' },
    ],
    body: (H) => `
<h2>Wills in Norway: the reserved share: two thirds, with a cap</h2>
<p>Under the ${H.src('arveloven', 'Inheritance Act')} s. 50, two thirds of the estate is reserved for the descendants, but never more than 15 times the National Insurance basic amount for each of the deceased’s children or each child’s line. The basic amount is published by ${H.src('grunnbelop', 'NAV')}.</p>
${H.table(['Estate per child', 'Reserved share', 'Free part'], [['Below 22.5 G', 'two thirds', 'one third'], ['Above 22.5 G', '15 G per child', 'the rest']], 'When the 15 G cap bites', ['l', 'l', 'l'])}
<h2>Formal requirements</h2>
<p>S. 42 requires the will to be in writing and the testator to sign or acknowledge the signature while two witnesses are present, together or one at a time. They must know the document is a will and sign in the testator’s presence. They must be at least eighteen.</p>
<h2>Spouse and cohabitant</h2>
<p>Under s. 10 a spouse’s inheritance can only be limited where the spouse has learned of the will. Under s. 13 a cohabitant of at least five years can be left up to four times the basic amount regardless of the reserved share. See ${H.a('no-arv', 'who inherits what')} for the split without a will.</p>`,
  },
});
