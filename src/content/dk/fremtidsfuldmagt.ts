import { defineGuide, type Helpers } from '../../lib/guide-types';
const notar = (H: Helpers) => H.kr(H.P.notar.afgift);
const geb = (H: Helpers) => H.kr(H.P.fremtidsfuldmagt.ikraftsaettelseGebyr);
export default defineGuide({
  id: 'dk-fremtidsfuldmagt', pays: 'dk', rubrique: 'fullmakt', order: 40, mini: 'dk-fuldmagt',
  related: ['dk-testamente', 'dk-aegtepagt', 'dk-doedsbo'], sources: ['fremtidsfuldmagt', 'fremtidsfuldmagtBek', 'retsafgiftsloven'],
  local: {
    slug: 'fremtidsfuldmagt', nav: 'Fremtidsfuldmagt: pris og trin', card: 'Hvad en fremtidsfuldmagt koster i offentlige afgifter, og hvordan den sættes i kraft.',
    title: 'Fremtidsfuldmagt 2026: pris, notar og ikraftsættelse',
    description: 'Fremtidsfuldmagt 2026: se hvad den koster i notarafgift og gebyr, hvordan du opretter den i Fremtidsfuldmagtsregistret, og hvordan den sættes i kraft.',
    h1: 'Fremtidsfuldmagt: hvad koster den, og hvordan virker den?',
    intro: 'Fremtidsfuldmagt: svar på tre spørgsmål om, hvor langt du er. Beregneren viser, hvad der mangler, og de offentlige udgifter til notar og ikraftsættelse.',
    resume: (H) => `En fremtidsfuldmagt er en fuldmagt, som først træder i kraft, hvis du senere på grund af sygdom, svækket mental funktion eller helbred ikke længere har evne til at varetage dine forhold. Du vælger selv, hvem der skal handle for dig, og om fuldmagten skal gælde økonomiske forhold, personlige forhold eller begge dele. Du skal være fyldt atten år og i stand til at handle fornuftsmæssigt, når du opretter den. Fuldmagten oprettes skriftligt i Fremtidsfuldmagtsregistret ved hjælp af den digitale løsning og skal derefter vedkendes for en notar; først da er den gyldigt oprettet. Notarforretningen koster ${notar(H)} i retsafgift. Fuldmagten ligger herefter i registret, indtil der bliver brug for den. Når du ikke længere kan varetage dine forhold, anmoder du selv eller dine fremtidsfuldmægtige Familieretshuset om at sætte den i kraft, som regel med en lægeerklæring. Gebyret for anmodningen er ${geb(H)} efter bekendtgørelsen og betales kun én gang. En advokats honorar er ikke reguleret.`,
    faqs: (H) => [
      { q: 'Hvad koster en fremtidsfuldmagt?', a: `Der er to offentlige udgifter. Når du opretter fuldmagten, skal du vedkende dig den for en notar, og notarforretningen koster ${notar(H)} i retsafgift. Når fuldmagten senere skal sættes i kraft, betales et gebyr til Familieretshuset på ${geb(H)} efter bekendtgørelsen; beløbet kan reguleres. Bruger du en advokat til at skrive fuldmagten, kommer honoraret oveni.` },
      { q: 'Hvordan opretter jeg en fremtidsfuldmagt?', a: 'Du opretter den skriftligt i Fremtidsfuldmagtsregistret ved at bruge den digitale løsning, som stilles til rådighed, og underskriver digitalt. Derefter møder du hos en notar og vedkender dig fuldmagten. Notaren påtegner den med en erklæring om din identitet og om, hvorvidt du er i stand til at handle fornuftsmæssigt. Uden notarens påtegning er den ikke gyldig.' },
      { q: 'Hvordan sættes fuldmagten i kraft?', a: 'Du selv, eller dine fremtidsfuldmægtige i forening, indgiver en anmodning til Familieretshuset. Anmodningen vedlægges en lægeerklæring om, at du er kommet i den tilstand, som fuldmagten forudsætter. Familieretshuset træffer afgørelsen. Fuldmægtigene skal så vidt muligt drøfte anmodningen med dig, før de indgiver den.' },
      { q: 'Hvem kan være fremtidsfuldmægtig?', a: 'En eller flere personer, som du har tillid til, typisk en ægtefælle eller voksne børn. Fuldmagten kan ikke sættes i kraft over for en fuldmægtig, der ikke er fyldt atten år eller selv er under værgemål. Du kan indsætte subsidiære fuldmægtige, som træder til, hvis den første ikke kan, og begrænse fuldmagten til bestemte forhold.' },
    ],
    body: (H) => `
<h2>Fremtidsfuldmagt: oprettelsen</h2>
<p>Efter ${H.src('fremtidsfuldmagt', 'lov om fremtidsfuldmagter')} § 1 kan den, der er fyldt 18 år og er i stand til at handle fornuftsmæssigt, oprette en fremtidsfuldmagt. Efter § 3 skal den for at være gyldig oprettes skriftligt i Fremtidsfuldmagtsregistret ved anvendelse af den digitale løsning og vedkendes for en notar.</p>
${H.table(['Trin', 'Hvor', 'Offentlig udgift'], [['Oprettelse og digital underskrift', 'Fremtidsfuldmagtsregistret', '—'], ['Vedkendelse', 'notaren', notar(H)], ['Anmodning om ikraftsættelse', 'Familieretshuset', geb(H)]], 'Fra oprettelse til ikraftsættelse', ['l', 'l', 'r'])}
<h2>Ikraftsættelsen</h2>
<p>Efter § 4 indgives anmodningen af fuldmagtsgiveren eller af fremtidsfuldmægtigene i forening, og efter § 5 vedlægges en lægeerklæring. § 7 lægger afgørelsen hos myndigheden, i dag Familieretshuset. Gebyret følger af ${H.src('fremtidsfuldmagtBek', 'bekendtgørelsen om fremtidsfuldmagter')} § 23, og notarafgiften af ${H.src('retsafgiftsloven', 'lov om retsafgifter')}.</p>
<h2>Fuldmagt, testamente og ægtepagt</h2>
<p>Fremtidsfuldmagten gælder, mens du lever. Hvem der arver dig, bestemmer du i et ${H.a('dk-testamente', 'testamente')}, og fordelingen mellem ægtefæller i en ${H.a('dk-aegtepagt', 'ægtepagt')}. De tre dokumenter supplerer hinanden og bør læses sammen, så fuldmægtigen ikke kommer i konflikt med arvingerne. Fortæl dine nærmeste, at fuldmagten findes, og hvem du har valgt.</p>`,
  },
  en: {
    slug: 'lasting-power-of-attorney', nav: 'Lasting power of attorney', card: 'What a Danish fremtidsfuldmagt costs in public fees and how it is brought into force.',
    title: 'Lasting power of attorney in Denmark 2026: cost and steps',
    description: 'Lasting power of attorney in Denmark for 2026: the notary fee and activation fee for a fremtidsfuldmagt, how to create it in the register and how it starts.',
    h1: 'Lasting power of attorney in Denmark (fremtidsfuldmagt): cost and steps',
    intro: 'Lasting power of attorney in Denmark: answer three questions about how far you have got. The tool shows what is still missing and the public costs of the notary and of bringing the power into force.',
    resume: (H) => `A fremtidsfuldmagt is the Danish lasting power of attorney: it takes effect only if, through illness, impaired mental function or health, you later lose the ability to look after your affairs. You choose who is to act for you and whether the power covers financial matters, personal matters or both. You must be at least eighteen and capable of acting rationally when you make it. The power is created in writing in the Register of Lasting Powers of Attorney using the online service, and must then be acknowledged before a notary; only then is it validly made. The notarial act costs a court fee of ${notar(H)}. The power then stays in the register until it is needed. When you can no longer manage your affairs, you or your attorneys ask the Agency of Family Law (Familieretshuset) to bring it into force, normally with a medical certificate. The fee for the request is ${geb(H)} under the executive order and is paid only once. A lawyer’s fee is not regulated.`,
    faqs: (H) => [
      { q: 'What does a lasting power of attorney cost in Denmark?', a: `There are two public costs. When you create the power you must acknowledge it before a notary, and the notarial act costs a court fee of ${notar(H)}. When the power is later brought into force, a fee of ${geb(H)} is paid to Familieretshuset under the executive order; the amount can be adjusted. If a lawyer drafts the document, that fee comes on top.` },
      { q: 'How do I create a Danish fremtidsfuldmagt?', a: 'You create it in writing in the Register of Lasting Powers of Attorney using the online service provided, and sign digitally. You then attend before a notary and acknowledge the power. The notary endorses it with a statement on your identity and on whether you are capable of acting rationally. Without the notary’s endorsement it is not valid.' },
      { q: 'How is the Danish power brought into force?', a: 'You yourself, or your attorneys acting together, submit a request to Familieretshuset. The request is accompanied by a medical certificate stating that you have reached the condition the power presupposes. Familieretshuset makes the decision. The attorneys must as far as possible discuss the request with you before submitting it.' },
      { q: 'Who can be an attorney under a fremtidsfuldmagt?', a: 'One or more people you trust, typically a spouse or adult children. The power cannot be brought into force for an attorney who is under eighteen or is under guardianship. You may name substitute attorneys who step in if the first cannot act, and limit the power to specific matters.' },
    ],
    body: (H) => `
<h2>Lasting power of attorney in Denmark: creating it</h2>
<p>Under the ${H.src('fremtidsfuldmagt', 'Act on Lasting Powers of Attorney')} s. 1, anyone aged 18 who is capable of acting rationally may make one. Under s. 3, to be valid it must be created in writing in the Register using the online service and acknowledged before a notary.</p>
${H.table(['Step', 'Where', 'Public cost'], [['Creation and digital signature', 'the Register', '—'], ['Acknowledgement', 'the notary', notar(H)], ['Request to bring it into force', 'Familieretshuset', geb(H)]], 'From creation to taking effect', ['l', 'l', 'r'])}
<h2>Bringing it into force</h2>
<p>Under s. 4 the request is made by the donor or by the attorneys together, and under s. 5 a medical certificate is attached. S. 7 gives the decision to the authority, today Familieretshuset. The fee follows from the ${H.src('fremtidsfuldmagtBek', 'Order on lasting powers of attorney')} s. 23, and the notary fee from the ${H.src('retsafgiftsloven', 'Court Fees Act')}.</p>
<h2>Power of attorney, will and marital agreement</h2>
<p>The power applies while you are alive. Who inherits from you is decided in a ${H.a('dk-testamente', 'will')}, and the split between spouses in a ${H.a('dk-aegtepagt', 'marital agreement')}. The three documents complement each other and should be read together.</p>`,
  },
});
