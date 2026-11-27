import { defineGuide, type Helpers } from '../../lib/guide-types';
const a = (H: Helpers) => H.ex.estate + H.ex.spouseOwn;
const utan = (H: Helpers) => H.M.bodelning({ gods: a(H), skulder: 0 }, { gods: H.ex.spouseOwn, skulder: 0 });
const med = (H: Helpers) => H.M.bodelning({ gods: a(H) - H.ex.spouseOwn, skulder: 0 }, { gods: H.ex.spouseOwn, skulder: 0 });
const avg = (H: Helpers) => H.kr(H.P.forord.registreringsavgift);
export default defineGuide({
  id: 'se-aktenskapsforord', pays: 'se', rubrique: 'par', order: 32, mini: 'se-forord',
  related: ['se-bodelning', 'se-skilsmassa', 'se-samboavtal'], sources: ['aktenskapsbalken', 'forordAvgift', 'skvForord'],
  local: {
    slug: 'aktenskapsforord', nav: 'Äktenskapsförord', card: 'Jämför bodelningen med och utan förord, och se vad registreringen kostar.',
    title: 'Äktenskapsförord 2026: vad det ändrar och vad det kostar',
    description: 'Äktenskapsförord 2026: jämför bodelningen med och utan enskild egendom, se formkraven i äktenskapsbalken och Skatteverkets avgift för registreringen. Gratis.',
    h1: 'Äktenskapsförord: vad ändrar det för er?',
    intro: 'Skriv in vars och ens tillgångar och hur mycket som ska vara enskild egendom. Räknaren jämför en bodelning med och utan äktenskapsförord.',
    resume: (H) => `Ett äktenskapsförord är ett avtal där makar eller blivande makar bestämmer att viss egendom ska vara enskild och därmed hållas utanför en bodelning. Utan förord är allt ni äger giftorättsgods, som delas lika vid skilsmässa. Förordet ska vara skriftligt, daterat och undertecknat av er båda, och det ska registreras hos Skatteverket. Det gäller från den dag det ges in till Skatteverket; ett förord mellan blivande makar gäller från vigseln om det ges in inom en månad efter den. Ansökningsavgiften är ${avg(H)}. Lagen kräver inga vittnen. Ett förord kan ändras eller tas bort genom ett nytt förord, som också måste registreras. Förordet påverkar bodelningen både vid skilsmässa och vid dödsfall. Förordet skickas i original till Skatteverket, som skickar tillbaka det efter registreringen; det finns ingen särskild blankett.`,
    exemple: (H) => ({ titre: `Makar med ${H.kr(a(H))} och ${H.kr(H.ex.spouseOwn)}`, texte: `Äger den ena ${H.kr(a(H))} och den andra ${H.kr(H.ex.spouseOwn)} får var och en ${H.kr(utan(H).lott)} utan förord. Görs ${H.kr(H.ex.spouseOwn)} av den förstas egendom enskild behåller hen i stället ${H.kr(med(H).lott + H.ex.spouseOwn)}, och den andra får ${H.kr(med(H).lott)}.` }),
    faqs: (H) => [
      { q: 'Vad kostar det att registrera ett äktenskapsförord?', a: `Skatteverket tar ut en ansökningsavgift på ${avg(H)} för att registrera förordet i äktenskapsregistret. Ni skickar in förordet i original och betalar avgiften; kopior behövs inte, och originalet skickas tillbaka när förordet är registrerat. Skatteverket har ingen blankett för äktenskapsförord: ni skriver det själva eller tar hjälp av en jurist. Beloppet kontrollerades på Skatteverkets webbplats den ${H.date(H.P.retrieved_at)}; det är inte knutet till något kalenderår.` },
      { q: 'När börjar förordet gälla?', a: 'Från den dag det ges in till Skatteverket, om ni redan är gifta. Ett förord som blivande makar har skrivit gäller från det att äktenskapet ingås, förutsatt att det ges in inom en månad från vigseln; annars gäller det först från ingivandet. Ett förord som bara ligger undertecknat i en pärm har ingen verkan vid en bodelning.' },
      { q: 'Kan avkastningen också bli enskild?', a: 'Ja, om ni skriver det. Huvudregeln är att avkastning av enskild egendom, till exempel ränta, utdelning eller hyra, blir giftorättsgods. Ett förord kan bestämma att även avkastningen ska vara enskild. Det som träder i stället för enskild egendom, till exempel ett nytt hus köpt för pengarna från det gamla, förblir enskilt om inget annat sägs.' },
      { q: 'Gäller förordet också när en av oss dör?', a: 'Ja. Enskild egendom ingår inte i bodelningen efter ett dödsfall heller. Bara giftorättsgods ingår i bodelningen (äktenskapsbalken 10 kap. 1 §). Den dödes enskilda egendom går därför till arvingarna utan att först delas med den efterlevande, och den efterlevande behåller sin egen enskilda egendom. Ett villkor som är oskäligt kan jämkas vid bodelningen (12 kap. 3 §).' },
    ],
    body: (H) => `
<h2>Äktenskapsförord: giftorättsgods och enskild egendom</h2>
<p>Enligt ${H.src('aktenskapsbalken', 'äktenskapsbalken')} 7 kap. 1 § är en makes egendom giftorättsgods i den mån den inte är enskild. Enskild blir egendom enligt 7 kap. 2 § bland annat genom äktenskapsförord, genom gåva eller testamente med det villkoret, och det som har trätt i dess ställe.</p>
${H.table(['Egendom', 'Utan förord', 'Med förord'], [['Det ni ägde före äktenskapet', 'delas', 'enskilt om förordet säger det'], ['Det ni köper under äktenskapet', 'delas', 'enskilt om förordet säger det'], ['Arv och gåva med villkor om enskild egendom', 'enskilt', 'enskilt']], 'Vad som delas vid bodelning', ['l', 'l', 'l'])}
<h2>Formen</h2>
<p>7 kap. 3 § kräver att förordet upprättas skriftligen, dateras och undertecknas av makarna eller de blivande makarna, och att det registreras hos Skatteverket. Ett förord mellan blivande makar gäller från äktenskapets ingående om det ges in till Skatteverket inom en månad från det att äktenskapet ingicks; i annat fall gäller förordet först från och med den dag då det ges in. ${H.src('skvForord', 'Skatteverket')} begär förordet i original och tar ut ${H.src('forordAvgift', 'ansökningsavgiften')}.</p>
<h2>Vad förordet inte gör</h2>
<p>Ett förord ändrar inte vem som äger vad under äktenskapet. Det avgör bara vad som ska ingå i ${H.a('se-bodelning', 'bodelningen')}. Sambor använder i stället ett ${H.a('se-samboavtal', 'samboavtal')}.</p>`,
  },
  en: {
    slug: 'prenuptial-agreement', nav: 'Prenuptial agreement', card: 'Compare a Swedish division with and without an agreement, and the fee.',
    title: 'Prenuptial agreement in Sweden 2026: effect and the fee',
    description: 'Prenuptial agreement in Sweden for 2026: compare a property division with and without separate property, the form the Marriage Code requires and the fee.',
    h1: 'Prenuptial agreement in Sweden (äktenskapsförord): what does it change?',
    intro: 'Enter each spouse’s assets and how much is to be separate property. The calculator compares a Swedish property division with and without a prenuptial agreement.',
    resume: (H) => `An äktenskapsförord is the Swedish marital property agreement, made before or during the marriage, by which spouses decide that certain property is separate and so kept out of a property division. Without one, everything you own is marital property, split equally on divorce. The agreement must be in writing, dated and signed by both of you, and registered with the Swedish Tax Agency. It takes effect from the day it is submitted to the Tax Agency; an agreement between future spouses applies from the wedding if submitted within one month after it. The application fee is ${avg(H)}. The law requires no witnesses. It can be changed or cancelled by a new agreement, which must also be registered. The original is sent to the Tax Agency, which returns it after registration; there is no set form.`,
    exemple: (H) => ({ titre: `Spouses with ${H.kr(a(H))} and ${H.kr(H.ex.spouseOwn)}`, texte: `If one spouse owns ${H.kr(a(H))} and the other ${H.kr(H.ex.spouseOwn)}, each receives ${H.kr(utan(H).lott)} without an agreement. If ${H.kr(H.ex.spouseOwn)} of the first spouse’s property is made separate, that spouse keeps ${H.kr(med(H).lott + H.ex.spouseOwn)} and the other receives ${H.kr(med(H).lott)}.` }),
    faqs: (H) => [
      { q: 'What does it cost to register a prenup in Sweden?', a: `The Swedish Tax Agency charges an application fee of ${avg(H)} to register the agreement in the marriage register. You send in the original and pay the fee; no copies are needed, and the original is returned once the agreement is registered. The Tax Agency has no form for it: you write it yourselves or ask a lawyer. The amount was checked on the Tax Agency’s website on ${H.date(H.P.retrieved_at)}; it is not tied to a calendar year.` },
      { q: 'When does a Swedish prenup take effect?', a: 'From the day it is submitted to the Tax Agency, if you are already married. An agreement made by future spouses applies from the moment the marriage is entered into, provided it is submitted within one month of the wedding; otherwise only from the day of submission. An agreement that is merely signed and kept in a drawer has no effect in a division.' },
      { q: 'Can income from separate property be separate too?', a: 'Yes, if you say so. The main rule is that income from separate property, such as interest, dividends or rent, becomes marital property. An agreement can provide that the income is separate as well. Whatever replaces separate property, such as a new house bought with the proceeds of the old one, stays separate unless stated otherwise.' },
      { q: 'Does the agreement also apply when one of us dies?', a: 'Yes. Separate property is left out of the division after a death as well. Only marital property goes into the division (Marriage Code ch. 10 s. 1). The deceased’s separate property therefore passes to the heirs without first being shared with the survivor, and the survivor keeps their own separate property. A term that is unreasonable can be adjusted in the division (ch. 12 s. 3).' },
    ],
    body: (H) => `
<h2>Prenuptial agreement in Sweden: marital property and separate property</h2>
<p>Under the ${H.src('aktenskapsbalken', 'Marriage Code')} ch. 7 s. 1 a spouse’s property is marital property unless it is separate. Under ch. 7 s. 2 property becomes separate through a prenuptial agreement, through a gift or will made on that condition, and through whatever has replaced such property.</p>
${H.table(['Property', 'No agreement', 'With an agreement'], [['Owned before the marriage', 'shared', 'separate if the agreement says so'], ['Bought during the marriage', 'shared', 'separate if the agreement says so'], ['Inherited or given as separate property', 'separate', 'separate']], 'What is shared in a division', ['l', 'l', 'l'])}
<h2>Form</h2>
<p>Ch. 7 s. 3 requires the agreement to be drawn up in writing, dated and signed by the spouses or future spouses, and registered with the Tax Agency. An agreement between future spouses applies from the start of the marriage if it is submitted to the Tax Agency within one month of the wedding; otherwise it applies only from the day it is submitted. The ${H.src('skvForord', 'Tax Agency')} asks for the original and charges the ${H.src('forordAvgift', 'application fee')}.</p>
<h2>What it does not do</h2>
<p>An agreement does not change who owns what during the marriage. It only decides what goes into the ${H.a('se-bodelning', 'property division')}. Unmarried couples use a ${H.a('se-samboavtal', 'cohabitation agreement')} instead.</p>`,
  },
});
