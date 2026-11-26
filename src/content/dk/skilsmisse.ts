import { defineGuide, type Helpers } from '../../lib/guide-types';
const S = (H: Helpers) => H.P.skilsmisse;
const g = (H: Helpers, k: 'gebyr' | 'vilkaarsforhandling', i: number) => H.kr(S(H)[k][i].v);
export default defineGuide({
  id: 'dk-skilsmisse', pays: 'dk', rubrique: 'par', order: 31, mini: 'dk-skilsmisse',
  related: ['dk-aegtepagt', 'dk-testamente', 'dk-arv'], sources: ['aegteskabsloven', 'gebyr2026', 'gebyr2027', 'aegtefaelleloven'],
  local: {
    slug: 'skilsmisse', nav: 'Skilsmisse: dato og gebyr', card: 'Hvornår I kan blive skilt, og gebyret til Familieretshuset i 2026 og 2027.',
    title: 'Skilsmisse 2026: hvornår kan I skilles, og hvad koster det?',
    description: 'Skilsmisse 2026: se om I kan blive skilt straks eller efter seks måneders separation, og beregn gebyret til Familieretshuset i 2026 og 2027. Gratis beregner.',
    h1: 'Skilsmisse: hvornår, og hvad koster det?',
    intro: 'Indtast datoen for ansøgningen, og om I er enige. Beregneren viser, hvornår skilsmissen tidligst kan gives, og gebyret til Familieretshuset.',
    resume: (H) => `I Danmark har ægtefæller ret til skilsmisse straks, når de er enige om det. Er I også enige om vilkårene, giver Familieretshuset skilsmissen ved bevilling. Er I uenige om selve skilsmissen, har hver ægtefælle ret til separation, og efter ${H.num(S(H).separationManeder)} måneders separation har hver af jer ret til skilsmisse. En ansøgning om separation i dag, ${H.date(H.today)}, giver altså ret til skilsmisse fra ${H.date(H.M.skilsmisse(H.today, false, false).tidligst)}. Uden separation kan en ægtefælle kræve skilsmisse, når I på grund af uoverensstemmelser har levet adskilt i de sidste ${H.num(S(H).adskiltAar)} år, og straks ved utroskab eller vold. Gebyret for en anmodning om separation eller skilsmisse er ${g(H, 'gebyr', 0)} i 2026 og ${g(H, 'gebyr', 1)} i 2027. Skal Familieretshuset holde en vilkårsforhandling, koster den yderligere ${g(H, 'vilkaarsforhandling', 0)} i 2026 og ${g(H, 'vilkaarsforhandling', 1)} i 2027. Formuen deles lige, medmindre I har særeje. Separationen bortfalder, hvis I genoptager samlivet.`,
    faqs: (H) => [
      { q: 'Hvad koster en skilsmisse i 2026 og 2027?', a: `Gebyret for en anmodning om separation eller skilsmisse er ${g(H, 'gebyr', 0)} i 2026 og ${g(H, 'gebyr', 1)} i 2027. Afholder Familieretshuset en vilkårsforhandling, betales yderligere ${g(H, 'vilkaarsforhandling', 0)} i 2026 og ${g(H, 'vilkaarsforhandling', 1)} i 2027. Gebyrerne fastsættes hvert år i en bekendtgørelse. Advokatbistand og bodeling koster ekstra.` },
      { q: 'Kan vi blive skilt uden separation?', a: `Ja, når I er enige om det: så har I ret til skilsmisse straks. Uden enighed kan en ægtefælle kræve skilsmisse uden forudgående separation, når I har levet adskilt i de sidste ${H.num(S(H).adskiltAar)} år på grund af uoverensstemmelser, eller når den anden har været utro eller har udøvet vold. Ellers går vejen over separation.` },
      { q: 'Hvor længe skal vi være separeret?', a: `En ægtefælle har ret til skilsmisse efter ${H.num(S(H).separationManeder)} måneders separation. Er I undervejs blevet enige, kan I få skilsmisse med det samme. Separationens virkninger bortfalder, hvis I genoptager eller fortsætter samlivet; så skal I søge separation igen, og de ${H.num(S(H).separationManeder)} måneder begynder forfra.` },
      { q: 'Hvad er en vilkårsforhandling?', a: 'Et møde i Familieretshuset om vilkårene for separationen eller skilsmissen, typisk ægtefællebidrag og retten til en lejebolig. Er I enige om vilkårene, kan skilsmissen gives uden møde. Er I uenige, træffes der afgørelse om vilkårene samtidig med skilsmissen. Mødet udløser det særlige gebyr for vilkårsforhandling.' },
    ],
    body: (H) => `
<h2>Vejene til skilsmisse</h2>
${H.table(['Grundlag', 'Ventetid', 'Bestemmelse'], [['Enighed', 'ingen', '§ 29'], ['Separation', 'seks måneder', '§ 30'], ['Adskillelse', 'to år', '§ 32'], ['Utroskab', 'ingen', '§ 33'], ['Vold eller overgreb', 'ingen', '§ 34']], 'Ægteskabsloven kapitel 4', ['l', 'l', 'l'])}
<p>Efter ${H.src('aegteskabsloven', 'ægteskabsloven')} § 29 har ægtefæller ret til separation eller skilsmisse, når de er enige om det. Efter § 30 har en ægtefælle ret til separation og, efter seks måneders separation, til skilsmisse. Efter § 31 bortfalder separationens virkninger, hvis samlivet genoptages eller fortsættes.</p>
<h2>Gebyrerne</h2>
${H.table(['', '2026', '2027'], [['Anmodning om separation eller skilsmisse', g(H, 'gebyr', 0), g(H, 'gebyr', 1)], ['Vilkårsforhandling', g(H, 'vilkaarsforhandling', 0), g(H, 'vilkaarsforhandling', 1)]], 'Gebyrer til Familieretshuset', ['l', 'r', 'r'])}
<p>Beløbene står i ${H.src('gebyr2026', 'gebyrbekendtgørelsen for 2026')} og ${H.src('gebyr2027', 'gebyrbekendtgørelsen for 2027')}.</p>
<h2>Formuen og arven</h2>
<p>Efter ${H.src('aegtefaelleloven', 'lov om ægtefællers økonomiske forhold')} § 5 deler I jeres formuer lige ved separation eller skilsmisse, medmindre der er særeje; se ${H.a('dk-aegtepagt', 'ægtepagt')}. Efter skilsmissen arver I ikke længere hinanden: gennemgå jeres ${H.a('dk-testamente', 'testamente')}.</p>
<h2>Før I søger</h2>
<p>Afklar først, om I er enige om selve skilsmissen og om vilkårene. Er I enige om begge dele, kan I søge sammen og få bevillingen uden møde, og I betaler kun gebyret for anmodningen. Er I uenige om vilkårene, skal I regne med en vilkårsforhandling og det ekstra gebyr. Er den ene imod skilsmissen, begynder I med separation, og de seks måneder løber fra separationen. Gebyret betales, når anmodningen indgives, og beløbet følger det år, hvor I søger.</p>`,
  },
  en: {
    slug: 'divorce', nav: 'Divorce: date and fee', card: 'When you can divorce in Denmark and the fee to Familieretshuset in 2026 and 2027.',
    title: 'Divorce in Denmark 2026: when you can divorce and the fee',
    description: 'Divorce in Denmark for 2026: see whether you can divorce at once or after six months of separation, and the fees to Familieretshuset in 2026 and 2027.',
    h1: 'Divorce in Denmark: when, and what does it cost?',
    intro: 'Divorce in Denmark: enter the date of the application and whether you both agree. The calculator shows the earliest date the divorce can be granted and the fee to Familieretshuset.',
    resume: (H) => `In Denmark spouses are entitled to a divorce at once when they agree on it. If they also agree on the terms, the Agency of Family Law (Familieretshuset) grants the divorce by administrative licence. If you disagree on the divorce itself, each spouse is entitled to a legal separation, and after ${H.num(S(H).separationManeder)} months of separation either of you is entitled to a divorce. An application for separation today, ${H.date(H.today)}, therefore gives the right to divorce from ${H.date(H.M.skilsmisse(H.today, false, false).tidligst)}. Without a separation a spouse can claim divorce where you have lived apart for the last ${H.num(S(H).adskiltAar)} years because of disagreement, and at once in cases of adultery or violence. The fee for a request for separation or divorce is ${g(H, 'gebyr', 0)} in 2026 and ${g(H, 'gebyr', 1)} in 2027. If Familieretshuset holds a meeting on the terms, that costs a further ${g(H, 'vilkaarsforhandling', 0)} in 2026 and ${g(H, 'vilkaarsforhandling', 1)} in 2027. Property is split equally unless you have separate property.`,
    faqs: (H) => [
      { q: 'What does a divorce cost in Denmark in 2026 and 2027?', a: `The fee for a request for separation or divorce is ${g(H, 'gebyr', 0)} in 2026 and ${g(H, 'gebyr', 1)} in 2027. If Familieretshuset holds a meeting on the terms, a further ${g(H, 'vilkaarsforhandling', 0)} is payable in 2026 and ${g(H, 'vilkaarsforhandling', 1)} in 2027. The fees are set each year by executive order. A lawyer and the division of property cost extra.` },
      { q: 'Can we divorce in Denmark without a separation?', a: `Yes, when you agree: you are then entitled to a divorce at once. Without agreement, a spouse can claim divorce with no prior separation where you have lived apart for the last ${H.num(S(H).adskiltAar)} years because of disagreement, or where the other has been unfaithful or violent. Otherwise the route goes through separation.` },
      { q: 'How long must we be separated in Denmark?', a: `A spouse is entitled to a divorce after ${H.num(S(H).separationManeder)} months of separation. If you come to agree in the meantime, you can divorce straight away. The effects of the separation lapse if you resume or continue living together; you then have to apply for separation again and the ${H.num(S(H).separationManeder)} months start afresh.` },
      { q: 'What is a meeting on the terms (vilkårsforhandling)?', a: 'A meeting at Familieretshuset about the terms of the separation or divorce, typically spousal maintenance and the right to a rented home. If you agree on the terms, the divorce can be granted with no meeting. If you disagree, the terms are decided at the same time as the divorce. The meeting triggers the separate fee.' },
    ],
    body: (H) => `
<h2>Divorce in Denmark: the routes to divorce</h2>
${H.table(['Basis', 'Waiting time', 'Section'], [['Agreement', 'none', 's. 29'], ['Separation', 'six months', 's. 30'], ['Living apart', 'two years', 's. 32'], ['Adultery', 'none', 's. 33'], ['Violence or abuse', 'none', 's. 34']], 'Marriage Act, chapter 4', ['l', 'l', 'l'])}
<p>Under the ${H.src('aegteskabsloven', 'Marriage Act')} s. 29 spouses are entitled to separation or divorce when they agree on it. Under s. 30 a spouse is entitled to separation and, after six months of separation, to divorce. Under s. 31 the effects of a separation lapse if the spouses resume or continue living together.</p>
<h2>The fees</h2>
${H.table(['', '2026', '2027'], [['Request for separation or divorce', g(H, 'gebyr', 0), g(H, 'gebyr', 1)], ['Meeting on the terms', g(H, 'vilkaarsforhandling', 0), g(H, 'vilkaarsforhandling', 1)]], 'Fees to Familieretshuset', ['l', 'r', 'r'])}
<p>The amounts are in the ${H.src('gebyr2026', 'fee order for 2026')} and the ${H.src('gebyr2027', 'fee order for 2027')}.</p>
<h2>Property and inheritance</h2>
<p>Under the ${H.src('aegtefaelleloven', 'Act on the Property Relations of Spouses')} s. 5 you split your assets equally on separation or divorce unless there is separate property; see ${H.a('dk-aegtepagt', 'marital agreement')}. After the divorce you no longer inherit from each other: review your ${H.a('dk-testamente', 'will')}.</p>`,
  },
});
