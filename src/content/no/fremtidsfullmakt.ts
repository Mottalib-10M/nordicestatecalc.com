import { defineGuide } from '../../lib/guide-types';
export default defineGuide({
  id: 'no-fremtidsfullmakt', pays: 'no', rubrique: 'fullmakt', order: 40, mini: 'no-fullmakt',
  related: ['no-testament', 'no-uskiftet-bo', 'no-ektepakt'], sources: ['vergemalsloven'],
  local: {
    slug: 'fremtidsfullmakt', nav: 'Fremtidsfullmakt', card: 'Sjekk om fullmakten oppfyller formkravene, og hvordan den tas i bruk.',
    title: 'Fremtidsfullmakt 2026: formkrav, vitner og stadfesting',
    description: 'Fremtidsfullmakt 2026: sjekk om fullmakten oppfyller formkravene i vergemålsloven, hvem som kan være vitner, når den trer i kraft og hvordan den stadfestes.',
    h1: 'Fremtidsfullmakt: er den gyldig, og hvordan tas den i bruk?',
    intro: 'Fremtidsfullmakt: svar på fire spørsmål om hvordan fullmakten er laget. Sjekken viser om formkravene i vergemålsloven er oppfylt, og hva fullmektigen gjør når den skal brukes.',
    resume: () => `En fremtidsfullmakt er en fullmakt til en eller flere personer om å representere deg etter at du på grunn av sinnslidelse, demens eller alvorlig svekket helbred ikke lenger er i stand til å ivareta interessene dine. Den er et privat alternativ til vergemål. Du må ha fylt atten år og forstå hva fullmakten betyr når du oppretter den. Fullmakten skal være skriftlig. Du skriver under, eller vedkjenner deg underskriften, mens to vitner som du har godtatt, er til stede sammen og vet at dokumentet er en fremtidsfullmakt. Vitnene skriver under mens du er til stede. De må være fylt atten år, og fullmektigen kan ikke selv være vitne. Fullmektigen må være fylt atten år og kan ikke være under vergemål når fullmakten trer i kraft; en bedrift eller forening kan ikke være fullmektig. Fullmakten trer i kraft når du er kommet i den tilstanden loven beskriver, og fullmektigen tar stilling til det. Fullmektigen kan be statsforvalteren stadfeste at den er trådt i kraft.`,
    faqs: () => [
      { q: 'Hvem kan være vitner til en fremtidsfullmakt?', a: 'To personer som du har godtatt, som er fylt atten år og som forstår hva underskriften betyr. De må være til stede sammen når du skriver under eller vedkjenner deg underskriften, og de må vite at dokumentet er en fremtidsfullmakt. Fullmektigen kan ikke være vitne. Velg helst vitner uten egen interesse i saken.' },
      { q: 'Når trer fremtidsfullmakten i kraft?', a: 'Når du på grunn av sinnslidelse, herunder demens, eller alvorlig svekket helbred ikke lenger er i stand til å ivareta interessene dine innen de områdene fullmakten gjelder. Det er fullmektigen som tar stilling til dette. Fullmektigen skal snarest mulig varsle deg og ektefellen eller samboeren din om at fullmakten er trådt i kraft, og om innholdet.' },
      { q: 'Må fremtidsfullmakten stadfestes?', a: 'Nei, stadfesting er frivillig. Fullmektigen kan be statsforvalteren stadfeste at fullmakten er trådt i kraft, og statsforvalteren skal gjøre det når formkravene er oppfylt og du er i den tilstanden loven krever. I praksis ber banker og Kartverket ofte om stadfesting før de godtar fullmakten, særlig ved salg av bolig.' },
      { q: 'Kan en fremtidsfullmakt registreres på forhånd?', a: 'Det finnes ingen plikt til å registrere fullmakten når du lager den. Oppbevar originalen et sted fullmektigen kjenner til, for den må legges fram når den skal brukes. Du kan når som helst trekke fullmakten tilbake så lenge du forstår hva det innebærer, og du bør lage en ny hvis fullmektigen faller fra.' },
    ],
    body: (H) => `
<h2>Fremtidsfullmakt: formkravene</h2>
<p>Etter ${H.src('vergemalsloven', 'vergemålsloven')} § 81 skal en fremtidsfullmakt gjøres skriftlig med to vitner som fullmaktsgiveren har godtatt, og som er til stede sammen og vet at dokumentet skal være en fremtidsfullmakt. Mens vitnene er til stede, skal fullmaktsgiveren skrive under dokumentet eller vedkjenne seg sin underskrift. Vitnene må ha fylt 18 år, og fullmektigen kan ikke være vitne.</p>
${H.table(['Krav', 'Hva loven sier'], [['Form', 'skriftlig'], ['Vitner', 'to, til stede sammen'], ['Vitnenes alder', 'fylt 18 år'], ['Fullmektigen som vitne', 'ikke tillatt'], ['Fullmaktsgiveren', 'fylt 18 år og forstår betydningen']], 'Vergemålsloven §§ 79 og 81', ['l', 'l'])}
<h2>Hvem kan være fullmektig</h2>
<p>§ 79 krever at fullmektigen, når fullmakten trer i kraft, har fylt 18 år og ikke er satt under vergemål. En juridisk person kan ikke utpekes. Fullmakten kan peke ut en reservefullmektig for det tilfellet at den første blir forhindret.</p>
<h2>Ikrafttredelse og stadfesting</h2>
<p>Etter § 83 trer fullmakten i kraft når fullmaktsgiveren er i den tilstanden § 78 beskriver, og fullmektigen skal ta stilling til det. Etter § 84 kan fullmektigen be statsforvalteren om stadfesting. Skal fullmakten også gjelde fordelingen etter din død, trenger du i tillegg et ${H.a('no-testament', 'testament')}: fullmakten bestemmer ikke hvem som arver deg.</p>`,
  },
  en: {
    slug: 'lasting-power-of-attorney', nav: 'Lasting power of attorney', card: 'Check that a Norwegian fremtidsfullmakt meets the form, and how it is used.',
    title: 'Lasting power of attorney in Norway 2026: form and steps',
    description: 'Lasting power of attorney in Norway for 2026: check that a fremtidsfullmakt meets the form in the Guardianship Act, who may witness it and how it takes effect.',
    h1: 'Lasting power of attorney in Norway (fremtidsfullmakt): is it valid?',
    intro: 'Lasting power of attorney in Norway: answer four questions about how the document was made. The check shows whether the form required by the Guardianship Act is met, and what the attorney does when it is needed.',
    resume: () => `A fremtidsfullmakt is the Norwegian lasting power of attorney: an authority given to one or more people to represent you once mental illness, dementia or seriously impaired health means you can no longer look after your own interests. It is a private alternative to guardianship. You must be at least eighteen and understand what the document means when you make it. It must be in writing. You sign, or acknowledge your signature, while two witnesses you have accepted are present together and know that the document is a lasting power of attorney. The witnesses sign in your presence. They must be at least eighteen, and the attorney may not be a witness. The attorney must be at least eighteen and not under guardianship when the power takes effect; a company or association cannot be appointed. The power takes effect when you are in the condition the Act describes, and the attorney decides when that is. The attorney may ask the County Governor (statsforvalteren) to confirm that it has taken effect.`,
    faqs: () => [
      { q: 'Who can witness a Norwegian lasting power of attorney?', a: 'Two people you have accepted, aged at least eighteen, who understand what their signature means. They must be present together when you sign or acknowledge your signature, and must know that the document is a lasting power of attorney. The attorney cannot be a witness. Preferably choose witnesses with no interest of their own in the matter.' },
      { q: 'When does a fremtidsfullmakt take effect?', a: 'When mental illness, including dementia, or seriously impaired health means you can no longer look after your interests in the areas the power covers. The attorney decides when that point is reached. The attorney must then, as soon as possible, tell you and your spouse or cohabitant that the power has taken effect, and what it contains.' },
      { q: 'Must the Norwegian power of attorney be confirmed?', a: 'No, confirmation is optional. The attorney may ask the County Governor to confirm that the power has taken effect, and the Governor must do so where the form is met and you are in the condition the Act requires. In practice banks and the land registry often ask for confirmation before accepting the power, especially for a home sale.' },
      { q: 'Can a fremtidsfullmakt be registered in advance?', a: 'There is no duty to register the document when you make it. Keep the original somewhere the attorney knows about, because it must be produced when it is used. You may revoke it at any time while you understand what that means, and you should make a new one if the attorney is no longer available.' },
    ],
    body: (H) => `
<h2>Lasting power of attorney in Norway: the formal requirements</h2>
<p>Under the ${H.src('vergemalsloven', 'Guardianship Act')} s. 81 a lasting power of attorney must be made in writing with two witnesses whom the donor has accepted, who are present together and know what the document is. While they are present the donor signs or acknowledges the signature. The witnesses must be at least 18, and the attorney cannot be a witness.</p>
${H.table(['Requirement', 'What the Act says'], [['Form', 'in writing'], ['Witnesses', 'two, present together'], ['Age of witnesses', 'at least 18'], ['Attorney as witness', 'not allowed'], ['The donor', 'at least 18 and understands the document']], 'Guardianship Act ss. 79 and 81', ['l', 'l'])}
<h2>Who can be the attorney</h2>
<p>S. 79 requires the attorney, when the power takes effect, to be at least 18 and not under guardianship. A legal person cannot be appointed. The document may name a substitute in case the first attorney is prevented from acting.</p>
<h2>Taking effect and confirmation</h2>
<p>Under s. 83 the power takes effect when the donor is in the condition described in s. 78, and the attorney decides when. Under s. 84 the attorney may ask the County Governor for confirmation. For what happens to your property after your death you also need a ${H.a('no-testament', 'will')}: the power does not decide who inherits from you.</p>`,
  },
});
