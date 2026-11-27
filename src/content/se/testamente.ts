import { defineGuide, type Helpers } from '../../lib/guide-types';
const r = (H: Helpers) => H.M.laglott(H.ex.estate, H.ex.children);
const A = (H: Helpers) => H.P.arv;
export default defineGuide({
  id: 'se-testamente', pays: 'se', rubrique: 'arv', order: 20, mini: 'se-testamente',
  related: ['se-arvskifte', 'se-arvsskatt', 'se-samboavtal'], sources: ['arvdabalken'],
  local: {
    slug: 'testamente', nav: 'Testamente och laglott', card: 'Barnens laglott och hur mycket du får testamentera fritt.',
    title: 'Testamente 2026: laglott och vad du får testamentera bort',
    description: 'Testamente 2026: räkna ut barnens laglott och hur stor del av kvarlåtenskapen du får testamentera fritt, med formkraven och fristen på sex månader. Gratis.',
    h1: 'Testamente: hur mycket får du bestämma över?',
    intro: 'Skriv in din kvarlåtenskap och antal barn. Räknaren visar varje barns laglott och hur mycket du får ge till vem du vill i ditt testamente.',
    resume: (H) => `Med ett testamente bestämmer du själv vem som ska ärva dig, med en gräns: dina barn har alltid rätt till sin laglott. Laglotten är hälften av den arvslott som barnet skulle ha fått enligt lag. Har du inga barn finns ingen laglott alls. Ett barn som får mindre än sin laglott genom testamentet måste själv begära jämkning inom ${H.num(A(H).jamkningManader)} månader från det att hen fick del av testamentet; annars gäller testamentet fullt ut. Testamentet ska vara skriftligt och skrivas under inför ${H.num(A(H).testamentsvittnen)} vittnen som är närvarande samtidigt och som vet att handlingen är ett testamente. Den som vill klandra testamentet som ogiltigt har också ${H.num(A(H).klanderManader)} månader på sig. Vittnena behöver inte känna till vad testamentet innehåller. Sverige har ingen arvsskatt, så fördelningen minskas inte av skatt.`,
    exemple: (H) => ({ titre: `${H.num(H.ex.children)} barn, ${H.kr(H.ex.estate)}`, texte: `Har du ${H.num(H.ex.children)} barn och en kvarlåtenskap på ${H.kr(H.ex.estate)} är varje barns laglott ${H.kr(r(H).perBarn)}, och du får testamentera fritt över ${H.kr(r(H).fritt)}.` }),
    faqs: (H) => [
      { q: 'Kan jag göra mitt barn arvlöst?', a: `Inte helt. Barnet har rätt till sin laglott, hälften av arvslotten, oavsett vad som står i testamentet. Resten får du ge till någon annan. Laglotten är dock inget som delas ut automatiskt: barnet måste begära jämkning inom ${H.num(A(H).jamkningManader)} månader efter att ha fått del av testamentet, annars går rätten förlorad.` },
      { q: 'Måste testamentet registreras?', a: 'Nej. Ärvdabalken kräver ingen registrering för att ett testamente ska gälla. Det som krävs är formen: skriftligt, din underskrift och två vittnen som är närvarande samtidigt. Efter dödsfallet ska testamentet tas in i bouppteckningen eller bifogas i bestyrkt kopia (20 kap. 5 §).' },
      { q: 'Vilka får bevittna ett testamente?', a: 'Två personer som är närvarande samtidigt när du skriver under eller intygar din underskrift, och som vet att det är ett testamente. De behöver inte känna till innehållet. Den som är under 15 år får inte vara vittne, och inte heller din make eller sambo, dina syskon eller den som är släkt eller besvågrad med dig i rätt upp- eller nedstigande led. Ingen får bevittna ett förordnande till sig själv eller till sin make, sambo eller nära släkting (10 kap. 4 §).' },
      { q: 'Vad gäller för makar med gemensamma barn?', a: 'Utan testamente ärver maken allt med fri förfoganderätt och de gemensamma barnen får efterarv. Med testamente kan ni bestämma annat över den del som inte är barnens laglott. Särkullbarn kan kräva sin laglott direkt, men makens garanti på fyra prisbasbelopp går före (3 kap. 1 §). Räknaren visar hur stor den fria delen är.' },
    ],
    body: (H) => `
<h2>Testamente: laglotten är hälften av arvslotten</h2>
<p>Enligt ${H.src('arvdabalken', 'ärvdabalken')} 7 kap. 1 § utgör hälften av den arvslott som enligt lag tillkommer en bröstarvinge hans eller hennes laglott. Arvslotten är hela kvarlåtenskapen delad på antalet barn; ett avlidet barns barn delar på dess lott. Laglotten kan alltså aldrig bli mer än hälften av det du lämnar efter dig.</p>
${H.table(['Antal barn', 'Laglott per barn', 'Fritt att testamentera'], [['1', 'hälften', 'hälften'], ['2', 'en fjärdedel var', 'hälften'], ['3', 'en sjättedel var', 'hälften'], ['Inga', '—', 'allt']], 'Laglotten som andel av kvarlåtenskapen', ['l', 'l', 'l'])}
<h2>Barnet måste själv begära jämkning</h2>
<p>Enligt 7 kap. 3 § måste bröstarvingen begära jämkning av testamentet inom ${H.num(A(H).jamkningManader)} månader efter att ha fått del av det. Det görs genom att meddela testamentstagaren eller genom att väcka talan. Tiden räknas från delgivningen, inte från dödsfallet.</p>
<h2>Formen</h2>
<p>10 kap. 1 § kräver skriftlig form och ${H.num(A(H).testamentsvittnen)} vittnen. Ett testamente som inte följer formen kan klandras inom ${H.num(A(H).klanderManader)} månader enligt 14 kap. 5 §; klandras det inte gäller det ändå. Hur arvet fördelas utan testamente visar sidan om ${H.a('se-arvskifte', 'arvskifte')}. Ett testamente kan återkallas i samma form som det upprättas, genom att handlingen förstörs eller på annat otvetydigt sätt (10 kap. 5 §).</p>`,
  },
  en: {
    slug: 'will-forced-share', nav: 'Wills and the reserved share', card: 'The children’s reserved share and what you may leave freely in Sweden.',
    title: 'Wills in Sweden 2026: the reserved share (laglott) and you',
    description: 'Wills in Sweden for 2026: work out each child’s reserved share (laglott) and how much of your estate you may leave freely, with the form and six-month limit.',
    h1: 'A will in Sweden: how much can you decide?',
    intro: 'Enter your estate and the number of children. The calculator shows each child’s reserved share and the part you may leave to anyone you like in a Swedish will.',
    resume: (H) => `A will lets you decide who inherits from you in Sweden, within one limit: your children are always entitled to their reserved share, the laglott. It is half of what the child would have inherited by law. With no children there is no reserved share at all. A child left less than the reserved share must claim it within ${H.num(A(H).jamkningManader)} months of being served with the will; otherwise the will stands in full. The will must be in writing and signed before ${H.num(A(H).testamentsvittnen)} witnesses who are present at the same time and know that the document is a will. Anyone who wants to challenge the will as invalid also has ${H.num(A(H).klanderManader)} months to do so. Sweden has no inheritance tax, so the split is not eroded by tax.`,
    exemple: (H) => ({ titre: `${H.num(H.ex.children)} children, ${H.kr(H.ex.estate)}`, texte: `With ${H.num(H.ex.children)} children and an estate of ${H.kr(H.ex.estate)}, each child’s reserved share is ${H.kr(r(H).perBarn)} and you may leave ${H.kr(r(H).fritt)} freely.` }),
    faqs: (H) => [
      { q: 'Can I disinherit my child in Sweden?', a: `Not entirely. The child is entitled to the reserved share, half of the statutory share, whatever the will says. The rest you may give to someone else. The reserved share is not paid out automatically, though: the child must claim it within ${H.num(A(H).jamkningManader)} months of being served with the will, or the right is lost.` },
      { q: 'Must a Swedish will be registered?', a: 'No. The Inheritance Code does not require registration for a will to be valid. What counts is the form: in writing, your signature and two witnesses present at the same time. After the death the will is included in the estate inventory or attached as a certified copy (ch. 20 s. 5).' },
      { q: 'Who may witness a will in Sweden?', a: 'Two people who are present together when you sign or acknowledge your signature, and who know that the document is a will. They need not know its contents. A person under 15 may not be a witness, nor may your spouse or cohabitant, your siblings or anyone related to you by blood or marriage in the direct line. Nobody may witness a gift to themselves or to their spouse, cohabitant or close relative (ch. 10 s. 4).' },
      { q: 'What applies to spouses with joint children?', a: 'Without a will the spouse inherits everything with free right of disposal and the joint children take a deferred inheritance. With a will you can decide otherwise for the part that is not the children’s reserved share. Children from another relationship can claim their reserved share at once, but the spouse’s minimum of four price base amounts ranks first (ch. 3 s. 1). The calculator shows the free part.' },
    ],
    body: (H) => `
<h2>Wills in Sweden: the reserved share is half the statutory share</h2>
<p>Under the ${H.src('arvdabalken', 'Inheritance Code')} ch. 7 s. 1, half of the share a direct descendant would take by law is the reserved share. The statutory share is the whole estate divided by the number of children; the children of a child who has died share that child’s part. The reserved shares can therefore never exceed half of what you leave.</p>
${H.table(['Children', 'Reserved share each', 'Free to leave'], [['1', 'half', 'half'], ['2', 'a quarter each', 'half'], ['3', 'a sixth each', 'half'], ['None', '—', 'everything']], 'The reserved share as a fraction of the estate', ['l', 'l', 'l'])}
<h2>The child has to claim it</h2>
<p>Under ch. 7 s. 3 the child must claim an adjustment of the will within ${H.num(A(H).jamkningManader)} months of being served with it, by notifying the beneficiary or by bringing an action. Time runs from service of the will, not from the death.</p>
<h2>Form</h2>
<p>Ch. 10 s. 1 requires writing and ${H.num(A(H).testamentsvittnen)} witnesses. A will that does not follow the form can be challenged within ${H.num(A(H).klanderManader)} months under ch. 14 s. 5; if nobody does, it stands. The page on ${H.a('se-arvskifte', 'who inherits what')} shows the split without a will.</p>`,
  },
});
