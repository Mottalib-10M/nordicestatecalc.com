import { defineGuide, type Helpers } from '../../lib/guide-types';
const r = (H: Helpers) => H.M.tvangsarv(H.ex.estate, H.ex.children, true, H.today);
const loft = (H: Helpers) => H.kr(H.M.tvangsarvLoft(H.today));
export default defineGuide({
  id: 'dk-testamente', pays: 'dk', rubrique: 'arv', order: 20, mini: 'dk-testamente',
  related: ['dk-arv', 'dk-arveafgift', 'dk-aegtepagt'], sources: ['arveloven', 'arvBeloeb', 'retsafgiftsloven'],
  local: {
    slug: 'testamente', nav: 'Testamente og tvangsarv', card: 'Tvangsarven til børn og ægtefælle, og hvor meget du frit kan testamentere.',
    title: 'Testamente 2026: tvangsarv og hvad du selv kan bestemme',
    description: 'Testamente 2026: beregn tvangsarven til børn og ægtefælle efter arveloven, den frie del på tre fjerdedele og loftet for et barns tvangsarv i 2026. Gratis.',
    h1: 'Testamente: hvor meget kan du selv bestemme over?',
    intro: 'Indtast det, du efterlader dig, om du er gift, og hvor mange børn du har. Beregneren viser tvangsarven til hver arving og den del, du med et testamente frit kan give til hvem du vil.',
    resume: (H) => `Med et testamente bestemmer du selv, hvem der skal arve dig, bortset fra tvangsarven. Tvangsarven er en fjerdedel af den arvelod, som en livsarving eller din ægtefælle ville have fået uden testamente. De øvrige tre fjerdedele kan du frit råde over. Beregneren ovenfor regner tvangsarven og den frie del ud for din egen familie. I testamentet kan du desuden begrænse arven til hvert barn til et fast beløb, som nu er ${loft(H)}; det har betydning i store formuer. ${H.valable(H.P.arv.tvangsarvLoft)} Et testamente oprettes skriftligt og underskrives enten for en notar eller i overværelse af to vidner, der er til stede samtidig og straks skriver deres navne på testamentet. Retsafgiften for et notartestamente er ${H.kr(H.P.notar.afgift)}; for et vidnetestamente betales ingen retsafgift. En samlever arver kun, hvis det står i et testamente.`,
    exemple: (H) => ({ titre: `Gift, ${H.num(H.ex.children)} børn, ${H.kr(H.ex.estate)}`, texte: `Efterlader du ${H.kr(H.ex.estate)}, er gift og har ${H.num(H.ex.children)} børn, er tvangsarven ${H.kr(r(H).perBarn)} til hvert barn og ${H.kr(r(H).aegtefaelle)} til ægtefællen, og du kan testamentere frit over ${H.kr(r(H).frit)}` }),
    faqs: (H) => [
      { q: 'Hvor stor er tvangsarven?', a: `En fjerdedel af arvingens arvelod efter loven. Er du gift og har børn, arver ægtefællen halvdelen og børnene den anden halvdel uden testamente; tvangsarven er altså en ottendedel af det hele til ægtefællen og en ottendedel til børnene tilsammen. Resten, tre fjerdedele, kan du testamentere til hvem du vil.` },
      { q: 'Kan jeg begrænse et barns arv til et fast beløb?', a: `Ja. Du kan i testamentet begrænse arvelodden til hvert af dine børn til en bestemt værdi, som nu er ${loft(H)} ${H.valable(H.P.arv.tvangsarvLoft)} Beløbet reguleres hvert år den 1. januar. Uden en sådan bestemmelse er tvangsarven altid en fjerdedel af arvelodden, uanset formuens størrelse. Begrænsningen skal stå udtrykkeligt i testamentet.` },
      { q: 'Notartestamente eller vidnetestamente?', a: `Begge er gyldige. Et notartestamente underskrives for en notar, som i sin påtegning erklærer sig om din identitet og om, hvorvidt du er i stand til fornuftsmæssigt at oprette testamente; retsafgiften er ${H.kr(H.P.notar.afgift)} Et vidnetestamente underskrives i overværelse af to vidner, der er til stede samtidig og ved, at de er testamentsvidner.` },
      { q: 'Skal min samlever stå i testamentet?', a: 'Ja, hvis samleveren skal arve. En ugift samlever har ingen arveret efter loven. Har du børn, kan du testamentere op til tre fjerdedele af din formue til samleveren; børnenes tvangsarv på en fjerdedel kan du ikke røre. To personer kan også ved testamente bestemme, at de vil arve hinanden, som var de ægtefæller.' },
    ],
    body: (H) => `
<h2>Testamente: tvangsarven er en fjerdedel</h2>
<p>Efter ${H.src('arveloven', 'arveloven')} § 5 er en fjerdedel af en livsarvings arvelod tvangsarv, og efter § 10 gælder det samme for ægtefællens arvelod. Arveladeren kan ikke ved testamente råde over tvangsarven, medmindre det er hjemlet ved lov (§ 50).</p>
${H.table(['Familie', 'Tvangsarv i alt', 'Fri del'], [['Ægtefælle og børn', 'en fjerdedel', 'tre fjerdedele'], ['Kun børn', 'en fjerdedel', 'tre fjerdedele'], ['Kun ægtefælle', 'en fjerdedel', 'tre fjerdedele'], ['Hverken ægtefælle eller børn', 'ingen', 'alt']], 'Tvangsarv som andel af det, du efterlader', ['l', 'l', 'l'])}
<h2>Loftet for børnenes tvangsarv</h2>
<p>§ 5, stk. 2, lader arveladeren begrænse arvelodden til hvert af sine børn til en værdi, der reguleres hvert år. Beløbet står i ${H.src('arvBeloeb', 'bekendtgørelsen om regulering af beløb i henhold til arveloven')}. ${H.valable(H.P.arv.tvangsarvLoft)}</p>
<h2>Formen</h2>
<p>Efter § 63 kan et testamente oprettes skriftligt og underskrives eller vedkendes for en notar; efter § 64 kan det ske for to vidner, der er til stede samtidig og straks skriver deres navne på testamentet. Vidnerne skal være fyldt 18 år, og den, testamentet begunstiger, og dennes nærmeste kan ikke være vidner. Notarafgiften følger af ${H.src('retsafgiftsloven', 'lov om retsafgifter')}. Hvordan arven fordeles uden testamente, ser du under ${H.a('dk-arv', 'arv')}, og hvad arvingerne betaler, under ${H.a('dk-arveafgift', 'boafgift')}.</p>`,
  },
  en: {
    slug: 'will-forced-share', nav: 'Wills and the forced share', card: 'The forced share of children and spouse, and what you may leave freely in Denmark.',
    title: 'Wills in Denmark 2026: the forced share (tvangsarv) and you',
    description: 'Wills in Denmark for 2026: work out the forced share of children and spouse under the Inheritance Act, the free three quarters and the 2026 cap per child.',
    h1: 'A will in Denmark: how much can you decide?',
    intro: 'For a will in Denmark, enter what you leave, whether you are married and the number of children. The calculator shows each heir’s forced share and the part you may leave to anyone you like.',
    resume: (H) => `A will lets you decide who inherits from you in Denmark, apart from the forced share (tvangsarv). The forced share is a quarter of what a descendant or your spouse would have taken with no will. The other three quarters are yours to dispose of. The calculator above works out the forced share and the free part for your own family. The will can also cap each child’s inheritance at a fixed amount, now ${loft(H)}, which matters in large estates. ${H.valable(H.P.arv.tvangsarvLoft)} A will is made in writing and signed either before a notary or in the presence of two witnesses who are present together and sign at once. The court fee for a notarial will is ${H.kr(H.P.notar.afgift)}; no court fee is charged for a witnessed will. An unmarried partner inherits only if a will says so.`,
    exemple: (H) => ({ titre: `Married, ${H.num(H.ex.children)} children, ${H.kr(H.ex.estate)}`, texte: `If you leave ${H.kr(H.ex.estate)}, are married and have ${H.num(H.ex.children)} children, the forced share is ${H.kr(r(H).perBarn)} for each child and ${H.kr(r(H).aegtefaelle)} for the spouse, and you may leave ${H.kr(r(H).frit)} freely.` }),
    faqs: (H) => [
      { q: 'How large is the forced share in Denmark?', a: 'A quarter of the heir’s statutory share. If you are married with children, the spouse takes half and the children the other half with no will; the forced share is therefore one eighth of the whole for the spouse and one eighth for the children together. The rest, three quarters, you may leave to anyone you like.' },
      { q: 'Can I cap a child’s inheritance at a fixed amount?', a: `Yes. Your will can limit the share of each of your children to a set value, which is now ${loft(H)}. ${H.valable(H.P.arv.tvangsarvLoft)} The amount is adjusted every 1 January. Without such a clause the forced share is always a quarter of the statutory share, whatever the size of the estate. The cap must be stated expressly in the will.` },
      { q: 'Notarial will or witnessed will in Denmark?', a: `Both are valid. A notarial will is signed before a notary, whose endorsement states your identity and whether you are capable of making a will rationally; the court fee is ${H.kr(H.P.notar.afgift)}. A witnessed will is signed in the presence of two witnesses who are present together and know they are witnessing a will.` },
      { q: 'Does my unmarried partner need to be in the will?', a: 'Yes, if the partner is to inherit. An unmarried partner has no statutory right in Denmark. If you have children, you may leave the partner up to three quarters of your estate; the children’s forced share of a quarter is untouchable. Two people can also provide by will that they inherit from each other as if they were spouses.' },
    ],
    body: (H) => `
<h2>Wills in Denmark: the forced share is a quarter</h2>
<p>Under the ${H.src('arveloven', 'Inheritance Act')} s. 5 a quarter of a descendant’s statutory share is a forced share, and under s. 10 the same applies to the spouse’s share. A testator cannot dispose of the forced share by will unless a statute allows it (s. 50).</p>
${H.table(['Family', 'Forced share in total', 'Free part'], [['Spouse and children', 'a quarter', 'three quarters'], ['Children only', 'a quarter', 'three quarters'], ['Spouse only', 'a quarter', 'three quarters'], ['Neither spouse nor children', 'none', 'everything']], 'The forced share as a fraction of what you leave', ['l', 'l', 'l'])}
<h2>The cap on a child’s forced share</h2>
<p>S. 5(2) lets the testator limit the share of each child to a value that is adjusted every year. The amount is in the ${H.src('arvBeloeb', 'Order adjusting the amounts in the Inheritance Act')}. ${H.valable(H.P.arv.tvangsarvLoft)}</p>
<h2>Form</h2>
<p>S. 63 allows a will to be made in writing and signed or acknowledged before a notary; s. 64 before two witnesses who are present together and sign at once. The witnesses must be 18 or over, and a person who benefits under the will, or someone close to that person, cannot be a witness. The notary fee follows from the ${H.src('retsafgiftsloven', 'Court Fees Act')}. See ${H.a('dk-arv', 'who inherits what')} for the split with no will, and ${H.a('dk-arveafgift', 'estate duty')} for what the heirs pay.</p>`,
  },
});
