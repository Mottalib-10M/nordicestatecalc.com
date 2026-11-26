import { defineGuide, type Helpers } from '../../lib/guide-types';
const arv = (H: Helpers) => H.ex.estate / 2;
const r = (H: Helpers) => H.M.boafgift(arv(H), '2026-06-01');
const r27 = (H: Helpers) => H.M.boafgift(arv(H), '2027-06-01');
const B = (H: Helpers) => H.P.boafgift;
export default defineGuide({
  id: 'dk-arveafgift', pays: 'dk', rubrique: 'arv', order: 21, mini: 'dk-arveafgift',
  related: ['dk-arv', 'dk-testamente', 'dk-doedsbo'], sources: ['boafgiftsloven', 'boafgiftSatser'],
  local: {
    slug: 'arveafgift', nav: 'Arveafgift (boafgift)', card: 'Boafgiften på arv til børn, med bundfradraget for 2026 og 2027.',
    title: 'Arveafgift 2026 og 2027: beregn boafgift af arv til børn',
    description: 'Arveafgift 2026 og 2027: beregn boafgiften på 15 pct. af arv til børn ud over bundfradraget, se hvem der er fritaget, og hvornår tillægsboafgiften gælder.',
    h1: 'Arveafgift: hvor meget skal der betales i boafgift?',
    intro: 'Arveafgift: indtast den arv, der går til børn og andre nære slægtninge, og dødsåret. Beregneren viser boafgiften efter bundfradraget og hvad hver arving får.',
    resume: (H) => `Arveafgift hedder i dag boafgift og betales af dødsboet, før arven udbetales. Boafgiften er ${H.pct(B(H).sats, 0)} af den del af arven, der overstiger et bundfradrag, når arven går til afdødes nære: børn, stedbørn og deres børn, forældre og en samlever, der har boet sammen med afdøde i de sidste to år. Bundfradraget er ${H.kr(r(H).bund)} i 2026 og ${H.kr(r27(H).bund)} i 2027, og det gælder for hele boet, ikke for hver arving. Arver to børn tilsammen ${H.kr(arv(H))} i 2026, er det afgiftspligtige beløb ${H.kr(r(H).grundlag)} og boafgiften ${H.kr(r(H).afgift)}. Ægtefællen betaler ingen boafgift: arv til afdødes ægtefælle er undtaget fra afgiftspligten. Arv til andre, for eksempel søskende, nevøer, niecer og venner, belægges først med boafgift og derefter med en tillægsboafgift på ${H.pct(B(H).tillaeg, 0)}. Gaver til børn er afgiftsfri op til ${H.kr(H.P.boafgift.gaveBundfradrag[0].v)} pr. år i 2026.`,
    faqs: (H) => [
      { q: 'Hvor meget kan børn arve uden at betale boafgift?', a: `Bundfradraget er ${H.kr(r(H).bund)} for dødsfald i 2026 og ${H.kr(r27(H).bund)} i 2027. Det er ét fradrag for hele boet og deles altså mellem arvingerne. Af arv ud over bundfradraget betales ${H.pct(B(H).sats, 0)}. Den del af boet, der tilfalder ægtefællen, regnes ikke med, fordi den er afgiftsfri.` },
      { q: 'Betaler ægtefællen arveafgift?', a: 'Nej. Arv og forsikringer, der tilfalder afdødes ægtefælle, er undtaget fra afgiftspligten, uanset beløbets størrelse. Det gælder ikke en frasepareret ægtefælle. En ugift samlever er ikke fritaget, men betaler kun den almindelige boafgift og ikke tillægsboafgift, når parret har haft fælles bopæl i de sidste to år før dødsfaldet.' },
      { q: 'Hvem betaler tillægsboafgift?', a: `Alle andre end de nære. Tillægsboafgiften på ${H.pct(B(H).tillaeg, 0)} betales af den del af værdierne, som tilfalder andre end afdødes afkom, stedbørn og deres afkom, forældre, svigerbørn og personer, der har haft fælles bopæl med afdøde i de sidste to år. Søskende, nevøer, niecer og venner betaler derfor både boafgift og tillægsboafgift.` },
      { q: 'Kan gaver i levende live nedsætte afgiften?', a: `Ja. En person kan hvert kalenderår give afgiftsfrie gaver til børn, stedbørn, børnebørn og forældre op til ${H.kr(H.P.boafgift.gaveBundfradrag[0].v)} i 2026 og ${H.kr(H.P.boafgift.gaveBundfradrag[1].v)} i 2027 pr. modtager. Af gaver ud over beløbet betales en gaveafgift på ${H.pct(B(H).sats, 0)}. Det, der er givet væk, indgår ikke i boet.` },
    ],
    body: (H) => `
<h2>Arveafgift: satser og bundfradrag</h2>
${H.table(['', '2026', '2027'], [['Boafgift til nære slægtninge', H.pct(B(H).sats, 0), H.pct(B(H).sats, 0)], ['Tillægsboafgift til andre', H.pct(B(H).tillaeg, 0), H.pct(B(H).tillaeg, 0)], ['Bundfradrag i boet', H.kr(r(H).bund), H.kr(r27(H).bund)], ['Afgiftsfri gave pr. år til børn', H.kr(B(H).gaveBundfradrag[0].v), H.kr(B(H).gaveBundfradrag[1].v)], ['Ægtefælle', 'afgiftsfri', 'afgiftsfri']], 'Boafgiftsloven: satser og beløbsgrænser', ['l', 'r', 'r'])}
<p>Tallene er offentliggjort af ${H.src('boafgiftSatser', 'Skatteministeriet')} for begge år. Bundfradraget reguleres hvert år.</p>
<h2>Hvad loven siger</h2>
<p>Efter ${H.src('boafgiftsloven', 'boafgiftsloven')} § 1 betales en boafgift af de værdier, som en afdød person efterlader sig, og en tillægsboafgift af den del, som tilfalder andre end de nære. § 3 undtager arv til afdødes ikke fraseparerede ægtefælle. § 6 lægger bundfradraget på boets arvebeholdning. For erhvervsvirksomheder gælder særlige regler, som beregneren ikke dækker.</p>
<h2>Sådan betales afgiften</h2>
<p>Boafgiften beregnes på grundlag af boopgørelsen og betales af boet, før arven udloddes; se ${H.a('dk-doedsbo', 'dødsbo')} for fristerne. Hvem der arver hvor meget, står under ${H.a('dk-arv', 'arv')}. Et ${H.a('dk-testamente', 'testamente')} kan flytte arv til ægtefællen og dermed nedsætte afgiften.</p>
<h2>Et regneeksempel</h2>
<p>Et bo efterlader ${H.kr(H.ex.estate)} til en ægtefælle og to børn. Ægtefællen arver halvdelen afgiftsfrit. Børnenes halvdel er ${H.kr(arv(H))}. Herfra trækkes bundfradraget for dødsåret, og af resten betales boafgiften: ${H.kr(r(H).afgift)} ved dødsfald i 2026 og ${H.kr(r27(H).afgift)} i 2027. Børnene deler det, der er tilbage, lige. Havde der ikke været nogen ægtefælle, ville hele boet være børnenes, men bundfradraget ville stadig kun blive givet én gang.</p>`,
  },
  en: {
    slug: 'inheritance-tax', nav: 'Inheritance tax (estate duty)', card: 'Danish estate duty on what children inherit, with the 2026 and 2027 allowance.',
    title: 'Inheritance tax in Denmark 2026 and 2027: estate duty',
    description: 'Inheritance tax in Denmark for 2026 and 2027: work out the 15% estate duty (boafgift) on what children inherit above the allowance, and who is exempt.',
    h1: 'Inheritance tax in Denmark: how much estate duty is due?',
    intro: 'Inheritance tax in Denmark: enter the inheritance going to children and other close relatives and the year of death. The calculator shows the estate duty after the allowance and what each heir receives.',
    resume: (H) => `Danish inheritance tax is called estate duty (boafgift) and is paid by the estate before the inheritance is handed out. It is ${H.pct(B(H).sats, 0)} of the part above an allowance where the inheritance goes to close relatives: children, stepchildren and their children, parents, and a partner who shared a home with the deceased for the last two years. The allowance is ${H.kr(r(H).bund)} in 2026 and ${H.kr(r27(H).bund)} in 2027, and it applies to the whole estate, not to each heir. If two children together inherit ${H.kr(arv(H))} in 2026, the taxable amount is ${H.kr(r(H).grundlag)} and the duty ${H.kr(r(H).afgift)}. A spouse pays no estate duty: inheritance going to the deceased’s spouse is exempt. Inheritance going to others, such as siblings, nephews, nieces and friends, bears estate duty and then an additional duty of ${H.pct(B(H).tillaeg, 0)}. Gifts to children are free of duty up to ${H.kr(H.P.boafgift.gaveBundfradrag[0].v)} a year in 2026.`,
    faqs: (H) => [
      { q: 'How much can children inherit in Denmark free of duty?', a: `The allowance is ${H.kr(r(H).bund)} for deaths in 2026 and ${H.kr(r27(H).bund)} in 2027. It is one allowance for the whole estate, so it is shared between the heirs. Above the allowance the duty is ${H.pct(B(H).sats, 0)}. The part of the estate going to the spouse is left out, because it is exempt.` },
      { q: 'Does a spouse pay inheritance tax in Denmark?', a: 'No. Inheritance and insurance proceeds going to the deceased’s spouse are exempt from duty, whatever the amount. That does not apply to a judicially separated spouse. An unmarried partner is not exempt, but pays only the ordinary estate duty and no additional duty where the couple shared a home for the last two years before the death.' },
      { q: 'Who pays the additional estate duty?', a: `Everyone outside the close circle. The additional duty of ${H.pct(B(H).tillaeg, 0)} is charged on the part going to people other than the deceased’s descendants, stepchildren and their descendants, parents, children-in-law and persons who shared a home with the deceased for the last two years. Siblings, nephews, nieces and friends therefore pay both duties.` },
      { q: 'Can lifetime gifts reduce Danish estate duty?', a: `Yes. Each calendar year a person may give children, stepchildren, grandchildren and parents gifts free of duty up to ${H.kr(H.P.boafgift.gaveBundfradrag[0].v)} in 2026 and ${H.kr(H.P.boafgift.gaveBundfradrag[1].v)} in 2027 per recipient. Above that, gift duty of ${H.pct(B(H).sats, 0)} is due. What has been given away is no longer part of the estate.` },
    ],
    body: (H) => `
<h2>Inheritance tax in Denmark: rates and allowance</h2>
${H.table(['', '2026', '2027'], [['Estate duty for close relatives', H.pct(B(H).sats, 0), H.pct(B(H).sats, 0)], ['Additional duty for others', H.pct(B(H).tillaeg, 0), H.pct(B(H).tillaeg, 0)], ['Allowance for the estate', H.kr(r(H).bund), H.kr(r27(H).bund)], ['Duty-free gift per year to a child', H.kr(B(H).gaveBundfradrag[0].v), H.kr(B(H).gaveBundfradrag[1].v)], ['Spouse', 'exempt', 'exempt']], 'Estate Duty Act: rates and thresholds', ['l', 'r', 'r'])}
<p>The figures are published by the ${H.src('boafgiftSatser', 'Danish Ministry of Taxation')} for both years. The allowance is adjusted every year.</p>
<h2>What the Act says</h2>
<p>Under the ${H.src('boafgiftsloven', 'Estate Duty Act')} s. 1, estate duty is charged on what a deceased person leaves, and an additional duty on the part going to people outside the close circle. S. 3 exempts inheritance going to the deceased’s spouse unless judicially separated. S. 6 applies the allowance to the estate as a whole. Special rules apply to businesses, which the calculator does not cover.</p>
<h2>How the duty is paid</h2>
<p>The duty is calculated from the estate account and paid by the estate before the inheritance is distributed; see ${H.a('dk-doedsbo', 'estate administration')} for the deadlines. See ${H.a('dk-arv', 'who inherits what')} for the shares. A ${H.a('dk-testamente', 'will')} can move inheritance to the spouse and so reduce the duty.</p>`,
  },
});
