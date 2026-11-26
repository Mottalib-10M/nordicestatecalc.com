import { defineGuide, type Helpers } from '../../lib/guide-types';
const f = (H: Helpers) => H.M.bouppteckningFrister(H.today);
const B = (H: Helpers) => H.P.bouppteckning;
export default defineGuide({
  id: 'se-bouppteckning', pays: 'se', rubrique: 'deces', order: 10, mini: 'se-bouppteckning',
  related: ['se-dodsbo', 'se-arvskifte', 'se-testamente'], sources: ['arvdabalken'],
  local: {
    slug: 'bouppteckning', nav: 'Bouppteckning: frister', card: 'Sista dag för förrättning och inlämning, och när dödsboanmälan räcker.',
    title: 'Bouppteckning 2026: frister, sista dag och dödsboanmälan',
    description: 'Bouppteckning 2026: räkna ut sista dag för förrättningen och för inlämningen till Skatteverket, och se om en dödsboanmälan räcker i stället. Gratis räknare.',
    h1: 'Bouppteckning: när ska den vara klar?',
    intro: 'Skriv in dödsdagen och vad dödsboet äger. Räknaren visar sista dag för förrättningen och för inlämningen, och om en dödsboanmälan kan ersätta bouppteckningen.',
    resume: (H) => `En bouppteckning är förteckningen över den dödes tillgångar och skulder på dödsdagen. Den ska förrättas senast ${H.num(B(H).forrattningManader)} månader efter dödsfallet och lämnas till Skatteverket inom ${H.num(B(H).inlamningManader)} månad från förrättningen. För ett dödsfall i dag, ${H.date(H.today)}, ska förrättningen alltså hållas senast ${H.date(f(H).forrattning)} och handlingen vara inne senast ${H.date(f(H).inlamning)}. Skatteverket kan förlänga tiden om ni ansöker innan de tre månaderna har gått. Två utomstående förrättningsmän värderar tillgångarna, och alla dödsbodelägare ska kallas; den efterlevande maken eller sambon kallas alltid. Räcker tillgångarna bara till begravningen och finns varken fastighet eller tomträtt, kan socialnämnden i stället göra en dödsboanmälan till Skatteverket. Då behövs ingen bouppteckning. Den registrerade bouppteckningen är sedan dödsboets legitimation mot banken, och den krävs också när en fastighet ska få ny ägare.`,
    faqs: (H) => [
      { q: 'Vad händer om bouppteckningen blir försenad?', a: `Lagen kräver förrättning inom ${H.num(B(H).forrattningManader)} månader och inlämning inom ${H.num(B(H).inlamningManader)} månad därefter. Ser ni att tiden inte räcker, till exempel för att en arvinge är svår att hitta, ska ni ansöka om anstånd hos Skatteverket innan fristen har gått ut. Utan registrerad bouppteckning kan dödsboet i praktiken inte avsluta konton eller sälja fastigheten.` },
      { q: 'Vem ska kallas till bouppteckningen?', a: 'Alla dödsbodelägare ska kallas i god tid: den efterlevande maken eller sambon, arvingarna och den som enligt testamente ska få hela eller en andel av kvarlåtenskapen. Maken eller sambon kallas alltid, även när hen inte är delägare. Barn som får vänta på efterarv ska också kallas. Det ska framgå av handlingen vilka som var närvarande och att de övriga har kallats.' },
      { q: 'När räcker en dödsboanmälan?', a: 'När den dödes tillgångar inte räcker till mer än begravningen och andra utgifter med anledning av dödsfallet, och när det varken finns fast egendom eller tomträtt i boet. Det är socialnämnden i kommunen som utreder och gör anmälan till Skatteverket. Kontakta kommunen tidigt, innan ni betalar andra räkningar ur dödsboet.' },
      { q: 'Vilka får vara förrättningsmän?', a: `Bouppteckningen ska förrättas av ${H.num(B(H).forrattningsman)} kunniga och trovärdiga personer som värderar tillgångarna. Det är den delägare som har hand om egendomen som bestämmer tid och plats och utser dem. Den som känner boet bäst lämnar uppgifterna och försäkrar på heder och samvete att de är riktiga. Förrättningsmännen intygar att allt har antecknats och värderats efter bästa förstånd.` },
    ],
    body: (H) => `
<h2>Två frister efter varandra</h2>
<p>Enligt ${H.src('arvdabalken', 'ärvdabalken')} 20 kap. 1 § ska bouppteckningen förrättas senast tre månader efter dödsfallet, om inte Skatteverket efter ansökan inom samma tid förlänger tiden. Enligt 20 kap. 8 § ska den sedan lämnas till Skatteverket inom en månad efter det att den upprättades. Den andra fristen börjar alltså löpa den dag förrättningen faktiskt hålls.</p>
${H.table(['Steg', 'Senast', 'Vem'], [['Förrättning', 'tre månader efter dödsfallet', 'delägarna och två förrättningsmän'], ['Inlämning', 'en månad efter förrättningen', 'dödsboet'], ['Registrering', '—', 'Skatteverket']], 'Bouppteckningens gång', ['l', 'l', 'l'])}
<h2>Vad som ska stå i den</h2>
<p>Bouppteckningen anger den dödes tillgångar och skulder sådana de var på dödsdagen, med värden. Var den döde gift tas även den efterlevande makens tillgångar och skulder upp, eftersom bodelningen bygger på dem. Testamente och äktenskapsförord ska bifogas. Efter registreringen kan delägarna gå vidare med ${H.a('se-arvskifte', 'arvskiftet')}.</p>
<h2>Dödsboanmälan i stället</h2>
<p>Enligt 20 kap. 8 a § behövs ingen bouppteckning om tillgångarna bara täcker begravningen och det inte finns fast egendom eller tomträtt. Socialnämnden gör då en dödsboanmälan. Anmälan är skriftlig och innehåller ett intyg om att förutsättningarna är uppfyllda; vänd er till kommunen så snart ni ser att boet är litet.</p>`,
  },
  en: {
    slug: 'estate-inventory', nav: 'Estate inventory deadlines', card: 'The last day for the Swedish estate inventory, and when a notification is enough.',
    title: 'Estate inventory in Sweden 2026: deadlines (bouppteckning)',
    description: 'Estate inventory in Sweden for 2026: work out the last day for the inventory meeting and for filing with the Tax Agency, and whether a notification is enough.',
    h1: 'Swedish estate inventory (bouppteckning): when is it due?',
    intro: 'Enter the date of death and what the estate owns. The calculator shows the last day for the inventory meeting and for filing, and whether a notification can replace the inventory.',
    resume: (H) => `A bouppteckning is the Swedish estate inventory: the list of the deceased’s assets and debts on the day of death. The inventory meeting must be held within ${H.num(B(H).forrattningManader)} months of the death, and the document filed with the Swedish Tax Agency (Skatteverket) within ${H.num(B(H).inlamningManader)} month of the meeting. For a death today, ${H.date(H.today)}, the meeting must take place by ${H.date(f(H).forrattning)} and the document be filed by ${H.date(f(H).inlamning)}. The Tax Agency can extend the time if you apply before the three months are over. Two outside valuers assess the assets, and every party to the estate must be invited; the surviving spouse or cohabitant is always invited. If the assets only cover the funeral and there is no real property, the municipal social welfare board can file an estate notification (dödsboanmälan) instead, and no inventory is needed. The registered inventory is what banks and the land registry ask for.`,
    faqs: (H) => [
      { q: 'What happens if the Swedish estate inventory is late?', a: `The law requires the meeting within ${H.num(B(H).forrattningManader)} months and filing within ${H.num(B(H).inlamningManader)} month after it. If you can see the time will not be enough, for instance because an heir is hard to trace, apply to the Tax Agency for an extension before the deadline has passed. Without a registered inventory the estate cannot in practice close accounts or sell a property.` },
      { q: 'Who must be invited to the inventory meeting?', a: 'Every party to the estate, in good time: the surviving spouse or cohabitant, the heirs and anyone who takes the whole estate or a share of it under a will. The spouse or cohabitant is always invited, even when not a party. Children who must wait for a deferred inheritance are invited too. The document states who attended and that the others were invited.' },
      { q: 'When is an estate notification enough in Sweden?', a: 'When the assets cover no more than the funeral and other expenses of the death, and the estate holds neither real property nor a site leasehold. The social welfare board of the municipality investigates and files the notification with the Tax Agency. Contact the municipality early, before paying other bills out of the estate.' },
      { q: 'Who can act as valuers for the inventory?', a: `The inventory is drawn up by ${H.num(B(H).forrattningsman)} competent and trustworthy persons who value the assets. The party who has the property in their care sets the time and place and appoints them. The person who knows the estate best supplies the information and declares on their honour that it is correct. The valuers certify that everything has been recorded and valued to the best of their judgement.` },
    ],
    body: (H) => `
<h2>Two deadlines, one after the other</h2>
<p>Under the ${H.src('arvdabalken', 'Inheritance Code')} ch. 20 s. 1 the inventory meeting must be held within three months of the death, unless the Tax Agency extends the time on an application made within that period. Under ch. 20 s. 8 the document must then be filed within one month of being drawn up. The second deadline therefore runs from the day the meeting is actually held.</p>
${H.table(['Step', 'Latest', 'Who'], [['Inventory meeting', 'three months after the death', 'the parties and two valuers'], ['Filing', 'one month after the meeting', 'the estate'], ['Registration', '—', 'the Tax Agency']], 'How the inventory proceeds', ['l', 'l', 'l'])}
<h2>What it must contain</h2>
<p>The inventory lists the deceased’s assets and debts as they stood on the day of death, with values. If the deceased was married, the surviving spouse’s assets and debts are listed too, because the property division is based on them. A will and any prenuptial agreement are attached. Once it is registered, the parties can move on to ${H.a('se-arvskifte', 'sharing out the estate')}.</p>
<h2>A notification instead</h2>
<p>Under ch. 20 s. 8 a no inventory is needed where the assets only cover the funeral and there is no real property or site leasehold. The social welfare board then files an estate notification. The notification is in writing and certifies that the conditions are met, so contact the municipality as soon as you see that the estate is small.</p>`,
  },
});
