# Plan de test — nordicestatecalc.com (site n° 28) — écrit le 2026-11-26, rien n'a encore été vu dans un navigateur

Succession, procuration, divorce en Suède, Norvège, Danemark, Finlande. Chaque page existe dans la langue de son pays
et en anglais. **Il faut donc un passage de captures par langue : cinq passages** (sv, nb, da, fi, en), chacun avec ses
trois testeurs, qui lisent la langue du passage.

- Dossier du site : `~/Documents/GitHub/a-publier/Mottalib-10M/nordicestatecalc.com`
- Port : **6528** (`npm run preview`, après `npm run build`)
- `--site=nordicestatecalc.com` (présent dans l'adresse canonique de chaque page)
- `--langue=` : `sv-SE`, `nb-NO`, `da-DK`, `fi-FI`, `en-GB`
- Commande d'un passage (sous le verrou, après les contrôles navigateur) :
  `bash ~/Documents/GitHub/_trame/test-naif/check-puis-captures.sh <site> 6528 <site>/reports/test-naif-AAAA-MM-JJ-<langue>/captures --langue=<…> --site=nordicestatecalc.com <chemins et cas ci-dessous>`

## Mise à jour du 2026-11-27 (portage du correctif D) — prime sur les gestes plus bas

- Toute question à 5 options au plus est un bouton, même réglée d'avance (marié, nombre d'enfants 0-4, année
  d'une liste de 2 ans) : `cliquer=[data-choix=<champ>-<valeur>]`, plus `choisir=` (seuls le mois et une liste d'années
  de 6 restent des `<select>`). Ex. arvskifte : `cliquer=[data-choix=gift-0]|cliquer=[data-choix=barn-3]`.
- Chaque persona arrive sur SA page dans SA langue (`--neuf=sv-SE`, `--neuf=da-DK`, `--neuf=fi-FI`), sans passer par
  l'accueil suédois ; puis l'accueil de sa langue (lien de langue visible en haut) et une page voisine.
- Tour 02 (3 testeurs) :
  `--neuf=sv-SE '/sv/arvskifte/|taper=#outil-se-arvskifte-kvar=1400000|cliquer=[data-choix=gift-0]|cliquer=[data-choix=barn-3]' /sv/ /sv/bouppteckning/`
  `--neuf=da-DK '/da/skilsmisse/|cliquer=[data-choix=enige-1]|cliquer=[data-choix=vf-2]' /da/ /da/aegtepagt/`
  `--neuf=fi-FI '/fi/perukirja/|taper=#outil-fi-perukirja-dag=9|choisir=#outil-fi-perukirja-m=10' /fi/ /fi/perinto/`

## Les gestes (lus dans le HTML du build)

- Champ montant ou jour : `taper=#outil-<outil>-<champ>=<valeur>` (sur l'accueil le préfixe est `accueil` : `#accueil-nordic-compare-estate`).
- Liste (`<select>`, valeur d'avance : mois, année, « marié ? », nombre d'enfants) : `choisir=#outil-<outil>-<champ>=<valeur>`.
- Choix décisif sans valeur d'avance (boutons, `[data-boutons] button`) : chaque bouton porte `data-choix="<champ>-<valeur>"`,
  oui = 1, non = 2 : `cliquer=[data-choix=enige-1]`. Tant qu'un de ces choix est vide, l'outil affiche la question à la
  place du résultat : le cas doit donc cliquer TOUS les boutons de la page.
- Un geste qui ne change pas l'écran est une anomalie du script : ne retape jamais la valeur déjà affichée
  (2 000 000 kr, 200 000 €, 2 enfants, « marié : oui », la date du jour).
- Replis : la capture « -replis » ouvre tout ; `ouvrir=[data-sources]` pour les sources d'un outil.

## À regarder en premier (jamais vu en navigateur)

1. La charte neuve (rouge #BA0C2F, marine #00205B, sombre #0A1633) : en-tête, bandeau, carte de l'outil, pied, à 390 px et
   au bureau ; `check-contraste.mjs` (le calcul `node scripts/contraste-charte.mjs` donne AA partout, mais il ne voit pas la page).
2. L'en-tête à 390 px : sur les cinq accueils, les quatre autres langues sont rangées en tête du menu ☰, en toutes lettres ;
   sur une page de contenu, une seule langue reste dans l'en-tête (« English », « Svenska »…). Vérifier qu'il ne déborde pas.
3. L'en-tête à 1 024 px en anglais (quatre pays + quatre codes de langue).
4. Les outils à boutons : au premier écran ils montrent la question, pas un exemple chiffré. Vérifier que cela se comprend.
5. La phrase « ce montant vaut jusqu'au … » sous les résultats norvégiens (30 avril 2027) et danois (31 décembre 2026).

## Passage 1 — suédois (`--langue=sv-SE`)

Chemins : `/sv/ /sv/bouppteckning/ /sv/arvskifte/ /sv/skilsmassa/ /sv/testamente/ /sv/samboavtal/ /sv/om-oss/`, puis :

| Persona | Son cas | Geste après `--neuf` |
|---|---|---|
| 1. Cœur de cible, 45 ans, salariée à Örebro | Sa mère, veuve, est morte ; trois enfants ; 1 400 000 kr | `'/sv/arvskifte/\|taper=#outil-se-arvskifte-kvar=1400000\|choisir=#outil-se-arvskifte-gift=0\|choisir=#outil-se-arvskifte-barn=3'` |
| 2. Pressé, 24 ans, Göteborg | Lui et sa femme veulent divorcer tous les deux, pas d'enfant | `'/sv/skilsmassa/\|cliquer=[data-choix=bada-1]\|cliquer=[data-choix=barn-2]'` |
| 3. Senior méfiante, 61 ans, Sundsvall | Son mari est mort le 14 octobre 2026 ; une maison ; 2 600 000 kr | `'/sv/bouppteckning/\|taper=#outil-se-bouppteckning-dag=14\|choisir=#outil-se-bouppteckning-m=10\|taper=#outil-se-bouppteckning-till=2600000\|cliquer=[data-choix=fast-1]'` |

## Passage 2 — norvégien (`--langue=nb-NO`)

Chemins : `/nb/ /nb/arv/ /nb/testament/ /nb/uskiftet-bo/ /nb/skilsmisse/ /nb/fremtidsfullmakt/ /nb/om-oss/`, puis :

| Persona | Son cas | Geste après `--neuf` |
|---|---|---|
| 1. Cœur de cible, 45 ans, Bergen | Son père, marié, est mort ; trois enfants ; 3 200 000 kr | `'/nb/arv/\|taper=#outil-no-arv-formue=3200000\|choisir=#outil-no-arv-barn=3'` |
| 2. Pressé, 24 ans, Oslo | Séparation accordée le 1er septembre 2026, pas d'enfant | `'/nb/skilsmisse/\|cliquer=[data-choix=sep-1]\|taper=#outil-no-skilsmisse-dag=1\|choisir=#outil-no-skilsmisse-m=9\|cliquer=[data-choix=barn-2]'` |
| 3. Senior méfiant, 61 ans, Trondheim | A écrit une fremtidsfullmakt : signée, deux témoins présents ensemble, sa fille (fullmektig) n'est pas témoin, tous majeurs | `'/nb/fremtidsfullmakt/\|cliquer=[data-choix=skr-1]\|cliquer=[data-choix=vit-1]\|cliquer=[data-choix=fm-2]\|cliquer=[data-choix=alder-1]'` |

## Passage 3 — danois (`--langue=da-DK`)

Chemins : `/da/ /da/doedsbo/ /da/arv/ /da/arveafgift/ /da/skilsmisse/ /da/fremtidsfuldmagt/ /da/kontakt-og-om-os/`, puis :

| Persona | Son cas | Geste après `--neuf` |
|---|---|---|
| 1. Cœur de cible, 45 ans, Aarhus | Sa mère est morte en 2026 ; 1 800 000 kr pour trois enfants : quelle boafgift ? | `'/da/arveafgift/\|taper=#outil-dk-arveafgift-arv=1800000\|choisir=#outil-dk-arveafgift-boern=3'` |
| 2. Pressée, 24 ans, København | Elle et son mari sont d'accord pour divorcer, sans réunion sur les conditions | `'/da/skilsmisse/\|cliquer=[data-choix=enige-1]\|cliquer=[data-choix=vf-2]'` |
| 3. Senior méfiant, 61 ans, Odense | Fremtidsfuldmagt créée dans le registre, pas encore passée devant le notar, fils majeur désigné | `'/da/fremtidsfuldmagt/\|cliquer=[data-choix=reg-1]\|cliquer=[data-choix=notar-2]\|cliquer=[data-choix=fm-1]'` |

## Passage 4 — finnois (`--langue=fi-FI`)

Chemins : `/fi/ /fi/perinto/ /fi/perukirja/ /fi/kuolinpesa/ /fi/avioero/ /fi/valtakirja-kuolinpesa/ /fi/tietoa/`, puis :

| Persona | Son cas | Geste après `--neuf` |
|---|---|---|
| 1. Cœur de cible, 45 ans, Tampere | Son père, marié, est mort en 2026 ; trois enfants ; 260 000 € | `'/fi/perinto/\|taper=#outil-fi-perinto-jaamisto=260000\|choisir=#outil-fi-perinto-lapset=3'` |
| 2. Pressé, 24 ans, Helsinki | Demande de divorce déposée le 3 novembre 2026, ils vivent encore ensemble | `'/fi/avioero/\|taper=#outil-fi-avioero-dag=3\|cliquer=[data-choix=erillaan-2]'` |
| 3. Senior méfiante, 61 ans, Kuopio | Son mari est mort le 9 octobre 2026 : pour quand le perunkirjoitus ? | `'/fi/perukirja/\|taper=#outil-fi-perukirja-dag=9\|choisir=#outil-fi-perukirja-m=10'` |

## Passage 5 — anglais (`--langue=en-GB`)

Chemins : `/en/ /en/sweden/estate-inventory/ /en/norway/inheritance/ /en/denmark/inheritance-tax/ /en/finland/inheritance/ /en/denmark/undivided-estate/ /en/about/`
(`/en/denmark/undivided-estate/` est une des cinq pages hors menu : vérifier qu'on la trouve depuis l'accueil), puis :

| Persona | Son cas | Geste après `--neuf` |
|---|---|---|
| 1. Cœur de cible, 45 ans, Britannique à Copenhague | Son mari danois est mort ; un enfant ; 1 500 000 kr | `'/en/\|cliquer=[data-choix=land-3]\|taper=#accueil-nordic-compare-estate=1500000\|choisir=#accueil-nordic-compare-barn=1'` |
| 2. Pressé, 24 ans, Irlandais à Stockholm | Se sépare de sa sambo : appartement commun 3 000 000 kr, prêt 1 800 000 kr, pas d'accord écrit | `'/en/sweden/cohabitation-agreement/\|taper=#outil-se-sambo-bo=3000000\|taper=#outil-se-sambo-skuld=1800000\|cliquer=[data-choix=dod-2]\|cliquer=[data-choix=avtal-2]'` |
| 3. Senior méfiante, 61 ans, Britannique à Stavanger | Son mari norvégien est mort le 5 octobre 2026, pas d'enfant d'une autre union : peut-elle rester en uskifte ? | `'/en/norway/undivided-estate/\|taper=#outil-no-uskifte-dag=5\|choisir=#outil-no-uskifte-m=10\|cliquer=[data-choix=sar-2]'` |

## Consigne aux testeurs : ce qu'il faut leur dire

- Avant le site, la personne a seulement vu un résultat Google (titre et description de la page de son cas).
- Les captures de son cas sont celles d'un téléphone neuf, avec les valeurs du tableau tapées : les recopier dans la consigne.
- Les pages capturées avant son cas montrent l'exemple du site (un parent marié meurt, deux enfants, 2 000 000 kr ou
  200 000 €) ou, pour les outils à boutons, la question sans résultat : le dire, sinon ils compareront avec leur cas.
- Relire soi-même les captures des trois cas avant de lancer les testeurs : le résultat doit avoir changé après chaque geste.
- Un cas dont la date est passée (octobre 2026) reste valable tant que l'année 2026 est dans la liste ; si le test a lieu
  en 2027, garder les mêmes dates (la liste remonte quatre ans en arrière).
