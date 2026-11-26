import { defineGuide, type Helpers } from '../../lib/guide-types';
const ex = (H: Helpers) => H.M.arv({ formue: H.ex.estate, aegtefaelle: true, boern: H.ex.children, egen: H.ex.spouseOwn, jour: H.today });
const sup = (H: Helpers) => H.kr(H.M.suppleringsarv(H.today));
export default defineGuide({
  id: 'dk-arv', pays: 'dk', rubrique: 'deces', order: 11, mini: 'dk-arv',
  related: ['dk-testamente', 'dk-arveafgift', 'dk-uskiftet-bo'], sources: ['arveloven', 'arvBeloeb'],
  local: {
    slug: 'arv', nav: 'Arv: hvem arver hvad', card: 'Arveloven regnet ud for din familie: ægtefælle, børn og samlever.',
    title: 'Arv 2026: hvem arver hvad efter arveloven? Beregn her',
    description: 'Arv 2026: beregn hvad ægtefælle og børn arver efter arveloven, med ægtefællens ret til at udtage op til beløbsgrænsen for 2026. Gratis beregner med kilder.',
    h1: 'Arv: hvem arver hvad efter arveloven?',
    intro: 'Indtast afdødes del af formuen og hvem der er tilbage. Beregneren fordeler arven efter arveloven, med årets beløbsgrænse for ægtefællens suppleringsarv.',
    resume: (H) => `Arveloven bestemmer, hvem der arver, når der ikke er testamente. Nærmest til at arve er afdødes børn, som arver lige; er et barn død, træder dets børn i dets sted. Var afdøde gift, arver ægtefællen halvdelen, når der er børn eller andre livsarvinger, og børnene deler den anden halvdel. Efterlader afdøde ${H.kr(H.ex.estate)} og ${H.num(H.ex.children)} børn, arver ægtefællen ${H.kr(ex(H).aegtefaelle)} og hvert barn ${H.kr(ex(H).perBarn)}. Er der ingen livsarvinger, arver ægtefællen det hele. Ægtefællen kan desuden altid udtage så meget af boet, at det sammen med ægtefællens egen boslod, arvelod og fuldstændige særeje udgør op til ${sup(H)} i 2026; i små boer betyder det, at ægtefællen får alt, og børnene først arver senere. Er afdøde ugift og uden børn, arver forældrene en halvdel hver, og i en afdød forælders sted søskende. En ugift samlever arver ikke efter loven, uanset hvor længe parret har boet sammen: det kræver testamente.`,
    faqs: (H) => [
      { q: 'Hvor meget arver ægtefællen, når der er børn?', a: `Halvdelen af det, afdøde efterlader sig. Den anden halvdel deles lige mellem børnene. Det gælder afdødes del af formuen, efter at fællesboet er delt mellem ægtefællerne, så den længstlevende i praksis ender med tre fjerdedele af en fælles formue: sin egen halvdel og halvdelen af afdødes.` },
      { q: 'Hvad er suppleringsarv?', a: `Den længstlevende ægtefælle kan af boet udtage så meget, at værdien sammen med ægtefællens egen bos- og arvelod og fuldstændige særeje udgør op til ${sup(H)} i 2026. Beløbet reguleres hvert år. Er hele familiens formue mindre end beløbet, overtager ægtefællen alt, og børnene arver først, når den længstlevende dør.` },
      { q: 'Arver en samlever?', a: 'Ikke efter arveloven. Kun slægtninge og ægtefællen har legal arveret, og en ugift samlever får derfor intet uden testamente, heller ikke når parret har børn sammen. Samlevere kan indsætte hinanden i et testamente, men børnenes tvangsarv kan ikke fjernes. Uden testamente går hele arven til børnene eller slægten.' },
      { q: 'Hvem arver, når afdøde ikke har børn?', a: 'Er afdøde gift, arver ægtefællen alene. Er afdøde ugift, arver forældrene hver en halvdel. Er en af forældrene død, træder dennes børn, altså afdødes søskende, i stedet og arver indbyrdes lige. Er der hverken forældre, søskende eller deres børn, går arven videre til bedsteforældrene og deres børn.' },
    ],
    body: (H) => `
<h2>Arveklasserne</h2>
<p>Efter ${H.src('arveloven', 'arveloven')} § 1 er en arveladers nærmeste slægtsarvinger dennes børn, som arver lige. Er et barn død, træder dets børn i dets sted. Har arveladeren ikke efterladt sig livsarvinger, arver forældrene efter § 2 hver en halvdel, og en afdød forælders børn træder i den pågældendes sted.</p>
${H.table(['Efterladte', 'Ægtefællen', 'De øvrige'], [['Ægtefælle og børn', 'halvdelen', 'børnene deler resten'], ['Ægtefælle, ingen livsarvinger', 'alt', '—'], ['Børn, ingen ægtefælle', '—', 'børnene deler alt'], ['Hverken ægtefælle eller børn', '—', 'forældre, derefter søskende']], 'Arv efter arveloven §§ 1, 2 og 9', ['l', 'l', 'l'])}
<h2>Ægtefællens særlige rettigheder</h2>
<p>§ 9 giver ægtefællen halvdelen, når der er livsarvinger, og det hele, når der ikke er. § 11 lader den længstlevende forlods udtage genstande til personlig brug og udtage op til beløbsgrænsen i stk. 2. Grænsen reguleres årligt; beløbet for 2026 står i ${H.src('arvBeloeb', 'bekendtgørelsen om regulering af beløb i henhold til arveloven')}.</p>
<h2>Før arven fordeles</h2>
<p>Var afdøde gift, deles ægtefællernes delingsformue først; det er afdødes del, der er arven. Ægtefællen kan i stedet vælge ${H.a('dk-uskiftet-bo', 'uskiftet bo')}. Et ${H.a('dk-testamente', 'testamente')} kan ændre fordelingen bortset fra tvangsarven, og børnene betaler ${H.a('dk-arveafgift', 'boafgift')} af det, de arver. Ægtefællens arv er fri for boafgift.</p>`,
  },
  en: {
    slug: 'inheritance', nav: 'Who inherits what', card: 'The Danish Inheritance Act applied to your family.',
    title: 'Inheritance in Denmark 2026: who gets what, spouse, children',
    description: 'Inheritance in Denmark for 2026: what the spouse and children inherit under the Inheritance Act, with the spouse’s right to take up to the 2026 threshold. Free.',
    h1: 'Inheritance in Denmark: who gets what (arv)?',
    intro: 'Inheritance in Denmark: enter the deceased’s share of the property and who survives. The calculator applies the Danish Inheritance Act, with this year’s threshold for the spouse’s supplementary share.',
    resume: (H) => `The Danish Inheritance Act (arveloven) decides who inherits when there is no will. The children are first in line and inherit equally; the children of a child who has died take that child’s place. If the deceased was married, the spouse inherits half when there are children or other descendants, and the children share the other half. If the deceased leaves ${H.kr(H.ex.estate)} and ${H.num(H.ex.children)} children, the spouse inherits ${H.kr(ex(H).aegtefaelle)} and each child ${H.kr(ex(H).perBarn)}. With no descendants the spouse takes everything. The spouse can also always take enough from the estate to reach, together with their own share of the marital property, their inheritance and their fully separate property, up to ${sup(H)} in 2026; in small estates that means the spouse takes everything and the children inherit later. If the deceased was unmarried and childless, the parents take half each, and siblings take a dead parent’s place. An unmarried partner does not inherit by law, however long the couple lived together: that takes a will.`,
    faqs: (H) => [
      { q: 'How much does a spouse inherit in Denmark with children?', a: 'Half of what the deceased leaves. The other half is shared equally between the children. That applies to the deceased’s share of the property after the marital property has been divided between the spouses, so the survivor in practice ends up with three quarters of a joint fortune: their own half and half of the deceased’s.' },
      { q: 'What is the Danish supplementary share (suppleringsarv)?', a: `The surviving spouse may take enough from the estate for the value, together with their own share of the marital property, their inheritance and their fully separate property, to reach up to ${sup(H)} in 2026. The amount is adjusted every year. If the family’s whole fortune is below it, the spouse takes everything and the children inherit only when the survivor dies.` },
      { q: 'Does an unmarried partner inherit in Denmark?', a: 'Not under the Inheritance Act. Only relatives and the spouse have a statutory right, so an unmarried partner receives nothing without a will, even where the couple have children together. Partners can name each other in a will, but the children’s forced share cannot be removed. Without a will the whole estate goes to the children or the relatives.' },
      { q: 'Who inherits in Denmark if there are no children?', a: 'If the deceased was married, the spouse alone. If unmarried, the parents take half each. If a parent has died, that parent’s children, the deceased’s siblings, take the place and share equally. With no parents, siblings or their children, the estate passes on to the grandparents and their children.' },
    ],
    body: (H) => `
<h2>Inheritance in Denmark: the classes of heirs</h2>
<p>Under the ${H.src('arveloven', 'Inheritance Act')} s. 1 a person’s nearest heirs are their children, in equal shares; the children of a dead child take that child’s place. With no descendants, s. 2 gives the parents half each, and a dead parent’s children take that parent’s place.</p>
${H.table(['Survivors', 'Spouse', 'The others'], [['Spouse and children', 'half', 'the children share the rest'], ['Spouse, no descendants', 'everything', '—'], ['Children, no spouse', '—', 'the children share everything'], ['Neither spouse nor children', '—', 'parents, then siblings']], 'Inheritance under ss. 1, 2 and 9', ['l', 'l', 'l'])}
<h2>The spouse’s special rights</h2>
<p>S. 9 gives the spouse half where there are descendants and everything where there are none. S. 11 lets the survivor first take items for personal use, and take up to the threshold in subsection 2. The threshold is adjusted yearly; the 2026 figure is in the ${H.src('arvBeloeb', 'Order adjusting the amounts in the Inheritance Act')}.</p>
<h2>Before the estate is shared</h2>
<p>If the deceased was married, the spouses’ property is divided first; the deceased’s part is the estate. The spouse may instead choose an ${H.a('dk-uskiftet-bo', 'undivided estate')}. A ${H.a('dk-testamente', 'will')} can change the split apart from the forced share, and the children pay ${H.a('dk-arveafgift', 'estate duty')} on what they inherit.</p>`,
  },
});
