import { defineGuide, type Helpers } from '../../lib/guide-types';
const a = (H: Helpers) => H.ex.estate + H.ex.spouseOwn;
const uten = (H: Helpers) => H.M.likedeling({ formue: a(H), gjeld: 0, saereie: 0 }, { formue: H.ex.spouseOwn, gjeld: 0, saereie: 0 });
const med = (H: Helpers) => H.M.likedeling({ formue: a(H), gjeld: 0, saereie: H.ex.spouseOwn }, { formue: H.ex.spouseOwn, gjeld: 0, saereie: 0 });
const geb = (H: Helpers) => H.kr(H.P.ektepakt.tinglysingGebyr);
export default defineGuide({
  id: 'no-ektepakt', pays: 'no', rubrique: 'par', order: 30, mini: 'no-ektepakt',
  related: ['no-skilsmisse', 'no-uskiftet-bo', 'no-testament'], sources: ['ekteskapsloven', 'ektepaktGebyr'],
  local: {
    slug: 'ektepakt', nav: 'Ektepakt og særeie', card: 'Sammenlign delingen med og uten særeie, og se hva tinglysingen koster.',
    title: 'Ektepakt 2026: særeie, formkrav og hva tinglysing koster',
    description: 'Ektepakt 2026: sammenlign delingen ved skilsmisse med og uten særeie, se formkravene i ekteskapsloven og gebyret for tinglysing i Ektepaktregisteret i 2026.',
    h1: 'Ektepakt: hva endrer særeie ved delingen?',
    intro: 'Skriv inn formuen til hver av dere og hvor mye som skal være særeie. Kalkulatoren sammenligner delingen med og uten ektepakt.',
    resume: (H) => `En ektepakt er avtalen ektefeller bruker for å bestemme at det de eier eller senere erverver, skal være særeie og dermed unntatt fra deling. Uten ektepakt er formuen felleseie, og hovedregelen er likedeling: hver ektefelles formue, etter fradrag for gjeld, deles likt ved skilsmisse. Eier den ene ${H.kr(a(H))} og den andre ${H.kr(H.ex.spouseOwn)}, får hver ${H.kr(uten(H).a)} uten ektepakt. Er ${H.kr(H.ex.spouseOwn)} av den førstes formue særeie, beholder hun eller han ${H.kr(med(H).a)}, og den andre får ${H.kr(med(H).b)}. Ektepakten må være skriftlig, og dere må begge skrive under mens to vitner som dere har godtatt, er til stede sammen. Den gjelder mellom dere uten tinglysing. For å få vern mot kreditorene må den tinglyses i Ektepaktregisteret i Brønnøysund, og det koster ${geb(H)}. Også uten ektepakt kan verdier du hadde før ekteskapet, eller har arvet eller fått i gave, kreves holdt utenfor delingen.`,
    faqs: (H) => [
      { q: 'Hva koster det å tinglyse en ektepakt?', a: `Tinglysing av ektepakt i Ektepaktregisteret koster ${geb(H)}. Gebyret betales til Brønnøysundregistrene. Overfører ektepakten en bolig fra den ene til den andre, må den i tillegg tinglyses hos Kartverket etter de vanlige reglene for fast eiendom. Å skrive ektepakten selv koster ingenting; advokathjelp prises fritt.` },
      { q: 'Må ektepakten tinglyses for å være gyldig?', a: 'Nei. Mellom ektefellene er ektepakten gyldig når den er skriftlig og underskrevet med to vitner til stede. Tinglysing i Ektepaktregisteret trengs for at avtalen skal ha rettsvern mot kreditorene deres. Uten tinglysing kan en kreditor ta beslag i en eiendel som om ektepakten ikke fantes.' },
      { q: 'Hva er forskjellen på særeie og skjevdeling?', a: 'Særeie avtales i ektepakt og holdes helt utenfor delingen. Skjevdeling følger av loven uten avtale: verdien av formue som klart kan føres tilbake til det du hadde da ekteskapet ble inngått, eller senere har arvet eller fått i gave fra andre, kan kreves holdt utenfor. Skjevdeling kan falle bort hvis resultatet blir åpenbart urimelig.' },
      { q: 'Kan særeie gjelde bare ved skilsmisse?', a: 'Ja. Ektefellene kan avtale at særeiet ikke skal gjelde ved oppgjør etter den enes død, slik at formuen da behandles som felleseie. Avtalen kan også begrenses til en del av formuen, gjøres tidsbegrenset eller betinges av at dere ikke får felles barn. Alt dette må stå i ektepakten.' },
    ],
    body: (H) => `
<h2>Ektepakt: likedeling er hovedregelen</h2>
<p>Etter ${H.src('ekteskapsloven', 'ekteskapsloven')} § 58 skal ektefellenes samlede formuer som utgangspunkt deles likt etter at det er gjort fradrag for gjeld. Etter § 42 kan ektefeller ved ektepakt avtale at det de eier eller senere erverver, skal være unntatt fra deling.</p>
${H.table(['Formue', 'Uten ektepakt', 'Med ektepakt om særeie'], [['Det dere tjener og kjøper i ekteskapet', 'deles likt', 'holdes utenfor hvis avtalt'], ['Det du hadde før ekteskapet', 'kan skjevdeles', 'holdes utenfor hvis avtalt'], ['Arv og gave fra andre', 'kan skjevdeles', 'holdes utenfor hvis avtalt']], 'Hva som deles ved skilsmisse', ['l', 'l', 'l'])}
<h2>Formkravene</h2>
<p>§ 54 krever at ektepakten inngås skriftlig. Ektefellene må samtidig, i nærvær av to vitner som begge har godtatt, som er til stede sammen og vet at det er en ektepakt, underskrive eller vedkjenne seg sin underskrift. Vitnene skal også skrive under.</p>
<h2>Tinglysing</h2>
<p>§ 55 krever tinglysing i Ektepaktregisteret for rettsvern mot kreditorene. Gebyret står hos ${H.src('ektepaktGebyr', 'Brønnøysundregistrene')}. Skjæringstidspunktet for hva som skal deles, er etter § 60 som regel dagen da begjæringen om separasjon eller skilsmisse kom inn; se ${H.a('no-skilsmisse', 'skilsmisse')}.</p>`,
  },
  en: {
    slug: 'marital-agreement', nav: 'Marital agreement', card: 'Compare a Norwegian division with and without separate property, and the fee.',
    title: 'Marital agreement in Norway 2026: separate property, fee',
    description: 'Marital agreement in Norway for 2026: compare a divorce split with and without separate property, the form the Marriage Act requires and the registration fee.',
    h1: 'Marital agreement in Norway (ektepakt): what does separate property change?',
    intro: 'Marital agreement in Norway: enter each spouse’s assets and how much is to be separate property. The calculator compares the division with and without the agreement.',
    resume: (H) => `An ektepakt is the Norwegian marital agreement by which spouses decide that what they own or later acquire is separate property (særeie) and so exempt from division. Without one, the assets are community property and the main rule is equal division: each spouse’s assets, after debts, are split equally on divorce. If one spouse owns ${H.kr(a(H))} and the other ${H.kr(H.ex.spouseOwn)}, each receives ${H.kr(uten(H).a)} without an agreement. If ${H.kr(H.ex.spouseOwn)} of the first spouse’s assets is separate property, that spouse keeps ${H.kr(med(H).a)} and the other receives ${H.kr(med(H).b)}. The agreement must be in writing, and you must both sign while two witnesses you have accepted are present together. It binds the two of you without registration. To be protected against creditors it must be registered in the Marital Agreements Register in Brønnøysund, which costs ${geb(H)}. Even without an agreement, what you owned before the marriage or received by inheritance or gift can be claimed outside the division.`,
    faqs: (H) => [
      { q: 'What does it cost to register a marital agreement in Norway?', a: `Registering a marital agreement in the Marital Agreements Register costs ${geb(H)}, paid to the Brønnøysund Register Centre. If the agreement transfers a home from one spouse to the other, it must also be registered with the land registry under the ordinary rules for real property. Writing the agreement yourselves is free; lawyers set their own prices.` },
      { q: 'Must a Norwegian marital agreement be registered to be valid?', a: 'No. Between the spouses the agreement is valid once it is in writing and signed with two witnesses present. Registration in the Marital Agreements Register is needed for the agreement to be protected against your creditors. Without it, a creditor may seize an asset as if the agreement did not exist.' },
      { q: 'What is the difference between særeie and skjevdeling?', a: 'Separate property (særeie) is agreed in a marital agreement and kept wholly outside the division. Unequal division (skjevdeling) follows from the Act with no agreement: the value of assets clearly traceable to what you owned when you married, or later inherited or received as a gift from others, can be claimed outside. It may be refused if the result would be manifestly unreasonable.' },
      { q: 'Can separate property apply on divorce only?', a: 'Yes. Spouses may agree that separate property does not apply on the settlement after one spouse’s death, so that the assets are then treated as community property. The agreement can also be limited to part of the assets, be time-limited or depend on your having no joint children. All of that must be stated in the agreement.' },
    ],
    body: (H) => `
<h2>Marital agreement in Norway: equal division is the main rule</h2>
<p>Under the ${H.src('ekteskapsloven', 'Marriage Act')} s. 58 the spouses’ combined assets are as a starting point divided equally after debts are deducted. Under s. 42 spouses may agree by marital agreement that what they own or later acquire is exempt from division.</p>
${H.table(['Assets', 'No agreement', 'Agreement on separate property'], [['Earned and bought during the marriage', 'split equally', 'kept out if agreed'], ['Owned before the marriage', 'may be kept out by law', 'kept out if agreed'], ['Inheritance and gifts from others', 'may be kept out by law', 'kept out if agreed']], 'What is divided on divorce', ['l', 'l', 'l'])}
<h2>Formal requirements</h2>
<p>S. 54 requires the agreement to be in writing. The spouses must, at the same time and in the presence of two witnesses whom both have accepted, who are present together and know it is a marital agreement, sign or acknowledge their signatures. The witnesses sign as well.</p>
<h2>Registration</h2>
<p>S. 55 requires registration in the Marital Agreements Register for protection against creditors. The fee is published by the ${H.src('ektepaktGebyr', 'Brønnøysund Register Centre')}. Under s. 60 the cut-off date for what is divided is normally the day the application for separation or divorce was received; see ${H.a('no-skilsmisse', 'divorce')}.</p>`,
  },
});
