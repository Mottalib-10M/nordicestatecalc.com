import type { Locale } from './routes';
const en = {
  updatedOn: 'Updated on', editorialPolicy: 'Editorial policy', contactLabel: 'Contact', reviewedBy: 'Checked by',
  skipToContent: 'Skip to content', mainNav: 'Main navigation', breadcrumbLabel: 'Breadcrumb', breadcrumbHome: 'Home', menuOpen: 'Open menu',
  faqTitle: 'Frequently asked questions', relatedCalculators: 'Related pages and calculators', sourcesTitle: 'Sources', writtenBy: 'Written by',
  asOf: 'Figures for', lastUpdated: 'figures checked on',
  footerValidated: 'Sources: statutes on riksdagen.se, lovdata.no, retsinformation.dk and finlex.fi, and the tax and registration authorities, cited on every page',
  footerBrowser: 'No account · no email or phone number · instant result · free',
  footerDisclaimer: 'Independent site published by Radif Partners. Not a law firm and not an authority: we give no individual advice, sell no will or contract and take no commission. The results are estimates only and are not legal advice. The calculators apply the statutes and the published 2026 figures, and 2027 figures once adopted; only a court, the registration authority or the tax authority decides your case.',
  footerPopular: '', notFound: 'This page does not exist.', readMore: 'Read more',
  publishedBy: 'Site published by', independent: ', independent: not a law firm, no documents sold, no commission.', method: 'Method and sources',
  explained: 'Everything explained', countries: 'Countries',
};
type UI = typeof en;
const sv: UI = {
  updatedOn: 'Uppdaterad', editorialPolicy: 'Redaktionella principer', contactLabel: 'Kontakt', reviewedBy: 'Granskad av',
  skipToContent: 'Till innehållet', mainNav: 'Huvudmeny', breadcrumbLabel: 'Brödsmulor', breadcrumbHome: 'Start', menuOpen: 'Öppna menyn',
  faqTitle: 'Vanliga frågor', relatedCalculators: 'Relaterade sidor och räknare', sourcesTitle: 'Källor', writtenBy: 'Skriven av',
  asOf: 'Belopp för', lastUpdated: 'kontrollerade',
  footerValidated: 'Källor: lagtext på riksdagen.se, Skatteverket och domstol.se, angivna på varje sida',
  footerBrowser: 'Inget konto · ingen e-post eller telefon · svar direkt · gratis',
  footerDisclaimer: 'Oberoende webbplats som ges ut av Radif Partners. Ingen advokatbyrå och ingen myndighet: vi ger ingen personlig rådgivning, säljer inga testamenten eller avtal och tar ingen provision. Resultaten är en uppskattning och ersätter inte juridisk rådgivning. Räknarna följer lagen och de publicerade beloppen för 2026, och 2027 när de är beslutade; bindande är bara domstolens, Skatteverkets eller annan myndighets beslut.',
  footerPopular: '', notFound: 'Sidan finns inte.', readMore: 'Läs mer',
  publishedBy: 'Utgiven av', independent: ', oberoende: ingen advokatbyrå, inga dokument till salu, ingen provision.', method: 'Metod och källor',
  explained: 'Allt förklarat', countries: 'Länder',
};
const nb: UI = {
  updatedOn: 'Oppdatert', editorialPolicy: 'Redaksjonelle prinsipper', contactLabel: 'Kontakt', reviewedBy: 'Kontrollert av',
  skipToContent: 'Til innholdet', mainNav: 'Hovedmeny', breadcrumbLabel: 'Brødsmulesti', breadcrumbHome: 'Start', menuOpen: 'Åpne menyen',
  faqTitle: 'Vanlige spørsmål', relatedCalculators: 'Relaterte sider og kalkulatorer', sourcesTitle: 'Kilder', writtenBy: 'Skrevet av',
  asOf: 'Satser for', lastUpdated: 'kontrollert',
  footerValidated: 'Kilder: lovtekst på lovdata.no, NAV, Statsforvalteren og domstol.no, oppgitt på hver side',
  footerBrowser: 'Ingen konto · ingen e-post eller telefon · svar med en gang · gratis',
  footerDisclaimer: 'Uavhengig nettsted utgitt av Radif Partners. Ikke advokatfirma og ikke myndighet: vi gir ingen personlig rådgivning, selger ingen testamenter eller avtaler og tar ingen provisjon. Resultatene er et anslag og erstatter ikke juridisk rådgivning. Kalkulatorene følger loven og de publiserte satsene for 2026, og for 2027 når de er vedtatt; bindende er bare avgjørelsen fra retten, statsforvalteren eller Skatteetaten.',
  footerPopular: '', notFound: 'Siden finnes ikke.', readMore: 'Les mer',
  publishedBy: 'Utgitt av', independent: ', uavhengig: ikke advokatfirma, ingen dokumenter til salgs, ingen provisjon.', method: 'Metode og kilder',
  explained: 'Alt forklart', countries: 'Land',
};
const da: UI = {
  updatedOn: 'Opdateret', editorialPolicy: 'Redaktionelle principper', contactLabel: 'Kontakt', reviewedBy: 'Kontrolleret af',
  skipToContent: 'Til indholdet', mainNav: 'Hovedmenu', breadcrumbLabel: 'Brødkrummesti', breadcrumbHome: 'Forside', menuOpen: 'Åbn menuen',
  faqTitle: 'Ofte stillede spørgsmål', relatedCalculators: 'Relaterede sider og beregnere', sourcesTitle: 'Kilder', writtenBy: 'Skrevet af',
  asOf: 'Satser for', lastUpdated: 'kontrolleret',
  footerValidated: 'Kilder: lovtekst på retsinformation.dk, Skattestyrelsen, Familieretshuset og borger.dk, angivet på hver side',
  footerBrowser: 'Ingen konto · ingen e-mail eller telefon · svar med det samme · gratis',
  footerDisclaimer: 'Uafhængigt websted udgivet af Radif Partners. Ikke advokatfirma og ikke myndighed: vi giver ingen personlig rådgivning, sælger ingen testamenter eller aftaler og tager ingen provision. Resultaterne er vejledende og erstatter ikke juridisk rådgivning. Beregnerne følger loven og de offentliggjorte satser for 2026, og for 2027 når de er fastsat; bindende er kun afgørelsen fra skifteretten, Familieretshuset eller Skattestyrelsen.',
  footerPopular: '', notFound: 'Siden findes ikke.', readMore: 'Læs mere',
  publishedBy: 'Udgivet af', independent: ', uafhængigt: ikke advokatfirma, ingen dokumenter til salg, ingen provision.', method: 'Metode og kilder',
  explained: 'Alt forklaret', countries: 'Lande',
};
const fi: UI = {
  updatedOn: 'Päivitetty', editorialPolicy: 'Toimitusperiaatteet', contactLabel: 'Yhteystiedot', reviewedBy: 'Tarkistanut',
  skipToContent: 'Siirry sisältöön', mainNav: 'Päävalikko', breadcrumbLabel: 'Murupolku', breadcrumbHome: 'Etusivu', menuOpen: 'Avaa valikko',
  faqTitle: 'Usein kysyttyä', relatedCalculators: 'Aiheeseen liittyvät sivut ja laskurit', sourcesTitle: 'Lähteet', writtenBy: 'Kirjoittanut',
  asOf: 'Luvut vuodelle', lastUpdated: 'tarkistettu',
  footerValidated: 'Lähteet: lait Finlexissä, Digi- ja väestötietovirasto ja Verohallinto, mainittu jokaisella sivulla',
  footerBrowser: 'Ei tiliä · ei sähköpostia eikä puhelinnumeroa · tulos heti · maksuton',
  footerDisclaimer: 'Riippumaton sivusto, jonka julkaisee Radif Partners. Emme ole asianajotoimisto emmekä viranomainen: emme anna henkilökohtaista neuvontaa, emme myy testamentteja tai sopimuksia emmekä ota välityspalkkioita. Tulokset ovat arvioita eivätkä korvaa oikeudellista neuvontaa. Laskurit noudattavat lakia ja vuoden 2026 julkaistuja lukuja sekä vuoden 2027 lukuja, kun ne on vahvistettu; sitova on vain tuomioistuimen, Digi- ja väestötietoviraston tai Verohallinnon päätös.',
  footerPopular: '', notFound: 'Sivua ei ole.', readMore: 'Lue lisää',
  publishedBy: 'Julkaisija', independent: ', riippumaton: ei asianajotoimisto, ei asiakirjamyyntiä, ei välityspalkkioita.', method: 'Laskentatapa ja lähteet',
  explained: 'Kaikki selitettynä', countries: 'Maat',
};
const ALL: Record<Locale, UI> = { en, sv, nb, da, fi };
export function t(lang: Locale): UI { return ALL[lang] ?? en; }
