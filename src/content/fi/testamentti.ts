import { defineGuide, type Helpers } from '../../lib/guide-types';
const r = (H: Helpers) => H.M.perinto({ jaamisto: H.ex.estate, puoliso: false, lapset: H.ex.children });
const P = (H: Helpers) => H.P.perinto;
export default defineGuide({
  id: 'fi-testamentti', pays: 'fi', rubrique: 'arv', order: 21, mini: 'fi-testamentti',
  related: ['fi-perinto', 'fi-avioehto', 'fi-kuolinpesa'], sources: ['perintokaari'],
  local: {
    slug: 'testamentti', nav: 'Testamentti ja lakiosa', card: 'Lasten lakiosa ja se osa, jonka voit testamentata vapaasti.',
    title: 'Testamentti 2026: lakiosa ja keskinäinen testamentti',
    description: 'Testamentti 2026: laske lasten lakiosa ja se osa jäämistöstä, jonka voit testamentata vapaasti, myös keskinäisellä testamentilla. Muotovaatimukset ja määräajat.',
    h1: 'Testamentti: mistä voit määrätä itse?',
    intro: 'Anna jäämistösi arvo ja lasten lukumäärä. Laskuri näyttää jokaisen lapsen lakiosan ja sen osan, jonka voit testamentata kenelle haluat.',
    resume: (H) => `Testamentilla päätät itse, kuka sinut perii, yhdellä rajoituksella: rintaperillisellä on aina oikeus lakiosaan. Lakiosa on puolet siitä perintöosasta, jonka lapsi saisi lakimääräisen perimysjärjestyksen mukaan. Jos jäämistösi on ${H.kr(H.ex.estate)} ja sinulla on ${H.num(H.ex.children)} lasta, kummankin lapsen lakiosa on ${H.kr(r(H).lakiosa)} ja voit määrätä vapaasti ${H.kr(r(H).vapaa)}. Jos lapsia ei ole, lakiosaa ei ole lainkaan. Lakiosa ei toteudu itsestään: lapsen on ilmoitettava lakiosavaatimuksensa testamentin saajalle ${H.num(P(H).lakiosaVaatimusKk)} kuukauden kuluessa siitä, kun testamentti on annettu hänelle tiedoksi. Testamentti on tehtävä kirjallisesti, ja sinun on allekirjoitettava se tai tunnustettava allekirjoituksesi, kun ${H.num(P(H).todistajat)} todistajaa on yhtaikaa läsnä. Todistajien on tiedettävä, että asiakirja on testamentti, mutta sisältöä heidän ei tarvitse tuntea. Puolisot voivat tehdä keskinäisen testamentin, jolla kumpikin määrää omaisuutensa toiselle; lasten oikeus vaatia lakiosaansa säilyy silloinkin ensimmäisen kuoleman jälkeen.`,
    faqs: (H) => [
      { q: 'Kuinka suuri on lakiosa?', a: 'Puolet siitä, mitä rintaperillinen perisi ilman testamenttia. Jos lapsia on kaksi, kummankin lakimääräinen perintöosa on puolet jäämistöstä ja lakiosa neljäsosa. Lakiosat ovat siis yhteensä aina puolet jäämistöstä, ja toisesta puolesta voit määrätä vapaasti. Lakiosaa laskettaessa otetaan huomioon myös eräät elinaikana annetut lahjat.' },
      { q: 'Miten lapsi vaatii lakiosaansa?', a: `Lapsen on ilmoitettava lakiosavaatimuksensa testamentin saajalle haastemiehen välityksellä tai muuten todistettavasti ${H.num(P(H).lakiosaVaatimusKk)} kuukauden kuluessa siitä, kun testamentti on annettu hänelle tiedoksi. Aika alkaa tiedoksiannosta, ei kuolemasta. Jos vaatimusta ei tehdä ajoissa, testamentti jää voimaan kokonaan, ja lapsi menettää oikeutensa lakiosaan tämän testamentin osalta.` },
      { q: 'Mikä on keskinäinen testamentti?', a: 'Puolisoiden tai avopuolisoiden yhdessä tekemä testamentti, jolla kumpikin määrää omaisuutensa toiselle. Sillä turvataan lesken asema, koska ilman sitä lapset perivät. Lapset voivat silti vaatia lakiosansa ensiksi kuolleen jälkeen. Testamentissa kannattaa sanoa selvästi, saako leski omaisuuden täydellä omistusoikeudella vai pelkän käyttöoikeuden.' },
      { q: 'Ketkä voivat olla testamentin todistajia?', a: 'Kaksi henkilöä, jotka ovat yhtaikaa läsnä, kun allekirjoitat testamentin tai tunnustat allekirjoituksesi. He todistavat testamentin nimikirjoituksillaan ja tietävät, että asiakirja on testamentti. Valitse esteettömät todistajat: puoliso, lähisukulaiset ja se, joka itse saa jotain testamentilla, eivät sovi todistajiksi. Todistajien on hyvä merkitä myös ammattinsa ja asuinpaikkansa sekä todistamisen aika ja paikka.' },
    ],
    body: (H) => `
<h2>Lakiosa on puolet perintöosasta</h2>
<p>${H.src('perintokaari', 'Perintökaaren')} 7 luvun 1 §:n mukaan rintaperillisellä sekä ottolapsella ja tämän jälkeläisellä on lakiosa perittävän jälkeen. Lakiosa on puolet perilliselle lakimääräisen perimisjärjestyksen mukaan tulevan perintöosan arvosta. Testamentti on perillistä kohtaan tehoton siltä osin kuin se estää häntä saamasta lakiosaansa.</p>
${H.table(['Lapsia', 'Lakiosa lasta kohden', 'Vapaa osa'], [['1', 'puolet', 'puolet'], ['2', 'neljäsosa', 'puolet'], ['3', 'kuudesosa', 'puolet'], ['Ei lapsia', '—', 'kaikki']], 'Lakiosa osuutena jäämistöstä', ['l', 'l', 'l'])}
<h2>Vaatimus kuudessa kuukaudessa</h2>
<p>Luvun 7 pykälän 5 mukaan perillisen on vedottava testamentin tehottomuuteen ilmoittamalla lakiosaa koskeva vaatimuksensa testamentin saajalle kuuden kuukauden kuluessa siitä, kun testamentti on annettu hänelle tiedoksi. Testamentin pätevyyden riitauttamiseen on 14 luvun 5 §:n mukaan sama kuuden kuukauden aika.</p>
<h2>Muoto</h2>
<p>Luvun 10 pykälän 1 mukaan testamentti on tehtävä kirjallisesti kahden todistajan ollessa yhtaikaa läsnä, ja heidän on todistettava testamentti nimikirjoituksillaan. Mitä kukin perii ilman testamenttia, näet sivulta ${H.a('fi-perinto', 'perintö')}. Puolisoiden omaisuuden jakoon vaikuttaa lisäksi ${H.a('fi-avioehto', 'avioehto')}.</p>
<h2>Ennen kuin allekirjoitat</h2>
<p>Mieti, kenen asemaa haluat turvata. Lesken asemaa parantaa testamentti, jolla hän saa omaisuuden omakseen tai käyttöoikeuden siihen; lapset voivat silti vaatia lakiosansa. Kirjoita testamenttiin selvästi, kuka saa mitä ja mitä tapahtuu, jos saaja kuolee ennen sinua. Säilytä alkuperäinen testamentti paikassa, josta se löytyy, ja kerro siitä luotettavalle henkilölle. Uusi testamentti kumoaa aiemman vain siltä osin kuin ne ovat ristiriidassa, joten mainitse, jos aiempi testamentti perutaan kokonaan. Avopuolisoiden kannattaa muistaa, että ilman testamenttia avopuoliso ei peri mitään ja että hänen perintöveronsa voi olla korkeampi kuin aviopuolison. Testamentin saajan on annettava testamentti tiedoksi perillisille, ja vasta tiedoksiannosta alkavat kuuden kuukauden määräajat kulua.</p>`,
  },
  en: {
    slug: 'will-forced-share', nav: 'Wills and the reserved share', card: 'The children’s reserved share and what you may leave freely in Finland.',
    title: 'Wills in Finland 2026: the reserved share (lakiosa) and you',
    description: 'Wills in Finland for 2026: work out each child’s reserved share (lakiosa) and the part of your estate you may leave freely, with the form and six-month limit.',
    h1: 'A will in Finland: how much can you decide?',
    intro: 'Enter the value of your estate and the number of children. The calculator shows each child’s reserved share and the part you may leave to anyone you like.',
    resume: (H) => `A will lets you decide who inherits from you in Finland, within one limit: a descendant is always entitled to the reserved share (lakiosa). It is half of what the child would have inherited under the statutory order. If your estate is ${H.kr(H.ex.estate)} and you have ${H.num(H.ex.children)} children, each child’s reserved share is ${H.kr(r(H).lakiosa)} and you may dispose freely of ${H.kr(r(H).vapaa)}. With no children there is no reserved share at all. It is not paid automatically: the child must notify the beneficiary of the claim within ${H.num(P(H).lakiosaVaatimusKk)} months of being served with the will. A will must be made in writing, and you must sign it or acknowledge your signature while ${H.num(P(H).todistajat)} witnesses are present at the same time. They must know that the document is a will, but need not know its contents. Spouses can make a mutual will (keskinäinen testamentti) in which each leaves their property to the other; the children’s right to the reserved share remains even then.`,
    faqs: (H) => [
      { q: 'How large is the reserved share in Finland?', a: 'Half of what a descendant would inherit with no will. With two children, each one’s statutory share is half the estate and the reserved share a quarter. The reserved shares therefore always add up to half the estate, and you may dispose of the other half freely. Certain lifetime gifts are also taken into account when it is calculated.' },
      { q: 'How does a child claim the reserved share in Finland?', a: `The child must notify the beneficiary of the claim, through a process server or otherwise in a provable way, within ${H.num(P(H).lakiosaVaatimusKk)} months of being served with the will. Time runs from service, not from the death. If the claim is not made in time, the will stands in full and the child loses the right to the reserved share as far as that will is concerned.` },
      { q: 'What is a mutual will in Finland?', a: 'A will made together by spouses or unmarried partners in which each leaves their property to the other. It protects the survivor, because without it the children inherit. The children can still claim their reserved share after the first death. The will should say whether the survivor takes full ownership or only a right of use.' },
      { q: 'Who can witness a will in Finland?', a: 'Two people who are present together when you sign the will or acknowledge your signature. They attest it with their signatures and know that the document is a will. Choose disinterested witnesses: a spouse, close relatives and anyone who receives something under the will are not suitable.' },
    ],
    body: (H) => `
<h2>The reserved share is half the statutory share</h2>
<p>Under the ${H.src('perintokaari', 'Code of Inheritance')} ch. 7 s. 1 a descendant, an adopted child and that child’s descendant have a reserved share. It is half the value of the share the heir would take under the statutory order. A will is ineffective against an heir to the extent that it prevents them from receiving it.</p>
${H.table(['Children', 'Reserved share each', 'Free part'], [['1', 'half', 'half'], ['2', 'a quarter', 'half'], ['3', 'a sixth', 'half'], ['None', '—', 'everything']], 'The reserved share as a fraction of the estate', ['l', 'l', 'l'])}
<h2>A claim within six months</h2>
<p>Under ch. 7 s. 5 the heir must rely on the will’s ineffectiveness by notifying the beneficiary of the claim within six months of being served with the will. Under ch. 14 s. 5 the same six months apply to challenging the validity of a will.</p>
<h2>Form</h2>
<p>Under ch. 10 s. 1 a will must be made in writing with two witnesses present at the same time, who attest it with their signatures. See ${H.a('fi-perinto', 'who inherits what')} for the position with no will. A ${H.a('fi-avioehto', 'prenuptial agreement')} also affects how spouses’ property is divided.</p>`,
  },
});
