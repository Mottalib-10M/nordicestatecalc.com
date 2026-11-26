import { defineGuide, type Helpers } from '../../lib/guide-types';

// Exemple du texte : le personnage du site (EX.se), marié, deux enfants communs ; variante avec un särkullbarn.
const ex = (H: Helpers) => H.M.arv({ kvarlatenskap: H.ex.estate, gift: true, gemensammaBarn: H.ex.children, sarkullbarn: 0, egenDel: H.ex.spouseOwn, jour: H.today });
const sar = (H: Helpers) => H.M.arv({ kvarlatenskap: H.ex.estate, gift: true, gemensammaBarn: 1, sarkullbarn: 1, egenDel: H.ex.spouseOwn, jour: H.today });
const garanti = (H: Helpers) => H.kr(H.P.arv.makeMinimumPbb * H.M.pbb(H.today));

export default defineGuide({
  id: 'se-arvskifte',
  pays: 'se',
  rubrique: 'deces',
  order: 12,
  mini: 'se-arvskifte',
  related: [],
  sources: ['arvdabalken', 'aktenskapsbalken', 'prisbasbelopp'],
  local: {
    slug: 'arvskifte',
    nav: 'Arvskifte: vem får vad',
    card: 'Arvsordningen räknad på ert dödsbo: make, barn och särkullbarn.',
    title: 'Arvskifte 2026: vem ärver vad, make, barn och särkullbarn',
    description: 'Arvskifte 2026: räkna ut vad maken, de gemensamma barnen och särkullbarnen ärver enligt ärvdabalken, med makens garanti på fyra prisbasbelopp. Gratis.',
    h1: 'Arvskifte: vem ärver vad i dödsboet?',
    intro: 'Arvskifte: skriv in den dödes del efter bodelningen och vilka som finns kvar. Räknaren fördelar arvet enligt ärvdabalken.',
    resume: (H) => {
      const r = ex(H); const s = sar(H);
      return `Ett arvskifte fördelar det som blir kvar när dödsboets skulder är betalda och, om den döde var gift, när bodelningen är gjord. Ärvdabalken bestämmer ordningen. Var den döde gift ärver maken allt med fri förfoganderätt, och de gemensamma barnen får vänta: de har rätt till efterarv när den andra maken dör. I exemplet, ${H.kr(H.ex.estate)} och två gemensamma barn, ärver maken ${H.kr(r.make)} nu och varje barn har en efterarvsrätt som i dag motsvarar ${H.kr(r.efterarvPerBarn)}. Ett särkullbarn, alltså ett barn som inte är makens, får däremot ut sin arvslott direkt, om det inte avstår till förmån för maken. Maken har alltid rätt att få ut så mycket att hen tillsammans med sin egen del når fyra prisbasbelopp, i dag ${garanti(H)}. Med ett gemensamt barn och ett särkullbarn i stället får särkullbarnet ${H.kr(s.sarkullPerBarn)} vid arvskiftet. Arvskiftet ska skrivas ner i en handling som alla delägare skriver under.`;
    },
    faqs: (H) => [
      { q: 'Måste arvskiftet göras inom en viss tid?', a: 'Nej, lagen sätter ingen sista dag för arvskiftet. Bouppteckningen har däremot en frist: den ska förrättas inom tre månader från dödsfallet. Arvskiftet kan göras när skulderna är betalda och alla delägare är överens. Om någon delägare vill skifta och de andra inte vill, kan tingsrätten utse en skiftesman som gör skiftet.' },
      { q: 'Vad är fri förfoganderätt för maken?', a: 'Maken äger arvet och får använda det, sälja det och leva på det. Hen får däremot inte ge bort en väsentlig del eller testamentera bort det som de gemensamma barnen ska få i efterarv. När maken dör räknas barnens efterarv som en andel av makens dödsbo, inte som ett fast belopp i kronor.' },
      { q: 'Kan ett särkullbarn vänta med sitt arv?', a: `Ja. Ett särkullbarn kan avstå från att få ut sitt arv direkt och i stället få efterarv när maken dör, på samma sätt som de gemensamma barnen. Det är frivilligt. Att avstå ändrar ingenting i makens garanti på ${garanti(H)}, som gäller oavsett.` },
      { q: 'Vem skriver under arvskifteshandlingen?', a: 'Alla dödsbodelägare: maken, arvingarna och eventuella universella testamentstagare. Handlingen behöver inga vittnen och registreras inte hos Skatteverket. Ingår en fastighet behövs den för att söka lagfart hos Lantmäteriet. Har en skiftesman förordnats skriver hen under i stället för att delägarna gör det.' },
    ],
    body: (H) => `
<h2>Ordningen i ärvdabalken</h2>
<p>Närmast till arv är den dödes barn, som ärver lika delar; är ett barn dött träder dess barn i dess ställe (${H.src('arvdabalken', 'ärvdabalken')} 2 kap. 1 §). Finns inga barn ärver föräldrarna hälften var, och i en avliden förälders ställe syskonen. Sambor och kusiner ärver inte utan testamente; finns ingen arvinge alls går arvet till Allmänna arvsfonden.</p>
<h2>Gift: maken före de gemensamma barnen</h2>
<p>Enligt 3 kap. 1 § ärver maken hela kvarlåtenskapen. De gemensamma barnen får efterarv när maken dör, beräknat som en andel av makens bo. Ett särkullbarn får sin arvslott direkt. Garantin på fyra prisbasbelopp (i dag ${garanti(H)}) räknas tillsammans med vad maken fick vid bodelningen och sin enskilda egendom; den går före särkullbarnets arv.</p>
${H.table(['Situation', 'Maken', 'Barnen'], [['Gift, bara gemensamma barn', 'allt, med fri förfoganderätt', 'efterarv'], ['Gift, särkullbarn', 'resten', 'särkullbarnet direkt'], ['Ogift', '—', 'lika delar']], 'Arvsordningen i korthet', ['l', 'l', 'l'])}
<h2>Före arvskiftet</h2>
<p>Först görs bodelningen mellan makarna enligt ${H.src('aktenskapsbalken', 'äktenskapsbalken')}, sedan bouppteckningen, sedan betalas skulderna. Det som återstår är kvarlåtenskapen som räknaren fördelar. Ett testamente kan ändra fördelningen, men barnen har alltid rätt till sin laglott.</p>
`,
  },
  en: {
    slug: 'estate-distribution',
    nav: 'Who inherits what',
    card: 'The Swedish order of inheritance applied to your estate.',
    title: 'Inheritance in Sweden 2026: who gets what, spouse, children',
    description: 'Inheritance in Sweden for 2026: what the spouse, joint children and children from another relationship inherit, with the spouse’s minimum. Free calculator.',
    h1: 'Inheritance in Sweden: who gets what from the estate (arvskifte)?',
    intro: 'Enter the deceased’s share after the property division and who survives. The calculator applies the Swedish Inheritance Code.',
    resume: (H) => {
      const r = ex(H); const s = sar(H);
      return `An arvskifte (the formal sharing out of an estate in Sweden) divides what is left once the estate’s debts are paid and, for a married person, once the property division between the spouses is done. The Inheritance Code sets the order. If the deceased was married, the spouse inherits everything with free right of disposal, and the joint children wait: they have a right to a deferred inheritance when the second spouse dies. In the example, ${H.kr(H.ex.estate)} and two joint children, the spouse inherits ${H.kr(r.make)} now and each child holds a deferred share worth ${H.kr(r.efterarvPerBarn)} today. A child who is not the spouse’s child (särkullbarn) receives their share at once, unless they choose to wait. The spouse is always entitled to enough to reach four price base amounts with their own property, today ${garanti(H)}. With one joint child and one child from another relationship, that child receives ${H.kr(s.sarkullPerBarn)} at the sharing out. The sharing out is recorded in a document signed by every party to the estate.`;
    },
    faqs: (H) => [
      { q: 'Is there a deadline for sharing out an estate in Sweden?', a: 'No statutory deadline applies to the sharing out itself. The estate inventory (bouppteckning) must be held within three months of the death. The sharing out can happen once the debts are paid and all parties agree. If one party wants it and others refuse, the district court can appoint an estate divider (skiftesman) to carry it out.' },
      { q: 'What does free right of disposal mean for the spouse?', a: 'The spouse owns what they inherit and may use it, sell it and live on it. They may not give away a substantial part of it or leave the joint children’s deferred share to someone else by will. When the spouse dies, the children’s deferred inheritance is counted as a fraction of the spouse’s estate, not as a fixed sum in kronor.' },
      { q: 'Can a child from another relationship wait for their inheritance?', a: `Yes. That child may give up the immediate share and instead take a deferred inheritance when the spouse dies, like the joint children. It is voluntary. Waiting changes nothing in the spouse’s minimum of ${garanti(H)}, which applies in every case.` },
      { q: 'Who signs the Swedish estate distribution document?', a: 'Every party to the estate: the spouse, the heirs and any residuary beneficiary under a will. No witnesses are needed and the document is not registered with the Tax Agency. If the estate includes real property, the document is needed to register the new owner with Lantmäteriet. An appointed estate divider signs instead of the parties.' },
    ],
    body: (H) => `
<h2>Inheritance in Sweden: the order in the Inheritance Code</h2>
<p>The nearest heirs are the deceased’s children, in equal shares; a child who has died is replaced by their own children (${H.src('arvdabalken', 'Inheritance Code')} ch. 2 s. 1). With no children, each parent takes half, and siblings take the place of a parent who has died. Cohabitants (sambor) and cousins inherit nothing without a will.</p>
<h2>Married: the spouse before the joint children</h2>
<p>Under ch. 3 s. 1 the spouse inherits the whole estate. Joint children receive a deferred inheritance when the spouse dies, calculated as a fraction of the spouse’s estate. A child from another relationship receives their share at once. The minimum of four price base amounts (today ${garanti(H)}) counts what the spouse received at the property division and their separate property; it ranks before that child’s inheritance.</p>
${H.table(['Situation', 'Spouse', 'Children'], [['Married, joint children only', 'everything, free disposal', 'deferred share'], ['Married, child from another relationship', 'the rest', 'that child at once'], ['Not married', '—', 'equal shares']], 'The order of inheritance in brief', ['l', 'l', 'l'])}
<h2>Before the sharing out</h2>
<p>First the property division between the spouses under the ${H.src('aktenskapsbalken', 'Marriage Code')}, then the estate inventory, then the debts. What remains is the estate the calculator divides. A will can change the shares, but children always keep their reserved share (laglott).</p>
`,
  },
});
