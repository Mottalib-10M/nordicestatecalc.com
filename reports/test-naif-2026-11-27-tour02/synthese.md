# Synthèse — test naïf tour 02 — nordicestatecalc.com (commit 0f6696b, correctif D porté, 2026-11-27)

Un seul tour, aucune correction après le tour (brief de portage D). Chaque ligne est donc « non retenu pour ce tour » ;
la raison dit « à corriger » quand le défaut est réel. Chaque persona est arrivée sur SA page dans SA langue
(`--neuf=sv-SE / da-DK / fi-FI`), puis l'accueil de sa langue et une page voisine.

| Testeur | Persona | Clarté | Facilité | Utilité |
|---|---|---|---|---|
| 1 | Karin, 45 ans, Västerås (sv, arvskifte : mère veuve, 3 enfants, 1 400 000 kr) | 7 | 8 | 8 |
| 2 | Sofie, 24 ans, København (da, skilsmisse : d'accord, sans vilkårsforhandling) | 8 | 7 | 8 |
| 3 | Raija, 61 ans, Joensuu (fi, perukirja : décès le 9.10.2026) | 8 | 8 | 7 |
| **Moyenne** | | **7,67** | **7,67** | **7,67** |

Tour 01 : 6,33 / 6,33 / 7,33. Seuil (aucune note < 6, chaque moyenne ≥ 7) : **atteint**.

## Difficultés

| Difficulté | Testeurs | Décision | Raison |
|---|---|---|---|
| Page bouppteckning ouverte après son cas : date du jour et 1 400 000 kr repris sans dire que ce sont des valeurs d'exemple / mémorisées ; risque de garder une mauvaise date | 1 | non retenu pour ce tour | à corriger : dire au-dessus de l'outil que la date est un exemple (aujourd'hui) et d'où vient le montant repris |
| « Den dödes del efter bodelning och skulder » obscur pour une veuve (pas de bodelning ; frais d'obsèques ?) | 1 | non retenu pour ce tour | à corriger : libellé selon « gift », aide d'une ligne sourcée (ÄB) sur ce qui se déduit |
| « Nästa steg » chargé de jargon (dödsbodelägare, tingsrätten, skiftesman) | 1 | non retenu pour ce tour | à corriger : glose courte entre parenthèses |
| Résultat sans explication (parts égales, arrondi 3 × 466 667, sans testament, pas d'impôt) | 1 | non retenu pour ce tour | à corriger : une ligne d'explication sous le chiffre |
| Texte et exemple de la page arvskifte centrés sur le défunt marié | 1 | non retenu pour ce tour | à corriger : texte sous le résultat conditionné au choix « Nej » |
| Qui paie les 875 kr, et quand est-on vraiment divorcés | 2 | non retenu pour ce tour | à corriger si une source lue le dit (BEK gebyr, borger.dk) ; sinon rien |
| Prix 2027 (915 kr) seulement dans un repli ; « Beløbet gælder til og med 31. december 2026 » seul visible | 2 | non retenu pour ce tour | à corriger : citer le montant 2027 à côté de la phrase de validité |
| « vilkårsforhandling » encore technique malgré l'aide sous la question | 2 | non retenu pour ce tour | à corriger : reformuler la question elle-même |
| Boutons d'année 2026 / 2027 non enfoncés, « Eksempel: 2026 » fait croire à un champ vide | 2 | non retenu pour ce tour | défaut de trame (choixPresse : valeur d'exemple non enfoncée) ; à noter pour la factory |
| Résultat au conditionnel (« Er I også enige om vilkårene… ») après avoir dit qu'ils sont d'accord | 2 | non retenu pour ce tour | à corriger : phrase selon la réponse « vf » |
| Trois champs de date pour une réponse sans date (cas d'accord) | 2 | non retenu pour ce tour | à corriger : date seulement pour le gebyr (année) ou après « Nej » |
| Page ægtepagt hors de son cas (contrat avant mariage), deux champs au même nom | 2 | non retenu pour ce tour | à corriger : libellés distincts ; page voisine choisie par le parcours de test |
| Accueil da : bouton « En forælder er død » paraît choisi (contour de focus) ; texte surtout sur le décès | 2 | non retenu pour ce tour | à corriger : style de focus du bouton non choisi |
| « Seuraava vaihe » parle de l'après-réunion, pas de ce qu'il faut faire d'abord (organiser, inviter, 2 uskottua miestä) | 3 | non retenu pour ce tour | à corriger : première étape tirée de vero.fi / suomi.fi (déjà lus) |
| Pas de « jours restants » | 3 | non retenu pour ce tour | à corriger : ligne « X päivää jäljellä » calculée par l'outil |
| Elle ne se reconnaît pas comme l'organisatrice (« se osakas, jonka hoidettavana pesän omaisuus on ») | 3 | non retenu pour ce tour | à corriger : reformuler (PK 20:1) |
| « Toimittajat » lu « journalistes » ; qui peut être uskottu mies | 3 | non retenu pour ce tour | à corriger : libellé « Perunkirjoituksen toimittajat » ; qui peut l'être seulement si une source lue le dit |
| « Jälkimmäinen päivä… » obscur | 3 | non retenu pour ce tour | à corriger : phrase courte |
| Biens du conjoint survivant au perukirja enfouis | 3 | non retenu pour ce tour | à corriger : le dire sous le résultat |
| « Leski ei peri » effrayant lu seul (accueil fi) | 3 | non retenu pour ce tour | à corriger : phrase rassurante (droit au logement, ositus) collée |
| Outil perintö demande un montant inconnu avant le perunkirjoitus | 3 | non retenu pour ce tour | à corriger : aide « montant estimé, précisé au perunkirjoitus » |
