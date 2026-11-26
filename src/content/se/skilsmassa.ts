import { defineGuide, type Helpers } from '../../lib/guide-types';
const S = (H: Helpers) => H.P.skilsmassa;
const r = (H: Helpers) => H.M.skilsmassa(H.today, true);
export default defineGuide({
  id: 'se-skilsmassa', pays: 'se', rubrique: 'par', order: 30, mini: 'se-skilsmassa',
  related: ['se-bodelning', 'se-aktenskapsforord', 'se-samboavtal'], sources: ['aktenskapsbalken', 'domstolsavgifter'],
  local: {
    slug: 'skilsmassa', nav: 'Skilsmässa: betänketid', card: 'När domen kan komma, med eller utan betänketid, och vad ansökan kostar.',
    title: 'Skilsmässa 2026: betänketid, datum för dom och avgift',
    description: 'Skilsmässa 2026: räkna ut när tingsrätten tidigast kan döma till skilsmässa, om betänketid gäller för er, sista dag att fullfölja och vad ansökan kostar.',
    h1: 'Skilsmässa: när kan den bli klar?',
    intro: 'Skilsmässa: skriv in dagen då ansökan lämnas in, om ni är överens och om barn under 16 år bor hemma. Räknaren visar tidigaste dag för dom och sista dag att fullfölja.',
    resume: (H) => `En skilsmässa börjar med en ansökan till tingsrätten och slutar med en dom på äktenskapsskillnad. Är ni överens och har ingen av er ett barn under ${H.num(S(H).barnAlder)} år boende hos sig kan tingsrätten döma direkt. Vill bara en av er skiljas, eller bor ett sådant barn hemma, ska domen föregås av betänketid. Betänketiden är minst ${H.num(S(H).betanketidManader)} månader. För en ansökan som lämnas in i dag, ${H.date(H.today)}, kan domen alltså komma tidigast ${H.date(r(H).tidigast)}. Efter betänketiden måste någon av er själv begära att domen meddelas; görs det inte inom ett år från starten, senast ${H.date(r(H).senastFullfoljd)}, faller ansökan. Har ni levt åtskilda i minst ${H.num(S(H).atskildaAr)} år har var och en rätt till skilsmässa utan betänketid. Ansökningsavgiften är ${H.kr(S(H).ansokningsavgift)}. Bodelningen görs för sig och utgår från dagen då ansökan kom in.`,
    faqs: (H) => [
      { q: 'När krävs betänketid?', a: `I två fall: när bara en av er vill skiljas, och när någon av er varaktigt bor tillsammans med ett eget barn under ${H.num(S(H).barnAlder)} år som hen har vårdnaden om. Är ni överens och finns inget sådant barn kan ni ändå begära betänketid om båda vill. Betänketiden är minst ${H.num(S(H).betanketidManader)} månader och högst ett år.` },
      { q: 'Vad händer efter betänketiden?', a: `Ingenting av sig självt. När minst ${H.num(S(H).betanketidManader)} månader har gått måste en av er skriftligen begära att tingsrätten meddelar dom, det kallas att fullfölja. Görs det inte inom ett år från det att betänketiden började har frågan om skilsmässa fallit, och ni är fortfarande gifta. Då får den som vill skiljas ansöka på nytt.` },
      { q: 'Kan vi skiljas utan betänketid fast vi har barn?', a: `Ja, om ni har levt åtskilda i minst ${H.num(S(H).atskildaAr)} år. Då har var och en av er rätt till äktenskapsskillnad utan föregående betänketid, även om den andra motsätter sig det och även om barn bor hemma. Tingsrätten kan begära att ni visar särlevnaden, till exempel med uppgifter om folkbokföring.` },
      { q: 'Vad kostar det att ansöka om skilsmässa?', a: `Ansökningsavgiften till tingsrätten är ${H.kr(S(H).ansokningsavgift)}, och den betalas när ansökan lämnas in. Avgiften är densamma vid gemensam ansökan och när en av er ansöker ensam. Kostnader för ombud, bodelningsförrättare eller tvist om vårdnad ingår inte. Avgiften står i avgiftsförordningen för de allmänna domstolarna.` },
    ],
    body: (H) => `
<h2>Skilsmässa: tre vägar till dom</h2>
${H.table(['Situation', 'Betänketid', 'Dom tidigast'], [['Båda vill, inga barn under 16 år hemma', 'nej', 'direkt'], ['En vill, eller barn under 16 år hemma', 'ja', 'efter sex månader'], ['Åtskilda i minst två år', 'nej', 'direkt']], 'Äktenskapsbalken 5 kap.', ['l', 'l', 'l'])}
<p>Reglerna står i ${H.src('aktenskapsbalken', 'äktenskapsbalken')} 5 kap. 1–4 §§. Betänketiden börjar när ni gemensamt ansöker, eller när den enes yrkande delges den andra.</p>
<h2>Fullfölj i tid</h2>
<p>När betänketiden har löpt i minst sex månader ska dom meddelas om någon av er då framställer ett särskilt yrkande om det. Har inget yrkande kommit in inom ett år från betänketidens början är frågan om äktenskapsskillnad fallen. Sätt därför båda datumen i kalendern. Under betänketiden är ni fortfarande gifta, och ni kan när som helst ta tillbaka ansökan om ni ångrar er.</p>
<h2>Avgift och nästa steg</h2>
<p>Avgiften följer av ${H.src('domstolsavgifter', 'förordningen om avgifter vid de allmänna domstolarna')}: äktenskapsmål hör till den lägsta kategorin. När domen har vunnit laga kraft är äktenskapet upplöst. Egendomen fördelas genom ${H.a('se-bodelning', 'bodelning')}, som utgår från förhållandena den dag talan om skilsmässa väcktes. Ett ${H.a('se-aktenskapsforord', 'äktenskapsförord')} avgör vad som hålls utanför.</p>`,
  },
  en: {
    slug: 'divorce', nav: 'Divorce: waiting period', card: 'When the Swedish court can grant the divorce, and the application fee.',
    title: 'Divorce in Sweden 2026: waiting period, dates and court fee',
    description: 'Divorce in Sweden for 2026: work out the earliest date of the judgment, whether the six-month waiting period applies to you, the last day to act and the fee.',
    h1: 'Divorce in Sweden: when can it be final?',
    intro: 'Divorce in Sweden: enter the day the application is filed, whether you both agree and whether a child under 16 lives at home. The calculator shows the earliest judgment date and the last day to act.',
    resume: (H) => `A divorce in Sweden starts with an application to the district court (tingsrätt) and ends with a judgment. If you both agree and neither of you lives with a child under ${H.num(S(H).barnAlder)}, the court can grant the divorce at once. If only one of you wants it, or such a child lives at home, the judgment must be preceded by a reconsideration period (betänketid) of at least ${H.num(S(H).betanketidManader)} months. For an application filed today, ${H.date(H.today)}, the judgment can therefore come on ${H.date(r(H).tidigast)} at the earliest. After the period, one of you must ask the court for the judgment; if nobody does within a year of the start, by ${H.date(r(H).senastFullfoljd)}, the application lapses. If you have lived apart for at least ${H.num(S(H).atskildaAr)} years, either of you is entitled to a divorce with no waiting period. The application fee is ${H.kr(S(H).ansokningsavgift)}. The division of property is a separate step, based on the day the application was filed.`,
    faqs: (H) => [
      { q: 'When does the Swedish waiting period apply?', a: `In two cases: when only one of you wants the divorce, and when either of you lives permanently with a child of your own under ${H.num(S(H).barnAlder)} in your custody. If you agree and there is no such child, you may still ask for a waiting period if you both wish. It lasts at least ${H.num(S(H).betanketidManader)} months and at most a year.` },
      { q: 'What happens after the waiting period in Sweden?', a: `Nothing by itself. Once at least ${H.num(S(H).betanketidManader)} months have passed, one of you must ask the district court in writing to give judgment. If that is not done within a year of the start of the period, the question of divorce has lapsed and you are still married. Whoever wants the divorce then has to apply again.` },
      { q: 'Can we divorce in Sweden without waiting if we have children?', a: `Yes, if you have lived apart for at least ${H.num(S(H).atskildaAr)} years. Each of you is then entitled to a divorce with no reconsideration period, even if the other objects and even if children live at home. The court may ask you to show the separation, for example with population register records.` },
      { q: 'How much does it cost to apply for divorce in Sweden?', a: `The application fee to the district court is ${H.kr(S(H).ansokningsavgift)}, paid when the application is filed. It is the same for a joint application and for an application by one spouse. Costs of a lawyer, a court-appointed property divider or a custody dispute are not included. The fee is set in the court fees ordinance.` },
    ],
    body: (H) => `
<h2>Divorce in Sweden: three routes to a judgment</h2>
${H.table(['Situation', 'Waiting period', 'Judgment at the earliest'], [['Both agree, no child under 16 at home', 'no', 'at once'], ['One objects, or a child under 16 at home', 'yes', 'after six months'], ['Lived apart for two years', 'no', 'at once']], 'Marriage Code, chapter 5', ['l', 'l', 'l'])}
<p>The rules are in the ${H.src('aktenskapsbalken', 'Marriage Code')} ch. 5 ss. 1–4. The period starts when you apply jointly, or when one spouse’s claim is served on the other.</p>
<h2>Act in time</h2>
<p>Once the period has run for at least six months, judgment is given if either of you then makes a specific request. If no request has been made within a year of the start, the question of divorce has lapsed. Put both dates in your calendar.</p>
<h2>Fee and next step</h2>
<p>The fee follows from the ${H.src('domstolsavgifter', 'ordinance on fees at the general courts')}: matrimonial cases are in the lowest category. When the judgment becomes final the marriage is dissolved. Property is then shared through the ${H.a('se-bodelning', 'property division')}, based on the position on the day the divorce action was brought. A ${H.a('se-aktenskapsforord', 'prenuptial agreement')} decides what is kept out.</p>`,
  },
});
