import { defineGuide, type Helpers } from '../../lib/guide-types';
const avg = (H: Helpers) => H.kr(H.P.skilsmassa.ansokningsavgift);
export default defineGuide({
  id: 'se-dodsbo', pays: 'se', rubrique: 'deces', order: 11, mini: 'se-dodsbo',
  related: ['se-bouppteckning', 'se-arvskifte', 'se-samboavtal'], sources: ['arvdabalken', 'sambolagen', 'domstolsavgifter'],
  local: {
    slug: 'dodsbo', nav: 'Dödsbo: vilka bestämmer', card: 'Vilka som är dödsbodelägare och vad de måste vara överens om.',
    title: 'Dödsbo 2026: vilka är dödsbodelägare och vem bestämmer?',
    description: 'Dödsbo 2026: se vilka som är dödsbodelägare efter make, sambo, barn och testamente, vad alla måste skriva under och när tingsrätten utser en boutredningsman.',
    h1: 'Dödsbo: vilka är delägare och vem får bestämma?',
    intro: 'Ange om den döde var gift eller sambo, antal barn och om det finns testamente. Räknaren listar dödsbodelägarna, alltså de som tillsammans förvaltar dödsboet.',
    resume: (H) => `Ett dödsbo är den dödes tillgångar och skulder, och det företräds av dödsbodelägarna tills arvskiftet är gjort. Delägare är enligt ärvdabalken den efterlevande maken eller sambon, arvingarna och de universella testamentstagarna, alltså de som enligt testamente får allt eller en andel. Maken är delägare så länge bodelningen inte är gjord; sambon bara om hen begär bodelning. I exemplet, en gift förälder med ${H.num(H.ex.children)} barn, finns alltså tre delägare. Delägarna förvaltar egendomen gemensamt och företräder dödsboet utåt: banken, mäklaren och Lantmäteriet kräver allas underskrift. Bara åtgärder som inte kan vänta får göras utan en delägare som inte kan nås. Kommer delägarna inte överens kan vem som helst av dem begära att tingsrätten utser en boutredningsman som tar över förvaltningen; ansökan kostar ${avg(H)}. Den dödes skulder ska betalas ur dödsboet innan något delas ut till delägarna.`,
    faqs: (H) => [
      { q: 'Måste alla dödsbodelägare skriva under?', a: 'Ja, som huvudregel. Delägarna förvaltar dödsboet gemensamt, så en försäljning av bostaden, ett avslutat konto eller en uppsägning av hyresavtalet kräver att alla är med. I praktiken ger delägarna ofta en av sig fullmakt att sköta löpande ärenden. Brådskande åtgärder, som att betala en räkning som annars ger skada, får göras även om en delägare inte kan nås.' },
      { q: 'Är en sambo dödsbodelägare?', a: 'Bara om den efterlevande sambon begär bodelning av samboegendomen, och då fram till att bodelningen är gjord. En sambo ärver inte enligt lag. Finns ett testamente som ger sambon hela kvarlåtenskapen eller en andel av den är hen delägare som universell testamentstagare, på samma sätt som en arvinge.' },
      { q: 'Vad gör en boutredningsman?', a: `En boutredningsman utses av tingsrätten när en delägare begär det, och tar över förvaltningen från delägarna. Hen betalar skulderna, säljer det som behöver säljas och förbereder arvskiftet. Arvodet betalas av dödsboet. Ansökningsavgiften är ${avg(H)}. Det är en utväg när delägarna inte kan enas, inte ett krav.` },
      { q: 'Hur betalas den dödes skulder?', a: 'Ur dödsboets tillgångar, och före arvet. Innan en månad har gått från bouppteckningen får en skuld bara betalas om det inte skadar de andra borgenärerna. Görs bodelning eller arvskifte innan skulderna är betalda, eller innan pengar har satts av för dem, ska delningen gå åter. Dela därför inte ut något förrän bouppteckningen visar vad boet räcker till.' },
    ],
    body: (H) => `
<h2>Dödsbo: vilka som är delägare</h2>
<p>${H.src('arvdabalken', 'Ärvdabalken')} 18 kap. 1 § räknar upp dem: efterlevande make eller sambo, arvingar och universella testamentstagare. Den som bara har fått en viss sak eller en viss summa i testamentet, ett legat, är inte delägare. Har bodelningen redan gjorts, eller ska ingen bodelning göras, är maken eller sambon inte längre delägare om hen inte också är arvinge eller testamentstagare.</p>
${H.table(['Person', 'Delägare?'], [['Efterlevande make', 'ja, tills bodelningen är gjord, och som arvinge'], ['Efterlevande sambo', 'bara om hen begär bodelning'], ['Barn och andra arvingar', 'ja'], ['Den som fått allt eller en andel i testamente', 'ja'], ['Den som fått en viss sak (legat)', 'nej']], 'Dödsbodelägare enligt 18 kap. 1 §', ['l', 'l'])}
<h2>Gemensam förvaltning</h2>
<p>Delägarna företräder dödsboet mot tredje man och får föra talan för boet. Det första de gör tillsammans är ${H.a('se-bouppteckning', 'bouppteckningen')}. Sambons rätt att begära bodelning följer av ${H.src('sambolagen', 'sambolagen')} 18 §.</p>
<h2>När det inte går att enas</h2>
<p>Enligt 19 kap. 1 § ska rätten förordna en boutredningsman när en delägare begär det. Avgiften framgår av ${H.src('domstolsavgifter', 'avgiftsförordningen')}. Därefter kan en skiftesman göra själva ${H.a('se-arvskifte', 'arvskiftet')} om delägarna fortfarande är oense.</p>`,
  },
  en: {
    slug: 'estate-of-a-deceased', nav: 'The estate: who decides', card: 'Who the parties to a Swedish estate are and what they must agree on.',
    title: 'Estate of a deceased in Sweden 2026: who decides (dödsbo)',
    description: 'A dödsbo in Sweden in 2026: who the parties to the estate are after a spouse, cohabitant, children or a will, what all must sign, and when a court steps in.',
    h1: 'The estate of a deceased in Sweden (dödsbo): who decides?',
    intro: 'Say whether the deceased was married or cohabiting, the number of children and whether there is a will. The tool lists the parties who administer the estate together.',
    resume: (H) => `A dödsbo is the estate of a person who has died in Sweden: their assets and debts, represented by the parties to the estate until it is shared out. Under the Inheritance Code the parties are the surviving spouse or cohabitant, the heirs, and anyone who takes the whole estate or a share of it under a will. The spouse is a party until the property division is done; a cohabitant only if they request a division. In the example, a married parent with ${H.num(H.ex.children)} children, there are three parties. The parties administer the property jointly and represent the estate: the bank, the estate agent and the land registry require every signature. Only measures that cannot wait may be taken without a party who cannot be reached. If they cannot agree, any one of them may ask the district court to appoint an estate administrator; the application costs ${avg(H)}. The deceased’s debts must be paid out of the estate before anything is handed out to the parties.`,
    faqs: (H) => [
      { q: 'Must every party to a Swedish estate sign?', a: 'Yes, as the main rule. The parties administer the estate jointly, so selling the home, closing an account or ending a tenancy needs all of them. In practice the parties often give one of their number a power of attorney for day-to-day matters. Urgent measures, such as paying a bill that would otherwise cause loss, may be taken even if one party cannot be reached.' },
      { q: 'Is an unmarried partner a party to the estate?', a: 'Only if the surviving cohabitant requests a division of the cohabitation property, and then until that division is done. A cohabitant does not inherit under Swedish law. If a will leaves the cohabitant the whole estate or a share of it, they are a party as a residuary beneficiary, in the same way as an heir.' },
      { q: 'What does a Swedish estate administrator do?', a: `An estate administrator (boutredningsman) is appointed by the district court when a party asks, and takes over the administration from the parties. They pay the debts, sell what has to be sold and prepare the sharing out. Their fee is paid by the estate. The application fee is ${avg(H)}. It is a way out when the parties cannot agree, not a requirement.` },
      { q: 'How are the deceased’s debts paid in Sweden?', a: 'Out of the estate’s assets, and before any inheritance. Until one month has passed from the inventory, a debt may only be paid if that does not harm the other creditors. If the property division or the sharing out is done before the debts are paid, or before money has been set aside for them, it must be reversed. So hand nothing out until the inventory shows what the estate covers.' },
    ],
    body: (H) => `
<h2>Estate of a deceased in Sweden: who counts as a party</h2>
<p>The ${H.src('arvdabalken', 'Inheritance Code')} ch. 18 s. 1 lists them: the surviving spouse or cohabitant, the heirs and residuary beneficiaries under a will. Someone left only a specific object or sum, a legacy, is not a party. Once the property division is done, or if none is to be made, the spouse or cohabitant is no longer a party unless they are also an heir or beneficiary.</p>
${H.table(['Person', 'Party?'], [['Surviving spouse', 'yes, until the division is done, and as an heir'], ['Surviving cohabitant', 'only if they request a division'], ['Children and other heirs', 'yes'], ['Left everything or a share by will', 'yes'], ['Left a specific object (legacy)', 'no']], 'Parties to the estate under ch. 18 s. 1', ['l', 'l'])}
<h2>Joint administration</h2>
<p>The parties represent the estate towards third parties and may sue and be sued on its behalf. The first thing they do together is the ${H.a('se-bouppteckning', 'estate inventory')}. The cohabitant’s right to request a division follows from the ${H.src('sambolagen', 'Cohabitees Act')} s. 18.</p>
<h2>When agreement is impossible</h2>
<p>Under ch. 19 s. 1 the court must appoint an estate administrator when a party asks. The fee is set in the ${H.src('domstolsavgifter', 'court fees ordinance')}. After that, an estate divider can carry out the ${H.a('se-arvskifte', 'sharing out')} itself if the parties still disagree.</p>`,
  },
});
