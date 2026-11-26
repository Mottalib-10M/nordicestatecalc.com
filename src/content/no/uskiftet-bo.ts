import { defineGuide, type Helpers } from '../../lib/guide-types';
const A = (H: Helpers) => H.P.arv;
export default defineGuide({
  id: 'no-uskiftet-bo', pays: 'no', rubrique: 'deces', order: 11, mini: 'no-uskifte',
  related: ['no-arv', 'no-testament', 'no-ektepakt'], sources: ['arveloven'],
  local: {
    slug: 'uskiftet-bo', nav: 'Uskiftet bo: frist og vilkår', card: 'Om du kan sitte i uskifte, og siste dag for meldingen til tingretten.',
    title: 'Uskiftet bo 2026: hvem kan sitte i uskifte, og fristen',
    description: 'Uskiftet bo 2026: se om du kan overta felleseiet uskiftet, når særkullsbarn må samtykke, og regn ut siste dag for meldingen til tingretten etter dødsfallet.',
    h1: 'Uskiftet bo: kan du sitte i uskifte?',
    intro: 'Skriv inn dødsdagen og om avdøde hadde særkullsbarn. Kalkulatoren viser om du har rett til uskifte og siste dag for meldingen til tingretten.',
    resume: (H) => `Uskifte betyr at den lengstlevende ektefellen overtar boet uten å dele det med arvingene nå. Arvingene får sin arv senere, når den lengstlevende dør, gifter seg igjen eller selv velger å skifte. Retten gjelder felleseiet og gjelder overfor avdødes andre arvinger etter loven, i praksis felles barn. Har avdøde særkullsbarn, altså barn som ikke er den lengstlevendes, kan du bare sitte i uskifte med dem hvis de samtykker. Særeie kan bare inngå når det er bestemt i ektepakt eller testament, eller når arvingene samtykker. Den som vil bruke retten, må sende melding til tingretten innen ${H.num(A(H).uskifteMeldingDager)} dager etter dødsfallet: for et dødsfall i dag, ${H.date(H.today)}, er siste dag ${H.date(H.M.uskifteFrist(H.today))}. I uskifte rår du over boet som en eier og kan selge og bruke av det, men du kan ikke gi bort gaver som står i misforhold til formuen. Du blir også ansvarlig for avdødes gjeld.`,
    faqs: (H) => [
      { q: 'Hva er fristen for å melde uskifte?', a: `Meldingen skal sendes til tingretten innen ${H.num(A(H).uskifteMeldingDager)} dager etter dødsfallet. Tingretten utsteder deretter en uskifteattest, som banker og Kartverket ber om. Oversitter du fristen, er det ikke gitt at retten er tapt, men boet står da uten avklart skifteform. Send meldingen så snart dødsfallet er registrert.` },
      { q: 'Må særkullsbarn samtykke til uskifte?', a: 'Ja. Du har bare rett til uskifte med avdødes særkullsbarn, eller deres barn, dersom de samtykker. Er særkullsbarnet mindreårig, må både vergen og statsforvalteren samtykke. Uten samtykke skiftes særkullsbarnets arv ut med en gang, mens du kan sitte i uskifte med resten overfor fellesbarna.' },
      { q: 'Kan jeg selge boligen når jeg sitter i uskifte?', a: 'Ja. Den som sitter i uskifte, rår som hovedregel over alt som hører til boet, slik en eier gjør. Du kan selge, pantsette og bruke av formuen. Grensen går ved gaver: du kan ikke uten arvingenes samtykke gi bort gaver som står i misforhold til formuen i boet, og det gjelder også gavesalg.' },
      { q: 'Hva skjer med uskiftet hvis jeg gifter meg igjen?', a: 'Retten til uskifte faller bort hvis den lengstlevende gifter seg. Da må boet skiftes med arvingene etter den førstavdøde. En arving kan også kreve skifte hvis du rår over boet på en så klanderverdig måte at det blir vesentlig redusert eller står i fare for å bli det. Selv kan du når som helst velge å skifte, helt eller delvis.' },
    ],
    body: (H) => `
<h2>Hvem som har rett til uskifte</h2>
<p>Etter ${H.src('arveloven', 'arveloven')} § 14 har den lengstlevende ektefellen rett til å overta felleseiet uskiftet overfor den førstavdødes andre arvinger etter loven. Særeie kan inngå når det er bestemt i ektepakt, av en giver eller testator, eller når arvingene samtykker.</p>
${H.table(['Situasjon', 'Rett til uskifte?'], [['Felleseie og bare felles barn', 'ja'], ['Særkullsbarn som samtykker', 'ja'], ['Særkullsbarn som ikke samtykker', 'ikke overfor dem'], ['Særeie uten ektepakt, testament eller samtykke', 'nei, for særeiet']], 'Uskifte etter §§ 14 og 15', ['l', 'l'])}
<h2>Særkullsbarn</h2>
<p>§ 15 krever samtykke fra avdødes særskilte livsarvinger. Er arvingen mindreårig eller fratatt rettslig handleevne på det økonomiske området, kreves samtykke fra både vergen og statsforvalteren. Det kan settes vilkår for samtykket.</p>
<h2>Frist og rådighet</h2>
<p>§ 19 gir en frist på 60 dager for meldingen til tingretten. § 23 setter grensen for gaver. Når boet til slutt skiftes, arver arvingene etter den førstavdøde bare hvis de lever da, se § 26. Hva hver arving får ved et skifte nå, viser siden om ${H.a('no-arv', 'arv')}. En ${H.a('no-ektepakt', 'ektepakt')} kan bestemme at også særeie skal kunne inngå.</p>`,
  },
  en: {
    slug: 'undivided-estate', nav: 'Undivided estate (uskifte)', card: 'Whether a surviving spouse in Norway can keep the estate undivided, and the deadline.',
    title: 'Undivided estate in Norway 2026: who can keep it (uskifte)',
    description: 'Undivided estate in Norway for 2026: whether a surviving spouse may take over the community property undivided, when stepchildren must consent, and the 60 days.',
    h1: 'Undivided estate in Norway (uskifte): can you keep it?',
    intro: 'Enter the date of death and whether the deceased had children from another relationship. The tool shows whether you may keep the estate undivided and the last day to notify the court.',
    resume: (H) => `Uskifte means that the surviving spouse in Norway takes over the estate without sharing it with the heirs for now. The heirs receive their inheritance later, when the survivor dies, remarries or chooses to divide. The right covers the community property and applies against the deceased’s other statutory heirs, in practice the joint children. If the deceased has children from another relationship, you may keep the estate undivided against them only if they consent. Separate property can be included only by marital agreement or will, or with the heirs’ consent. A spouse who wants to use the right must notify the district court within ${H.num(A(H).uskifteMeldingDager)} days of the death: for a death today, ${H.date(H.today)}, the last day is ${H.date(H.M.uskifteFrist(H.today))}. In an undivided estate you dispose of the property as an owner and may sell and spend it, but you may not make gifts out of proportion to the estate. You also become liable for the deceased’s debts.`,
    faqs: (H) => [
      { q: 'What is the deadline to claim an undivided estate in Norway?', a: `The notice must be sent to the district court within ${H.num(A(H).uskifteMeldingDager)} days of the death. The court then issues a certificate, which banks and the land registry ask for. Missing the date does not necessarily forfeit the right, but the estate is then left without a settled form of administration. Send the notice as soon as the death is registered.` },
      { q: 'Must stepchildren consent to an undivided estate?', a: 'Yes. You may keep the estate undivided against the deceased’s children from another relationship, or their children, only if they consent. If such a child is a minor, both the guardian and the County Governor must consent. Without consent that child’s inheritance is paid out at once, while you may keep the rest undivided against the joint children.' },
      { q: 'Can I sell the home while the estate is undivided?', a: 'Yes. The surviving spouse as a rule disposes of everything in the estate as an owner would. You may sell, mortgage and spend the assets. The limit concerns gifts: without the heirs’ consent you may not make gifts out of proportion to the estate, and that includes sales at an undervalue.' },
      { q: 'What happens to the undivided estate if I remarry?', a: 'The right to an undivided estate lapses if the survivor marries. The estate must then be divided with the heirs of the first spouse. An heir can also demand a division if you manage the estate so blameworthily that it is substantially reduced or at risk of being so. You yourself may choose to divide at any time, in whole or in part.' },
    ],
    body: (H) => `
<h2>Undivided estate in Norway: who is entitled</h2>
<p>Under the ${H.src('arveloven', 'Inheritance Act')} s. 14 the surviving spouse may take over the community property undivided against the first spouse’s other statutory heirs. Separate property can be included where a marital agreement, a donor or a testator so provides, or the heirs consent.</p>
${H.table(['Situation', 'Right to keep undivided?'], [['Community property, joint children only', 'yes'], ['Stepchildren who consent', 'yes'], ['Stepchildren who do not consent', 'not against them'], ['Separate property with no agreement, will or consent', 'no, for that property']], 'Undivided estate under ss. 14 and 15', ['l', 'l'])}
<h2>Children from another relationship</h2>
<p>S. 15 requires the consent of the deceased’s separate descendants. If the heir is a minor or lacks legal capacity in financial matters, both the guardian and the County Governor must consent. Conditions may be attached to the consent.</p>
<h2>Deadline and powers</h2>
<p>S. 19 sets 60 days for the notice to the district court. S. 23 limits gifts. When the estate is finally divided, the first spouse’s heirs inherit only if they are alive then, see s. 26. For each heir’s share on a division now, see ${H.a('no-arv', 'who inherits what')}. A ${H.a('no-ektepakt', 'marital agreement')} can provide that separate property may be included too.</p>`,
  },
});
