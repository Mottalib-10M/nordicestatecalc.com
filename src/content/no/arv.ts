import { defineGuide, type Helpers } from '../../lib/guide-types';
const ex = (H: Helpers) => H.M.arv({ formue: H.ex.estate, ektefelle: true, samboerFellesBarn: false, barn: H.ex.children, foreldre: false, jour: H.today });
const A = (H: Helpers) => H.P.arv;
const g = (H: Helpers, n: number) => H.kr(n * H.M.G(H.today));
export default defineGuide({
  id: 'no-arv', pays: 'no', rubrique: 'deces', order: 10, mini: 'no-arv',
  related: ['no-uskiftet-bo', 'no-testament', 'no-arveavgift'], sources: ['arveloven', 'grunnbelop'],
  local: {
    slug: 'arv', nav: 'Arv: hvem arver hva', card: 'Arveloven regnet ut for din familie: ektefelle, samboer og barn.',
    title: 'Arv 2026: hvem arver hva etter arveloven? Regn det ut her',
    description: 'Arv 2026: regn ut hva ektefelle, samboer og barn arver etter arveloven, med minstearven på 4 G og 6 G etter dagens grunnbeløp. Gratis kalkulator med kilder.',
    h1: 'Arv: hvem arver hva etter arveloven?',
    intro: 'Skriv inn avdødes nettoformue og hvem som er igjen. Kalkulatoren fordeler arven etter arveloven, med minstearven regnet ut fra dagens grunnbeløp.',
    resume: (H) => `Arveloven bestemmer hvem som arver når det ikke finnes testament. Barna, livsarvingene, er nærmest til å arve, og de arver likt. Var avdøde gift, har ektefellen rett til en firedel av arven når det er barn, men alltid minst ${H.num(A(H).ektefelleMinG)} ganger folketrygdens grunnbeløp, i dag ${g(H, A(H).ektefelleMinG)}. Minstearven går foran barnas arv. Med en nettoformue på ${H.kr(H.ex.estate)} og ${H.num(H.ex.children)} barn arver ektefellen ${H.kr(ex(H).partner)} og hvert barn ${H.kr(ex(H).perBarn)}. Har avdøde ingen barn, men foreldre eller søsken, arver ektefellen halvparten og minst ${H.num(A(H).ektefelleMinGForeldre)} G, i dag ${g(H, A(H).ektefelleMinGForeldre)}; finnes heller ikke slike slektninger, arver ektefellen alt. En samboer arver bare dersom paret har, har hatt eller venter barn sammen, og da ${H.num(A(H).samboerG)} G. Grunnbeløpet endres hvert år fra første mai, og det er beløpet på dødsdagen som gjelder. Ektefellen kan i stedet velge å sitte i uskifte.`,
    faqs: (H) => [
      { q: 'Hvor mye arver ektefellen når det er barn?', a: `En firedel av det avdøde etterlater seg, men aldri mindre enn ${H.num(A(H).ektefelleMinG)} ganger grunnbeløpet ved dødsfallet, i dag ${g(H, A(H).ektefelleMinG)}. Er boet mindre enn dette, arver ektefellen alt og barna ingenting. Dette gjelder nettoformuen etter at felleseiet er delt, altså avdødes halvdel og eventuelt særeie.` },
      { q: 'Arver samboere hverandre?', a: `Bare når samboerne har, har hatt eller venter barn sammen. Da har den gjenlevende rett til ${H.num(A(H).samboerG)} G, i dag ${g(H, A(H).samboerG)}, også når avdøde har barn. Samboere uten felles barn arver ingenting etter loven. Har samboerskapet vart i minst fem år, kan det samme beløpet gis i testament uten hensyn til barnas pliktdel.` },
      { q: 'Hvem arver når avdøde ikke har barn?', a: `Er avdøde gift, arver ektefellen halvparten og minst ${H.num(A(H).ektefelleMinGForeldre)} G når foreldrene eller deres etterkommere lever; resten går til dem. Lever verken foreldre, søsken eller deres barn, arver ektefellen alt. Er avdøde ugift, går arven til foreldrene med en halvdel hver, og i deres sted til søsken.` },
      { q: 'Hvilket grunnbeløp brukes?', a: `Grunnbeløpet ved arvefallet, altså på dødsdagen. Det reguleres hvert år med virkning fra første mai og er nå ${H.kr(H.M.G(H.today))}. Et dødsfall i april følger derfor det gamle beløpet, selv om boet gjøres opp senere på året. Kalkulatoren bruker beløpet som gjelder i dag.` },
    ],
    body: (H) => `
<h2>Arvegangsklassene</h2>
<p>Etter ${H.src('arveloven', 'arveloven')} § 4 er arvelaterens livsarvinger de nærmeste slektsarvingene, og arven deles likt mellom barna. Er et barn død, går barnets del til dets livsarvinger. Har arvelateren ikke livsarvinger, går arven etter § 5 til foreldrene, som arver likt, og i en død forelders sted til hans eller hennes livsarvinger.</p>
${H.table(['Etterlatte', 'Ektefellen', 'De andre'], [['Ektefelle og barn', 'en firedel, minst 4 G', 'barna deler resten'], ['Ektefelle, ingen barn, men foreldre eller søsken', 'halvparten, minst 6 G', 'foreldrene eller deres etterkommere'], ['Ektefelle, ingen nær slekt', 'alt', '—'], ['Samboer med felles barn', '4 G', 'barna deler resten']], 'Arv etter arveloven §§ 8, 9 og 12', ['l', 'l', 'l'])}
<h2>Minstearven og grunnbeløpet</h2>
<p>Minstearven etter §§ 8 og 9 regnes i folketrygdens grunnbeløp ved arvefallet. Beløpet står hos ${H.src('grunnbelop', 'NAV')}. I små bo betyr minstearven at ektefellen arver alt, og at barna først arver når den lengstlevende dør. Samboerens arv etter § 12 regnes på samme måte, og også den går foran barnas arv.</p>
<h2>Før arven fordeles</h2>
<p>Var avdøde gift, deles først felleseiet mellom ektefellene; det er avdødes del som er arven. Ektefellen kan velge ${H.a('no-uskiftet-bo', 'uskifte')} i stedet for arv. Et ${H.a('no-testament', 'testament')} kan endre fordelingen innenfor barnas pliktdel og ektefellens minstearv.</p>`,
  },
  en: {
    slug: 'inheritance', nav: 'Who inherits what', card: 'The Norwegian Inheritance Act applied to your family.',
    title: 'Inheritance in Norway 2026: who gets what, spouse, children',
    description: 'Inheritance in Norway for 2026: what the spouse, a cohabitant and the children inherit under the Inheritance Act, with the minimum of 4 G and 6 G at today’s G.',
    h1: 'Inheritance in Norway: who gets what (arv)?',
    intro: 'Enter the deceased’s net estate and who survives. The calculator applies the Norwegian Inheritance Act, with the minimum worked out from today’s basic amount.',
    resume: (H) => `The Norwegian Inheritance Act (arveloven) decides who inherits when there is no will. The children are first in line and inherit equally. If the deceased was married, the spouse takes one quarter when there are children, but always at least ${H.num(A(H).ektefelleMinG)} times the National Insurance basic amount (G), today ${g(H, A(H).ektefelleMinG)}. That minimum ranks before the children’s inheritance. With a net estate of ${H.kr(H.ex.estate)} and ${H.num(H.ex.children)} children, the spouse inherits ${H.kr(ex(H).partner)} and each child ${H.kr(ex(H).perBarn)}. If the deceased leaves no children but parents or siblings, the spouse takes half and at least ${H.num(A(H).ektefelleMinGForeldre)} G, today ${g(H, A(H).ektefelleMinGForeldre)}; with no such relatives the spouse takes everything. A cohabitant inherits only if the couple have, have had or are expecting a child together, and then ${H.num(A(H).samboerG)} G. G changes every year on the first of May, and the amount on the day of death applies. The spouse may instead keep the estate undivided.`,
    faqs: (H) => [
      { q: 'How much does a spouse inherit in Norway with children?', a: `One quarter of what the deceased leaves, but never less than ${H.num(A(H).ektefelleMinG)} times the basic amount at the death, today ${g(H, A(H).ektefelleMinG)}. If the estate is smaller than that, the spouse takes everything and the children nothing. This applies to the net estate after the community property has been divided, that is, the deceased’s half and any separate property.` },
      { q: 'Do cohabitants inherit from each other in Norway?', a: `Only when they have, have had or are expecting a child together. The survivor is then entitled to ${H.num(A(H).samboerG)} G, today ${g(H, A(H).samboerG)}, even where the deceased has children. Cohabitants with no joint child inherit nothing by law. After at least five years together, the same amount can be left by will regardless of the children’s reserved share.` },
      { q: 'Who inherits in Norway if there are no children?', a: `If the deceased was married, the spouse takes half and at least ${H.num(A(H).ektefelleMinGForeldre)} G where the parents or their descendants are alive; the rest goes to them. With no parents, siblings or their children alive, the spouse takes everything. If the deceased was unmarried, the parents take half each, and siblings take a dead parent’s place.` },
      { q: 'Which basic amount (G) is used?', a: `The basic amount at the time of death. It is adjusted every year with effect from the first of May and is now ${H.kr(H.M.G(H.today))}. A death in April therefore follows the old amount, even if the estate is settled later in the year. The calculator uses the amount in force today.` },
    ],
    body: (H) => `
<h2>Inheritance in Norway: the classes of heirs</h2>
<p>Under the ${H.src('arveloven', 'Inheritance Act')} s. 4 the deceased’s descendants are the nearest heirs, and the estate is shared equally between the children. A dead child’s part goes to that child’s descendants. With no descendants, s. 5 gives the estate to the parents in equal shares, and a dead parent’s part to his or her descendants.</p>
${H.table(['Survivors', 'Spouse', 'The others'], [['Spouse and children', 'one quarter, at least 4 G', 'the children share the rest'], ['Spouse, no children, but parents or siblings', 'half, at least 6 G', 'the parents or their descendants'], ['Spouse, no close relatives', 'everything', '—'], ['Cohabitant with a joint child', '4 G', 'the children share the rest']], 'Inheritance under ss. 8, 9 and 12', ['l', 'l', 'l'])}
<h2>The minimum and the basic amount</h2>
<p>The minimum under ss. 8 and 9 is counted in the National Insurance basic amount at the death. The figure is published by ${H.src('grunnbelop', 'NAV')}. In small estates the minimum means the spouse takes everything.</p>
<h2>Before the estate is shared</h2>
<p>If the deceased was married, the community property is first divided between the spouses; the deceased’s part is the estate. The spouse may choose an ${H.a('no-uskiftet-bo', 'undivided estate')} instead of inheriting. A ${H.a('no-testament', 'will')} can change the split within the children’s reserved share and the spouse’s minimum.</p>`,
  },
});
