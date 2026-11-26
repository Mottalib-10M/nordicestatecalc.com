import { defineHome, type Helpers } from '../../lib/guide-types';
const r = (H: Helpers) => H.M.perinto({ jaamisto: H.ex.estate, puoliso: true, lapset: H.ex.children });
const pk = (H: Helpers) => H.M.perunkirjoitus(H.today);
const V = (H: Helpers) => H.P.perintovero;
const A = (H: Helpers) => H.P.avioero;
export default defineHome({
  pays: 'fi', mini: 'fi-start',
  sources: ['perintokaari', 'avioliittolaki', 'perintoverolaki', 'perintoverotaulukko', 'avioehtoDvv', 'karajaoikeusMaksut'],
  texte: {
    title: 'Perintö, perukirja, ositus ja avioero 2026: laskurit ja lait',
    description: 'Perintö, testamentti, perukirja, kuolinpesä, avioehto, ositus ja avioero 2026: laske perintöosuudet, lakiosa, perintövero ja määräajat lain mukaan. Maksuton.',
    h1: 'Perintö ja avioero: mikä koskee sinua?',
    intro: 'Valitse, mitä on tapahtunut. Saat tilanteeseesi sopivan säännön, määräajan tai summan ja linkin laskuriin, joka laskee juuri sinun tapauksesi.',
    resume: (H) => `Tämä sivusto laskee niiden sääntöjen mukaan, jotka määräävät, mitä rahoille ja omaisuudelle tapahtuu, kun joku kuolee tai pari eroaa. Perintökaaren mukaan lapset perivät yhtä suurin osuuksin, ja puoliso perii vain, jos lapsia ei ole. Jos vainajalta jää ${H.kr(H.ex.estate)} ja ${H.num(H.ex.children)} lasta, kumpikin lapsi perii ${H.kr(r(H).perLapsi)}, ja lapsen lakiosa testamenttia vastaan on ${H.kr(r(H).lakiosa)}. Leski saa pitää yhteisen kodin hallinnassaan ja saa osituksessa puolet avio-oikeuden alaisesta omaisuudesta. Perunkirjoitus on pidettävä ${H.num(H.P.perinto.perunkirjoitusKk)} kuukauden kuluessa kuolemasta: tänään sattuneen kuoleman jälkeen viimeistään ${H.date(pk(H).viimeistaan)}. Perintöveroa maksetaan osuudesta, joka on vähintään ${H.kr(V(H).kynnys)}. Avioerossa harkinta-aika on ${H.num(A(H).harkintaKk)} kuukautta, ja käräjäoikeus perii hakemuksesta ${H.kr(A(H).hakemusmaksu)}. Avioehdon rekisteröinti maksaa ${H.kr(H.M.avioehtoMaksu(H.today))}. Jokainen luku on luettu laista tai viranomaisen sivulta.`,
    faqs: (H) => [
      { q: 'Mitä on tehtävä ensin, kun läheinen kuolee?', a: `Perunkirjoitus. Se on toimitettava ${H.num(H.P.perinto.perunkirjoitusKk)} kuukauden kuluessa kuolemasta, ja perukirja on annettava Verohallinnolle ${H.num(H.P.perinto.verolleKk)} kuukauden kuluessa perunkirjoituksesta. Siihen asti kuolinpesän osakkaat hoitavat pesää yhdessä. Älä jaa tai myy pesän omaisuutta ennen perunkirjoitusta, ja maksa vainajan laskut pesän varoista.` },
      { q: 'Perivätkö lapset vai puoliso?', a: 'Lapset. Jos vainajalla on rintaperillisiä, he perivät koko jäämistön tasaosuuksin. Aviopuoliso perii vain, jos lapsia ei ole. Leski ei silti jää tyhjän päälle: hän saa osituksessa puolet puolisoiden avio-oikeuden alaisesta omaisuudesta ja saa jäädä asumaan yhteiseen kotiin. Avopuoliso ei peri ilman testamenttia.' },
      { q: 'Mitkä summat muuttuvat vuosittain?', a: `Viranomaismaksut ja joskus veroasteikko. Perintöveron alaraja nousi vuoden 2026 alussa ja on nyt ${H.kr(V(H).kynnys)}. Avioehdon rekisteröintimaksu on ${H.kr(H.M.avioehtoMaksu(H.today))} vuonna 2026, ja käräjäoikeuden maksut vahvistetaan asetuksella. Perintöosuudet, lakiosa ja määräajat ovat laissa, eivätkä ne muutu vuosittain.` },
      { q: 'Paljonko viranomaiset perivät?', a: `Avioeroasiasta käräjäoikeus perii ${H.kr(A(H).hakemusmaksu)} ja jatkokäsittelystä harkinta-ajan jälkeen ${H.kr(A(H).jatkokasittely)}. Avioehdon rekisteröinti maksaa ${H.kr(H.M.avioehtoMaksu(H.today))} ja edunvalvontavaltuutuksen vahvistaminen ${H.kr(H.P.valtuutus.vahvistus)}. Testamentin voi tehdä ilman viranomaismaksua, kunhan muotovaatimukset täyttyvät.` },
      { q: 'Voinko luottaa laskureiden tuloksiin?', a: 'Laskurit soveltavat lain pääsääntöjä antamiisi tietoihin, ja jokaisella sivulla kerrotaan pykälä ja linkki lakitekstiin Finlexissä. Testamentti, avioehto, aiemmat lahjat tai osituksen sovittelu voivat muuttaa lopputulosta, ja laskuri kertoo siitä, kun sillä on merkitystä. Riidan ratkaisee tuomioistuin, ja perintöveron määrää Verohallinto.' },
    ],
    body: (H) => `
<h2>Kun joku kuolee</h2>
<p>${H.src('perintokaari', 'Perintökaari')} säätelee koko matkan kuolemasta perinnönjakoon. Ensin pidetään perunkirjoitus ja laaditaan ${H.a('fi-perukirja', 'perukirja')}, sitten osakkaat hoitavat ${H.a('fi-kuolinpesa', 'kuolinpesää')} yhdessä, usein ${H.a('fi-valtakirja-kuolinpesa', 'valtakirjan')} avulla, ja lopuksi perintö jaetaan.</p>
${H.table(['Vaihe', 'Määräaika'], [['Perunkirjoitus', `${H.num(H.P.perinto.perunkirjoitusKk)} kuukautta kuolemasta`], ['Perukirja Verohallinnolle', `${H.num(H.P.perinto.verolleKk)} kuukausi perunkirjoituksesta`], ['Lakiosavaatimus', `${H.num(H.P.perinto.lakiosaVaatimusKk)} kuukautta testamentin tiedoksiannosta`], ['Testamentin moite', `${H.num(H.P.perinto.moiteKk)} kuukautta tiedoksiannosta`]], 'Määräajat kuoleman jälkeen', ['l', 'l'])}
<h2>Perintö, testamentti ja vero</h2>
<p>Sivulla ${H.a('fi-perinto', 'perintö')} lasketaan, kuka perii ja paljonko perintöveroa osuudesta menee. ${H.a('fi-testamentti', 'Testamentilla')} voit määrätä siitä osasta, joka ei ole lasten lakiosaa. Veron määrä perustuu ${H.src('perintoverolaki', 'perintö- ja lahjaverolakiin')} ja ${H.src('perintoverotaulukko', 'Verohallinnon taulukkoon')}.</p>
${H.table(['Perintöosuus', 'Vero alarajalla', 'Prosentti ylimenevästä'], V(H).luokka1.map((x: { alaraja: number; vakio: number; pros: number }) => [`${H.kr(x.alaraja)} alkaen`, H.kr(x.vakio), H.pct(x.pros, 0)]), 'Perintövero I veroluokassa vuodesta 2026', ['l', 'r', 'r'])}
<h2>Avioliitto ja ero</h2>
<p>${H.src('avioliittolaki', 'Avioliittolain')} mukaan kummallakin puolisolla on avio-oikeus toisen omaisuuteen. ${H.a('fi-avioehto', 'Avioehdolla')} siitä voidaan poiketa; rekisteröinnin hoitaa ${H.src('avioehtoDvv', 'Digi- ja väestötietovirasto')}. ${H.a('fi-ositus', 'Osituksessa')} omaisuuden säästö jaetaan puoliksi. ${H.a('fi-avioero', 'Avioero')} on kaksivaiheinen, ja maksut on ilmoitettu ${H.src('karajaoikeusMaksut', 'tuomioistuinlaitoksen sivulla')}.</p>
<h2>Näin käytät laskureita</h2>
<p>Jokainen laskuri alkaa samalla esimerkillä: naimisissa oleva vanhempi kuolee, ja häneltä jää puoliso, kaksi lasta ja kuolinpesä. Näin näet säännön ennen kuin syötät omat tietosi. Kaikki lasketaan selaimessasi, eikä mitään lähetetä tai tallenneta meille. Jokaisella sivulla kerrotaan, mitä pykälää sovelletaan, ja linkitetään lakitekstiin, jotta voit tarkistaa säännön itse. Seuraavan vuoden luvut lisätään vasta, kun ne on vahvistettu laissa, asetuksessa tai viranomaisen sivulla. Jos omaisuutta tai perillisiä on useassa maassa, selvitä ensin, minkä maan lakia sovelletaan.</p>`,
  },
});
