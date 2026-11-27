# Synthèse — test naïf tour 01 — nordicestatecalc.com (commit ea5be60, 2026-11-27)

Consigne de l'éditeur : un seul tour, aucune correction après le tour. Chaque ligne est donc « non retenu pour ce tour » ;
la raison dit « à corriger » quand le défaut est réel.

| Testeur | Persona | Clarté | Facilité | Utilité |
|---|---|---|---|---|
| 1 | Annika, 45 ans, Örebro (sv, arvskifte) | 7 | 7 | 7 |
| 2 | Mads, 24 ans, København (da, skilsmisse) | 6 | 6 | 7 |
| 3 | Pirjo, 61 ans, Kuopio (fi, perukirja) | 6 | 6 | 8 |
| **Moyenne** | | **6,33** | **6,33** | **7,33** |

Seuil (aucune note < 6, chaque moyenne ≥ 7) : **non atteint** (Clarté et Facilité à 6,33).

## Difficultés

| Difficulté | Testeurs | Décision | Raison |
|---|---|---|---|
| Arrivée sur l'accueil suédois depuis un résultat Google danois ou finnois ; « Dansk » / « Suomi » seulement dans le menu ☰ | 2, 3 | non retenu pour ce tour | à corriger : en partie artefact du parcours (accueil `/` → `/sv/`, une personne venue de Google arrive sur sa page) ; mais la racine devrait suivre la langue du navigateur ou montrer les quatre langues sans ouvrir le menu |
| Cadre « Eksempel: en gift forælder dør… » resté au-dessus du résultat après les réponses (page skilsmisse, et texte de décès sur une page de divorce) | 2 | non retenu pour ce tour | à corriger : le bandeau d'exemple doit disparaître dès qu'un choix est fait, et l'exemple d'une page divorce ne doit pas parler de décès |
| Dates « si le décès avait lieu aujourd'hui » (26 février / 26 mars 2027) sous l'outil perukirja, contraires au résultat du cas | 3 | non retenu pour ce tour | à corriger : le texte sous l'outil doit reprendre les dates du résultat affiché, ou dire nettement qu'il s'agit d'un autre exemple |
| Aucune étape suivante sous le résultat (bouppteckning → Skatteverket → arvskifte ; demande au Familieretshuset ; envoi du perukirja) | 1, 2, 3 | non retenu pour ce tour | à corriger : une ligne « Et ensuite » avec lien vers la page suivante ou l'autorité, sous chaque résultat |
| Texte des replis de l'arvskifte qui parle du conjoint et des särkullbarn alors que « pas marié » est choisi | 1 | non retenu pour ce tour | à corriger : texte sous le résultat conditionné au choix |
| « Ditt val stannar bara på den här enheten… Glöm det » mal compris (« laisse tomber ») | 1 | non retenu pour ce tour | à corriger : « Radera mina svar » (et équivalents nb/da/fi) ; le libellé vient de la trame (correctif C) |
| Champ « Den dödes del efter bodelning och skulder » et « Var den döde gift? » sur Ja par défaut : un parent veuf n'est jamais nommé | 1 | non retenu pour ce tour | à corriger : « Nej (ogift, änka eller änkling) » |
| Page arvskifte suédoise sans « Relaterade sidor » vers bouppteckning | 1 | non retenu pour ce tour | à corriger : bloc de pages liées comme sur da/fi |
| « Arvsskatt och vinstskatt » au menu fait craindre un impôt ; « Arvsskatten är avskaffad » caché dans un repli | 1 | non retenu pour ce tour | à corriger : le dire dans le lien ou le chapeau |
| « Tout de suite ? » : le résultat dit « uden ventetid » au lieu de « med det samme » ; prix 2027 (915 kr) absent du résultat ; trois champs de date avant les deux questions décisives | 2 | non retenu pour ce tour | à corriger : questions décisives d'abord, réponse en mots simples, prix 2027 si la date de demande tombe en 2027 |
| « vilkårsforhandling » non expliqué à côté de la question | 2 | non retenu pour ce tour | à corriger : une demi-ligne d'aide sous la question |
| Second délai du perukirja (un mois après l'inventaire si fait plus tôt) trop dense ; pas de « jours restants » ni de « comment l'envoyer » | 3 | non retenu pour ce tour | à corriger : phrase courte + lien OmaVero |
| Accueil finnois chargé de jargon (rintaperillinen, lakiosavaatimus, tiedoksianto), tarifs de divorce dans un paragraphe sur le décès | 3 | non retenu pour ce tour | à corriger : glose courte entre parenthèses, paragraphes séparés |
| « Toimittajat: 2 uskottua miestä » sans dire qui ils sont | 3 | non retenu pour ce tour | à corriger : « kaksi ulkopuolista henkilöä, esim. tuttava tai pankin edustaja » |
| Exemple familial (« puoliso, kaksi lasta ») sur un outil qui ne demande que des dates | 3 | non retenu pour ce tour | à corriger : exemple réduit à la date |
| Le nom « Estate » et les pages liées font croire à un site sur les décès seulement | 2 | non retenu pour ce tour | choix de marque et de charte : à l'éditeur |
