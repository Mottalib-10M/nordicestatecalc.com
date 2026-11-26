import { defineGuide, type Helpers } from '../../lib/guide-types';
const r = (H: Helpers) => H.M.kapitalvinst(H.ex.estate, H.ex.spouseOwn, 0, 0);
const K = (H: Helpers) => H.P.kapitalvinst;
export default defineGuide({
  id: 'se-arvsskatt', pays: 'se', rubrique: 'arv', order: 21, mini: 'se-arvsskatt',
  related: ['se-gavobrev', 'se-arvskifte', 'se-testamente'], sources: ['inkomstskattelagen', 'stampelskatt'],
  local: {
    slug: 'arvsskatt', nav: 'Arvsskatt och vinstskatt', card: 'Ingen arvsskatt, men skatt på vinsten när ett ärvt hus säljs.',
    title: 'Arvsskatt 2026: ingen skatt på arvet, men på vinsten sen',
    description: 'Arvsskatt 2026: arvsskatten är avskaffad i Sverige, men den som säljer en ärvd bostad betalar skatt på vinsten räknad från den dödes inköpspris. Räkna här.',
    h1: 'Arvsskatt: vad betalar du när du ärver och säljer?',
    intro: 'Arvsskatt: skriv in försäljningspriset och vad den döde en gång betalade för bostaden. Räknaren visar skatten på vinsten; arvet i sig beskattas inte.',
    resume: (H) => `Sverige har ingen arvsskatt: lagen om arvsskatt och gåvoskatt är upphävd, och den som ärver pengar, värdepapper eller en bostad betalar ingen skatt på själva arvet. Skatten kommer i stället när det ärvda säljs. Den som ärver tar över den dödes skattemässiga situation, så vinsten räknas från vad den döde en gång betalade och inte från värdet på dödsdagen. Säljs ett ärvt hus för ${H.kr(H.ex.estate)} som den döde köpte för ${H.kr(H.ex.spouseOwn)} är vinsten ${H.kr(r(H).vinst)}. Av vinsten på en privatbostad tas tjugotvå trettiondelar upp till beskattning, och skatten på kapitalinkomster är ${H.pct(K(H).skatt, 0)}: det ger ${H.pct(r(H).effektiv, 0)} av vinsten, här ${H.kr(r(H).skatt)}. Utgifter för köpet, förbättringar och försäljningen får dras av. Säljer dödsboet huset före arvskiftet är det dödsboet som redovisar vinsten. En gåva under livstiden följer samma princip: mottagaren tar över givarens inköpspris.`,
    faqs: (H) => [
      { q: 'Finns det någon arvsskatt i Sverige 2026?', a: 'Nej. Lagen om arvsskatt och gåvoskatt är upphävd, och ingen arvsskatt eller gåvoskatt tas ut, oavsett hur stort arvet är och oavsett släktskap. Arvet ska inte heller tas upp som inkomst i deklarationen. Däremot beskattas avkastningen efter dödsfallet, och vinsten när den ärvda egendomen säljs.' },
      { q: 'Vilket inköpspris gäller när jag säljer ett ärvt hus?', a: 'Den dödes. Den som får en tillgång genom arv, testamente, gåva eller bodelning träder in i den tidigare ägarens skattemässiga situation. Har huset ärvts i flera led går man tillbaka till det senaste köpet. Vinsten blir därför ofta större än värdeökningen sedan dödsfallet. Spara köpehandlingar och kvitton på förbättringar.' },
      { q: 'Hur stor blir skatten på vinsten?', a: `Av vinsten på en privatbostadsfastighet tas tjugotvå trettiondelar upp i inkomstslaget kapital, och den delen beskattas med ${H.pct(K(H).skatt, 0)}. Det motsvarar ${H.pct(r(H).effektiv, 0)} av hela vinsten. Från försäljningspriset får du dra den dödes inköpsutgifter, förbättringsutgifter och dina försäljningsutgifter, till exempel mäklararvodet. En förlust får dras av till hälften.` },
      { q: 'Blir det billigare om dödsboet säljer?', a: 'Skattesatsen är densamma. Skillnaden är vem som deklarerar: säljer dödsboet före arvskiftet redovisar dödsboet vinsten, och skatten betalas ur boet innan arvet delas ut. Säljer arvingarna efter skiftet redovisar var och en sin del. Stämpelskatt tas inte ut när en arvinge får lagfart genom arv.' },
    ],
    body: (H) => `
<h2>Arvsskatt: ingen skatt på arvet</h2>
<p>Stämpelskattelagen hänvisar till ”den upphävda lagen om arvsskatt och gåvoskatt”: någon sådan skatt tas inte längre ut. Varken arv eller gåva är skattepliktig inkomst.</p>
<h2>Kontinuitetsprincipen</h2>
<p>Enligt ${H.src('inkomstskattelagen', 'inkomstskattelagen')} 44 kap. 21 § inträder den som förvärvar en tillgång genom arv, testamente, gåva eller bodelning i den tidigare ägarens skattemässiga situation. Det betyder att den dödes inköpspris och förbättringsutgifter blir dina.</p>
${H.table(['Post', 'Hur den räknas'], [['Försäljningspris', 'det köparen betalar'], ['Minus inköpspris', 'den dödes, inte värdet vid arvet'], ['Minus förbättringar', 'den dödes och dina egna'], ['Minus försäljningsutgifter', 'mäklare med mera'], ['Vinst', 'det som återstår']], 'Vinsten vid försäljning av ärvd bostad', ['l', 'l'])}
<h2>Skatten</h2>
<p>45 kap. 33 § säger att tjugotvå trettiondelar av vinsten på en privatbostadsfastighet tas upp, och 65 kap. 7 § att skatten på kapitalinkomster är trettio procent. En förlust får dras av till hälften. Vill en förälder i stället ge bort huset under livet gäller reglerna om ${H.a('se-gavobrev', 'gåvobrev')}; ${H.src('stampelskatt', 'stämpelskatt')} kan då bli aktuell.</p>
<h2>Räkna innan ni säljer</h2>
<p>Leta fram den dödes köpekontrakt eller, om huset har gått i arv tidigare, det senaste köpet i kedjan. Samla kvitton på ny-, till- och ombyggnader. Ju äldre köpet är, desto lägre är inköpspriset och desto större blir den beskattade vinsten. Finns flera arvingar delas vinsten efter vars och ens andel, och var och en redovisar sin del.</p>`,
  },
  en: {
    slug: 'inheritance-tax', nav: 'Inheritance tax and gains', card: 'No Swedish inheritance tax, but tax on the gain when an inherited home is sold.',
    title: 'Inheritance tax in Sweden 2026: none, but tax on the gain',
    description: 'Inheritance tax in Sweden for 2026: there is none, but selling an inherited home is taxed on the gain counted from what the deceased paid. Work it out here.',
    h1: 'Inheritance tax in Sweden: what do you pay when you inherit and sell?',
    intro: 'Enter the sale price and what the deceased once paid for the home. The calculator shows the tax on the gain; the inheritance itself is not taxed.',
    resume: (H) => `Sweden has no inheritance tax (arvsskatt): the Inheritance and Gift Tax Act has been repealed, and whoever inherits money, securities or a home pays no tax on the inheritance itself. The tax comes when what was inherited is sold. An heir steps into the deceased’s tax position, so the gain is counted from what the deceased once paid, not from the value on the day of death. If an inherited house is sold for ${H.kr(H.ex.estate)} and the deceased bought it for ${H.kr(H.ex.spouseOwn)}, the gain is ${H.kr(r(H).vinst)}. Twenty-two thirtieths of the gain on a private home are taxable, and the tax rate on capital income is ${H.pct(K(H).skatt, 0)}: that makes ${H.pct(r(H).effektiv, 0)} of the gain, here ${H.kr(r(H).skatt)}. Purchase costs, improvements and selling costs are deductible. If the estate sells the house before it is shared out, the estate reports the gain. A lifetime gift follows the same principle: the recipient takes over the giver’s purchase price.`,
    faqs: (H) => [
      { q: 'Is there any inheritance tax in Sweden in 2026?', a: 'No. The Inheritance and Gift Tax Act has been repealed and no inheritance or gift tax is charged, whatever the size of the estate and whatever the relationship. The inheritance is not reported as income either. What is taxed is the income after the death, and the gain when the inherited property is sold.' },
      { q: 'Which purchase price applies when I sell an inherited house?', a: 'The deceased’s. Anyone who acquires an asset by inheritance, will, gift or property division steps into the previous owner’s tax position. If the house has been inherited more than once, you go back to the last purchase. The gain is therefore often larger than the rise in value since the death. Keep the purchase documents and receipts for improvements.' },
      { q: 'How much is the Swedish tax on the gain?', a: `Twenty-two thirtieths of the gain on a private home are taxed as capital income, at ${H.pct(K(H).skatt, 0)}. That equals ${H.pct(r(H).effektiv, 0)} of the whole gain. From the sale price you deduct the deceased’s purchase costs, the cost of improvements and your selling costs, such as the estate agent’s fee.` },
      { q: 'Is it cheaper if the estate sells the house?', a: 'The rate is the same. The difference is who files: if the estate sells before the sharing out, the estate reports the gain and the tax is paid from the estate before the inheritance is handed out. If the heirs sell afterwards, each reports their own part. No stamp duty is charged when an heir registers title acquired by inheritance.' },
    ],
    body: (H) => `
<h2>No tax on the inheritance</h2>
<p>The Stamp Duty Act refers to “the repealed Act on inheritance tax and gift tax”: no such tax is charged any longer. Neither an inheritance nor a gift is taxable income.</p>
<h2>The continuity principle</h2>
<p>Under the ${H.src('inkomstskattelagen', 'Income Tax Act')} ch. 44 s. 21, a person who acquires an asset by inheritance, will, gift or property division steps into the previous owner’s tax position. The deceased’s purchase price and improvement costs become yours.</p>
${H.table(['Item', 'How it is counted'], [['Sale price', 'what the buyer pays'], ['Less purchase price', 'the deceased’s, not the value when inherited'], ['Less improvements', 'the deceased’s and your own'], ['Less selling costs', 'estate agent and the like'], ['Gain', 'what remains']], 'The gain on selling an inherited home', ['l', 'l'])}
<h2>The tax</h2>
<p>Ch. 45 s. 33 provides that twenty-two thirtieths of the gain on a private home are taxable, and ch. 65 s. 7 that the tax on capital income is thirty per cent. Half of a loss is deductible. If a parent prefers to give the house away in their lifetime, the rules on a ${H.a('se-gavobrev', 'deed of gift')} apply, and ${H.src('stampelskatt', 'stamp duty')} may be due.</p>`,
  },
});
