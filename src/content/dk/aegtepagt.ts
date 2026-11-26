import { defineGuide, type Helpers } from '../../lib/guide-types';
const a = (H: Helpers) => H.ex.estate + H.ex.spouseOwn;
const uden = (H: Helpers) => H.M.ligedeling({ formue: a(H), gaeld: 0, saereje: 0 }, { formue: H.ex.spouseOwn, gaeld: 0, saereje: 0 });
const med = (H: Helpers) => H.M.ligedeling({ formue: a(H), gaeld: 0, saereje: H.ex.spouseOwn }, { formue: H.ex.spouseOwn, gaeld: 0, saereje: 0 });
export default defineGuide({
  id: 'dk-aegtepagt', pays: 'dk', rubrique: 'par', order: 30, mini: 'dk-aegtepagt',
  related: ['dk-skilsmisse', 'dk-testamente', 'dk-uskiftet-bo'], sources: ['aegtefaelleloven'],
  local: {
    slug: 'aegtepagt', nav: 'Ægtepagt og særeje', card: 'Sammenlign delingen med og uden særeje, og se hvad der kræves for gyldighed.',
    title: 'Ægtepagt 2026: særeje, ligedeling og krav om tinglysning',
    description: 'Ægtepagt 2026: sammenlign formuedelingen ved skilsmisse med og uden særeje, se de tre former for særeje og kravet om tinglysning i personbogen. Gratis.',
    h1: 'Ægtepagt: hvad ændrer særeje ved delingen?',
    intro: 'Indtast formuen for hver af jer, og hvor meget der skal være særeje. Beregneren sammenligner delingen ved skilsmisse med og uden ægtepagt.',
    resume: (H) => `En ægtepagt er den aftale, ægtefæller bruger til at gøre formue til særeje, så den ikke skal deles. Uden ægtepagt deler ægtefællerne deres formuer lige ved separation, skilsmisse og død: hver ægtefælles formue efter gæld lægges sammen og deles i to. Ejer den ene ${H.kr(a(H))} og den anden ${H.kr(H.ex.spouseOwn)}, får hver ${H.kr(uden(H).a)} uden ægtepagt. Er ${H.kr(H.ex.spouseOwn)} af den førstes formue særeje, beholder den ægtefælle ${H.kr(med(H).a)}, og den anden får ${H.kr(med(H).b)}. Loven kender tre former. Skilsmissesæreje holdes uden for delingen ved separation og skilsmisse, men deles ved død. Fuldstændigt særeje holdes uden for delingen i begge tilfælde. Kombinationssæreje er skilsmissesæreje, så længe I begge lever, og bliver ved død typisk fuldstændigt særeje for den længstlevende, mens den førstafdødes formue deles. Ægtepagten er kun gyldig, når den er underskrevet af jer begge og tinglyst i personbogen. Særeje kan også være bestemt af en arvelader eller gavegiver.`,
    faqs: () => [
      { q: 'Skal en ægtepagt tinglyses?', a: 'Ja. En ægtepagt er kun gyldig, når den er underskrevet af begge ægtefæller og tinglyst i personbogen efter reglerne i tinglysningsloven. En ægtepagt, der kun ligger underskrevet i skuffen, har ingen virkning ved en skilsmisse. Tinglysningen sker digitalt hos Tinglysningsretten, som også oplyser afgiften for tinglysningen.' },
      { q: 'Hvad er forskellen på skilsmissesæreje og fuldstændigt særeje?', a: 'Skilsmissesæreje beholder ejeren ved separation og skilsmisse, men formuen deles, når en af jer dør, så den længstlevende får sin halvdel og sin arv. Fuldstændigt særeje holdes også uden for delingen ved død: det går direkte til ejerens arvinger og indgår ikke i et uskiftet bo. Valget påvirker altså især den længstlevende.' },
      { q: 'Hvad er kombinationssæreje?', a: 'En blanding, som beskytter den længstlevende. Formuen er skilsmissesæreje, så længe I begge lever, og deles derfor ikke ved skilsmisse. Dør den ene, bliver den længstlevendes særeje i den typiske aftale fuldstændigt særeje, mens den førstafdødes særeje deles. Den længstlevende beholder dermed sit eget og får del i afdødes. Loven tillader også, at fuldstændigt særeje kun skal gælde, hvis en bestemt af jer dør først.' },
      { q: 'Kan arv og gaver være særeje uden ægtepagt?', a: 'Ja. En arvelader kan i sit testamente, og en gavegiver ved gaven, bestemme, at det modtagne skal være særeje for modtageren. Det gælder da uden ægtepagt mellem ægtefællerne. Står der intet, indgår arv og gaver i delingsformuen og deles ved skilsmisse som alt andet.' },
    ],
    body: (H) => `
<h2>Ægtepagt: ligedeling er udgangspunktet</h2>
<p>Efter ${H.src('aegtefaelleloven', 'lov om ægtefællers økonomiske forhold')} § 5 deler ægtefællerne deres formuer lige ved separation eller skilsmisse, medmindre andet er aftalt. Ved en ægtefælles død deles formuen lige mellem den længstlevende og den førstafdødes dødsbo. Efter § 26 indgår særeje, personlige genstande, visse pensionsrettigheder og personlige erstatninger ikke i ligedelingen.</p>
${H.table(['Særejeform', 'Ved skilsmisse', 'Ved død'], [['Intet særeje', 'deles', 'deles'], ['Skilsmissesæreje', 'deles ikke', 'deles'], ['Fuldstændigt særeje', 'deles ikke', 'deles ikke'], ['Kombinationssæreje', 'deles ikke', 'den længstlevendes deles ikke, afdødes deles']], 'Særejeformerne i § 12', ['l', 'l', 'l'])}
<h2>Gyldighed</h2>
<p>§ 20 gør ægtepagten gyldig, når den er underskrevet af begge ægtefæller og tinglyst i personbogen. Skal en værge samtykke, skal også værgen underskrive. Efter § 23 kan en arvelader eller gavegiver træffe de samme bestemmelser om særeje, som ægtefæller kan aftale.</p>
<h2>Sammenhængen med arv</h2>
<p>Særejeformen bestemmer også, hvad der indgår i boet, når en af jer dør: fuldstændigt særeje kan ikke indgå i et ${H.a('dk-uskiftet-bo', 'uskiftet bo')}. Vil I sikre den længstlevende, bør ægtepagten ses sammen med et ${H.a('dk-testamente', 'testamente')}. Datoer og gebyr ved en skilsmisse står under ${H.a('dk-skilsmisse', 'skilsmisse')}.</p>`,
  },
  en: {
    slug: 'marital-agreement', nav: 'Marital agreement', card: 'Compare a Danish division with and without separate property, and the validity rule.',
    title: 'Marital agreement in Denmark 2026: separate property rules',
    description: 'Marital agreement in Denmark for 2026: compare a divorce split with and without separate property (særeje), the three types and the registration requirement.',
    h1: 'Marital agreement in Denmark (ægtepagt): what does separate property change?',
    intro: 'Marital agreement in Denmark: enter each spouse’s assets and how much is to be separate property. The calculator compares a divorce split with and without the agreement.',
    resume: (H) => `An ægtepagt is the Danish marital agreement spouses use to turn assets into separate property (særeje), so that they are not shared. Without one, spouses split their assets equally on separation, divorce and death: each spouse’s assets after debts are added together and halved. If one owns ${H.kr(a(H))} and the other ${H.kr(H.ex.spouseOwn)}, each receives ${H.kr(uden(H).a)} with no agreement. If ${H.kr(H.ex.spouseOwn)} of the first spouse’s assets is separate property, that spouse keeps ${H.kr(med(H).a)} and the other receives ${H.kr(med(H).b)}. The Act knows three types. Divorce separate property is kept out on separation and divorce but shared on death. Full separate property is kept out in both cases. Combination separate property is divorce separate property while both of you live and, on death, typically becomes full separate property for the survivor while the deceased’s assets are shared. The agreement is valid only once signed by both of you and registered in the Register of Persons. Separate property can also be imposed by a testator or a donor.`,
    faqs: () => [
      { q: 'Must a Danish marital agreement be registered?', a: 'Yes. A marital agreement is valid only when signed by both spouses and registered in the Register of Persons (personbogen) under the Land Registration Act. An agreement that is merely signed and kept in a drawer has no effect on divorce. Registration is done online with the Land Registration Court, which also publishes the registration duty.' },
      { q: 'What is the difference between divorce and full separate property?', a: 'Divorce separate property stays with its owner on separation and divorce, but the assets are shared when one of you dies, so the survivor gets their half and their inheritance. Full separate property is also kept out on death: it goes straight to the owner’s heirs and is not part of an undivided estate. The choice therefore matters most for the survivor.' },
      { q: 'What is combination separate property in Denmark?', a: 'A mix that protects the survivor. The assets are divorce separate property while both of you live, so they are not shared on divorce. If one dies, in the typical agreement the survivor’s separate property becomes full separate property, while the deceased’s is shared. The survivor thus keeps their own and shares in the deceased’s. The Act also allows full separate property to apply only if a named spouse dies first.' },
      { q: 'Can an inheritance or gift be separate without an agreement?', a: 'Yes. A testator in a will, and a donor when making a gift, can provide that what is received is to be the recipient’s separate property. That then applies with no agreement between the spouses. If nothing is said, inheritances and gifts fall into the shared property and are split on divorce like everything else.' },
    ],
    body: (H) => `
<h2>Marital agreement in Denmark: equal division is the starting point</h2>
<p>Under the ${H.src('aegtefaelleloven', 'Act on the Property Relations of Spouses')} s. 5, spouses share their assets equally on separation or divorce unless otherwise agreed. On a spouse’s death the assets are shared equally between the survivor and the deceased’s estate. Under s. 26, separate property, personal belongings, certain pension rights and personal compensation are left out of the equal division.</p>
${H.table(['Type', 'On divorce', 'On death'], [['No separate property', 'shared', 'shared'], ['Divorce separate property', 'not shared', 'shared'], ['Full separate property', 'not shared', 'not shared'], ['Combination', 'not shared', 'survivor’s not shared, deceased’s shared']], 'The types of separate property in s. 12', ['l', 'l', 'l'])}
<h2>Validity</h2>
<p>S. 20 makes the agreement valid once signed by both spouses and registered in the Register of Persons. If a guardian must consent, the guardian must sign too. Under s. 23 a testator or donor can make the same provisions on separate property as spouses can agree.</p>
<h2>The link with inheritance</h2>
<p>The type also decides what is in the estate when one of you dies: full separate property cannot be part of an ${H.a('dk-uskiftet-bo', 'undivided estate')}. To protect the survivor, read the agreement together with a ${H.a('dk-testamente', 'will')}. Dates and the fee for a divorce are under ${H.a('dk-skilsmisse', 'divorce')}.</p>`,
  },
});
