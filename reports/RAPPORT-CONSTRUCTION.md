# Rapport de construction — nordicestatecalc.com (site n° 28, 2026-11-26) — ÉTAT : CONSTRUCTION COMMENCÉE, NON FINIE

Idée n° 28 de `reports/niches-2026-11-25/SYNTHESE-IDEES.md` : succession, procuration, divorce, SE NO DK FI, langues locales + anglais.
Préparation : `reports/niches-2026-11-25/agents/nordiques/prep-site-28/` (CSV + check-volumes, SERP, DOMAINES, PLAN-PAGES, _cfg).
Domaines : `reports/DOMAINES.md` (préféré **nordicestatecalc.com**, puis nordicinheritance.com, nordicfamilycalc.com ; libres, passé vierge, rien acheté).

## Fait
- Volume : 246 658 / mois (42 requêtes, bornes basses 78 000) ; aucun pays seul ≥ 100 k (SE 63 k, NO 57 k, DK 63 k, FI 63 k) → un site multi-pays.
- SERP : GO sous réserve, sur le relevé de l'étude (4 requêtes) ; **38 requêtes non relevées** (quota de recherche web de la session épuisé).
- `new-site.py` OK ; icône inscrite au registre (`nordicestatecalc.com se NE`) ; node_modules en liens durs + `npm install`.
- Multi-pays / multi-monnaie (contournement LOCAL, rien modifié dans `_trame/`) : copie de l'ossature en cours de nordicdebtcalc.com
  (lecture seule de ce site) : `lib/pays.ts` (langue, monnaie, segment anglais par pays), `formatMoney(…, currency)`, routes où une
  page n'existe que dans sa langue + l'anglais (`/sv/arvskifte/` ↔ `/en/sweden/estate-distribution/`), sitemap et hreflang limités aux
  langues présentes, sélecteur de langue idem, `data/pays-<pays>.json` par pays, personnage d'exemple chiffré par pays
  (`params.exemple.valeurs.<pays>`). Menu : 4 rubriques (décès, héritage, couple, procuration) ; textes du pied de page réécrits.
- Moteurs testés : `src/lib/engine/se.ts` (arvsordning + garantie 4 prisbasbelopp, laglott, frists de bouppteckning, dödsboanmälan,
  betänketid, bodelning, sambo 2 PBB) et `no.ts` (arv §§ 8, 9, 12 avec G daté, pliktdel 2/3 plafonnée à 15 G, uskifte 60 jours,
  skilsmisse, likedeling) ; `bareme.ts` (barèmes datés, +mois en fin de mois). 17 tests verts.
- 1 page de contenu : `src/content/se/arvskifte.ts` (sv + en) avec son outil `lib/minis/se-arvskifte.ts`.
- `npm run build` : OK (2 pages indexables, check-snippets 0 après correction du titre anglais). `npx vitest run` : 106 verts, 1 ignoré.
- Commit local bb0ac8a (+ suivants), aucun remote.

## Paramètres
Voir `reports/PLAN-PAGES.md` : SE et NO lus sur riksdagen.se / lovdata.no / nav.no (G 136 549 kr au 1.5.2026) ; **à relire** :
prisbasbelopp 2026/2027 (59 200 / 59 600 kr, repris de l'étude 13, URL exacte à mettre), frais de divorce SE (900 kr ?, non trouvé
sur domstol.se), 275 kr de Skatteverket (extrait), stämpelskatt sur gåva, arvsskatt / plus-values ; **tout DK et tout FI à lire**
(numéros consolidés DK non retrouvés ; Finlex illisible sans navigateur) sauf DVV avioehto 87 € (2026, lu).

## Ce qui reste (dans l'ordre)
1. Accueils `/sv/ /nb/ /da/ /fi/ /en/` (`src/pages/[lang]/index.astro` + `content/home/<pays>.ts`, outil propre à chaque accueil ;
   l'anglais compare les pays dont les paramètres sont lus), pages de service × 5 langues (about avec #editorial et #contact,
   method, terms, privacy, cookies : à rédiger à la main en sv/nb/da/fi, gen-legal-pages ne gère pas ces langues), widget (en) et
   `/embed/<outil>/`.
2. Pages SE restantes (9) puis NO (7) : moteurs déjà prêts pour la plupart ; un mini par page, jamais deux pages sur le même mini.
3. Lire DK puis FI sur la source (PLAN-PAGES.md, colonnes « à lire »), écrire `pays-dk.json`, `pays-fi.json`, moteurs + tests, pages.
4. `npm run check:statique` à 0. Premier passage (2026-11-26 20:11) : check-code, build, vitest (107 verts), typo-nbsp, check-legal OK ; **arrêt à check-seo** : 2 défauts de site (pas de page widget, pas de /embed/) ; contrôles suivants non atteints. Journal : `reports/nordicestatecalc-check-statique-2026-11-26.log`.
5. Charte §10.5 et favicon propre §19.1 (barre de menu en pétrole #14444A + filet jaune ; icône = drapeau SE générée : à redessiner,
   copie dans `_trame/icones-propres/` non faite).
6. SERP à refaire dans Chrome géolocalisé ; volumes page par page (non mesurés).
7. Phase de test (reportée par le brief) : testeurs naïfs, check:navigateur.

## Non vérifié
Rendu navigateur (aucun Playwright, consigne) ; contenu relu par un juriste nordique ; textes nb/da/fi : aucun écrit.

## Défauts de factory rencontrés
- `new-site.py` l. 196 (sitemap) : `item.links` pour toutes les LOCALES, `pair.paths[l]` indéfini sur un site à pages non miroir
  (corrigé dans le site par la copie de nordicdebtcalc).
- `new-site.py` l. 73 : une seule `CURRENCY` ; `params.exemple` unique (n° 16 de DEFAUTS-A-CORRIGER.md, confirmé).
- `_template` ne fournit ni `i18n/routes.ts`, `nav.ts`, `ui.ts` ni pages : chaque site recopie un voisin ; aucune version
  multi-langue sv/nb/da/fi dans la trame (gen-legal-pages : fr en de es nl seulement).
- Pas de sous-agent disponible (limite de 20 atteinte) et quota de recherche web partagé épuisé tôt : la vague parallèle de 20 agents
  rend la recherche documentaire impossible pour les derniers arrivés.
