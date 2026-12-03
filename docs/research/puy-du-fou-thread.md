# Le fil r/france du voyage scolaire au Puy du Fou

Ticket de recherche #5 de `cbenz/retruco-ng`. Objectif : retrouver l'URL du fil r/france sur lequel
la mesure citée dans `docs/idea.md` a été faite (788 commentaires, 44 % des commentaires portant
l'un de 10 arguments canoniques, environ 36 reformulations par argument, 4 % de cette redondance
détectée par similarité lexicale).

Recherche menée le 3 décembre 2026 (horloge système, UTC).

## Verdict

Le fil est retrouvé.

| Champ | Valeur |
| --- | --- |
| identifiant | `1ws9nu6` |
| URL | https://www.reddit.com/r/france/comments/1ws9nu6/ |
| permalien | `/r/france/comments/1ws9nu6/lécole_de_mes_enfants_organise_une_sortie_au_puy/` |
| titre | « L'école de mes enfants organise une sortie au Puy du Fou » |
| sous-reddit, flair | r/france, « Société » |
| auteur | u/No-Entertainment-729 |
| publication | 2026-09-28T09:09:59Z ; dernier commentaire 2026-10-05 |
| commentaires archivés | 884 objets (`comments/search`, cohérent avec `comments/tree` : 885 nœuds) |
| dont corps exploitable | 589 |
| dont corps remplacés par `[removed]` | 292 (modération r/france), 1 `[deleted]`, 2 messages de retrait type |
| score du post | 207, `upvote_ratio` 0,63 |

Le compte de 788 tombe pendant la vie du fil, le 2026-10-02 : la mesure a donc été faite sur un fil
encore actif, et l'archive contient aujourd'hui 96 objets de plus. Détail et calcul en
« Réconciliation avec les chiffres de la mesure ».

## Ce qu'on cherchait

Formulation exacte dans `docs/idea.md`, section « Problem » :

> Measured on an r/france thread (788 comments, a school trip to Puy du Fou): 44% of comments
> carried one of 10 canonical arguments, about 36 rewordings per argument. Lexical similarity
> detected only 4% of that: the redundancy is pragmatic, not textual.

Trois questions distinguées par l'auteur de la note (fait, institution, agent) et cinq références
philosophiques (Weber, Walton sur le *tu quoque*, Wolf, Murphy, Hirschman) : la structure du fil
retenu correspond, on le voit plus bas.

## Accès réseau

L'API Reddit est fermée, comme prévu dans `docs/idea.md`.

| Service | Test | Résultat |
| --- | --- | --- |
| Reddit (`www.reddit.com/comments/1ws9nu6.json`) | `curl -A Mozilla/5.0` | HTTP 403, page « Blocked » |
| arctic-shift, endpoints `posts/search`, `comments/search`, `comments/tree` | plusieurs dizaines d'appels | HTTP 200 ; limitation de débit fréquente (429), et 422 « Timeout. Maybe slow down a bit » sur la recherche par mot-clé dans un sous-reddit très actif |
| pullpush, `reddit/search/comment` | pagination par `before` | HTTP 200, comptes cohérents avec arctic-shift à quelques objets près (880 contre 884) |

Les deux services d'archive ont répondu. Aucune recherche n'a été inventée ; les appels qui ont
échoué sont notés plus bas.

## Requêtes réellement exécutées

Base : `https://arctic-shift.photon-reddit.com`. Documentation des paramètres : `api/README.md` du
dépôt `ArthurHeitmann/arctic_shift`.

| # | Endpoint | Paramètres | Résultat |
| --- | --- | --- | --- |
| 1 | `/api/posts/search` | `subreddit=france&query=puy+du+fou&limit=10` | 10 posts, dont le candidat `1ws9nu6` |
| 2 | `/api/posts/search` | `subreddit=france&query=puy+du+fou&limit=100&sort=desc` | 95 posts |
| 3 | `/api/posts/search` | `subreddit=france&title=puy+du+fou&limit=100&sort=desc` | 80 posts |
| 4 | `/api/posts/search` | `subreddit=france&query=voyage+scolaire&limit=100&sort=desc` | 38 posts |
| 5 | `/api/posts/search` | `subreddit=france&query=sortie+scolaire&limit=100&sort=desc` | 68 posts |
| 6 | `/api/posts/search` | `subreddit=france&query=sortie+scolaire+puy+du+fou` | 0 résultat, puis 422 |
| 7 | `/api/posts/search` | `subreddit=france&after=AAAA-01-01&before=AAAA+1-01-01&limit=100&sort=asc` avec `title` et `query` = `puy du fou`, pour chaque année 2011 à 2026 | 86 posts uniques mentionnant « puy du fou » dans le titre ou le selftext ; fenêtres 2011, 2013, 2015, 2018, 2021, 2022, 2023, 2026 revenues en 422 ou 429 pour l'un des deux champs |
| 8 | `/api/comments/search` | `link_id=1ws9nu6&limit=100&sort=asc`, pagination par `after=<created_utc>` | 884 commentaires uniques |
| 9 | `/api/comments/search` | idem pour `1bn9pkv` (896) et `1m4rak7` (485) | comptes des candidats |
| 10 | `/api/comments/tree` | `link_id=t3_1ws9nu6&limit=9999` | 885 nœuds, 1,7 Mo, aucun commentaire replié |
| 11 | `/api/comments/search` | `subreddit=france&body=puy+du+fou&limit=100&sort=desc` | 422 : recherche plein texte refusée sur un sous-reddit de cette taille |
| 12 | `https://api.pullpush.io/reddit/search/comment/` | `link_id=1ws9nu6&size=100`, pagination par `before` | 880 commentaires, 583 avec corps |
| 13 | `https://api.pullpush.io/reddit/search/comment/` | idem `link_id=1bn9pkv` | 896 commentaires, 675 avec corps |
| 14 | `www.reddit.com/comments/1ws9nu6.json` | `limit=1` | 403 |

Bornes de dates utilisées : les posts, sans borne au départ (tri décroissant, `limit=100`), puis par
fenêtres annuelles du 1er janvier au 1er janvier suivant pour épuiser la liste. Les commentaires,
sans borne, l'ordre croissant `created_utc` servant de curseur de pagination.

## Candidats examinés

Les posts r/france mentionnant le Puy du Fou et approchant la taille mesurée, triés par nombre de
commentaires :

| id | date | commentaires (snapshot) | titre | pourquoi il ne colle pas |
| --- | --- | --- | --- | --- |
| `1ws9nu6` | 2026-09-28 | 656 le 29/09, 884 archivés | L'école de mes enfants organise une sortie au Puy du Fou | **retenu** |
| `1bn9pkv` | 2024-03-25 | 822 (896 archivés) | En vrai, le Puy du Fou, c'est quand même un peu chaud, non ? | débat sur le parc et son idéologie, pas un voyage scolaire ; la question « agent » (que faire, moi) n'y structure rien |
| `1m4rak7` | 2025-07-20 | 481 | C'est quoi le délire avec le Puy du Fou ? | demande d'explication, pas de situation personnelle |
| `1ee5zhz` | 2024-07-28 | 408 | Ca vaut la peine le Puy du Fou? | conseil touristique |
| `tqa5di` | 2022-03-28 | 364 | En sortie scolaire, les accompagnateurs faisaient chanter Jul aux élèves de primaire | sortie scolaire, aucun rapport avec le Puy du Fou |
| `cdyxbw` | 2019-07-16 | 228 | Je suis allé au Puy du Fou | récit de visite |
| `1tw1zk3` | 2026-06-03 | 170 | Puis du fou | fil à faible contenu |
| `1m5csrm`, `1m5dj6x` | 2025-07-21 | 273, 67 | Ivre, r/france propulse un fake / une erreur en tête des posts populaires | méta-fil sur la modération du sub |
| `1y58vw1` | 2026-11-25 | 132 | « Dommage que la politique s'invite dans un projet pédagogique » : des écoliers privés de Puy du Fou | article de presse postérieur à la mesure, et sur des enfants privés du voyage |

Le fil `1ws9nu6` est le seul post r/france qui raconte un voyage scolaire au Puy du Fou. Son selftext
pose exactement les trois questions de la note : le fait (« ça me pose de gros problèmes, notamment
le fait d'y envoyer mes enfants »), l'institution (« c'est une école publique », « 600 bornes »,
« donner de l'argent à ce parc ») et l'agent (« Est-ce que j'en fais trop ? », la pression des trois
enfants qui annuleraient la sortie). Les arguments qui reviennent dans les commentaires reprennent
les références de la note : le droit au paradoxe et la cohérence des convictions (Weber), le
« tu fais pareil avec Volkswagen / McDo » (*tu quoque*, Walton), « c'est un bon moment pour les
enfants, ils en garderont des souvenirs » (Wolf), « tu n'as pas à porter toute la charge, parles-en
aux autres parents » (Murphy), boycott contre contre-discours (Hirschman).

## Réconciliation avec les chiffres de la mesure

### 788 commentaires

L'archive donne le total final, 884 objets. Le fil a vécu huit jours. Cumul des commentaires
archivés par jour :

| jour | ajoutés ce jour | cumul |
| --- | --- | --- |
| 2026-09-28 | 596 | 596 |
| 2026-09-29 | 74 | 670 |
| 2026-09-30 | 7 | 677 |
| 2026-10-01 | 68 | 745 |
| 2026-10-02 | 64 | 809 |
| 2026-10-03 | 35 | 844 |
| 2026-10-04 | 35 | 879 |
| 2026-10-05 | 5 | 884 |

788 se situe dans la journée du 2 octobre. La mesure a donc été faite sur un fil encore actif, ce
qui explique l'écart avec les 884 objets présents aujourd'hui. Le champ `num_comments` du post
(656) n'aide pas : le snapshot du post dans l'archive date du 2026-09-29, soit un jour après la
publication, quand le fil comptait environ 670 commentaires.

Aucun filtrage simple ne reproduit 788 sur l'état final : 884 moins les 292 corps remplacés par
`[removed]` donne 592, et 736 commentaires ont un score strictement positif. L'explication par la
date est la seule qui tienne.

### 44 % des commentaires, 10 arguments, 36 reformulations par argument

Sans la liste des 10 arguments canoniques, la mesure ne peut pas être reproduite à l'identique. En
guise de contrôle, dix familles de marqueurs ont été écrites à partir des arguments visibles dans
le fil (plaisir des enfants, propagande historique, argent et privé, boycott, *tu quoque*, pression
et annulation, école publique, dialogue avec les enseignants, autorisation parentale, cohérence des
convictions). 316 des 589 commentaires à corps exploitable touchent au moins une famille, soit
53,7 %. La répartition va de 11 à 134 commentaires par famille, moyenne 55. L'ordre de grandeur de
« environ 36 reformulations par argument » est donc compatible, mais ce chiffre reste celui de la
mesure d'origine, pas une valeur recalculée ici.

### 4 % de redondance détectée par similarité lexicale

Contrôle indicatif : similarité cosinus sur TF-IDF entre les 589 commentaires, paires au-dessus de
0,25 seulement. 60 commentaires (10,2 %) ont un quasi-doublon à 0,5 ou plus, 97 (16,4 %) à 0,4 ou
plus, et ces quasi-doublons sont surtout des citations en bloc de la réponse parente, des « Oui »,
ou les messages de retrait de la modération. Le désaccord sur le fond, lui, se reformule avec
d'autres mots et reste invisible à ce seuil : la direction de la mesure tient.

## Échantillon

`docs/research/data/puy-du-fou-sample.json`, 30 commentaires en JSON, champs `id`, `parent_id`,
`score`, `created_utc` (plus `created` en ISO, `author`, `link_id`, `permalink`, `body`). Sélection
déterministe : 14 commentaires racine les mieux notés, 4 racines médianes, 8 réponses les mieux
notées, 4 réponses médianes, corps supprimés et messages de retrait exclus. 18 racines,
12 réponses, 30 identifiants distincts, 21 Ko.

Trois exemples de ce que portent les champs :

- `pck39nb`, `parent_id` `t3_1ws9nu6`, score 166, `created_utc` 1790596209 : « autant sur le côté
  historique c'est de la propagande de mensonges, autant les gamins vont y passer un bon moment ».
  Deux arguments canoniques dans un seul commentaire, sans citation de l'un par l'autre.
- `pck1aln`, racine, score 242 : le parc est une bonne attraction et un mauvais parc historique,
  « tu peux très bien en discuter avec eux après ». Le `parent_id` montre que la discussion se
  poursuit en réponse directe, ce qui sert la reconstruction du graphe d'arguments.
- `pcked58`, racine, score 59 : « il n'y a pas beaucoup plus de prosélytisme au parc que chez
  McDonald's, sinon je ne roule plus en Volkswagen », le *tu quoque* à l'état brut.

Le couple `parent_id` / `created_utc` suffit à reconstruire l'arbre des réponses ; 314 racines dans
l'archive, dont 151 avec un corps exploitable, et une profondeur maximale de 11.

## Limites

- 292 commentaires sur 884 ont leur corps remplacé par `[removed]` : ils comptent dans le total mais
  ne portent plus d'argument. La mesure d'origine en a peut-être vu une partie avant leur retrait,
  ce qui rend tout recomptage exact impossible.
- arctic-shift limite la recherche par mot-clé dans r/france (422 et 429). Six fenêtres annuelles
  sur seize ont échoué sur l'un des deux champs (`title`, `query`) ; la liste des posts mentionnant
  le Puy du Fou est donc incomplète à la marge, pas au point de manquer un fil de 2026 trouvé dès
  la première requête.
- La recherche plein texte sur les commentaires de r/france est refusée par le service : impossible
  de retrouver un fil où le Puy du Fou n'apparaîtrait que dans les réponses, sous un titre sans
  rapport. Aucun indice ne pousse dans cette direction.
- Le pipeline exact de la mesure de `docs/idea.md` n'est pas documenté, donc le compte de 788 est
  expliqué par la date, pas reproduit.

## Repli, si ce fil ne convenait pas

`1bn9pkv`, « En vrai, le Puy du Fou, c'est quand même un peu chaud, non ? », r/france, 2024-03-25,
822 commentaires au snapshot, 896 archivés, 675 avec corps, 202 racines exploitables. Même sujet et
même controverse, avec un versant « fait » plus riche (idéologie du parc, spectacles, presse) et un
versant « agent » plus pauvre : la question « que dois-je faire, moi, dans ma situation » n'y est
pas posée. Les mêmes mesures seraient à refaire sur ce fil : compter les commentaires à corps
exploitable (675), annoter les arguments canoniques, puis tester le rappel de la similarité
lexicale sur ces annotations.
