# Lire un fil contesté comme un graphe d'arguments

Exploré, pas démarré. L'idée : lire un fil contesté comme un graphe d'arguments plutôt que comme une
suite chronologique de commentaires, et laisser chacun tenir son propre graphe pour le superposer à
celui des autres.

Ce document fusionne trois notes : la note d'origine du dépôt (la mesure d'un fil Reddit et le
diagnostic des trois questions), la note `atlas-politique-courants-positions` du 11 novembre 2026
(le pivot vers une plateforme à couches, le modèle métier), et un paragraphe d'inbox sur les
relations, les facettes et les claims attribués.

## Le problème

- Sur un sujet contesté, un fil Reddit coûte des heures de lecture pour retrouver les mêmes
  arguments, reformulés encore et encore.
- Mesure sur un fil r/france (788 commentaires, un voyage scolaire au Puy du Fou) : 44 % des
  commentaires portaient l'un de 10 arguments canoniques, soit environ 36 reformulations par
  argument. La similarité lexicale n'en détectait que 4 % : la redondance est pragmatique, pas
  textuelle.

## Le diagnostic qui justifie l'outil

Un fil confond sans arrêt trois questions distinctes ; les gens croient se contredire alors qu'ils
répondent à des questions différentes, chacun gagnant l'une et perdant les autres.

- fait — le lieu est-il idéologiquement marqué ? (arbitrable)
- institution — une école publique doit-elle organiser ce voyage ? (normatif)
- agent — que doit faire cette personne, avec ses ressources et sa situation ? (normatif)

Séparer les nœuds de fait arbitrable des nœuds de norme non arbitrable est la fonction qui arrête la
boucle. Un meilleur résumé ne la remplace pas.

## Le pivot : des cartes, pas une carte

La version précédente de cette note décrivait un atlas éditorial des courants politiques, avec un
comparateur de positions en premier livrable : le lecteur y arrivait en dernier. L'utilisateur
devient le point de départ, et l'atlas des courants passe au rang de couche parmi d'autres.

L'ancienne version supposait qu'on pouvait établir une carte de référence, puis y situer les gens.
Elle supposait donc une position juste, au moins sur la structure. La nouvelle version part de
l'inverse : il n'y a pas de carte de référence, il y a des cartes, et l'intérêt est dans ce qu'elles
ont en commun et dans ce qui les sépare.

Trois conséquences concrètes.

- **Le noyau est un graphe par personne, pas un catalogue.** Le contenu de départ d'un compte, ce
  sont ses propres affirmations. L'atlas est le lieu où elles rencontrent celles des autres.
- **Aucun score de vérité, aucune note de proximité comme résultat principal.** Un score de
  similarité transforme une vision du monde en étiquette, et l'étiquette est exactement ce que la
  note reprochait aux comparateurs électoraux.
- **Le désaccord s'affiche comme une structure, avec ses arguments.** « Nous ne sommes pas
  d'accord » est remplacé par « nous répondons différemment à cette question, et voici pourquoi de
  part et d'autre ».

Le relativisme n'est pas l'objectif, seulement une contrainte de conception : l'outil ne tranche
pas, mais il distingue le fait contestable de la norme.

## L'unité de base : l'affirmation

Une affirmation est une phrase atomique, à la première personne, sur laquelle on peut se positionner.
Les exemples qui ont déclenché l'idée :

- « je pense que chacun devrait pouvoir s'enrichir »
- « la propriété privée est un droit inaliénable »
- « l'État est là pour garantir notre sécurité »
- « l'État est là pour garantir l'égalité des richesses »
- « je pense que les animaux sont des personnes »
- « je pense que les animaux sont des ressources naturelles »

Ce ne sont pas des choses qui vont de soi. Chacune a des partisans et des adversaires, et c'est
précisément le matériau du site. L'affirmation porte :

- son **texte** ;
- son **statut** : fait arbitrable, norme, définition, pronostic ;
- son **accord** : pour, contre, ou indifférent, avec une intensité ;
- son **vocabulaire** : les mots qu'elle emploie et qu'il faudra aligner avec les versions des
  autres (« État », « égalité », « droit », « personne »).

Point dur, et il est structurant : les affirmations ne se recollent pas par négation. « Les animaux
sont des personnes » et « les animaux sont des ressources naturelles » ne sont pas P et ¬P, ce sont
deux réponses à une même question sous-jacente : qu'est-ce qu'un animal ? Un graphe d'affirmations
booléennes produit des nœuds voisins sans jamais dire sur quoi porte le désaccord. Il faut donc une
couche de **questions canoniques**, chacune admettant plusieurs réponses nommées, et des affirmations
rattachées à l'une de ces réponses. C'est ce niveau qui rend les graphes comparables ; c'est aussi
celui qui coûte le plus cher à écrire.

C'est la même leçon que l'étude du fil Reddit sur le Puy du Fou : les gens se croient en désaccord
alors qu'ils répondent à des questions différentes.

## Objets métiers

Huit objets. Trois peuvent attendre : `Source`, `Approbation`, `Signalement`.

| Objet | Rôle | Portée |
| --- | --- | --- |
| **Question** | un emplacement à réponses rivales : « qu'est-ce qu'un animal ? », « à quoi sert l'État ? », « existe-t-il des faits moraux objectifs ? » | partagée |
| **Claim** | une proposition atomique qui répond à une question ; un lien aussi en est un (`kind: relation`) | partagée, avec une formulation par vision |
| **Vision** | le tenant des positions : un compte, un penseur, une école, un groupe | une par tenant |
| **Stance** | (Vision, Claim) : pour / contre / à examiner, intensité, conviction, date, source | une par tenant, horodatée |
| **Approbation** | (Vision, élément) : bien formulé, utile, bien sourcé — un jugement de qualité, pas de vérité | une par tenant |
| **Signalement** | (Vision, élément, motif) : faux, fallacieux, doublon, hors sujet, sans source | une par tenant, avec état |
| **Argument** | prémisses → conclusion, schéma d'inférence, plus ses attaques et soutiens | partagé |
| **Source** | citation : œuvre, passage, URL, date | partagée |

Trois invariants.

1. **Un claim répond à au moins une question.** Sinon c'est une note, pas une affirmation. Cette
   contrainte unique rend deux graphes alignables : l'opposition entre deux claims devient gratuite
   (même question, réponses divergentes), et la proximité devient un calcul au lieu d'une donnée
   saisie.
2. **Une question n'a pas de polarité.** On n'est pas « pour » une question, seulement pour une
   réponse — et une réponse *est* un claim. D'où l'absence d'objet `Answer` : il doublerait `Claim`.
3. **Une stance est une relation réifiée, jamais un attribut.** Elle porte une conviction, une date,
   une source, et elle ne se réécrit pas. C'est ce qui autorise l'historique de révision et le
   penseur qui se contredit entre deux œuvres.

Ce qui n'est pas un objet :

- une **couche** est une vue : un ensemble de visions, avec un droit de lecture ;
- un **désaccord** est un calcul : même question, stances de polarités opposées ;
- un **thème** se dérive de l'arbre des questions ;
- **la similarité entre deux visions** est calculée, jamais stockée comme un fait.

Le claim existe une fois, dans un référentiel partagé, et chaque vision en porte sa formulation.
C'est le modèle de Wikidata : un item, des labels par langue. L'alignement n'est donc pas la fusion
de deux graphes personnels mais l'ajout d'une formulation à un nœud existant — bon marché,
réversible, et l'analogie généalogique tient : deux visions se connectent parce qu'elles tiennent une
stance sur le même claim, comme deux arbres se connectent sur une personne commune.

Trois cas qui testent le modèle :

- **« libéral »** : même mot, deux claims, parce qu'ils répondent à deux questions différentes.
  L'ambiguïté vit dans la formulation ; le nœud est défini par la question qu'il tranche, pas par le
  mot.
- **« il n'y a pas de vérité absolue »** : un claim qui répond à une question racine (« existe-t-il
  des faits moraux objectifs ? »). L'application héberge cette position sur elle-même, ce qui est le
  meilleur test de l'ontologie.
- **révision** : nouvelle stance datée, l'ancienne conservée. Aucune écriture destructive.

## Un lien est un claim

Un lien de conséquence, d'implication ou de présupposition n'est pas une arête du dessin : c'est une
proposition (« A entraîne B »), donc un `Claim` de genre `relation`, avec ses extrémités. Il répond à
une question comme les autres — « cette mesure entraîne-t-elle cette conséquence ? » — et se vote
avec le même mécanisme. Aucun objet nouveau, aucun second système de vote. Le précédent fait
autorité : l'**Argument Interchange Format** place l'information dans des I-nodes et les relations
dans des S-nodes (inférence, conflit, préférence), votables au même titre.

Conséquence, et c'est la promesse du produit qui devient vraie : **la topologie d'une vision dépend
des liens qu'elle accepte**. Une couche n'est pas le même graphe que la couche voisine, parce que
leurs tenants ne refusent pas les mêmes inférences. Une vision du monde, littéralement, c'est le
sous-graphe qu'on endosse.

## Ce que le graphe doit porter au-delà de l'objection

Trois formes que le modèle doit assumer, sous peine de ne pas représenter ce qu'un fil contesté
contient réellement.

- **L'implication, pas seulement l'objection.** Les relations incluent *entraîne* et *a pour
  conséquence*, pas uniquement soutient et attaque.
- **Une facette n'est pas une interprétation.** Un même item — l'immigration — se décline en
  facettes : l'immigration d'État, l'immigration de travail. Une facette est la notion générale
  projetée sous un angle, et ce n'est pas la lecture qu'en fait une personne en particulier.
- **Le claim attribué.** « Zemmour affirme que Marine Le Pen est une souverainiste » mêle plusieurs
  pièces : Éric Zemmour et Marine Le Pen comme personnes publiques, dont l'identité n'est pas
  discutable ; *souverainiste* comme concept, qui doit exister comme terme et admettre plusieurs
  interprétations ; et « Le Pen est une souverainiste » comme claim atomique. Le lien *dit que*
  porte la projection : une personne publique qui affirme quelque chose fixe l'angle sous lequel
  elle lit le terme. Le claim reste atomique plutôt que de se décomposer en sujet, copule et
  prédicat ; la flèche va de Zemmour au claim sous *dit que*, et le claim se relie à Le Pen et à
  *souverainiste*. Le décomposer demanderait son propre lien, du genre *est* ou *se réclame de*.

## Trois actes, pas un vote

- **Stance** — « c'est vrai », « c'est juste ». Elle entre dans mon graphe ; c'est ce dont ma vision
  est faite.
- **Approbation** — « bien formulé, bien sourcé, utile ». Un jugement de qualité sur l'objet,
  indépendant de mon accord. On approuve couramment un claim qu'on récuse, quand il aide à comprendre
  le désaccord.
- **Signalement** — « faux », « fallacieux », « doublon », « hors sujet ». Vocabulaire fermé, état de
  traitement, réponse possible de l'auteur.

Les confondre en un classement unique mélange « bien dit » et « vrai ». Un claim peut être l'un sans
l'autre, et la controverse politique est faite de cette distinction.

**Internaliser** n'est pas un objet de plus : c'est une stance. D'où la polarité **à examiner** en
plus de pour et contre. Elle permet de ranger dans sa vision ce qu'on juge faux, avec la raison, et
de se donner une carte de l'adversaire aussi précise que la sienne.

La fallacie est le piège du dispositif. Un signalement « homme de paille » majoritaire recrée une
vérité par le vote. Deux niveaux : au MVP, un vocabulaire fermé de motifs, affiché comme distribution
par couche et jamais comme verdict ; plus tard, la fallacie comme claim à part entière (« cette
inférence commet une pétition de principe »), attachée à l'argument et contestable comme le reste.
La seconde version est cohérente avec le modèle, et elle repousse le MVP.

## De l'affirmation à l'argument

Les affirmations seules donnent une liste de convictions. Ce qui fait la valeur du produit, c'est le
second étage : pourquoi.

- relations entre affirmations : **soutient**, **attaque**, **présuppose**, **contredit** ;
- chaque argument porte ses prémisses et ses objections, récursivement ;
- une attaque peut viser le fond ou la forme (fait erroné, inférence invalide, terme équivoque).

Un `Argument` est le paquet complet : prémisses, conclusion, schéma d'inférence. Un lien binaire
votable en est le cas dégénéré, à une seule prémisse.

**Argdown** (MIT) est le bon format de rédaction : syntaxe texte, CLI, web component, plugin
Obsidian. Il ne fait pas de base de données multi-utilisateur, donc il sert à l'édition et à la
sérialisation, le stockage restant un graphe.

La déduplication sémantique est la brique critique : si deux personnes formulent la même affirmation
avec des mots différents, il n'y a pas de connexion, donc pas de couche commune. Trois options, à
choisir : alignement manuel proposé et validé par l'auteur, modèle de langage avec validation
humaine, ou indifférence assumée à la dédup au démarrage.

## Comptes et couches

L'analogie qui a déclenché le pivot est celle des logiciels de généalogie : on tient son arbre, puis
on le connecte à d'autres arbres sur des personnes en commun.

- **le nœud partagé n'est pas la personne, c'est l'affirmation ou la question canonique** ;
- connecter deux visions n'est donc pas copier un graphe dans un autre mais **aligner des entités** :
  « ton affirmation A2 et mon affirmation B7 sont la même », « ta question est une variante de la
  mienne » ;
- les couches sont des vues sur un même graphe aligné, avec un droit de lecture par couche : moi,
  mon groupe, un penseur, tout le monde ;
- la couche d'un penseur se lit, elle ne se fusionne pas : on ne modifie pas une vision qui n'est pas
  la sienne.

Ce que le compte contrôle :

- chaque affirmation est privée par défaut, publiable une par une, révocable ;
- publier ne publie que l'affirmation, jamais les gens ;
- la couche « tout le monde » est agrégée, pas nominative, sauf consentement explicite.

Le piège de l'analogie généalogique : un arbre est un sous-ensemble d'un arbre plus grand. Les
visions du monde ne sont pas des sous-graphes d'un grand graphe, chacune a sa topologie et son
vocabulaire. Une couche n'est donc pas un filtre mais une projection, et la qualité du produit tient
à l'alignement des ontologies, pas à la visualisation.

## Les grands penseurs

Représenter « les visions du monde de certains grands penseurs » est le second usage, et c'est celui
qui donne de la valeur à froid, avant qu'il y ait une communauté.

Ce qu'on peut faire honnêtement :

- une position de penseur doit citer un texte et une échelle, avec sa date, et signaler le désaccord
  des commentateurs quand il existe ;
- sur les partis, **CHES** et **V-Party** fournissent des positions expertes utilisables comme
  telles ;
- sur les philosophes, la matière première est le **PhilPapers Survey** et les encyclopédies (SEP,
  IEP), plus fait main que les jeux ci-dessus ;
- sur les courants et leurs filiations, **Wikidata** (P1142) donne le graphe des idéologies et
  **IdeoGraph** le rend déjà.

Le résultat attendu n'est pas « vous êtes à 78 % d'accord avec Rousseau ». C'est : voici la question,
voici sa réponse et son texte, voici la vôtre, voici les objections qu'on lui a adressées. Le score
est un sous-produit, jamais la sortie.

## Fondements philosophiques

Chaque nœud normatif est rattaché à un courant. Exemple sur le débat « cohérence des convictions
contre droit au paradoxe » :

- Weber, *Le Savant et le Politique* — éthique de conviction contre éthique de responsabilité : la
  vraie ligne de clivage du fil.
- Walton, *Ad Hominem Arguments* — le *tu quoque* est fallacieux dans un contexte épistémique, valide
  dans un contexte délibératif.
- Wolf, *Moral Saints* — le saint moral n'est pas un modèle de vie.
- Murphy, *Moral Demands in Nonideal Theory* — principe de part équitable : on doit sa part de
  l'effort, pas le tout.
- Hirschman, *Exit, Voice and Loyalty* — le boycott est une *exit*, le contre-discours une *voice*.

## Ce qui existe déjà, et ce qu'on ne refait pas

Beaucoup de choses proches. La production a explosé en 2024-2026, et le paysage est plus encombré
que ne le laissait croire l'ancienne version de cette note.

| Projet | Ce qu'il fait | Ce qui manque pour l'idée |
| --- | --- | --- |
| [Debate Map](https://debatemap.app/) | arbres de claims et d'arguments, notation par les lecteurs, partage et comparaison de « belief trees » | pas de comptes/couches publiques, pas d'ontologie de penseurs, projet peu actif |
| [Things I Believe](https://thingsibelieve.org/) | comptes, une conviction par croyance en %, comparaison deux à deux, historique des révisions, export vers un LLM | liste de croyances sans graphe, pas d'arguments, pas de couches au-delà du face-à-face |
| [Controvis](https://www.controvis.com/) | atlas public de cartes d'arguments, édition communautaire, filtres culturels et historiques | pas de vision personnelle, pas de superposition |
| [Vespiary](https://vespiary.org/) | 146 questions pondérées, profil personnel, atlas qui place aussi des figures et des écoles par leurs réponses sourcées | c'est un espace de réponses, pas un graphe d'affirmations et d'arguments |
| [Wikidebate](https://en.wikiversity.org/wiki/Wikidebate) | arbre pro/contra, arguments non signés, savoir libre | pas de position personnelle, c'est une encyclopédie |
| [Kialo](https://www.kialo.com/) | arbre pro/contra très lisible, position de l'utilisateur par thèse | propriétaire, pas de couches, pas d'ontologie partagée |
| [Argüman](https://en.wikipedia.org/wiki/Arg%C3%BCman) | arbre « parce que / mais / pourtant », logiciel libre | dormant depuis 2021, pas de couches |
| [Isonomia](https://github.com/Iso-nomia/Isonomia) | graphe de raisonnement adressable et citable, provenance par hachage | projet jeune, pas de vision personnelle en couches |
| [Pol.is](https://pol.is/) / [Society Speaks](https://github.com/zuluwill/Societyspeaks) | vote sur phrases, clustering d'opinions, consensus et clivages | agrégat sans structure argumentative, pas de couche personnelle |
| [Epistemia](https://epistemia.life/) | 51 axes, 110 systèmes de croyance, penseurs nommés, carte UMAP | toute la position est dans des axes construits, dédupliqués par modèle de langage |
| [Mull](https://mull.world/map), [Philoscopia](https://www.philoscopia.com/), [Philosophy Profiler](https://thephilosophyprofiler.com/), [Ontological Atlas](https://ontologicalatlas.com/) | constellations de penseurs, questionnaire, voisins philosophiques | même modèle : un espace d'axes, un score de similarité, une carte de référence |
| [Map of Philosophy](https://thephilosophymap.com/) | deux placements concurrents des philosophes, sémantique et par influence | pas de position personnelle, pas d'arguments |

Les comparateurs politiques classiques (Political Compass, 8values, Votely, MonParti, MonVote2027)
répondent à « à quoi je ressemble ». L'ancienne recherche de cette note les a catalogués, et le
constat tient : ils produisent une étiquette.

## Le manque, et la ligne à ne pas franchir

Aucun projet ne combine les quatre briques : compte personnel, graphe d'affirmations relié par des
arguments, couches superposables entre personnes, et visions de penseurs dans le même référentiel.
Les plus proches en couvrent deux : Debate Map (graphe + comparaison), Vespiary (profil + atlas de
figures), Things I Believe (comptes + comparaison).

Ce qui reste à faire est donc étroit et précis :

1. l'ontologie questions canoniques → réponses → affirmations, qui permette l'alignement ;
2. la mécanique de fusion : proposer un alignement, le faire valider, garder l'historique ;
3. les couches comme vues sur un graphe aligné, avec permissions ;
4. la couche « penseurs » sourcée dans le même référentiel.

Deux écueils à garder en tête.

- **Le relativisme plat.** « Chacun sa vision » peut produire un outil qui traite à égalité « la Terre
  est ronde » et « la Terre est plate ». Le statut de l'affirmation (fait arbitrable / norme) et
  l'obligation de source sur les affirmations factuelles sont le garde-fou.
- **L'amorçage à froid.** Un graphe personnel vide ne vaut rien. Il faut un contenu de départ, et ce
  sont les penseurs, les débats canoniques et les questions politiques existantes qui le fournissent.
  Cela remet au centre la recherche de l'ancienne version.

## Chaîne d'extraction et prototype validé

Un prototype rules-only, sans LLM, a résolu 51 % des arêtes d'un fil r/france en combinant l'arbre des
réponses Reddit (`parent_id`) et des marqueurs de discours français (`pas d'accord`, `sauf que`, `tu
fais pareil`…). La sortie était du texte Argdown compilé en carte. Le LLM n'est nécessaire que pour
quatre tâches : les relations implicites, le découpage d'un commentaire en plusieurs claims, la
normalisation des paraphrases en un seul nœud, l'arbitrage des cas ambigus.

Briques envisagées pour la chaîne d'extraction : oAMF et ReClaim pour l'extraction et les relations,
Argdown pour le format, son web component ou Cytoscape.js pour l'interface.

Obstacles.

- L'ingestion Reddit est fragile : l'API est fermée, il faut passer par arctic-shift ou pullpush.
- Toute la qualité repose sur la normalisation des claims, un vrai problème de NLP.
- La valeur suppose un volume de lecture que je n'ai pas toujours.

## Héritage de l'ancienne recherche

Les sections qui décrivaient un atlas éditorial restent utiles, à un autre rang.

- l'atlas des courants devient la **couche penseurs et courants** ;
- le comparateur de positions devient le **motif d'affichage** de deux couches côte à côte, avec la
  source dans chaque cellule ;
- la polysémie des étiquettes devient le **cas d'usage de l'alignement** : deux personnes qui disent
  « libéral » et ne parlent pas du même nœud ;
- la simulation économique reste optionnelle, et devient plus risquée sous ce cadre, puisqu'un outil
  qui prétend ne pas dire le vrai ne peut pas non plus simuler en produisant de l'autorité.

### Sources de positions déjà repérées

- **Wikidata** P1142 (political ideology, ~33 000 statements) et P1387 (political alignment), en
  SPARQL, CC0. Les idéologies y sont reliées entre elles, ce qui donne la hiérarchie des courants.
- **IdeoGraph** (GPL3) fait déjà partis × idéologies en WebGL, filtrable par pays.
- **Manifesto Project** : 1 400 partis, 5 300 programmes, 56 catégories stables depuis 1979, conçues
  pour coder des textes réels. La meilleure grille d'idées fondamentales disponible.
- **CHES** (1999-2024, 279 partis, CSV gratuit) et **V-Party** (V-Dem, mondial) : positions expertes,
  à citer comme telles.
- **[MonParti](https://codeberg.org/politiquefrance/mon-parti)** : 210 questions, 1 431 positions,
  27 partis, 53 sous-axes, chaque position sourcée avec un niveau de confiance, champ
  `scoringDirection`. La structure est bonne ; le contenu a été produit avec assistance LLM, donc à
  auditer.
- **[MonVote2027](https://monvote2027.fr/donnees)** : 100 questions, échelle −− à ++, sources par
  candidat. Sans licence ni dépôt, à ne pas réutiliser tant que ce n'est pas clarifié.
- **[OpenElectionCompass](https://open-election-compass.com/)** (GPL3) et
  **[VotoAbierto](https://github.com/votoabierto/peru)** (MIT, pondération des questions par écart-type
  réel des réponses) : du code à reprendre, pas des données.
- Comportement réel : **Mon vote** (mon-vote.fr, Etalab 2.0), **Datan** et **NosDéputés** (GPL3 /
  AGPL + ODbL), **Voteview** / DW-NOMINATE côté américain.

Attention, Mon vote (mon-vote.fr) et MonVote2027 (monvote2027.fr) sont deux projets distincts sans
rapport.

### Données et licences

| Source | Contenu | Format | Licence |
| --- | --- | --- | --- |
| Wikidata P1142 / P1387 | idéologies des partis et des personnes | SPARQL, JSON | CC0 |
| Manifesto Project | 1 400 partis, 5 300 programmes, 56 catégories | CSV | CC BY 4.0 |
| CHES | positions expertes, 279 partis, 1999-2024 | CSV, Stata | libre, citation |
| V-Party (V-Dem) | positions + organisation, mondial | CSV, R | libre, citation |
| Party Facts | clé de jointure entre tous les jeux de données | CSV | MIT |
| PhilPapers Survey | positions des philosophes par question | données web | à vérifier |
| Mon vote (mon-vote.fr) | votes AN/Sénat/PE, amendements, HATVP | SQLite, Datasette, API | Etalab 2.0 |
| Datan / NosDéputés | votes, cohésion des groupes, proximité | API, dumps SQL | GPL3 / AGPL + ODbL |
| MonParti | 210 questions × 27 partis, français | dépôt git | à vérifier |
| MonVote2027 | 100 questions × candidats 2027 | page web | aucune licence |
| Wahl-O-Mat | thèses × partis, Allemagne | XLSX, CSV converti | **usage interdit** hors analyse |

### Extension optionnelle — simulation économique

Hors périmètre, et à réévaluer sous le nouveau cadre. Le branchement serait propre, puisque les 56
catégories Manifesto correspondent à des leviers (401 marché libre, 404 planification, 413
nationalisation, 504/505 État-providence, 409 relance keynésienne, 416 décroissance) : une position
devient un paramètre.

- **Qui paie et qui reçoit** → microsimulation socio-fiscale : [OpenFisca](https://openfisca.org/)
  (AGPL3, français, statique et le dit), [LexImpact](https://leximpact.an.fr/) (AGPL3, Assemblée
  nationale), [PolicyEngine](https://github.com/PolicyEngine) (MIT, UK/US/Canada).
- **Qui détient la monnaie et la dette** → modèles stock-flux cohérents :
  [Minsky](https://github.com/highperformancecoder/minsky) (GPL3, table de Godley),
  [monetary-economics](https://github.com/kennt/monetary-economics) (MIT, les vingt modèles de Godley
  & Lavoie), SFC_models (Apache 2.0), sfcr (R).
- **Qui produit, qui décide** → macro agent-based : [JAMEL](http://p.seppecher.free.fr/jamel/).
- **L'UX** → [The Fiscal Ship](http://fiscalship.org/) (Brookings) : objectifs, puis leviers, puis
  trajectoire de dette. Code non libre. Précédents français opaques : francebudget.fr,
  ouvontmesimpots.fr.

Le seul socle non idéologique est l'identité comptable :

```
déficit public = épargne nette du secteur privé + déficit courant
```

Elle ne prend pas parti, elle contraint. Le précédent à connaître : le moteur de Democracy 4 est
entièrement en CSV, et ses joueurs de gauche comme de droite lui reprochent un biais keynésien. Le
biais est structurel dès qu'on écrit une fonction de comportement.

## MVP

1. Compte, et éditeur d'affirmations : texte, statut, accord, intensité. Synchronisation
   multi-appareils, export.
2. Une centaine de questions canoniques de départ, chacune avec ses réponses nommées, rattachées aux
   catégories Manifesto quand c'est possible.
3. Deux couches de lecture : la mienne et « tout le monde », avec les nœuds partagés mis en évidence
   et les désaccords listés par question.
4. Une couche « penseurs » : cinq penseurs ou courants, positions sourcées, dans le même référentiel
   que les questions.
5. Un débat complet en Argdown, importé, comme démonstrateur de l'étage arguments (à choisir : la
   chasse, la propriété, ou la redistribution).

## Décisions ouvertes

- **Profondeur de l'arbre des questions** : deux niveaux (fondamentales, dérivées) ou hiérarchie
  libre. Le second est plus juste, le premier seul reste navigable.
- **Mot de tête d'un claim** : qui a le droit de le réécrire. Un modèle wiki, une proposition
  validée, ou le premier arrivé.
- **Alignement** : manuel, assisté par modèle, ou les deux avec validation obligatoire de l'auteur de
  chaque côté. C'est la décision technique la plus lourde.
- **Similarité** : afficher un score de proximité entre deux visions, ou seulement les affirmations
  communes et divergentes ? Le score est ce qui fait revenir les gens, et c'est aussi ce qui détruit
  le projet.
- **Stance d'un groupe** : agrégée des stances de ses membres, ou saisie par une porte-parole. La
  seconde est plus honnête politiquement et plus coûteuse à tenir.
- **Privé par défaut** : au niveau de l'affirmation (Things I Believe) ou de la vision entière ?
- **Nom et domaine** : à choisir quand le périmètre sera stable.
- **Maintenance** : une affirmation et une position de penseur changent et se datent ; sans date ni
  source sur les affirmations factuelles, l'outil se dégrade en opinion anonyme.
- **Modération** : à concevoir tôt, dès qu'une couche publique existe.
- **Agrégation des verdicts sur les liens** : par couche seulement, ou un agrégat global affiché ? Un
  verdict global sur l'acceptabilité d'une inférence fait décider la topologie du graphe par la
  majorité, ce qui est exactement le mécanisme que le projet combat.
- **Fermeture transitive** : si j'accepte A → B et B → C, l'application affiche-t-elle A → C ? Le
  chemin dérivé doit se distinguer visuellement d'un lien affirmé.
- **Fusion de deux claims** : les liens attachés aux deux doivent être recousus, sinon l'alignement
  casse des arêtes et donc des visions.
- **Granularité des penseurs** : une position de penseur est une lecture, avec ses désaccords savants.
  Décider comment l'afficher sans la présenter comme un fait.

## Références

- <https://debatemap.app/>
- <https://thingsibelieve.org/>
- <https://www.controvis.com/>
- <https://vespiary.org/>
- <https://epistemia.life/>
- <https://thephilosophymap.com/>
- <https://mull.world/map>
- <https://www.philoscopia.com/>
- <https://argdown.org/>
- `~/Notes/topics/dev/tools/argumentation.md` — veille, chaîne d'extraction et pièges
