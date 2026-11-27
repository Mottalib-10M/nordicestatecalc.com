import { defineGuide, type Helpers } from '../../lib/guide-types';
const a = (H: Helpers) => H.ex.estate + H.ex.spouseOwn;
const uten = (H: Helpers) => H.M.likedeling({ formue: a(H), gjeld: 0, saereie: 0 }, { formue: H.ex.spouseOwn, gjeld: 0, saereie: 0 });
const med = (H: Helpers) => H.M.likedeling({ formue: a(H), gjeld: 0, saereie: H.ex.spouseOwn }, { formue: H.ex.spouseOwn, gjeld: 0, saereie: 0 });
const geb = (H: Helpers) => H.kr(H.M.ektepaktGebyr(H.today));
const gebTil = (H: Helpers) => H.valable(H.P.ektepakt.tinglysingGebyr);
export default defineGuide({
  id: 'no-ektepakt', pays: 'no', rubrique: 'par', order: 30, mini: 'no-ektepakt',
  related: ['no-skilsmisse', 'no-uskiftet-bo', 'no-testament'], sources: ['ekteskapsloven', 'ektepaktGebyr'],
  local: {
    slug: 'ektepakt', nav: 'Ektepakt og særeie', card: 'Sammenlign delingen med og uten særeie, og se hva tinglysingen koster.',
    title: 'Ektepakt 2026: særeie, formkrav og hva tinglysing koster',
    description: 'Ektepakt 2026: sammenlign delingen ved skilsmisse med og uten særeie, se formkravene i ekteskapsloven og gebyret for tinglysing i Ektepaktregisteret. Gratis.',
    h1: 'Ektepakt: hva endrer særeie ved delingen?',
    intro: 'Skriv inn formuen til hver av dere og hvor mye som skal være særeie. Kalkulatoren sammenligner delingen ved skilsmisse med og uten ektepakt.',
    exemple: (H) => ({ titre: `Ektepar med ${H.kr(a(H))} og ${H.kr(H.ex.spouseOwn)}`, texte: `<p>Eier den ene ${H.kr(a(H))} og den andre ${H.kr(H.ex.spouseOwn)}, får hver ${H.kr(uten(H).a)} uten ektepakt. Er ${H.kr(H.ex.spouseOwn)} av den førstes formue særeie, beholder han eller hun ${H.kr(med(H).a)}, og den andre får ${H.kr(med(H).b)}.</p>` }),
    resume: (H) => `En ektepakt er avtalen ektefeller bruker for å bestemme at det de eier eller senere erverver, skal være særeie og dermed unntatt fra deling. Uten ektepakt er formuen felleseie, og utgangspunktet er likedeling: ektefellenes samlede formuer deles likt etter fradrag for gjeld. Ektepakten må inngås skriftlig, og dere må begge skrive under samtidig mens to vitner som dere begge har godtatt, er til stede sammen. Den er da bindende mellom dere uten tinglysing. For å få rettsvern mot kreditorene må den tinglyses i Ektepaktregisteret i Brønnøysund, og det koster ${geb(H)}. ${gebTil(H)} Også uten ektepakt kan verdier du hadde før ekteskapet, eller senere har arvet eller fått i gave fra andre enn ektefellen, kreves holdt utenfor delingen.`,
    faqs: (H) => [
      { q: 'Hva koster det å tinglyse en ektepakt?', a: `Tinglysing av ektepakt i Ektepaktregisteret koster ${geb(H)}. ${gebTil(H)} Brønnøysundregistrene justerer gebyrene hvert år ved årsskiftet. Overdrar ektepakten fast eiendom fra den ene ektefellen til den andre, må den i tillegg tinglyses som fast eiendom etter de alminnelige reglene. Sletting av tinglyste dokumenter er gratis.` },
      { q: 'Må ektepakten tinglyses for å være gyldig?', a: 'Nei. En ektepakt som oppfyller formkravene, er bindende for ektefellene selv og arvingene deres: den må være skriftlig og underskrevet av begge mens to vitner er til stede sammen. Vitnene må være myndige og ved full sans og samling. Tinglysing i Ektepaktregisteret trengs for at ektepakten skal få rettsvern mot ektefellenes kreditorer.' },
      { q: 'Hva er forskjellen på særeie og skjevdeling?', a: 'Særeie avtales i ektepakt og er unntatt fra deling. Skjevdeling følger av loven uten avtale: verdien av formue som klart kan føres tilbake til midler du hadde da ekteskapet ble inngått, eller senere har arvet eller fått i gave fra andre enn ektefellen, kan kreves holdt utenfor delingen. Retten kan helt eller delvis falle bort hvis den fører til et åpenbart urimelig resultat.' },
      { q: 'Kan særeie gjelde bare ved skilsmisse?', a: 'Ja. Ektefeller kan avtale i ektepakt at særeie ikke skal gjelde ved oppgjør etter den ene ektefellens død. Avtalen om særeie kan også begrenses til den ene ektefellens formue eller til deler av formuen, og den kan gjøres tidsbegrenset eller betinget av at dere ikke får felles livsarvinger. Alt dette må stå i ektepakten.' },
    ],
    body: (H) => `
<h2>Uten ektepakt er likedeling utgangspunktet</h2>
<p>Etter ${H.src('ekteskapsloven', 'ekteskapsloven')} § 58 skal ektefellenes samlede formuer som utgangspunkt deles likt etter at det er gjort fradrag for gjeld. Etter § 42 kan ektefeller ved ektepakt avtale at det de eier eller senere erverver, skal være unntatt fra deling.</p>
${H.table(['Formue', 'Uten ektepakt', 'Med ektepakt om særeie'], [['Det dere tjener og kjøper i ekteskapet', 'deles likt', 'holdes utenfor hvis avtalt'], ['Det du hadde før ekteskapet', 'kan skjevdeles', 'holdes utenfor hvis avtalt'], ['Arv og gave fra andre', 'kan skjevdeles', 'holdes utenfor hvis avtalt']], 'Hva som deles ved skilsmisse', ['l', 'l', 'l'])}
<h2>Formkravene</h2>
<p>§ 54 krever at ektepakten inngås skriftlig. Ektefellene må samtidig, i nærvær av to vitner som begge har godtatt, og som er til stede sammen og vet at det er en ektepakt som skal inngås, underskrive ektepakten eller vedkjenne seg sin tidligere underskrift. Også vitnene skal underskrive mens ektefellene er til stede. Vitnene må være myndige og ved full sans og samling.</p>
<h2>Tinglysing</h2>
<p>§ 55 krever tinglysing i Ektepaktregisteret for at ektepakten skal få rettsvern mot ektefellenes kreditorer. Gebyret står hos ${H.src('ektepaktGebyr', 'Brønnøysundregistrene')}: ${geb(H)}. ${gebTil(H)} Det som skal deles, er etter § 60 formuen hver ektefelle hadde da begjæringen om separasjon eller skilsmisse kom inn, eller da samlivet ble brutt dersom det skjedde først; se ${H.a('no-skilsmisse', 'skilsmisse')}.</p>`,
  },
  en: {
    slug: 'marital-agreement', nav: 'Marital agreement', card: 'Compare a Norwegian division with and without separate property, and the fee.',
    title: 'Marital agreement in Norway 2026: separate property, fee',
    description: 'Marital agreement in Norway for 2026: compare a divorce split with and without separate property, the form the Marriage Act requires and the registration fee.',
    h1: 'Marital agreement in Norway (ektepakt): what does separate property change?',
    intro: 'Enter each spouse’s assets and how much is to be separate property. The calculator compares the division on divorce with and without a marital agreement in Norway.',
    exemple: (H) => ({ titre: `Couple with ${H.kr(a(H))} and ${H.kr(H.ex.spouseOwn)}`, texte: `<p>If one spouse owns ${H.kr(a(H))} and the other ${H.kr(H.ex.spouseOwn)}, each receives ${H.kr(uten(H).a)} without an agreement. If ${H.kr(H.ex.spouseOwn)} of the first spouse’s assets is separate property, that spouse keeps ${H.kr(med(H).a)} and the other receives ${H.kr(med(H).b)}.</p>` }),
    resume: (H) => `An ektepakt is the Norwegian marital agreement by which spouses decide that what they own or later acquire is separate property (særeie) and so exempt from division. Without one, the assets are community property (felleseie) and the starting point is equal division: the spouses’ combined assets are split equally after debts are deducted. The agreement must be in writing, and you must both sign at the same time while two witnesses you have both accepted are present together. It then binds the two of you without registration. To be protected against creditors it must be registered in the Marital Agreements Register (Ektepaktregisteret) in Brønnøysund, which costs ${geb(H)}. ${gebTil(H)} Even without an agreement, what you owned before the marriage, or later inherited or received as a gift from someone other than your spouse, can be claimed outside the division.`,
    faqs: (H) => [
      { q: 'What does it cost to register a marital agreement in Norway?', a: `Registering a marital agreement in the Marital Agreements Register costs ${geb(H)}. ${gebTil(H)} The Brønnøysund Register Centre adjusts its fees every year at the turn of the year. If the agreement transfers real property from one spouse to the other, it must also be registered as real property under the ordinary rules. Deleting registered documents is free.` },
      { q: 'Must a Norwegian marital agreement be registered to be valid?', a: 'No. An agreement that meets the formal requirements binds the spouses themselves and their heirs: it must be in writing and signed by both while two witnesses are present together. The witnesses must be of full age and of sound mind. Registration in the Marital Agreements Register is needed for the agreement to be protected against the spouses’ creditors.' },
      { q: 'What is the difference between særeie and skjevdeling?', a: 'Separate property (særeie) is agreed in a marital agreement and kept wholly outside the division. Unequal division (skjevdeling) follows from the Act with no agreement: the value of assets clearly traceable to what you owned when you married, or later inherited or received as a gift from someone other than your spouse, can be claimed outside the division. The right may lapse in whole or in part if it leads to a manifestly unreasonable result.' },
      { q: 'Can separate property apply on divorce only?', a: 'Yes. Spouses may agree that separate property does not apply on the settlement after one spouse’s death, so that the assets are then treated as community property. The agreement can also be limited to one spouse’s assets or to part of the assets, be time-limited or depend on your having no joint descendants. All of that must be stated in the agreement.' },
    ],
    body: (H) => `
<h2>Without a marital agreement in Norway, equal division is the starting point</h2>
<p>Under the ${H.src('ekteskapsloven', 'Marriage Act')} s. 58 the spouses’ combined assets are as a starting point divided equally after debts are deducted. Under s. 42 spouses may agree by marital agreement that what they own or later acquire is exempt from division.</p>
${H.table(['Assets', 'No agreement', 'Agreement on separate property'], [['Earned and bought during the marriage', 'split equally', 'kept out if agreed'], ['Owned before the marriage', 'may be kept out by law', 'kept out if agreed'], ['Inheritance and gifts from others', 'may be kept out by law', 'kept out if agreed']], 'What is divided on divorce', ['l', 'l', 'l'])}
<h2>Formal requirements</h2>
<p>S. 54 requires the agreement to be in writing. The spouses must, at the same time and in the presence of two witnesses whom both have accepted, who are present together and know that a marital agreement is being made, sign it or acknowledge their earlier signatures. The witnesses also sign while the spouses are present. The witnesses must be of full age and of sound mind.</p>
<h2>Registration</h2>
<p>S. 55 requires registration in the Marital Agreements Register for the agreement to be protected against the spouses’ creditors. The fee is published by the ${H.src('ektepaktGebyr', 'Brønnøysund Register Centre')}: ${geb(H)}. ${gebTil(H)} Under s. 60 what is divided is what each spouse owned when the application for separation or divorce was received, or when the spouses stopped living together if that came first; see ${H.a('no-skilsmisse', 'divorce')}.</p>`,
  },
});
