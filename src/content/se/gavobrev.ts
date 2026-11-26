import { defineGuide, type Helpers } from '../../lib/guide-types';
const tax = (H: Helpers) => H.ex.estate;
const lag = (H: Helpers) => H.M.stampelskatt(H.ex.spouseOwn, tax(H));
const hog = (H: Helpers) => H.M.stampelskatt(tax(H) * H.P.stampel.gavaGrans, tax(H));
const S = (H: Helpers) => H.P.stampel;
export default defineGuide({
  id: 'se-gavobrev', pays: 'se', rubrique: 'arv', order: 22, mini: 'se-gava',
  related: ['se-arvsskatt', 'se-testamente', 'se-aktenskapsforord'], sources: ['stampelskatt', 'jordabalken', 'inkomstskattelagen'],
  local: {
    slug: 'gavobrev', nav: 'Gåvobrev för fastighet', card: 'Gåva eller köp? Gränsen på 85 procent och stämpelskatten vid lagfart.',
    title: 'Gåvobrev 2026: gåva av fastighet, stämpelskatt och lagfart',
    description: 'Gåvobrev 2026: se om en gåva av fastighet med övertagna lån räknas som gåva eller köp hos Lantmäteriet, vad stämpelskatten blir och när lagfart ska sökas.',
    h1: 'Gåvobrev: blir fastighetsgåvan gåva eller köp?',
    intro: 'Gåvobrev: skriv in taxeringsvärdet och vad mottagaren betalar eller tar över i lån. Räknaren visar om det blir stämpelskatt och hur stor den blir.',
    resume: (H) => `Ett gåvobrev är handlingen som för över en fastighet som gåva, och det är den som ligger till grund för lagfarten. En ren gåva ger ingen stämpelskatt. Tar mottagaren över lån eller betalar något räknas gåvan ändå som gåva hos Lantmäteriet så länge ersättningen är lägre än ${H.pct(S(H).gavaGrans, 0)} av fastighetens värde, i regel taxeringsvärdet året före lagfarten. Med ett taxeringsvärde på ${H.kr(tax(H))} går gränsen vid ${H.kr(lag(H).grans)}: övertar mottagaren lån på ${H.kr(H.ex.spouseOwn)} blir stämpelskatten ${H.kr(lag(H).skatt)}. När ersättningen når gränsen tas stämpelskatt ut på hela värdet, femton kronor per fullt tusental för en privatperson, här ${H.kr(hog(H).skatt)}. Lagfart ska sökas inom ${H.num(H.P.lagfartManader)} månader från det att gåvobrevet upprättades. Mottagaren tar över givarens inköpspris vid en senare försäljning. Inkomstskatten har en egen gräns för när en gåva ses som köp: se Skatteverket.`,
    faqs: (H) => [
      { q: 'När blir en gåva av fastighet belagd med stämpelskatt?', a: `När mottagaren tar över en skuld med pant i fastigheten, eller ger annan ersättning, som uppgår till minst ${H.pct(S(H).gavaGrans, 0)} av egendomens värde. Under den gränsen är förvärvet fritt från stämpelskatt. Över gränsen beräknas skatten på det högsta av ersättningen och taxeringsvärdet, inte bara på ersättningen.` },
      { q: 'Hur räknas stämpelskatten ut?', a: `För en privatperson är skatten femton kronor för varje fullt tusental kronor av egendomens värde, lägst ${H.kr(S(H).minimum)}. Värdet är det högsta av ersättningen och taxeringsvärdet för året närmast före det år då lagfarten beviljas. Lantmäteriet tar dessutom ut en expeditionsavgift för lagfarten; beloppet står i Lantmäteriets prislista.` },
      { q: 'Hur snabbt måste lagfart sökas?', a: `Inom ${H.num(H.P.lagfartManader)} månader efter det att gåvobrevet, alltså fångeshandlingen, upprättades. Ansökan görs hos Lantmäteriet och gåvobrevet skickas med. Är gåvan beroende av ett villkor eller ett tillstånd räknas tiden från det att förvärvet fullbordades. Den som inte söker i tid kan föreläggas vid vite att göra det.` },
      { q: 'Betalar mottagaren skatt på gåvan?', a: 'Ingen gåvoskatt: den är avskaffad. Mottagaren tar däremot över givarens inköpspris. När fastigheten en dag säljs räknas vinsten från vad givaren betalade, och skatten kan då bli betydande. Räkna på det innan ni väljer mellan gåva under livet och arv; skattereglerna är desamma i båda fallen.' },
    ],
    body: (H) => `
<h2>Gåvobrev: gränsen på 85 procent</h2>
<p>Enligt ${H.src('stampelskatt', 'stämpelskattelagen')} 5 § är ett förvärv som har betecknats som gåva skattepliktigt om mottagaren övertar ansvaret för en skuld med pantbrev som säkerhet, eller ger annan ersättning, och ersättningen uppgår till minst 85 procent av egendomens värde.</p>
${H.table(['Ersättning', 'Hos Lantmäteriet', 'Stämpelskatt'], [['Ingen', 'gåva', 'ingen'], ['Under 85 % av värdet', 'gåva', 'ingen'], ['Minst 85 % av värdet', 'skattepliktigt förvärv', 'på hela värdet']], 'Gåva med övertagna lån', ['l', 'l', 'l'])}
<h2>Skattens storlek</h2>
<p>8 § anger femton kronor för varje fullt tusental av egendomens värde för fysiska personer. 9 § anger att köpeskillingen jämförs med taxeringsvärdet för året närmast före det år då lagfart beviljas, och att det högsta värdet gäller.</p>
<h2>Lagfart och senare försäljning</h2>
<p>Enligt ${H.src('jordabalken', 'jordabalken')} 20 kap. 2 § ska lagfart sökas inom tre månader. Enligt ${H.src('inkomstskattelagen', 'inkomstskattelagen')} 44 kap. 21 § träder mottagaren in i givarens skattemässiga situation: se ${H.a('se-arvsskatt', 'skatten när ärvd eller skänkt egendom säljs')}. Ska gåvan vara mottagarens enskilda egendom skrivs det in i gåvobrevet.</p>
<h2>Innan ni skriver under</h2>
<p>Räkna först på ersättningen: det är summan av de lån mottagaren tar över och det hen betalar som jämförs med gränsen. Ett övertaget lån som ligger strax under gränsen ger ingen stämpelskatt, medan ett som ligger strax över ger skatt på hela värdet. Kontrollera också med banken att lånet får tas över.</p>`,
  },
  en: {
    slug: 'gift-deed', nav: 'Deed of gift for property', card: 'Gift or purchase? The 85 per cent threshold and Swedish stamp duty.',
    title: 'Deed of gift in Sweden 2026: property, stamp duty and title',
    description: 'Deed of gift in Sweden for 2026: see whether a gift of real property with loans taken over is a gift or a purchase, the stamp duty and when to register title.',
    h1: 'Deed of gift in Sweden (gåvobrev): gift or purchase?',
    intro: 'Deed of gift in Sweden: enter the tax-assessed value and what the recipient pays or takes over in loans. The calculator shows whether stamp duty is due and how much.',
    resume: (H) => `A gåvobrev is the Swedish deed that transfers real property as a gift, and it is the document on which registration of title is based. A pure gift attracts no stamp duty. If the recipient takes over loans or pays something, the land registry (Lantmäteriet) still treats it as a gift as long as the consideration is below ${H.pct(S(H).gavaGrans, 0)} of the property’s value, normally the tax-assessed value for the year before registration. With an assessed value of ${H.kr(tax(H))} the threshold is ${H.kr(lag(H).grans)}: if the recipient takes over loans of ${H.kr(H.ex.spouseOwn)}, the stamp duty is ${H.kr(lag(H).skatt)}. Once the consideration reaches the threshold, duty is charged on the whole value, fifteen kronor per full thousand for an individual, here ${H.kr(hog(H).skatt)}. Title must be applied for within ${H.num(H.P.lagfartManader)} months of the deed. On a later sale the recipient takes over the giver’s purchase price. Income tax has its own test for when a gift counts as a sale: see the Tax Agency.`,
    faqs: (H) => [
      { q: 'When does a gift of Swedish property attract stamp duty?', a: `When the recipient takes over a debt secured on the property, or gives other consideration, amounting to at least ${H.pct(S(H).gavaGrans, 0)} of the property’s value. Below that threshold the acquisition is free of stamp duty. Above it, duty is calculated on the higher of the consideration and the assessed value, not just on the consideration.` },
      { q: 'How is Swedish stamp duty calculated on a gift?', a: `For an individual the duty is fifteen kronor for every full thousand kronor of the property’s value, with a minimum of ${H.kr(S(H).minimum)}. The value is the higher of the consideration and the tax-assessed value for the year before title is granted. The land registry also charges a handling fee for the registration; the amount is in its price list.` },
      { q: 'How soon must title be registered after a gift?', a: `Within ${H.num(H.P.lagfartManader)} months of the date the deed of gift was drawn up. The application goes to Lantmäteriet with the deed attached. If the gift depends on a condition or a permit, time runs from when the acquisition was completed. Someone who does not apply in time can be ordered to do so under penalty of a fine.` },
      { q: 'Does the recipient pay tax on the gift in Sweden?', a: 'No gift tax: it has been abolished. The recipient does take over the giver’s purchase price. When the property is one day sold, the gain is counted from what the giver paid, and the tax can then be considerable. Run the numbers before choosing between a lifetime gift and an inheritance; the tax rules are the same in both cases.' },
    ],
    body: (H) => `
<h2>Deed of gift in Sweden: the 85 per cent threshold</h2>
<p>Under the ${H.src('stampelskatt', 'Stamp Duty Act')} s. 5, an acquisition described as a gift is taxable if the recipient takes over liability for a debt secured by a mortgage deed, or gives other consideration, and the consideration amounts to at least 85 per cent of the property’s value.</p>
${H.table(['Consideration', 'At the land registry', 'Stamp duty'], [['None', 'gift', 'none'], ['Below 85% of the value', 'gift', 'none'], ['At least 85% of the value', 'taxable acquisition', 'on the whole value']], 'A gift with loans taken over', ['l', 'l', 'l'])}
<h2>The amount</h2>
<p>S. 8 sets fifteen kronor for every full thousand of the value for individuals. S. 9 provides that the price is compared with the tax-assessed value for the year before title is granted, and that the higher value applies.</p>
<h2>Title and a later sale</h2>
<p>Under the ${H.src('jordabalken', 'Land Code')} ch. 20 s. 2, title must be applied for within three months. Under the ${H.src('inkomstskattelagen', 'Income Tax Act')} ch. 44 s. 21 the recipient steps into the giver’s tax position: see ${H.a('se-arvsskatt', 'the tax when inherited or gifted property is sold')}. If the gift is to be the recipient’s separate property, the deed must say so.</p>`,
  },
});
