# Rapport de construction — nordicestatecalc.com (site n° 28) — ÉTAT : correctif D porté, test naïf tour 02 VALIDÉ (7,67 / 7,67 / 7,67), 2026-11-27

## Portage du correctif D (2026-11-27) — ce qui suit prime sur tout le reste

- Fusion trois voies (base banc-D 6bc88c2, trame _trame 386eb58) : composants, mini-etat/types, libellés, format,
  NumberField, Exemple.astro, scripts (check-charte, check-reste-autre-site, onglet-neuf, check-motcle…), tests 27/11 ;
  `data-choix="<champ>-<valeur>"` du site gardé ; `getSpec` mis en cache ; check:statique + charte + reste-autre-site +
  relever-statique. Commits c2d1839 → 0f6696b.
- Site : lien de langue visible en haut des 5 accueils (`data-langues`) ; champ `exemple` des pages rendu dans
  `<Exemple>` (replié à la 1re saisie) ; dates d'exemple au jour du lecteur (`dateExemple` dans `dateIn`) ; plus aucune
  date « si c'était aujourd'hui » dans les textes (une seule source : l'outil, ex. perukirja) ; 37 outils avec étape
  suivante tirée de `reports/sources-brut/` (ou `sansEnsuite` + étape par réponse pour les outils d'accueil et
  nordic-compare) ; exemples propres aux outils (plus de décès sur divorce / couple / procuration) ; verdicts en
  `reponse` ; champs `decisif` ; questions décisives avant les dates ; 15 chapeaux « Terme : » réécrits (check-motcle).
- `npm run build`, tsc 0, vitest 293/293, `check:statique` EXIT 0. Passage `check-puis-captures.sh` (un départ par langue,
  `--neuf=sv-SE/da-DK/fi-FI`) EXIT 0, 0 erreur JS, 84 images. Vu : valeurs tapées, bon résultat, exemple replié,
  étape suivante visible, boutons enfoncés, lien de langue sur l'accueil da.
- Tour 02 (`reports/test-naif-2026-11-27-tour02`) : 7/8/8, 8/7/8, 8/8/7 ; `check-test-naif.py` 0 défaut. Aucune
  correction après le tour. Reproches restants : voir synthese.md.
- Doutes de droit notés par les sous-agents : DK accueil « 15 % af børnenes arv over bundfradraget » (le bundfradrag
  porte sur le bo) ; FI avioehto « au plus tôt un mois avant le mariage » (DVV : envoi ≤ 1 mois avant, enregistrement
  au mariage) ; DK skifteportal (18.11.2026) non lu, non décrit.
- Défauts de factory : (1) captures.mjs ne capture le menu qu'une fois, dans la langue du 1er `--neuf`, et decoupe.py le
  met dans tous les lots (menu suédois donné aux testeurs da/fi) ; (2) un parcours qui commence par `--neuf` n'a pas de
  pages « communes » : lot = son cas + menu (« 0 page(s) ») ; (3) `choixPresse` : une année d'exemple en boutons n'est
  pas enfoncée et « Exempel: 2026 » fait croire à un champ vide (testeur 2) ; (4) check-motcle porté = 15 chapeaux à
  réécrire (attendu, ETAT-D2).

## Phase de test du 26/11 (historique)

Idée n° 28 de `reports/niches-2026-11-25/SYNTHESE-IDEES.md` : succession, procuration, divorce, SE NO DK FI, langues locales + anglais.
Domaines : `reports/DOMAINES.md` (préféré **nordicestatecalc.com**, puis nordicinheritance.com, nordicfamilycalc.com ; rien acheté).

## Phase de test — état au 2026-11-27 (reprise) — ce qui suit prime sur tout le reste

- Correctif C porté (511a5fc), bandeau H1 (ea5be60). Passage `check-puis-captures.sh` du 27/11 00:14 : **EXIT 0**
  (check-layout, url-propre, premier-écran, nombres, contraste, saisie à 0 ; 0 erreur JS), lancé après le correctif
  `captures.mjs` a9fa674, sur le code commité ea5be60 (aucun changement de `src/` depuis) : captures **non refaites**.
  117 images (découpe faite), `reports/test-naif-2026-11-26-tour01/captures/`. Relu : cas 14 (sv, 466 667 kr par enfant),
  15 (da, « uden ventetid og uden separation », 875 kr, « gælder til og med 31. december 2026 »), 16 (fi, 9. tammikuuta 2027),
  accueil et menu : écrans corrects, haut de page avec valeurs tapées.
- Charte : capture de l'accueil à 390 px gardée pour l'éditeur : `reports/charte-accueil-390px.png` (non modifiée).
- `version.txt` = ea5be60.
- **Tour 01 passé (un seul tour, consigne de l'éditeur) : NON VALIDÉ.** Testeurs opus lancés un par un. Notes C/F/U :
  Annika 45 ans sv 7/7/7 ; Mads 24 ans da 6/6/7 ; Pirjo 61 ans fi 6/6/8 → moyennes 6,3 / 6,3 / 7,3 (aucune note < 6,
  mais Clarté et Facilité < 7). `check-test-naif.py` : 2 défauts. Reproches principaux : arrivée sur l'accueil suédois
  depuis Google da/fi (langues seulement dans ☰) ; bandeau « Eksempel » resté au-dessus du résultat et dates « si le décès
  avait lieu aujourd'hui » contraires au résultat du cas (perukirja) ; aucune étape suivante sous les résultats.
  Détail et décisions : `reports/test-naif-2026-11-26-tour01/synthese.md`. Aucune correction faite : l'éditeur décide.

## Relecture du 2026-11-26 (avant la phase de test) — ce qui suit prime sur les sections plus bas

Build OK (100 pages), vitest **258 verts**, `check:statique` **EXIT 0** (journal `reports/nordicestatecalc-check-statique-2026-11-26.log` ;
71 sources, 0 morte). Plan de test : `reports/PLAN-TEST.md` (cinq passages de captures, un par langue). Copies des textes
officiels lus : `reports/sources-brut/<pays>/`. Rien n'a été vu dans un navigateur.

### Les quatre points où la source avait contredit le plan : tous CONFIRMÉS, mot pour mot
- **NO, témoins du testament** — arveloven § 42 (https://lovdata.no/dokument/NL/lov/2019-06-14-21) : « To vitner skal bevitne
  underskriften ved at testator skriver under dokumentet eller vedkjenner seg underskriften mens vitnene sammen eller hver for
  seg er til stede. » Pages testament (nb + en), accueil nb, outil d'accueil, tableau de l'accueil anglais alignés. La
  fremtidsfullmakt garde SA règle (vergemålsloven § 81 : « til stede sammen ») ; ajouté partout l'oubli du § 81 al. 2 (le
  conjoint, samboer, parents, enfants et petits-enfants du fullmektig ne peuvent pas être témoins).
- **DK, plus de refleksionsperiode** — ægteskabsloven, LBK 663 du 1.7.2026 (https://www.retsinformation.dk/eli/lta/2026/663) :
  § 29 « Ægtefæller har ret til separation eller skilsmisse, når de er enige om det » ; § 30 stk. 2 « … skilsmisse efter 6 måneders
  separation » ; § 42 a « (Ophævet) » ; borger.dk : « Refleksionsperioden blev afskaffet den 1. juli 2020 ». Corrigé : les 6 mois
  courent de la séparation (pas de la demande) ; l'arveret entre époux tombe dès la séparation (arveloven § 49).
- **SE, förord** — ÄktB 7 kap. 3 § (https://data.riksdagen.se/dokument/sfs-1987-230.text) : « … gäller från äktenskapets
  ingående, om det ges in till Skatteverket inom en månad från det att äktenskapet ingicks. I annat fall gäller
  äktenskapsförordet först från och med den dag då det ges in till Skatteverket. » La note de l'outil ne donnait que le second cas : corrigée.
- **FI, conjoint et enfants** — perintökaari 2:1, 3:1, 3:1 a (https://www.finlex.fi/fi/lainsaadanto/1965/40) : « Jos perittävä oli
  naimisissa eikä häneltä ole jäänyt rintaperillistä, menee jäämistö eloonjääneelle puolisolle. » Toutes les pages fi + en, l'accueil
  et les outils disent : le leski n'hérite pas, garde le logement, et l'ositus n'est pas un héritage. Le comparateur anglais
  affichait « The spouse inherits 0 € » pour la Finlande : corrigé (« Each child inherits »).

### Erreurs de droit trouvées en plus, et corrigées
- SE : les enfants communs comptés comme dödsbodelägare (ÄB 18:1 al. 3 : ils ne le sont pas quand le conjoint hérite) ; ordre
  des étapes (bouppteckning, dettes, bodelning, arvskifte : ÄB 23:1) ; « original + copie » du förord (Skatteverket : pas de copie) ;
  outil gåva qui disait « köp » au-dessus de 85 %.
- NO : la minstearv du conjoint ne peut PAS être retirée par testament (§ 10 al. 2) ; « les enfants n'héritent qu'au décès du
  survivant » retiré ; mekling (§ 26) seulement pour §§ 20 et 22 ; ferme et forêt à trois quarts de la valeur (skatteloven § 9-7 (5)).
- DK : tillægsboafgift des frères, sœurs, neveux et nièces supprimée pour les arv « afgiftspligtige i 2027 eller senere »
  (lov 1000 du 17.11.2026, § 4 et § 12 stk. 5, https://www.retsinformation.dk/eli/lta/2026/1000) ; l'outil dødsbo donnait
  « uskiftet bo » à un couple sans enfant ; il appliquait le seuil 2026 à un décès de 2022-2025 (lignes 2022-2025 lues et ajoutées).
- FI : le barème 2026 de perintövero était appliqué à tout décès ; la loi 1349/2025 garde l'ancien barème (seuil 20 000 €) pour les
  décès d'avant le 1.1.2026 : deux barèmes datés, l'outil demande la date ; prescription de l'avio-oikeus (AL 103 c §, 1.6.2026) ;
  bien de remplacement et avioehto (AL 35 § 2 mom.) ; frais d'avioero : décret OM 1021/2024, valable du 1.1.2025 au 31.12.2027.

### Phrases de procédure sans texte lu : retirées ou remplacées par une page officielle
- SE : une dizaine de conseils retirés (banques, mäklare, « betala inga räkningar »…) ; remplacés par Skatteverket (« dödsboets
  legitimationshandling … behövs ofta för att banker ska tillåta uttag »), domstol.se, lantmateriet.se.
- NO : « uskifteattest que demandent les banques » et « stadfesting souvent exigée » retirés ; remplacés par vergemal.no
  (« Enkelte aktører krever at fremtidsfullmakter stadfestes ») ; statsforvalteren.no illisible (404).
- DK : « skifteretten contacte le proche » remplacé par dødsboskifteloven §§ 4 et 7 (« Skifteretten indkalder snarest muligt … den
  afdødes nærmeste pårørende til et møde ») ; comptes bloqués : borger.dk ; domstol.dk illisible (403), tinglysningsretten.dk injoignable.
- FI : conseils du perunkirjoitus confirmés par vero.fi et suomi.fi ou retirés ; liste des mentions de la valtakirja et
  « exigences des banques » retirées ; l'outil valtakirja ne rédige plus rien et ne promet rien sur l'acceptation par une banque.

### Montants 2027 (vérifiés le 2026-11-26)
- Parus et en paramètres : prisbasbelopp SE 59 600 kr ; bundfradrag DK 403 700 kr, gave 83 000 kr ; gebyrs Familieretshuset 915 / 2 300 kr.
- NON parus : DK seuils de l'arvelov et de la dødsboskiftelov (Lovtidende lu jusqu'au n° 1052 du 25.11 ; ils paraissent début
  décembre) ; G norvégien au 1.5.2027 ; tinglysing ektepakt NO (1 417 kr, « gebyrene for 2026 ») ; avioehto DVV (87 €, « Vuonna 2026 »).
- L'écran dit jusqu'à quand le chiffre vaut : `validite()` (`src/lib/engine/bareme.ts`), `valable()` (`_kit.ts`), `H.valable()` dans
  les textes : « Beløpet gjelder til og med 30. april 2027 », « Beløbet gælder til og med 31. december 2026 » ; si la période est
  finie sans montant suivant, la phrase le dit. Un décès ou une demande d'une année non publiée déclenche une alerte.
  **À faire dès parution** : ajouter la ligne `from` dans `pays-dk.json` (décembre), `pays-no.json` (G : mai ; brreg : janvier), `pays-fi.json` (DVV).
- Montants fixes sans année (SE 900 kr et 275 kr ; DK 1 475 kr depuis le 1.1.2025 ; FI 138 €) : l'écran dit « lu le 26.11.2026 ».
- Le taux d'imposition norvégien des gains n'apparaît nulle part (non lu).

### Langue, outils, charte, navigation
- nb, da, fi relus phrase à phrase (sv aussi) : chapeaux « mot-clé : … » réécrits, « kr.. », rections finnoises, renvois de loi
  calqués, registre. Pages de service et libellés communs relus (trois retouches).
- Choix décisifs en boutons sans valeur d'avance (`ouiNon`) : 28 questions dans 15 outils. Restent réglés d'avance, et donc
  signalés en avertissement par check-simulateurs : « marié » et le nombre d'enfants (personnage d'exemple annoncé), l'année du
  décès ou de la demande (aujourd'hui), « décès depuis le 1.1.2026 » (fi-perinto).
- Charte §10.5 refaite pour ne plus ressembler à nordicdebtcalc.com : **rouge nordique #BA0C2F** (en-tête, bandeau), **marine
  #00205B** (titres, boutons, liens, chiffres), sombre #0A1633 (pied). AA par calcul : `node scripts/contraste-charte.mjs`
  (blanc sur rouge 6,60:1 ; blanc sur marine 15,47:1 ; texte secondaire sur section teintée 6,26:1 ; pied 14,85:1). Favicon, logo,
  icônes et images OG refaits. **À arbitrer par l'éditeur** : ce ne sont plus les couleurs de la Suède mais celles des drapeaux
  norvégien et danois (le marine est aussi finlandais).
- Défauts trouvés à la lecture du HTML : `logo.svg` était un mot-symbole 330 × 64 affiché en 32 × 32 dans l'en-tête (illisible) →
  symbole carré ; les cinq images `og-<langue>.png` déclarées n'existaient pas → générées ; l'en-tête gardait les couleurs d'un
  autre site (#14444A, #E8C547) ; quatre codes de langue (« SV NB DA FI ») dans l'en-tête mobile des accueils (débordement
  probable à 390 px, sigles) → noms entiers en tête du menu ☰ ; « 4 G » non expliqué dans le tableau anglais.
- Menu anglais : les 5 pages hors menu sont listées sur l'accueil anglais (cartes par pays) et dans le pied : vérifié dans `dist/en/index.html`.

### À relire par un juriste humain
- SE : garantie de 4 prisbasbelopp face aux särkullbarn (moteur) ; effet d'un testament sur la liste des délägare.
- NO : base de la pliktdel quand il y a un conjoint ; point de départ de l'année de séparation ; § 26 modifié par la loi du
  20.6.2025 nr. 40 (pas encore en vigueur) ; uskifte des samboere non traité.
- DK : § 5 stk. 2 dit « arvelodden », l'outil dit « tvangsarv » ; traduction de « afgiftspligtig i 2027 » en date de décès ;
  second gebyr après séparation ? ; skifteportal obligatoire depuis le 18.11.2026 (BEK 990 et 993/2026) non décrit.
- FI : jour anniversaire inclus ou non dans le délai d'un an (AL 26 §) ; AL 103 b § 2 mom. points 1-3 non lus ; taux de la
  classe II lus sur vero.fi seulement ; une loi de finances de décembre peut encore changer 2027.

### Défauts de factory nouveaux
- `typescript` absent des dépendances du gabarit : `npx tsc --noEmit` impossible.
- `MiniSim` : les boutons de choix n'avaient aucun repère stable pour les gestes de capture (ajout local de `data-choix="<champ>-<valeur>"`).
- `enBoutons` exige `choisir` : un choix court réglé d'avance (exemple annoncé) ne peut pas être rendu en boutons.
- `check-simulateurs.py` : avertit aussi pour une liste d'années de 2 à 5 valeurs et n'affiche que 20 avertissements.
- `generate-og-images.mjs` n'est appelé par aucun contrôle : des `og:image` absents du build passent `check:statique`.
- `BaseLayout.astro` du gabarit : couleurs d'en-tête en dur (reste d'un autre site), `logo.svg` supposé carré sans le dire.
- Le scratchpad commun est écrasé entre agents parallèles.

## Résultat
- **99 pages** + 404 : 33 pages de contenu × 2 langues (langue du pays + anglais) = 66 ; 5 accueils ; 25 pages de service ; widget (en),
  `/embed/inheritance/`, racine. 81 pages indexables.
- `npm run build` : OK (check-snippets : 81 pages conformes). `npx vitest run` : **258 verts**. `npm run check:statique` : **EXIT 0**
  (check-code 0, typo 0, check-legal OK, check-seo 0, check-unique 0, check-trame 0, check-liens 0, check-sources 41 sources 0 morte,
  check-simulateurs 0, check-hreflang 0, check-anglais 0, check-portefeuille 0, check-cookies 0, check-droits 0, check-regles 0,
  check-motcle 0). Journal : `reports/nordicestatecalc-check-statique-2026-11-26.log`. Il reste des avertissements (non bloquants) de
  check-simulateurs : listes de 3-4 options réglées d'avance (année, nombre d'héritiers, statut) rendues en liste.
- Commits locaux seulement, aucun remote, aucun déploiement.

## Architecture (contournement local multi-pays, rien modifié dans `_trame/`)
- `src/data/pays-<se|no|dk|fi>.json` : règles, montants datés (`from`), sources avec URL et statut ; `params-2026.json` : personnage
  d'exemple unique chiffré par pays. Moteurs purs `src/lib/engine/<pays>.ts` + `engine.test.ts` ; un mini par page
  `src/lib/minis/<pays>-<sujet>.ts` ; une page = un fichier `src/content/<pays>/<slug>.ts` (langue locale + anglais).
- Accueils `src/content/home/<pays>.ts` + `en.ts` (comparateur `nordic-compare`, seul outil multi-pays) ; pages de service
  `src/content/service.ts` + `service-about.ts` (5 langues, rédigées à la main).
- Menu : langue locale = 4 rubriques ; anglais = 4 pays, 7 liens au plus (5 pages hors menu anglais, listées sur l'accueil et le pied :
  se-dodsbo, se-arvsskatt, se-gavobrev, dk-uskiftet-bo, fi-valtakirja-kuolinpesa).

## Paramètres : tous LUS sur la source officielle le 2026-11-26 (URL dans les `pays-*.json`)
- **SE** (data.riksdagen.se, texte des lois) : ÄB 2, 3, 7, 10, 14, 18-21 kap. ; ÄktB 5, 7, 9-12, 17 kap. ; sambolagen 3, 4, 8, 9, 18, 22 §§ ;
  stämpelskattelagen 5, 8, 9 §§ ; IL 44:21, 45:33, 65:7 ; JB 20:2 ; förordning 1987:452 (äktenskapsmål, catégorie A : 900 kr) ;
  Skatteverket (275 kr) ; prisbasbelopp 59 200 kr (2026, SCB) et 59 600 kr (2027, regeringen.se du 24.9.2026).
- **NO** (lovdata.no) : arveloven §§ 4-15, 19-29, 42, 44, 50 ; ekteskapsloven §§ 20-22, 26, 42, 54, 55, 58-60 ; vergemålsloven §§ 78-84, 89 ;
  skatteloven §§ 9-3, 9-7 ; G 136 549 kr (NAV, au 1.5.2026) ; arveavgift supprimée (Skatteetaten) ; tinglysing ektepakt 1 417 kr (brreg.no).
- **DK** (retsinformation.dk, XML des versions en vigueur) : arveloven LBK 1347/2021 (+ lov 1464/2024) ; BEK 1416/2025 (2026 : tvangsarv
  1 580 000 kr, suppleringsarv 950 000 kr) ; dødsboskifteloven LBK 1807/2021 ; BEK 1417/2025 (boudlæg 55 000 kr) ; lov om retsafgifter
  425/2021 (1 500 kr + 9 000 kr au-delà de 1,5 mio ; notar 300 kr) ; boafgiftsloven LBK 11/2023 ; skm.dk (bundfradrag 392 300 kr en 2026,
  403 700 kr en 2027 ; gave 80 600 / 83 000 kr ; 15 % et 25 %) ; lov om ægtefællers økonomiske forhold LBK 774/2019 ; ægteskabsloven
  LBK 663/2026 ; gebyrs BEK 1442/2025 (2026 : 875 kr, 2 150 kr) et BEK 977/2026 (2027 : 915 kr, 2 300 kr) ; fremtidsfuldmagter lov
  618/2016 + BEK 1018/2017 modifiée par BEK 1547/2024 (ikraftsættelse 1 475 kr).
- **FI** (finlex.fi ajantasainen, lu dans le HTML ; vero.fi ; dvv.fi ; tuomioistuimet.fi) : perintökaari 2, 3, 7, 10, 14, 18-20, 23 luku ;
  avioliittolaki 25-26, 35, 42, 44, 99, 103, 103 b § ; perintö- ja lahjaverolaki 12-14, 29 § (barème en vigueur au 1.1.2026 : franchise
  30 000 €, classes I et II lues sur vero.fi) ; avioehto 87 € (DVV, 2026) ; edunvalvontavaltuutus 138 € (DVV) ; avioero 240 € + 115 €.

### Écarts avec le plan de préparation (la source a tranché)
- NO : témoins du testament « sammen eller hver for seg » (arveloven § 42), pas forcément ensemble.
- DK : pas de « refleksionsperiode » (ægteskabsloven § 42 a abrogé) : divorce immédiat si accord, sinon séparation + 6 mois.
- SE : förord de futurs époux valable dès le mariage s'il est déposé dans le mois (ÄktB 7:3), sinon à compter du dépôt.
- FI : le conjoint n'hérite pas s'il y a des enfants (PK 3:1) ; seuil d'imposition relevé à 30 000 € au 1.1.2026.

### Non lu sur la source, donc NON affiché (ou renvoyé au site de l'administration)
- SE : expeditionsavgift de lagfart (Lantmäteriet, page non lisible) ; date d'abolition de l'arvsskatt (SFS 2004:1341 introuvable sur
  riksdagen : la page dit « avskaffad » d'après stämpelskattelagen 8 §) ; règle d'impôt sur le revenu gåva/köp (renvoi à Skatteverket).
- NO : taux d'imposition des gains (page Skatteetaten rendue en JavaScript) : l'outil donne le gain, pas l'impôt ; frais de séparation.
- DK : tinglysningsafgift d'une ægtepagt (renvoi à Tinglysningsretten) ; tillægsboafgift non calculée (citée) ; régime des entreprises.
- FI : frais d'avioehto 2027 (non publié) ; année d'application des 138 € de DVV non indiquée sur la page.

### À relire / à surveiller
- **Montants 2027 non publiés au 2026-11-26** : DK seuils de l'arvelov et de la dødsboskiftelov (bekendtgørelser attendues fin novembre),
  NO G au 1.5.2027, FI frais DVV. Après le 1.1.2027 les outils garderaient la valeur 2026 : ajouter la ligne `from` dès parution.
- Phrases de procédure écrites sans texte lu (pratique des administrations) : DK « skifteretten contacte le proche », FI conseils de
  préparation du perunkirjoitus et contenu pratique de la valtakirja (exigences des banques), SE/NO attestations demandées par les banques.
- Lov om retsafgifter (DK) : loi 2021 lue avec sa seule modification de 2023 (sans rapport) ; pas de version consolidée publiée.
- Contenu à faire relire par un juriste nordique ; textes nb, da, fi écrits sans relecture d'un natif.

## Charte et identité
- (remplacé le 2026-11-26 par la charte rouge et marine, voir plus haut) §10.5 : bloc CSS de la factory (repris d'anmeldekosten.de) aux couleurs de la Suède, pays principal : bleu #006AA7, jaune #FECC02,
  sombre #0B2A40 ; échelle `accent` et `THEME_COLOR` alignées. **Non vérifié en navigateur** (contraste, 390 px, mode sombre).
  À arbitrer : nordicdebtcalc.com (même pays principal) est aussi en bleu.
- §19.1 : favicon et logo redessinés (plein cadre, une tige qui se partage en deux = la succession), `gen-icons.mjs` lancé.
  **Non fait** : copie dans `_trame/icones-propres/` et ligne « propre » dans `_trame/icones-drapeau.txt` (consigne : ne pas modifier `_trame/`).

## Ce qui reste
1. Phase de test (reportée par le brief) : testeurs naïfs, `check:navigateur`, captures bureau et mobile de la charte.
2. SERP à refaire dans Chrome géolocalisé (38 requêtes non relevées) ; volume page par page : non mesuré.
3. Registre d'icônes de la factory (voir ci-dessus) ; achat du domaine ; déploiement.

## Défauts de factory rencontrés
- `scripts/check-seo.py` l. 55-57 (SERVICE) : ne connaît pas le slug suédois `metod` → page méthode comptée comme guide de 1 200 mots
  (contourné : slug `/sv/metoder/`).
- `scripts/check-trame.py` l. 94-96 (`privacy`) : `integritet` absent (seul `integritetspolicy`) → « pied sans lien privacy » (slug changé).
- `scripts/check-simulateurs.py` l. 32 (SERVICE) : `om-os` (danois) absent alors que check-seo et check-trame l'ont → « sans simulateur »
  (contourné : `/da/kontakt-og-om-os/`). `check-motcle.py` ne reconnaît pas non plus ce slug ni `/sv/metoder/` comme pages de service.
- `scripts/check-motcle.py` l. 169 : n'affiche que 40 écarts sur 59, sans le dire.
- `content.test.ts` (nombres en dur) : ne reconnaît pas « s. 103 » (anglais) ni le finnois « 103 b § » (nombre avant le signe).
- `scripts/gen-legal-pages.py` : fr en de es nl seulement ; pas de `_template` multi-langue sv/nb/da/fi ni de pages widget/embed.
- `new-site.py` l. 196 (sitemap, `pair.paths[l]` indéfini sur pages non miroir) et l. 73 (une seule `CURRENCY`, un seul `params.exemple`).
- Charte §10.5 absente du `_template` : chaque site recopie le bloc CSS d'un voisin.
- Limite de 20 sous-agents atteinte (aucune délégation possible) ; quota de recherche web épuisé : lecture par `curl` des URL officielles
  (retsinformation : `/api/documentsearch?t=…` puis `/eli/lta/<année>/<n°>/xml` ; Finlex : texte présent dans le HTML de
  `/fi/lainsaadanto/<année>/<n°>` ; dvv.fi refuse `curl` (403), lisible par WebFetch).
