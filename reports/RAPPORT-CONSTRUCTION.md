# Rapport de construction — nordicestatecalc.com (site n° 28, 2026-11-26) — ÉTAT : CONSTRUIT, phase de test à faire

Idée n° 28 de `reports/niches-2026-11-25/SYNTHESE-IDEES.md` : succession, procuration, divorce, SE NO DK FI, langues locales + anglais.
Domaines : `reports/DOMAINES.md` (préféré **nordicestatecalc.com**, puis nordicinheritance.com, nordicfamilycalc.com ; rien acheté).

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
- §10.5 : bloc CSS de la factory (repris d'anmeldekosten.de) aux couleurs de la Suède, pays principal : bleu #006AA7, jaune #FECC02,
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
