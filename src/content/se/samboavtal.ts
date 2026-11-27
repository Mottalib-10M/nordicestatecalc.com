import { defineGuide, type Helpers } from '../../lib/guide-types';
const min = (H: Helpers) => H.kr(H.P.sambo.minimumPbb * H.M.pbb(H.today));
const d = (H: Helpers) => H.M.samboDelning(H.ex.estate, H.ex.spouseOwn, false, H.today);
export default defineGuide({
  id: 'se-samboavtal', pays: 'se', rubrique: 'par', order: 33, mini: 'se-sambo',
  related: ['se-aktenskapsforord', 'se-testamente', 'se-dodsbo'], sources: ['sambolagen', 'prisbasbelopp', 'prisbasbelopp2026'],
  local: {
    slug: 'samboavtal', nav: 'Samboavtal och sambolagen', card: 'Vad som delas mellan sambor, med och utan samboavtal.',
    title: 'Samboavtal 2026: vad delas mellan sambor enligt sambolagen',
    description: 'Samboavtal 2026: räkna ut vad som delas mellan sambor enligt sambolagen, vad ett samboavtal undantar och vad den efterlevande sambon minst får behålla.',
    h1: 'Samboavtal: vad delas när ni går isär?',
    intro: 'Skriv in värdet på bostad och bohag som köpts för gemensamt bruk och lånen på dem. Räknaren visar vad var och en får, med och utan samboavtal.',
    resume: (H) => `Sambor som går isär delar bara samboegendomen: den gemensamma bostaden och bohaget, om de har köpts för att användas gemensamt. Det spelar ingen roll vem som betalade. Bil, sparande, fritidshus och det som någon ägde innan ni flyttade ihop delas inte. Med ett samboavtal kan ni bestämma att bodelning inte ska göras alls, eller att viss egendom ska hållas utanför. Avtalet ska vara skriftligt och undertecknat av er båda; lagen kräver varken vittnen eller registrering. Den som vill ha bodelning måste begära det senast ${H.num(H.P.sambo.bodelningAr)} år efter att samboförhållandet upphörde. Dör den ena har den efterlevande rätt att ur samboegendomen få minst två gånger det prisbasbelopp som gäller vid dödsfallet, ${min(H)} för ett dödsfall i dag, så långt egendomen räcker. Sambor ärver inte varandra: det kräver testamente.`,
    exemple: (H) => ({ titre: `Gemensam bostad värd ${H.kr(H.ex.estate)}`, texte: `Är bostaden värd ${H.kr(H.ex.estate)} och belånad med ${H.kr(H.ex.spouseOwn)} delas ${H.kr(d(H).netto)}, alltså ${H.kr(d(H).netto / 2)} var.` }),
    faqs: (H) => [
      { q: 'Måste ett samboavtal bevittnas eller registreras?', a: 'Nej. Sambolagen kräver bara att avtalet är skriftligt och undertecknat av båda samborna eller de blivande samborna. Lagen kräver varken vittnen eller registrering. Avtalet kan ändras genom ett nytt avtal. Ett villkor som är oskäligt kan jämkas eller lämnas utan avseende vid bodelningen.' },
      { q: 'Delas bostaden om den köptes före samboskapet?', a: 'Bara om den köptes för att ni skulle bo där tillsammans. En bostad som den ena ägde och bodde i innan ni träffades är inte samboegendom, även om ni sedan har bott där i många år. Den andra sambon kan däremot ha rätt att ta över en hyresrätt eller bostadsrätt som inte är samboegendom, om hen bäst behöver bostaden och det är skäligt; har ni inte barn tillsammans krävs synnerliga skäl (22 §). Den som tar över ska ersätta den andra för bostadens värde.' },
      { q: 'Hur länge kan en sambo begära bodelning?', a: `Begäran ska framställas senast ${H.num(H.P.sambo.bodelningAr)} år efter det att samboförhållandet upphörde. Efter det kan ingen bodelning krävas, och var och en behåller det hen äger. Tar förhållandet slut genom dödsfall är det bara den efterlevande som kan begära bodelning, och det ska göras senast när bouppteckningen förrättas.` },
      { q: 'Vad får den efterlevande sambon?', a: `Sambon ärver inte, men kan begära bodelning och har då rätt att som sin andel få ut minst två prisbasbelopp ur samboegendomen efter avdrag för skulder: ${min(H)} för ett dödsfall i dag. ${H.valable(H.P.prisbasbelopp)} Finns mindre än så får sambon allt som finns. Vill ni att sambon ska få mer, till exempel hela bostaden, behövs ett testamente.` },
    ],
    body: (H) => `
<h2>Samboavtal: samboegendom</h2>
<p>Enligt ${H.src('sambolagen', 'sambolagen')} 3 § utgör sambors gemensamma bostad och bohag samboegendom, om egendomen har förvärvats för gemensam användning. Enligt 4 § ingår inte det som en sambo har fått i gåva, arv eller testamente med villkoret att det ska vara enskilt.</p>
${H.table(['Egendom', 'Delas?'], [['Bostad köpt för att bo i tillsammans', 'ja'], ['Möbler och hushållsmaskiner köpta för hemmet', 'ja'], ['Bostad som den ena hade innan', 'nej'], ['Bil, båt, fritidshus, sparande', 'nej'], ['Det som samboavtalet undantar', 'nej']], 'Vad som är samboegendom', ['l', 'l'])}
<h2>Bodelning på begäran</h2>
<p>Enligt 8 § delas samboegendomen bara om någon av samborna begär det, och begäran ska framställas inom ett år. Bodelningen utgår från förhållandena den dag samboförhållandet upphörde. Enligt 9 § får sambor avtala att bodelning inte ska ske eller att viss egendom inte ska ingå.</p>
<h2>Vid dödsfall</h2>
<p>18 § ger den efterlevande sambon rätt att alltid få ut två gånger det prisbasbelopp som gäller vid tiden för dödsfallet (${min(H)} för ett dödsfall i dag), så långt samboegendomen räcker. ${H.valable(H.P.prisbasbelopp)} Prisbasbeloppet fastställs av ${H.src('prisbasbelopp', 'regeringen')} för varje år. Arvet i övrigt går till den dödes barn eller släkt; se ${H.a('se-testamente', 'testamente')} om ni vill ändra på det. Gifta makar har i stället ${H.a('se-aktenskapsforord', 'äktenskapsförord')}.</p>`,
  },
  en: {
    slug: 'cohabitation-agreement', nav: 'Cohabitation agreement', card: 'What unmarried partners share in Sweden, with and without an agreement.',
    title: 'Cohabitation agreement in Sweden 2026: what sambos share',
    description: 'Cohabitation in Sweden for 2026: work out what unmarried partners share under the Cohabitees Act, what a samboavtal excludes and what a surviving partner keeps.',
    h1: 'Cohabitation agreement in Sweden (samboavtal): what is shared?',
    intro: 'Enter the value of the home and household goods bought for joint use and the loans on them. The calculator shows what each partner gets, with and without a Swedish cohabitation agreement.',
    resume: (H) => `Unmarried partners in Sweden (sambor) who separate share only the cohabitation property: the joint home and household goods, if they were bought to be used together. Who paid does not matter. Cars, savings, holiday homes and what either of you owned before moving in together are not shared. A cohabitation agreement (samboavtal) can provide that no division is made at all, or that certain property is kept out. It must be in writing and signed by both of you; the Act requires neither witnesses nor registration. A partner who wants a division must ask for it within ${H.num(H.P.sambo.bodelningAr)} year of the end of the relationship. If one partner dies, the survivor is entitled to at least twice the price base amount in force at the death out of the cohabitation property, ${min(H)} for a death today, as far as it goes. Cohabitants do not inherit from each other: that takes a will.`,
    exemple: (H) => ({ titre: `Joint home worth ${H.kr(H.ex.estate)}`, texte: `If the home is worth ${H.kr(H.ex.estate)} with a loan of ${H.kr(H.ex.spouseOwn)}, ${H.kr(d(H).netto)} is shared, that is ${H.kr(d(H).netto / 2)} each.` }),
    faqs: (H) => [
      { q: 'Must a Swedish cohabitation agreement be witnessed?', a: 'No. The Cohabitees Act only requires the agreement to be in writing and signed by both partners or future partners. The Act requires neither witnesses nor registration. It can be changed by a new agreement. A term that is unreasonable can be adjusted or disregarded in the division.' },
      { q: 'Is a home bought before moving in together shared?', a: 'Only if it was bought for the two of you to live in. A home that one partner owned and lived in before you met is not cohabitation property, even if you then live there for many years. The other partner may, however, be entitled to take over a tenancy or tenant-owner flat that is not cohabitation property if they need it most and it is reasonable; without joint children, exceptional reasons are required (s. 22). They must then compensate the other for its value.' },
      { q: 'How long can a cohabitant ask for a division?', a: `The request must be made within ${H.num(H.P.sambo.bodelningAr)} year of the end of the relationship. After that no division can be demanded, and each keeps what they own. If the relationship ends by death, only the survivor can ask for a division, and must do so no later than at the estate inventory.` },
      { q: 'What does a surviving cohabitant receive in Sweden?', a: `A cohabitant does not inherit, but may request a division and is then entitled to at least two price base amounts out of the cohabitation property after debts: ${min(H)} for a death today. ${H.valable(H.P.prisbasbelopp)} If there is less than that, the survivor takes all there is. For more, such as the whole home, a will is needed.` },
    ],
    body: (H) => `
<h2>Cohabitation agreement in Sweden: cohabitation property</h2>
<p>Under the ${H.src('sambolagen', 'Cohabitees Act')} s. 3, the partners’ joint home and household goods are cohabitation property if acquired for joint use. Under s. 4, what a partner received by gift, inheritance or will on condition that it be separate is not included.</p>
${H.table(['Property', 'Shared?'], [['Home bought to live in together', 'yes'], ['Furniture and appliances bought for the home', 'yes'], ['Home one partner owned before', 'no'], ['Car, boat, holiday home, savings', 'no'], ['Whatever the agreement excludes', 'no']], 'What counts as cohabitation property', ['l', 'l'])}
<h2>Division on request</h2>
<p>Under s. 8 the property is divided only if one partner asks, within one year. The division is based on the position on the day the relationship ended. Under s. 9 partners may agree that no division is to be made or that certain property is left out.</p>
<h2>On death</h2>
<p>S. 18 entitles the survivor to twice the price base amount in force at the time of death (${min(H)} for a death today), as far as the cohabitation property goes. ${H.valable(H.P.prisbasbelopp)} The price base amount is set by the ${H.src('prisbasbelopp', 'Government')} each year. The rest of the estate goes to the deceased’s children or relatives; see ${H.a('se-testamente', 'wills')} to change that. Married couples use a ${H.a('se-aktenskapsforord', 'prenuptial agreement')} instead.</p>`,
  },
});
