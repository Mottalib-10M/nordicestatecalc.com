import { defineGuide, type Helpers } from '../../lib/guide-types';
const r = (H: Helpers) => H.M.bodelning({ gods: H.ex.estate + H.ex.spouseOwn, skulder: 0 }, { gods: H.ex.spouseOwn, skulder: 0 });
export default defineGuide({
  id: 'se-bodelning', pays: 'se', rubrique: 'par', order: 31, mini: 'se-bodelning',
  related: ['se-skilsmassa', 'se-aktenskapsforord', 'se-arvskifte'], sources: ['aktenskapsbalken', 'domstolsavgifter'],
  local: {
    slug: 'bodelning', nav: 'Bodelning: räkna ut lotten', card: 'Giftorättsgods minus skulder, delat på två: se vem som lämnar vad.',
    title: 'Bodelning 2026: räkna ut vad var och en får vid skilsmässa',
    description: 'Bodelning 2026: räkna ut makarnas lotter enligt äktenskapsbalken. Giftorättsgods minus skulder delas lika, enskild egendom hålls utanför. Gratis räknare.',
    h1: 'Bodelning: vad får var och en?',
    intro: 'Skriv in vars och ens giftorättsgods och skulder inför bodelningen. Räknaren drar av skulderna, delar resten på två och visar hur mycket den ena ska lämna till den andra.',
    resume: (H) => `En bodelning fördelar makarnas giftorättsgods när äktenskapet upplöses genom skilsmässa eller dödsfall. Allt en make äger är giftorättsgods om det inte har gjorts till enskild egendom genom äktenskapsförord, gåva eller testamente. Varje make räknar först av sina egna skulder från sitt giftorättsgods; det som blir kvar läggs ihop och delas lika. En make som har större skulder än tillgångar räknas som noll: den andra behöver inte täcka underskottet. Kläder, personliga saker och personliga presenter får tas undan, och de flesta pensionsrätter ingår inte. Bodelningen utgår från hur det såg ut den dag ansökan om skilsmässa kom in till tingsrätten, och den ska skrivas ner och undertecknas av båda. Är ni överens kan ni göra bodelningen själva; annars kan tingsrätten utse en bodelningsförrättare. Den som är missnöjd med förrättarens beslut kan klandra det inom fyra veckor.`,
    exemple: (H) => ({ titre: `Makar med ${H.kr(H.ex.estate + H.ex.spouseOwn)} och ${H.kr(H.ex.spouseOwn)}`, texte: `Har den ena ${H.kr(H.ex.estate + H.ex.spouseOwn)} och den andra ${H.kr(H.ex.spouseOwn)}, utan skulder, får var och en ${H.kr(r(H).lott)}, och den som har mest lämnar ${H.kr(r(H).aBetalarB)} till den andra.` }),
    faqs: (H) => [
      { q: 'Vilken dag gäller för bodelningen?', a: 'Den dag då talan om äktenskapsskillnad väcktes, alltså när ansökan kom in till tingsrätten. Det ni ägde och var skyldiga den dagen ska delas. Lön, arv och skulder som kommer senare hör inte dit. Upplöses äktenskapet genom dödsfall utan att ett skilsmässomål pågick gäller i stället dödsdagen.' },
      { q: 'Ingår huset om bara den ena står som ägare?', a: 'Ja. Vem som står på lagfarten eller lånet avgör inte om huset delas. All egendom som inte är enskild är giftorättsgods och ingår i bodelningen, oavsett vem som köpte den. Varje make har i första hand rätt att få sin egen egendom på sin lott (11 kap. 7 §), men den som bäst behöver den gemensamma bostaden kan ha rätt att ta över den mot avräkning på sin lott (11 kap. 8 §).' },
      { q: 'Kan delningen jämkas efter ett kort äktenskap?', a: 'Ja. Om en hälftendelning vore oskälig med hänsyn särskilt till äktenskapets längd, men även till makarnas ekonomi och omständigheterna i övrigt, kan den som har mest få behålla mer av sitt giftorättsgods. Det är ett undantag som prövas i varje enskilt fall. Räknaren visar huvudregeln, alltså lika delning.' },
      { q: 'Vad gör vi om vi inte kommer överens?', a: `Då kan någon av er ansöka hos tingsrätten om en bodelningsförrättare, som utreder egendomen och i sista hand bestämmer hur den ska delas. Ansökningsavgiften är ${H.kr(H.P.skilsmassa.ansokningsavgift)}. Förrättarens arvode betalas av er, normalt med hälften var. En bodelning som ni själva är överens om behöver bara skrivas ner och undertecknas.` },
    ],
    body: (H) => `
<h2>Bodelning: så räknas lotten</h2>
<p>Enligt ${H.src('aktenskapsbalken', 'äktenskapsbalken')} 10 kap. 1 § ingår makarnas giftorättsgods i bodelningen. Enligt 11 kap. 2 § får varje make täckning för sina skulder ur sitt giftorättsgods, och enligt 11 kap. 3 § läggs det som återstår samman och delas lika.</p>
${H.table(['Steg', 'Du', 'Din make'], [['Giftorättsgods', 'dina tillgångar', 'makens tillgångar'], ['Minus skulder', 'dina skulder', 'makens skulder'], ['Netto, lägst noll', 'A', 'B'], ['Lott', '(A + B) / 2', '(A + B) / 2']], 'Bodelningens räkning', ['l', 'l', 'l'])}
<h2>Vad som hålls utanför</h2>
<p>Enskild egendom ingår inte. Varje make får dessutom ta undan kläder och annat för personligt bruk samt personliga presenter (10 kap. 2 §). Rättigheter som är personliga eller inte kan överlåtas, och pensionsrätter enligt 10 kap. 3 §, hålls också utanför. Vill ni styra vad som är enskilt gör ni det i ett ${H.a('se-aktenskapsforord', 'äktenskapsförord')}.</p>
<h2>Efter ett dödsfall</h2>
<p>Bodelning görs också när en make dör, före ${H.a('se-arvskifte', 'arvskiftet')}. Den efterlevande kan då välja att behålla sitt eget giftorättsgods i stället för att dela. Avgiften för en bodelningsförrättare står i ${H.src('domstolsavgifter', 'avgiftsförordningen')}.</p>`,
  },
  en: {
    slug: 'property-division', nav: 'Property division', card: 'Marital property minus debts, split in two: see who hands over what.',
    title: 'Property division in Sweden 2026: who gets what on divorce',
    description: 'Property division in Sweden for 2026: work out each spouse’s share under the Marriage Code. Marital property minus debts is split equally. Free calculator.',
    h1: 'Property division in Sweden (bodelning): who gets what?',
    intro: 'Enter each spouse’s marital property and debts for a property division in Sweden. The calculator deducts the debts, splits the rest in two and shows how much one must hand over to the other.',
    resume: (H) => `A bodelning is the Swedish division of marital property when a marriage ends by divorce or death. Everything a spouse owns is marital property (giftorättsgods) unless it has been made separate property by a prenuptial agreement, a gift or a will. Each spouse first deducts their own debts from their marital property; what remains is added together and split equally. A spouse with more debts than assets counts as zero: the other does not have to cover the shortfall. Clothes, personal belongings and personal gifts may be kept out, and most pension rights are not included. The division is based on the position on the day the divorce application reached the district court, and it must be put in writing and signed by both.`,
    exemple: (H) => ({ titre: `Spouses with ${H.kr(H.ex.estate + H.ex.spouseOwn)} and ${H.kr(H.ex.spouseOwn)}`, texte: `If one has ${H.kr(H.ex.estate + H.ex.spouseOwn)} and the other ${H.kr(H.ex.spouseOwn)}, with no debts, each receives ${H.kr(r(H).lott)} and the richer spouse hands over ${H.kr(r(H).aBetalarB)}.` }),
    faqs: (H) => [
      { q: 'Which day counts for a Swedish property division?', a: 'The day the divorce action was brought, that is, when the application reached the district court. What you owned and owed on that day is divided. Pay, inheritances and debts that come later are left out. If the marriage ends by death with no divorce case pending, the day of death applies instead.' },
      { q: 'Is the house included if only one spouse is the owner?', a: 'Yes. Whose name is on the title or the loan does not decide whether the house is shared. All property that is not separate is marital property and is included, whoever bought it. Each spouse is entitled first to their own property within their share (ch. 11 s. 7), but the spouse who needs the joint home most may be entitled to take it over, with its value set off against their share (ch. 11 s. 8).' },
      { q: 'Can the split be adjusted after a short marriage in Sweden?', a: 'Yes. If an equal split would be unreasonable having regard in particular to the length of the marriage, but also to the spouses’ finances and other circumstances, the richer spouse may keep more of their marital property. It is an exception assessed case by case. The calculator shows the main rule, an equal split.' },
      { q: 'What if we cannot agree on the division?', a: `Either of you can apply to the district court for a property division executor, who investigates the property and in the last resort decides how it is divided. The application fee is ${H.kr(H.P.skilsmassa.ansokningsavgift)}. The executor’s fee is paid by you, normally half each. A division you agree on yourselves only needs to be written down and signed.` },
    ],
    body: (H) => `
<h2>Property division in Sweden: how the share is worked out</h2>
<p>Under the ${H.src('aktenskapsbalken', 'Marriage Code')} ch. 10 s. 1 the spouses’ marital property is included in the division. Under ch. 11 s. 2 each spouse covers their debts out of their own marital property, and under ch. 11 s. 3 what remains is added together and split equally.</p>
${H.table(['Step', 'You', 'Your spouse'], [['Marital property', 'your assets', 'their assets'], ['Minus debts', 'your debts', 'their debts'], ['Net, not below zero', 'A', 'B'], ['Share', '(A + B) / 2', '(A + B) / 2']], 'The arithmetic of the division', ['l', 'l', 'l'])}
<h2>What is left out</h2>
<p>Separate property is not included. Each spouse may also keep clothes and other items for personal use and personal gifts (ch. 10 s. 2). Rights that are personal or cannot be transferred, and pension rights under ch. 10 s. 3, are left out too. To decide what is separate, use a ${H.a('se-aktenskapsforord', 'prenuptial agreement')}.</p>
<h2>After a death</h2>
<p>A division is also made when a spouse dies, before the ${H.a('se-arvskifte', 'estate is shared out')}. The survivor may then choose to keep their own marital property instead of sharing. The fee for a court-appointed executor is in the ${H.src('domstolsavgifter', 'court fees ordinance')}.</p>`,
  },
});
