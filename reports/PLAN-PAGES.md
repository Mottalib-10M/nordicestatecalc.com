# Plan de pages et paramètres — Succession, procuration, divorce SE NO DK FI (site n° 28) — 2026-11-26

> **Mise à jour du 2026-11-26 (fin de construction)** : les 33 pages sont construites. Tous les paramètres marqués « À LIRE » ou « EXTRAIT » ci-dessous ont été lus sur la source officielle ou retirés de l'affichage : l'état exact, les écarts avec ce plan et la liste de ce qui n'est pas affiché sont dans `RAPPORT-CONSTRUCTION.md` ; les valeurs et les URL sont dans `src/data/pays-*.json`.


Liste fermée (§2.0.2, §3, §9.3). Un seul site, langues `sv`, `nb`, `da`, `fi` + `en` (modèle rentindexer.com : une page de contenu
existe dans **la langue de son pays + l'anglais** seulement ; x-default = anglais). Une page = une question et un outil qu'aucune autre
page de la même langue ne porte ; les requêtes de même question sont fusionnées sur une page (colonne « Requêtes »). Chiffres : jamais
dans le texte, toujours `params-2026.json` (barèmes datés `from`, 2027 dès publication) + moteur testé. Montants dans la monnaie du pays.

## Compte de pages (≤ 100)

| Bloc | sv | nb | da | fi | en | Total |
|---|---|---|---|---|---|---|
| Accueil (hub du pays ; en : choix du pays + comparaison 4 pays) | 1 | 1 | 1 | 1 | 1 | 5 |
| Pages de contenu (une par question) | 10 | 7 | 8 | 8 | 33 | 66 |
| Service : à propos (+ rédaction, contact en ancres), méthode, mentions légales, confidentialité, cookies | 5 | 5 | 5 | 5 | 5 | 25 |
| Widget (en), `/embed/` (1 outil), racine de redirection | — | — | — | — | — | 3 |
| **Total** | | | | | | **99 / 100** |

Pas de page FAQ séparée. Aucune réserve : toute page de plus impose d'en retirer une.

Personnage d'exemple (§9.3) : **un seul pour le site** (règle de la trame) : « un parent meurt marié, deux enfants communs, patrimoine
net de 2 000 000 kr (SE, NO, DK) / 200 000 € (FI) ». La monnaie suit le pays de la page.

## Les pages (slug local ; EN = `/en/<pays>/<slug anglais>/`)

| # | Pays | Slug | Requêtes (volume) | La question | L'outil | Règles |
|---|---|---|---|---|---|---|
| 0 | SE | `/sv/` | — | Que dois-je faire et qui hérite ? | Arvsordning : patrimoine, conjoint, enfants (communs / särkull), testament → part de chacun | lignes 1-10 |
| 1 | SE | `bouppteckning` | bouppteckning (31,6 k), dödsboanmälan (3,2 k) | Quel acte et pour quand ? | Date du décès, actifs ≤ frais d'obsèques ?, immeuble ? → dödsboanmälan ou bouppteckning, date limite de förrättning (3 mois) et de dépôt (1 mois après) | ÄB 20:1, 20:2, 20:8, 20:8 a |
| 2 | SE | `dodsbo` | dödsbo | Qui sont les dödsbodelägare et qui doit signer ? | Conjoint, sambo, enfants, testament universel → liste des délägare, signatures requises, ce que le sambo peut demander | ÄB 18:1, 20:2 ; sambolagen 8, 18 |
| 3 | SE | `arvskifte` | arvskifte | Combien reçoit chacun ? | Patrimoine après bodelning, conjoint, enfants communs / särkullbarn → part de chacun, efterarv, garantie de 4 prisbasbelopp | ÄB 2:1-2, 3:1-2, 23:1, 23:5 |
| 4 | SE | `testamente` | testamente | Que puis-je léguer librement ? | Patrimoine, enfants → laglott (1/2 de l'arvslott), quotité libre ; délai de 6 mois pour réclamer | ÄB 7:1, 7:3, 10:1, 14:5 |
| 5 | SE | `skilsmassa` | skilsmässa | Quand le divorce sera-t-il prononcé ? | Date de la demande, enfant < 16 ans, accord → betänketid, fenêtre de fullföljd (6 mois – 1 an), frais | ÄktB 5:1-4 ; avgift tingsrätt |
| 6 | SE | `bodelning` | bodelning | Combien chacun garde-t-il au partage ? | Giftorättsgods, dettes, enskild egendom des deux → part de chacun, soulte | ÄktB 7:1-2, 10, 11:1-3, 12:1 |
| 7 | SE | `aktenskapsforord` | äktenskapsförord | Que change un förord pour nous ? | Biens de chacun, ce qui serait enskild → partage avec et sans förord ; frais de registrering | ÄktB 7:2-3, 16 kap. ; Skatteverket 275 kr |
| 8 | SE | `samboavtal` | samboavtal | Qu'est-ce qui se partage entre sambos ? | Logement commun, bohag, autres biens → samboegendom partagée sans avtal / avec ; minimum de 2 prisbasbelopp au décès | Sambolagen 3, 4, 8, 9, 18 |
| 9 | SE | `arvsskatt` | arvsskatt | Paie-t-on un impôt quand on hérite, ou quand on revend ? | Prix de vente, prix d'acquisition du défunt, travaux → 0 kr d'arvsskatt ; impôt sur la plus-value (22/30 × 30 %) | Lag 2004:1341 ; IL 44:21, 45:33, 65:7 |
| 10 | SE | `gavobrev` | gåvobrev | Ma donation d'immeuble est-elle une donation ou une vente ? | Vederlag, taxeringsvärde → qualification (huvudsaklighet), stämpelskatt, expeditionsavgift | Lag 1984:404 ; JB 20 kap. |
| 11 | NO | `/nb/` | — | Hvem arver hva ? | Hub : arv, pliktdel, uskifte | lignes 12-17 |
| 12 | NO | `arv` | arv, arveloven | Combien reçoit chacun ? | Formue, ektefelle/samboer, livsarvinger → 1/4 (minimum 4 G), 1/2 (minimum 6 G), samboer 4 G | Arveloven §§ 4-9, 12 ; G |
| 13 | NO | `testament` | testament, pliktdelsarven | Que puis-je léguer librement ? | Formue, enfants → pliktdel 2/3 plafonnée à 15 G par enfant, quotité libre | Arveloven §§ 42, 50, 13 |
| 14 | NO | `fremtidsfullmakt` | fremtidsfullmakt (31,6 k) | Ma fullmakt est-elle valable, et que faire pour l'activer ? | Check de forme (écrit, 2 témoins, pas le fullmektig) → valable ?, étapes de stadfesting | Vergemålsloven §§ 78-84 |
| 15 | NO | `ektepakt` | ektepakt | Que change le særeie au partage ? | Formues, dettes → likedeling avec / sans særeie ; tinglysing | Ekteskapsloven §§ 42, 54, 55, 58 |
| 16 | NO | `arveavgift` | arveavgift | Paie-t-on un impôt sur l'héritage ou à la revente ? | Prix, inngangsverdi → 0 kr d'arveavgift (supprimée en 2014) ; gevinst × 22 % | Skatteloven § 9-7 ; abrogation 2014 |
| 17 | NO | `skilsmisse` | skilsmisse | Quand puis-je divorcer ? | Date de séparation, enfants < 16 → date de skilsmisse (1 an / 2 ans), mekling | Ekteskapsloven §§ 20-22, 26 |
| 18 | NO | `uskiftet-bo` | uskiftet bo | Puis-je garder l'uskifte, jusqu'à quand ? | Date du décès, særkullsbarn, accord → droit, délai de 60 jours | Arveloven §§ 14, 15, 19 |
| 19 | DK | `/da/` | — | Hvem arver ? | Hub | lignes 20-27 |
| 20 | DK | `fremtidsfuldmagt` | fremtidsfuldmagt (31,6 k), fremtidsfuldmagt pris | Que coûte une fremtidsfuldmagt et comment l'activer ? | Frais publics (tinglysning + notar) vs prix d'un avocat ; étapes | Lov om fremtidsfuldmagter ; retsafgift **à lire** |
| 21 | DK | `doedsbo` | dødsbo | Quelle forme de skifte et combien coûte-t-elle ? | Actif net, conjoint, testament → boudlæg / ægtefælleudlæg / privat skifte ; retsafgift | Dødsboskifteloven ; retsafgiftsloven **à lire** |
| 22 | DK | `testamente` | testamente | Que puis-je léguer librement ? | Formue, enfants, conjoint → tvangsarv 1/4, plafond indexé, quotité libre | Arveloven §§ 5, 6, 10, 63 **à lire** |
| 23 | DK | `aegtepagt` | ægtepagt | Quel særeje et combien coûte la tinglysning ? | Formues → ligedeling avec / sans særeje ; tinglysningsafgift | Ægtefælleloven **à lire** |
| 24 | DK | `arv` | arv, arveloven | Combien reçoit chacun ? | Conjoint 1/2 avec livsarvinger ; samlever = 0 sans testament | Arveloven §§ 1-3, 9 **à lire** |
| 25 | DK | `skilsmisse` | skilsmisse | Quand et pour combien ? | Accord, séparation → date (refleksionsperiode), gebyr Familieretshuset | Ægteskabsloven **à lire** |
| 26 | DK | `arveafgift` | arveafgift, arveafgift børn | Combien d'impôt sur l'héritage ? | Arv, lien → boafgift 15 % au-delà du bundfradrag, tillægsboafgift 25 % | Boafgiftsloven **à lire** (bundfradrag 2026, 2027) |
| 27 | DK | `uskiftet-bo` | uskiftet bo | Puis-je rester en uskiftet bo ? | Særbørn, accord, remariage → droit et conséquences | Arveloven **à lire** |
| 28 | FI | `/fi/` | — | Kuka perii ? | Hub | lignes 29-36 |
| 29 | FI | `perinto` | perintö (31,6 k) | Combien reçoit chacun ? | Varallisuus, puoliso, lapset → perintöosuudet, lakiosa, puolison asumisoikeus | Perintökaari 2:1-3, 3:1, 3:1 a, 7:1 **à lire sur Finlex** |
| 30 | FI | `perukirja` | perukirja, perunkirjoitus hinta | Pour quand et qui convoquer ? | Kuolinpäivä → perunkirjoitus (3 kk), dépôt à Vero (1 kk) ; coût public 0 € ; coût d'un tiers non statutaire | PK 20:1, 20:9 **à lire** |
| 31 | FI | `kuolinpesa` | kuolinpesä | Qui sont les osakkaat et qui décide ? | Puoliso, perilliset, testamentinsaajat → osakkaat, unanimité, pesänselvittäjä | PK 18:1-2, 19 luku **à lire** |
| 32 | FI | `valtakirja-kuolinpesa` | valtakirja kuolinpesän asioiden hoitoon | Rédiger la procuration des osakkaat | Générateur (osakkaat, valtuutettu, pouvoirs) | PK 18:1 **à lire** |
| 33 | FI | `testamentti` | testamentti, keskinäinen testamentti | Que puis-je léguer, et que garde l'enfant face au testament mutuel ? | Varallisuus, lapset → lakiosa 1/2, quotité libre, délai de 6 kk | PK 7:1, 7:5, 10:1 **à lire** |
| 34 | FI | `avioehto` | avioehto | Que change l'avioehto à l'ositus ? | Varallisuudet → ositus avec / sans avio-oikeus ; frais DVV | AL 41-44 ; DVV 87 € (2026) |
| 35 | FI | `ositus` | ositus | Combien chacun reçoit-il (tasinko) ? | Avio-oikeuden alainen omaisuus, velat → tasinko | AL 85, 91, 98, 103 b **à lire** |
| 36 | FI | `avioero` | avioero, avioerohakemus | Quand le divorce et combien ? | Date de la demande → fin de harkinta-aika (6 kk), date limite (1 an), frais | AL 25-27 ; tuomioistuinmaksulaki **à lire** |

Pages anglaises : mêmes outils, termes locaux expliqués (« bouppteckning, the estate inventory »). Le hub anglais compare les 4 pays
(part du conjoint, part réservée, impôt sur l'héritage d'un enfant DK / FI / 0 en SE et NO) : seul outil multi-pays.
Frontières avec le portefeuille (§6.5) : probatepoa.com (UK IE CA AU NZ), poabystate.com (US) : autres pays, aucun lien. nordicdebtcalc.com
(dettes) : autre sujet, aucun lien.

## Paramètres sourcés

Statut : **LU** = texte officiel ouvert et lu le 2026-11-26 (citation dans la colonne) ; **EXTRAIT** = vu seulement via un résumé de
recherche : à relire sur la page ; **À LIRE** = non lu (quota de recherche épuisé, Finlex non lisible sans navigateur, numéros
consolidés DK non retrouvés). Valeur 2027 : « — » = non publiée au 2026-11-26.

### Suède (data.riksdagen.se, version texte ; skatteverket.se)

| Paramètre | 2026 | 2027 | Source | Statut |
|---|---|---|---|---|
| Ordre : enfants à parts égales, représentation ; sans enfant, parents moitié chacun | — | id. | data.riksdagen.se/dokument/sfs-1958-637.text, ÄB 2:1-2 | LU |
| Conjoint hérite tout, fri förfoganderätt ; särkullbarn reçoit sa part directement sauf renonciation (3:9) | — | id. | ÄB 3:1 al. 1 | LU |
| Garantie du conjoint : 4 prisbasbelopp (avec ses biens de bodelning et enskild) | 4 × 59 200 kr | 4 × 59 600 kr | ÄB 3:1 al. 2 ; prisbasbelopp : regeringen.se (repris de l'étude 13, LU) | LU / montant LU (étude 13) |
| Efterarv au décès du second conjoint | — | id. | ÄB 3:2 | LU |
| Laglott = moitié de l'arvslott ; jämkning sous 6 mois après delgivning | — | id. | ÄB 7:1, 7:3 | LU |
| Testament : écrit, 2 témoins présents ensemble | — | id. | ÄB 10:1 | LU |
| Klander de testament : 6 mois | — | id. | ÄB 14:5 | LU |
| Bouppteckning : förrättning au plus tard 3 mois après le décès (prolongeable par Skatteverket sur demande dans ce délai) ; 2 förrättningsmän ; tous les délägare convoqués, conjoint ou sambo toujours | — | id. | ÄB 20:1, 20:2 | LU |
| Dépôt à Skatteverket dans 1 mois après l'établissement (SFS 2026:251 : plusieurs bouppteckningar ensemble) | — | id. | ÄB 20:8 | LU |
| Dödsboanmälan : actifs ne couvrant que les frais d'obsèques, sans fast egendom ni tomträtt, faite par la socialnämnd | — | id. | ÄB 20:8 a | LU |
| Arvskifte : acte écrit signé par les délägare ; skiftesman nommé par le tribunal, payé par le dödsbo | — | id. | ÄB 23:4, 23:5 | LU |
| Divorce : betänketid si les deux le demandent ou enfant < 16 ans ; jugement après ≥ 6 mois sur demande ; caduc après 1 an ; sans betänketid après 2 ans de vie séparée | — | id. | data.riksdagen.se/dokument/sfs-1987-230.text, ÄktB 5:1-4 | LU |
| Frais de demande de divorce au tingsrätt | 900 kr ? | — | domstol.se (non trouvé) ; Lawline 900 kr | **EXTRAIT, à lire** |
| Giftorättsgods / enskild egendom | — | id. | ÄktB 7:1-2 | LU |
| Bodelning : déduction des dettes de chaque époux de son giftorättsgods, puis moitié | — | id. | ÄktB 11:1-3 | LU |
| Jämkning (mariage court) | — | id. | ÄktB 12:1 | LU |
| Registrering d'un äktenskapsförord : 275 kr | 275 kr | — | skatteverket.se FAQ « Hur mycket kostar det att registrera… » | **EXTRAIT** |
| Samboegendom = logement et bohag acquis pour usage commun ; avtal écrit ; demande 1 an après la fin ; décès : 2 prisbasbelopp | — | id. | data.riksdagen.se/dokument/sfs-2003-376.text, 3, 8, 9, 18 § | LU |
| Stämpelskatt : 15 kr par millier entier (1,5 %) pour une personne physique ; base pour gåva | — | id. | data.riksdagen.se/dokument/sfs-1984-404.text, 8-9 § | 8 § LU ; règle de la gåva **à lire** |
| Expeditionsavgift lagfart ; délai de lagfart 3 mois | — | — | lantmateriet.se ; JB 20:2 | **À LIRE** |
| Arvsskatt abolie (2005) ; plus-value privatbostad 22/30 imposée à 30 % | — | — | SFS 2004:1341 ; IL 45:33, 65:7 | **À LIRE** |
| Framtidsfullmakt : écrite, 2 témoins présents ensemble, pas le fullmaktshavare | — | id. | data.riksdagen.se/dokument/sfs-2017-310.text, 4 § | LU |

### Norvège (lovdata.no, nav.no)

| Paramètre | 2026 | 2027 | Source | Statut |
|---|---|---|---|---|
| G (folketrygdens grunnbeløp) | 130 160 kr au 1.5.2025 ; **136 549 kr au 1.5.2026** | 1.5.2027 : — | nav.no/grunnbelopet | LU |
| Conjoint avec livsarvinger : 1/4, minimum 4 G | — | id. | lovdata.no/dokument/NL/lov/2019-06-14-21 § 8 | LU |
| Conjoint sans livsarvinger : 1/2 avec parents ou leurs descendants, minimum 6 G ; tout sinon | — | id. | idem § 9 | LU |
| Samboer avec enfant commun : 4 G | — | id. | idem § 12 | LU |
| Samboer ≥ 5 ans : jusqu'à 4 G par testament malgré la pliktdel | — | id. | idem § 13 | LU |
| Uskifte : droit sur le felleseie ; særkullsbarn doit consentir ; melding au tingrett sous 60 jours | — | id. | idem §§ 14, 15, 19 | LU |
| Testament : écrit, 2 témoins (≥ 18 ans) | — | id. | idem § 42 | LU |
| Pliktdel : 2/3 de la formue, plafond 15 G par enfant ou branche | — | id. | idem § 50 | LU |
| Séparation puis skilsmisse après 1 an ; 2 ans de vie séparée ; mekling si enfant < 16 ans | — | id. | lovdata.no/dokument/NL/lov/1991-07-04-47 §§ 20, 21, 22, 26 | LU |
| Ektepakt : écrite, 2 témoins ; tinglysing au Ektepaktregisteret (Brønnøysund) pour l'effet envers les créanciers ; likedeling | — | id. | idem §§ 54, 55, 58 | LU |
| Gebyr de tinglysing d'une ektepakt ; frais de séparation | — | — | brreg.no ; statsforvalteren.no | **À LIRE** |
| Fremtidsfullmakt : écrite, 2 témoins présents ensemble ; stadfesting par le statsforvalter | — | id. | lovdata.no/dokument/NL/lov/2010-03-26-9 §§ 81, 84 | LU |
| Arveavgift supprimée au 1.1.2014 ; kontinuitet (skatteloven § 9-7), taux 22 % | — | — | lovdata | **À LIRE** |

### Danemark (retsinformation.dk ; numéros consolidés en vigueur à retrouver)

Tout **À LIRE** : arveloven (version consolidée : la loi 2007/515 est « Historic » depuis le 23.6.2021), ægtefælleloven (lov 2017/548
« Historic » depuis le 8.8.2019), lov om fremtidsfuldmagter (lov 2016/618, « Valid » : lue en XML, pas de montant), dødsboskifteloven,
retsafgiftsloven (afgifts de dødsbo, notar), tinglysningsafgift d'une ægtepagt, boafgiftsloven (bundfradrag 2026 et 2027), gebyr de
Familieretshuset. Les pages DK ne s'écrivent pas avant cette lecture.

### Finlande (finlex.fi, dvv.fi, vero.fi)

| Paramètre | 2026 | 2027 | Source | Statut |
|---|---|---|---|---|
| Avioehto : écrit, daté, signé, 2 témoins esteettömät (≥ 15 ans) ; effet à l'enregistrement (au mariage si déposé avant) ; frais **87 €** | 87 € | — | dvv.fi/avioehto | LU |
| Perintökaari, avioliittolaki, tuomioistuinmaksulaki, perintö- ja lahjaverolaki, laki edunvalvontavaltuutuksesta | — | — | finlex.fi (application sans rendu serveur : illisible sans navigateur ; API opendata : version consolidée non trouvée) | **À LIRE** |

## Défauts de trame (déjà relevés au n° 16 de DEFAUTS-A-CORRIGER.md, confirmés ici)
1. `currency` unique dans `_cfg` : il en faut une par pays (SEK, NOK, DKK, EUR ; l'anglais suit le pays de la page).
2. Personnage d'exemple unique (`params.exemple`) : monnaie et seuils (prisbasbelopp, G) diffèrent par pays.
3. Pages non miroir : `new-site.py` écrit dans `astro.config.mjs` un sitemap qui met **toutes** les langues dans les `links`
   (`pair.paths[l]` indéfini pour une page absente) ; à corriger dans le site.
