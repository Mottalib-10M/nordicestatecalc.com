import { defineGuide, type Helpers } from '../../lib/guide-types';
const fr = (H: Helpers) => H.M.doedsboFrister(H.today);
const U = (H: Helpers) => H.P.uskiftet;
export default defineGuide({
  id: 'dk-uskiftet-bo', pays: 'dk', rubrique: 'deces', order: 12, mini: 'dk-uskiftet',
  related: ['dk-doedsbo', 'dk-arv', 'dk-aegtepagt'], sources: ['arveloven', 'retsafgiftsloven'],
  local: {
    slug: 'uskiftet-bo', nav: 'Uskiftet bo: betingelser', card: 'Om du kan sidde i uskiftet bo, og hvad det forpligter dig til.',
    title: 'Uskiftet bo 2026: hvem kan sidde i uskiftet bo, og frister',
    description: 'Uskiftet bo 2026: se om du kan overtage delingsformuen uskiftet, hvornår særbørn skal samtykke, fristen for formueoversigten og hvad der sker ved nyt ægteskab.',
    h1: 'Uskiftet bo: kan du sidde i uskiftet bo?',
    intro: 'Svar på, om afdøde havde særbørn, og om du kan betale dine egne forpligtelser. Beregneren viser, om uskiftet bo er muligt, og fristen for formueoversigten.',
    resume: (H) => `Uskiftet bo betyder, at den længstlevende ægtefælle overtager ægtefællernes delingsformue uden at skifte med børnene nu. Børnene får deres arv senere: når den længstlevende dør, gifter sig igen eller selv vælger at skifte. Retten gælder over for fælles livsarvinger. Efterlader den førstafdøde sig særbørn, altså børn, der ikke også er den længstlevendes, kan boet kun udleveres til uskiftet bo, hvis de giver samtykke. Boet kan heller ikke udleveres, hvis den længstlevende ikke råder over tilstrækkelige midler til at dække sine egne forpligtelser. Senest ${H.num(U(H).formueoversigtManeder)} måneder efter dødsfaldet skal den længstlevende indlevere en formueoversigt til skifteretten: for et dødsfald i dag senest ${H.date(fr(H).formueoversigt)}. I uskiftet bo råder du i levende live som en ejer, men du bliver personligt ansvarlig for afdødes forpligtelser, og ved testamente kan du kun råde over den del, der falder i arv efter dig selv. Indgår du nyt ægteskab, skal du skifte.`,
    faqs: (H) => [
      { q: 'Skal særbørn give samtykke til uskiftet bo?', a: 'Ja. Efterlader den førstafdøde sig særlivsarvinger, kan boet kun udleveres til uskiftet bo med deres samtykke. Er en særlivsarving umyndig, kan skifteretten tillade det, hvis værgen samtykker. Uden samtykke må du skifte med særbørnene og udbetale deres arv; med de fælles børn kan du stadig sidde i uskiftet bo.' },
      { q: 'Hvad er fristen for formueoversigten?', a: `Den længstlevende ægtefælle skal inden ${H.num(U(H).formueoversigtManeder)} måneder efter dødsfaldet indlevere en formueoversigt til skifteretten. Den omfatter den førstafdødes og den længstlevendes delingsformue og den længstlevendes fuldstændige særeje. Børnene kan få oversigten hos skifteretten, så de ved, hvad boet bestod af, den dag det blev udleveret.` },
      { q: 'Hvad sker der, hvis jeg gifter mig igen?', a: 'Ved indgåelse af nyt ægteskab skal den længstlevende ægtefælle skifte med livsarvingerne. Børnene kan ikke give afkald på skiftet og samtidig bevare deres arveret. Du kan også selv når som helst vælge at skifte med en eller flere af børnene. Flytter du blot sammen med en ny partner, kræver loven ikke skifte.' },
      { q: 'Kan børnene kræve skifte?', a: 'Ja, hvis en livsarving godtgør, at du ved misbrug af din rådighed over det uskiftede bo væsentligt har formindsket det eller har fremkaldt nærliggende fare for det. Misbrug kan være store gaver eller et uforsvarligt forbrug. En anmodning til skifteretten om, at du skal skifte, koster en retsafgift.' },
    ],
    body: (H) => `
<h2>Betingelserne</h2>
<p>Efter ${H.src('arveloven', 'arveloven')} § 17 kan den længstlevende ægtefælle overtage ægtefællernes delingsformue til uskiftet bo med deres fælles livsarvinger. Efter § 18 kræves samtykke fra den førstafdødes særlivsarvinger. Efter § 19 kan boet ikke udleveres, hvis den længstlevende ikke råder over tilstrækkelige midler til at dække sine forpligtelser.</p>
${H.table(['Situation', 'Uskiftet bo?'], [['Kun fælles børn', 'ja'], ['Særbørn, der samtykker', 'ja'], ['Særbørn, der ikke samtykker', 'ikke med dem'], ['Den længstlevende er insolvent', 'nej'], ['Fuldstændigt særeje', 'indgår ikke']], 'Uskiftet bo efter arveloven §§ 17-19', ['l', 'l'])}
<h2>Pligter i det uskiftede bo</h2>
<p>§ 22 kræver formueoversigten inden seks måneder. Efter § 24 udøver den længstlevende en ejers rådighed, men kan ved testamente kun råde over sin egen del. Efter § 25 bliver den længstlevende personligt ansvarlig for den førstafdødes forpligtelser. Alt, hvad du senere erhverver, indgår i boet, medmindre det er fuldstændigt særeje (§ 23).</p>
<h2>Når boet skal skiftes</h2>
<p>§ 26 lader dig skifte når som helst og kræver skifte ved nyt ægteskab. § 29 giver børnene ret til skifte ved misbrug. Afgiften for en sådan anmodning står i ${H.src('retsafgiftsloven', 'lov om retsafgifter')}. Hvad hver arving får ved skiftet, ser du under ${H.a('dk-arv', 'arv')}; de øvrige skifteformer står under ${H.a('dk-doedsbo', 'dødsbo')}.</p>`,
  },
  en: {
    slug: 'undivided-estate', nav: 'Undivided estate', card: 'Whether a surviving spouse in Denmark can keep the estate undivided, and the duties.',
    title: 'Undivided estate in Denmark 2026: who can keep it, and dates',
    description: 'Undivided estate in Denmark for 2026: whether a surviving spouse may keep the marital property undivided, when stepchildren must consent, and the key deadline.',
    h1: 'Undivided estate in Denmark (uskiftet bo): can you keep it?',
    intro: 'Say whether the deceased had children who are not yours and whether you can meet your own obligations. The tool shows whether an undivided estate is possible and the deadline for the statement of assets.',
    resume: (H) => `Uskiftet bo means that the surviving spouse in Denmark takes over the couple’s marital property without settling with the children for now. The children receive their inheritance later: when the survivor dies, remarries or chooses to divide. The right applies against joint descendants. If the first spouse leaves children who are not also the survivor’s, the estate can be kept undivided only with their consent. Nor can it be handed over if the survivor does not have enough means to cover their own obligations. Within ${H.num(U(H).formueoversigtManeder)} months of the death the survivor must file a statement of assets with the probate court: for a death today, by ${H.date(fr(H).formueoversigt)}. In an undivided estate you dispose of the property in your lifetime as an owner, but you become personally liable for the deceased’s obligations, and by will you can dispose only of the part that is inherited from you. If you remarry, you must divide the estate.`,
    faqs: (H) => [
      { q: 'Must stepchildren consent to an undivided estate in Denmark?', a: 'Yes. If the first spouse leaves descendants who are not the survivor’s, the estate can be kept undivided only with their consent. If such a child lacks legal capacity, the probate court may allow it where the guardian consents. Without consent you must settle with those children and pay out their inheritance; you may still keep the rest undivided with the joint children.' },
      { q: 'What is the deadline for the statement of assets?', a: `The surviving spouse must file a statement of assets with the probate court within ${H.num(U(H).formueoversigtManeder)} months of the death. It covers the marital property of both spouses and the survivor’s fully separate property. The children can obtain it from the court, so they know what the estate consisted of on the day it was handed over.` },
      { q: 'What happens to a Danish undivided estate if I remarry?', a: 'On entering into a new marriage the surviving spouse must divide the estate with the descendants. The children cannot waive the division and keep their right of inheritance. You may also choose to settle with one or more of the children at any time. Merely moving in with a new partner does not trigger a division under the Act.' },
      { q: 'Can the children demand a division in Denmark?', a: 'Yes, if a descendant shows that by abusing your power over the undivided estate you have substantially reduced it or created an imminent risk of that. Abuse may be large gifts or reckless spending. A request to the probate court that you divide the estate is subject to a court fee.' },
    ],
    body: (H) => `
<h2>The conditions</h2>
<p>Under the ${H.src('arveloven', 'Inheritance Act')} s. 17 the surviving spouse may take over the spouses’ marital property as an undivided estate with their joint descendants. S. 18 requires the consent of the first spouse’s separate descendants. Under s. 19 the estate cannot be handed over where the survivor lacks the means to cover their obligations.</p>
${H.table(['Situation', 'Undivided estate?'], [['Joint children only', 'yes'], ['Stepchildren who consent', 'yes'], ['Stepchildren who do not consent', 'not with them'], ['The survivor is insolvent', 'no'], ['Fully separate property', 'not included']], 'Undivided estate under ss. 17-19', ['l', 'l'])}
<h2>Duties in an undivided estate</h2>
<p>S. 22 requires the statement of assets within six months. Under s. 24 the survivor has an owner’s powers, but can dispose by will only of their own part. Under s. 25 the survivor becomes personally liable for the first spouse’s obligations. Everything you later acquire falls into the estate unless it is fully separate property (s. 23).</p>
<h2>When the estate must be divided</h2>
<p>S. 26 lets you divide at any time and requires it on remarriage. S. 29 entitles the children to a division in case of abuse. The fee for such a request is in the ${H.src('retsafgiftsloven', 'Court Fees Act')}. See ${H.a('dk-arv', 'who inherits what')} for each heir’s share, and ${H.a('dk-doedsbo', 'estate administration')} for the other forms.</p>`,
  },
});
