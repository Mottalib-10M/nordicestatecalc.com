import { defineGuide, type Helpers } from '../../lib/guide-types';
const gev = (H: Helpers) => H.kr(H.ex.estate - H.ex.spouseOwn);
export default defineGuide({
  id: 'no-arveavgift', pays: 'no', rubrique: 'arv', order: 21, mini: 'no-arveavgift',
  related: ['no-arv', 'no-testament', 'no-uskiftet-bo'], sources: ['arveavgift', 'skatteloven', 'skatteloven93'],
  local: {
    slug: 'arveavgift', nav: 'Arveavgift og gevinst', card: 'Ingen arveavgift, men gevinst kan bli skattepliktig når arvet eiendom selges.',
    title: 'Arveavgift 2026: null i avgift, men skatt på gevinst?',
    description: 'Arveavgift 2026: arveavgiften er fjernet i Norge, men arvingen overtar avdødes inngangsverdi. Regn ut gevinsten når en arvet bolig eller hytte selges.',
    h1: 'Arveavgift: hva betaler du når du arver og selger?',
    intro: 'Arveavgift: skriv inn salgssummen og avdødes inngangsverdi. Kalkulatoren viser din inngangsverdi og gevinsten som kan bli skattepliktig; selve arven er avgiftsfri.',
    resume: (H) => `Norge har ingen arveavgift. Avgiften er fjernet, og du skal ikke sende arve- eller gavemelding for arv eller gave mottatt i 2014 eller senere. Det betyr ikke at arven alltid er uten skatt. I stedet gjelder en regel om skattemessig kontinuitet: arvingen trer inn i avdødes inngangsverdi og andre skatteposisjoner. Selger du en arvet eiendom for ${H.kr(H.ex.estate)} som avdøde i sin tid kjøpte for ${H.kr(H.ex.spouseOwn)}, er gevinsten ${gev(H)}, selv om eiendommen var verdt like mye den dagen du arvet. Det viktigste unntaket gjelder bolig, fritidsbolig og alminnelig gårdsbruk eller skogbruk som avdøde kunne solgt skattefritt på dødsdagen: da settes inngangsverdien til antatt salgsverdi da du arvet, og bare verdistigningen etterpå regnes som gevinst. Bor du selv i boligen i minst ett av de to siste årene og har eid den i mer enn ett år, kan du selge skattefritt. Gave følger samme regel som arv.`,
    faqs: () => [
      { q: 'Er det arveavgift i Norge i 2026?', a: 'Nei. Arveavgiften er fjernet, og Skatteetaten opplyser at du ikke skal sende arve- eller gavemelding for arv eller gave du har fått i 2014 eller senere. Det gjelder uansett beløp og uansett slektskap. Arv og gave er heller ikke skattepliktig inntekt for mottakeren. Skatt kan først bli aktuelt når det arvede selges.' },
      { q: 'Hva er kontinuitetsprinsippet?', a: 'At arvingen overtar avdødes skattemessige verdier. Dødsbo og enearving trer inn i arvelaterens inngangsverdier og øvrige skatteposisjoner, og den som får en eiendel utloddet fra boet, overtar boets inngangsverdi. Gevinsten ved et senere salg regnes derfor fra det avdøde betalte, med tillegg for påkostninger, ikke fra verdien på dødsdagen.' },
      { q: 'Når gjelder unntaket for bolig og hytte?', a: 'Når avdøde kunne ha solgt eiendommen uten gevinstbeskatning på dødsdagen. For bolig betyr det at avdøde hadde eid den i mer enn ett år og brukt den som egen bolig i minst ett av de to siste årene. Da settes arvingens inngangsverdi til antatt salgsverdi på ervervstidspunktet. Få en takst kort tid etter dødsfallet.' },
      { q: 'Kan jeg selge den arvede boligen skattefritt?', a: 'Ja, hvis du selv oppfyller vilkårene: du må ha eid boligen i mer enn ett år og brukt hele boligen som egen bolig i minst ett av de to siste årene før salget. For fritidsbolig kreves fem års eiertid og bruk som egen fritidsbolig i minst fem av de siste åtte årene. Ellers er gevinsten skattepliktig.' },
    ],
    body: (H) => `
<h2>Arveavgift: avgiften er borte</h2>
<p>${H.src('arveavgift', 'Skatteetaten')} skriver at arveavgift er fjernet, og at det ikke skal sendes arve- eller gavemelding for arv eller gave mottatt i 2014 eller senere. Arv er heller ikke inntekt.</p>
<h2>Arvingen overtar inngangsverdien</h2>
<p>Etter ${H.src('skatteloven', 'skatteloven § 9-7')} skal dødsbo og enearving tre inn i arvelaters inngangsverdier, skjermingsgrunnlag og øvrige skattemessige posisjoner. Den som erverver et formuesobjekt ved utlodning av dødsbo, trer inn i de inngangsverdiene som gjaldt for dødsboet. Gavemottaker trer på samme måte inn i givers inngangsverdier.</p>
${H.table(['Eiendel', 'Arvingens inngangsverdi'], [['Aksjer, fond, utleiebolig, tomt', 'avdødes inngangsverdi'], ['Bolig avdøde kunne solgt skattefritt', 'antatt salgsverdi ved arven'], ['Fritidsbolig avdøde kunne solgt skattefritt', 'antatt salgsverdi ved arven']], 'Inngangsverdi etter skatteloven § 9-7', ['l', 'l'])}
<h2>Skattefritt salg av egen bolig</h2>
<p>${H.src('skatteloven93', 'Skatteloven § 9-3')} fritar gevinst ved salg av boligeiendom når eieren har eid den i mer enn ett år og brukt hele eiendommen som egen bolig i minst ett av de to siste årene. For fritidsbolig gjelder fem års eiertid og bruk i minst fem av de siste åtte årene. Satsen for skatt på alminnelig inntekt finner du hos Skatteetaten. Hvem som arver boligen, ser du på siden om ${H.a('no-arv', 'arv')}.</p>`,
  },
  en: {
    slug: 'inheritance-tax', nav: 'Inheritance tax and gains', card: 'No Norwegian inheritance tax, but a gain may be taxable when inherited property is sold.',
    title: 'Inheritance tax in Norway 2026: none, but mind the gain',
    description: 'Inheritance tax in Norway for 2026: there is none, but an heir takes over the deceased’s cost base. Work out the gain when an inherited home or cabin is sold.',
    h1: 'Inheritance tax in Norway: what do you pay when you inherit and sell?',
    intro: 'Enter the sale price and the deceased’s cost base. The calculator shows your cost base and the gain that may be taxable; the inheritance itself is tax-free.',
    resume: (H) => `Norway has no inheritance tax (arveavgift). It has been abolished, and no inheritance or gift return is filed for anything received in 2014 or later. That does not mean an inheritance is always free of tax. A rule of tax continuity applies instead: the heir steps into the deceased’s cost base and other tax positions. If you sell an inherited property for ${H.kr(H.ex.estate)} that the deceased once bought for ${H.kr(H.ex.spouseOwn)}, the gain is ${gev(H)}, even if the property was worth just as much on the day you inherited. The main exception covers a home, a holiday home and an ordinary farm or forest that the deceased could have sold tax-free on the day of death: your cost base is then the estimated market value when you inherited, and only the later rise counts as a gain. If you yourself live in the home for at least one of the last two years and have owned it for more than a year, you can sell tax-free. Gifts follow the same rule.`,
    faqs: () => [
      { q: 'Is there inheritance tax in Norway in 2026?', a: 'No. Inheritance tax has been abolished, and the Norwegian Tax Administration states that no inheritance or gift return is to be filed for an inheritance or gift received in 2014 or later. That applies whatever the amount and whatever the relationship. An inheritance or gift is not taxable income either. Tax can arise only when what was inherited is sold.' },
      { q: 'What is the continuity principle in Norwegian tax?', a: 'That the heir takes over the deceased’s tax values. The estate and a sole heir step into the deceased’s cost base and other tax positions, and anyone who receives an asset on distribution takes over the estate’s cost base. The gain on a later sale is therefore counted from what the deceased paid, plus improvements, not from the value on the day of death.' },
      { q: 'When does the exception for a home or cabin apply?', a: 'When the deceased could have sold the property without tax on the gain on the day of death. For a home that means the deceased had owned it for more than a year and used it as their own home for at least one of the last two years. The heir’s cost base is then the estimated market value at the acquisition. Get a valuation soon after the death.' },
      { q: 'Can I sell an inherited home in Norway tax-free?', a: 'Yes, if you meet the conditions yourself: you must have owned the home for more than a year and used all of it as your own home for at least one of the last two years before the sale. For a holiday home, five years of ownership and use as your own holiday home in at least five of the last eight years are required. Otherwise the gain is taxable.' },
    ],
    body: (H) => `
<h2>Inheritance tax in Norway: the tax is gone</h2>
<p>The ${H.src('arveavgift', 'Norwegian Tax Administration')} states that inheritance tax has been abolished and that no return is filed for an inheritance or gift received in 2014 or later. An inheritance is not income either.</p>
<h2>The heir takes over the cost base</h2>
<p>Under the ${H.src('skatteloven', 'Taxation Act s. 9-7')} the estate and a sole heir step into the deceased’s cost base and other tax positions. A person who acquires an asset on distribution of the estate steps into the estate’s cost base. The recipient of a gift steps into the giver’s cost base in the same way.</p>
${H.table(['Asset', 'The heir’s cost base'], [['Shares, funds, a rental flat, land', 'the deceased’s cost base'], ['A home the deceased could have sold tax-free', 'estimated market value at inheritance'], ['A holiday home the deceased could have sold tax-free', 'estimated market value at inheritance']], 'Cost base under s. 9-7', ['l', 'l'])}
<h2>Tax-free sale of your own home</h2>
<p>The ${H.src('skatteloven93', 'Taxation Act s. 9-3')} exempts the gain on a home where the owner has owned it for more than a year and used the whole property as their own home for at least one of the last two years. For a holiday home, five years of ownership and use in at least five of the last eight years apply. The rate of tax on general income is published by the Tax Administration. See ${H.a('no-arv', 'who inherits what')} for who gets the home.</p>`,
  },
});
