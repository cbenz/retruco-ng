# Modèles d'arguments existants : ce qu'ils savent exprimer

Ticket : [cbenz/retruco-ng#2](https://github.com/cbenz/retruco-ng/issues/2). Date : 3 décembre 2026.

Ce rapport lit sept modèles et chaînes d'extraction, et demande à chacun s'il sait exprimer trois
choses que la démo doit montrer : une **facette**, un **claim attribué**, une
**assertion de merge personnelle**. Les termes viennent du ticket et de `docs/idea.md` ; le dépôt n'a
pas encore de `GLOSSARY.md`, donc ils sont définis ici avant usage.

## Les trois cas, et le vocabulaire employé

**La facette** — « l'immigration d'État » comme projection d'une notion générale (« l'immigration »)
sur une lecture située. La notion générale n'est pas un claim : elle ne s'affirme pas, elle se
projette. Une facette est donc une opération à trois places (notion, point de vue, résultat), pas une
relation binaire entre deux propositions.

**Le claim attribué** — « Zemmour dit que Le Pen est souverainiste ». Deux contenus distincts y
cohabitent : le fait d'énonciation (Zemmour a dit X) et le contenu énoncé (Le Pen est souverainiste),
dont le mot *souverainiste* admet plusieurs lectures. Un modèle sait exprimer ce cas s'il sait loger
les deux, et s'il laisse le terme contesté ouvert.

**L'assertion de merge** — A soutient que son nœud est celui de B, B le refuse, personne n'arbitre, et
la plateforme ne possède jamais de nœud canonique. Il faut donc une affirmation portant sur l'identité
de deux nœuds, indexée par un locuteur, sans autorité qui la tranche.

Les deux invariants du projet qui filtrent les modèles : **un lien est un claim** (une relation
d'argumentation est elle-même attaquable) et **le graphe est une superposition de vues**, pas un
graphe unique.

## 1. Argument Interchange Format (AIF) et son dialecte xAIF

### Entités

AIF distingue deux familles de nœuds. Les *information nodes* (I-nodes) portent le contenu, décrit par
la spec comme de l'information, propositions et phrases. Les *scheme nodes* (S-nodes) portent
l'application d'un schéma, et se subdivisent en `RA` (inférence), `CA` (conflit) et `PA` (préférence)
([AIF Specification, §1.2](https://www.arg.tech/wp-content/uploads/2011/09/aif-spec.pdf) : « the Upper
Ontology describes two types of nodes for building argument graphs: information nodes (I-nodes) and
scheme nodes (S-nodes) »).

xAIF, le dialecte utilisé par oAMF, ajoute des `L` (locutions), `TA` (transitions), `YA` (ancrage
illocutoire) et `MA` (reformulation). Une locution porte le texte brut et son locuteur, un I-node porte
le contenu « neutralisé » : « The L-node has an unprocessed text *as-is* from the speaker, when the
I-node has its processed version with the context and contains only required *neutral* semantics »
([tutoriel xAIF](https://github.com/arg-tech/xaif/blob/main/docs/tutorial.md)).

### Relations

Les arêtes ne sont pas typées ; le sens vient du type de nœud (§1.2 de la spec). Les contraintes sont
posées dans la définition 1.1 : « I-nodes can only be connected to other I-nodes via S-nodes », un
`RA` a au moins une prémisse et exactement une conclusion, un `CA` exactement un élément conflictuel
et un élément conflicté, un `PA` un élément préféré et un déprécié. Un S-node peut se brancher sur un
autre S-node : c'est ainsi qu'un contre-argument vise un lien plutôt qu'un contenu.

### Vocabulaire contrôlé

Faible, et volontairement : trois types de S-nodes, et des schémas fournis par la théorie de
l'utilisateur. « the AIF ontology itself does not legislate which schemes are in F » (§1.3.1). Les
noms de schémas viennent d'ailleurs (Walton, ASPIC+, la théorie locale).

### Gradué ou voté

Rien. La préférence est un nœud `PA` qui ordonne deux éléments, sans score. Aucun poids, aucun vote
dans la spécification.

### Attribué à un locuteur

Dans le noyau AIF, non : la provenance est un attribut libre du nœud, « nodes can have various
attributes (e.g. *creator*, *date*) » (§1.2). L'attribution devient structurelle avec xAIF : « The
locutions are metadata about the speakers (mapping of unique speaker to the node content) », avec une
table `participants` et un `personID` par locution.

### État

Spécification datée du 8 novembre 2011, toujours servie avec ses réifications OWL et SQL par le
Argumentation Research Group de Dundee. Elle reste vivante par son écosystème : oAMF (2025) l'utilise
comme interlingua et xAIF comme format d'échange, en relâchant ses contraintes de bonne formation
jugées « too onerous » pour un traitement incrémental
([oAMF](https://aclanthology.org/2025.acl-demo.31.pdf)).

### Les trois cas

**Facette : non.** Un I-node est une proposition, pas une projection. Le contournement consiste à
poser deux I-nodes et un `MA` (reformulation) entre eux, mais `MA` affirme que deux contenus se
disent autrement ; il ne dit pas qu'un contenu est la lecture située d'une notion. La place du point
de vue manque.

**Claim attribué : oui pour l'énonciation, non pour l'interprétation.** La paire L-node/I-node est
exactement la distinction entre « ce qu'a dit Zemmour » et « ce que ça pose »
([tutoriel xAIF](https://github.com/arg-tech/xaif/blob/main/docs/tutorial.md)). En revanche
*souverainiste* est résolu dans le texte de l'I-node ; deux lectures concurrentes exigeraient deux
I-nodes, et rien dans le modèle ne dit qu'ils interprètent le même terme.

**Merge : non.** Un graphe AIF est un graphe, avec des nœuds partagés. Aucune couche par utilisateur,
aucune affirmation portant sur l'identité de deux nœuds. Le `MA` le plus proche affirme une
reformulation, pas une fusion, et n'est indexé par personne.

## 2. IBIS

### Entités et relations

Trois types de nœuds : *issue*, *position*, *argument*. gIBIS ajoute un typage strict des liens, donné
dans un tableau repris par Bieber et al. : `generalizes`, `specializes`, `replaces`, `questions`,
`is-suggested-by`, `responds-to`, `objects-to`, `supports`
([Fourth generation hypermedia, table 2](https://web.njit.edu/~bieber/pub/bva97.pdf)). Les règles
d'association sont fermées : un argument répond à une position et objecte à ou soutient une position,
une position répond à une issue. Un argument ne peut pas viser un autre argument.

### Vocabulaire contrôlé

Trois noms de nœuds et une poignée de liens, fermés. Aucun catalogue de schémas, aucune notion de
prémisse implicite.

### Gradué ou voté

Rien. IBIS n'a ni poids ni vote ; la méthode est argumentative, pas quantitative.

### Attribué à un locuteur

Pas comme relation. gIBIS est un hypertexte partagé, « designed to support the collaborative
construction of these networks by any number of cooperating team members »
([Conklin & Begeman 1988](https://dl.acm.org/doi/10.1145/62266.62278)) : l'attribution se réduit à
l'auteur du nœud, pas à « X dit que Y dit que Z ».

### État

Méthode de Kunz et Rittel, outillée par gIBIS en 1988, sans spécification normative ni dépôt de
référence. Elle survit dans des vocabulaires et des outils : le vocabulaire RDF/OWL « IBIS » public se
déclare lui-même déprécié
([IBIS Vocabulary](https://hyperdata.it/xmlns/ibis/) : « This vocabulary has been superceded »), et il
renvoie à une version maintenue par un tiers, « actively maintained as of 2024 ».

### Les trois cas

**Facette : non.** Une issue est une question, une position une réponse. La projection d'une notion
sur une lecture n'a aucun lieu.

**Claim attribué : non.** L'argument est anonyme par construction : c'est un pro ou un con rattaché à
une position, écrit par celui qui tient la carte.

**Merge : non.** `replaces` et `specializes` sont des gestes de l'auteur de la carte, pas des
affirmations d'utilisateurs, et il n'existe qu'une carte.

**Emprunt utile** : le couple issue/position répond au diagnostic des trois questions de
`docs/idea.md`, et le jeu de liens typés (`objects-to`, `questions`, `specializes`) donne un
vocabulaire prêt pour les claim-relations de la démo.

## 3. Argdown : le modèle de données, pas la syntaxe

Le modèle public est celui de `@argdown/core`, exposé dans `IArgdownResponse` : `statements`,
`arguments`, `relations`, `sections`
([IArgdownResponse](https://argdown.org/argdown-core/interfaces/IArgdownResponse.html)).

### Entités

Un *statement* est une occurrence de chaîne, pas une chaîne : « A statement in Argdown is a
non-repeatable occurrence of characters at a specific location within the Argdown document »
([The Syntax](https://argdown.org/syntax/)). Les occurrences sont regroupées en *equivalence classes*
par un titre. Un *argument* possède des descriptions et, éventuellement, une structure
prémisse-conclusion (pcs) avec des inférences. Une *section* vient des titres Markdown, des *tags*
libres colorient la carte.

### Relations

Deux plans. Logique entre statements : `entails`, `contrary`, `contradictory`. Dialectique entre
arguments, inférences et statements : `support`, `attack`, `undercut`
([IEquivalenceClass](https://argdown.org/argdown-core/interfaces/IEquivalenceClass.html)). Le parser
dérive les relations d'argument à partir des relations de statement, et inversement.

### Vocabulaire contrôlé

Aucun. Les tags sont libres et servent à colorier. Les schémas d'inférence sont du texte ou du YAML
dans l'inférence (`logic`, `uses`), non un catalogue.

### Gradué ou voté

Rien. Pas de poids, pas de vote. Le YAML libre (`data`) peut contenir n'importe quoi, mais rien ne
l'interprète.

### Attribué à un locuteur

Le modèle n'a pas de locuteur : aucune propriété documentée d'une classe d'équivalence (`color`,
`data`, `members`, `relations`, `tags`, `title`) ne nomme un locuteur. Le seul emplacement pour un
auteur est le YAML libre,
et la documentation précise que son format « is up to you or the plugins that work with this data »
([The Syntax](https://argdown.org/syntax/)).

### État

Actif. Dépôt `argdown/argdown`, 1 063 étoiles, commits en novembre 2026. La CLI exporte en JSON, HTML,
DOT, GraphML, SVG, PNG et PDF
([Installing the commandline tool](https://argdown.org/guide/installing-the-commandline-tool.html)).

### Les trois cas

**Facette : non.** Mettre « immigration » et « immigration d'État » dans la même classe d'équivalence
affirme qu'elles disent la même chose, soit l'inverse d'une projection.

**Claim attribué : non.** « Zemmour dit que P » ne peut être qu'un statement dont le texte contient
l'attribution. Le modèle ne distingue pas un contenu asserté d'un contenu rapporté.

**Merge : à moitié, et c'est le seul modèle qui en donne un primitif.** Une classe d'équivalence *est*
une fusion déclarée de statements, et son contrôle est explicitement absent : « Argdown can not and
will not check if the members of an equivalence class really are logically and semantically
equivalent »
([The Syntax](https://argdown.org/syntax/)). Mais la déclaration est globale, faite par l'auteur du
document, sans porteur ni refus possible : un seul graphe, une seule voix.

## 4. Toulmin

### Entités

Un layout à six places pour un argument : *claim* (C), *data* (D), *warrant* (W), *qualifier* (Q),
*rebuttal* (R), *backing* (B). Toulmin les introduit lui-même : « between the claim or conclusion
whose merits we are seeking to establish (C) and the facts we appeal to as a foundation for the claim
— what I shall refer to as our data (D) », puis « Propositions of this kind I shall call warrants (W) »
et « we may have to put in a qualifier », « Modal qualifiers (Q) and conditions of exception or
rebuttal (R) »
([The Uses of Argument, ch. 3](https://iphils.uj.edu.pl/~a.trybus/classes/ct/The.Uses.of.Argument.Excerpt.pdf)).
Le *backing* est l'assurance sans laquelle le warrant perd son autorité (Toulmin 1958, p. 103, cité par
[Hitchcock](https://www.humanities.mcmaster.ca/~hitchckd/toulmin.htm)).

### Relations

Aucune structure de graphe : le layout s'applique argument par argument, sans identifiants, sans
relations entre arguments. Deux arguments qui attaquent le même claim ne sont pas reliés.

### Vocabulaire contrôlé

Six rôles fixes, et rien de plus. Les warrants varient par champ : « our standards for appraising
arguments are field-dependent » (Hitchcock, résumant Toulmin).

### Gradué ou voté

Le qualifier est la seule gradation native : « an indicator of the strength conferred by the warrant on
the step from data to claim » (Hitchcock, p. 101). C'est un modal (`presumably`, `certainly`), pas un
score agrégé.

### Attribué à un locuteur

Non. Le claim est « what a speaker is challenged to establish » (Hitchcock, p. 97) : le locuteur est
présupposé, jamais représenté. Le layout est la reconstruction d'un argument par un analyste, pas
l'enregistrement de qui a dit quoi.

### État

Pas un projet logiciel, pas une spécification : un livre de 1958, constamment réédité, et un schéma
d'analyse devenu standard en argumentation et en communication. Il vit aujourd'hui à l'intérieur
d'autres systèmes (Carneades, les schémas de Walton).

### Les trois cas

Trois fois non, avec deux enseignements. Le qualifier donne la seule gradation native d'un claim, et le
warrant est l'endroit naturel où loger l'interprétation d'un terme : « Le Pen est souverainiste » lu
comme conclusion d'un warrant définitionnel (« est souverainiste celui qui prône la souveraineté
nationale contre l'Union »). C'est une bonne forme interne, pas un modèle de données.

## 5. Carneades et les schémas d'argumentation

### Entités

Deux entités principales, *statements* et *arguments*, plus les prémisses. Un statement a un `id`
(URN), un `text`, un `weight`, un `proof standard`, un `value`, un atome logique optionnel et un
booléen `main`. Un argument a un `id`, une `direction` (pro/con), `strict` ou défaisable, un `scheme`,
un `weight`, un `value`. Une prémisse a une polarité, un `role` dans le schéma, et un drapeau
`implicit` ([Carneades 3.7 User Manual, §4](https://carneades.github.io/manuals/Carneades3.7/carneades-3.7-manual.pdf)).

### Relations

Conclusion unique, prémisses multiples, arguments pro et con, undercutters. Un argument peut être
attaqué en visant un autre argument (undercut), ce qui est le seul cas où deux nœuds de même type se
connectent directement. Le manuel est explicite : « there should be only one statement or argument
in the graph for each statement and argument in the source documents, no matter how many different
ways the statement or argument has been expressed … » (§4.1).

### Vocabulaire contrôlé

Oui, et c'est sa force : les schémas sont écrits dans un langage de règles (Clojure en 3.x, YAML et
solveur CHR en 4.x), avec prémisses, hypothèses, exceptions, rôles, questions critiques. Le catalogue
de référence est celui de Walton, Reed et Macagno, « a compendium of ninety-six schemes »
([Argumentation Schemes](https://assets.cambridge.org/97805217/23749/frontmatter/9780521723749_frontmatter.pdf)).

### Gradué ou voté

Les deux, et c'est le modèle le plus quantitative de la liste. Chaque statement et chaque argument
porte un poids dans [0,1], alimenté par des sondages : « In application scenarios with many users, the
weights can be collected via polls » (§4.2). Chaque statement porte un standard de preuve :
validité dialectique, prépondérance de la preuve, preuve claire et convaincante, au-delà du doute
raisonnable (§6.2.4). L'évaluation produit `in`, `out` ou `undecided`.

### Attribué à un locuteur

Pas comme structure. Une énonciation se représente comme prémisse d'un schéma : le schéma *argument
from position to know* a pour prémisse mineure « W asserts that S is true » (§9.1). La provenance passe
par les métadonnées Dublin Core (`Creator`, `Source`, `Description`) sur les statements et les
arguments, pas par une relation.

### État

Série de prototypes de recherche. Carneades 3.7 en Clojure (2015) est documenté par le manuel cité ;
Carneades 4 en Go, MPL-2.0, dernière version 4.3 en 2017, commits jusqu'en octobre 2024
([dépôt](https://github.com/carneades/carneades-4)). Maintenance faible, pas d'abandon.

### Les trois cas

**Facette : non.** Un statement est une proposition atomique sur des prédicats. Une projection se
simulerait par un argument à prémisse définitionnelle, sans objet pour la projection elle-même, et le
texte canonique reste « a concise formulation of the statement, written by the analyst » (§4.2).

**Claim attribué : oui, comme argument.** Le fait d'énonciation est une prémisse (`W asserts that S is
true`), le contenu une conclusion, et le terme contesté peut être attaqué par un argument contraire.
C'est sémantiquement honnête, mais chaque lecture concurrente coûte un statement et un argument, et
rien ne les rattache au même terme.

**Merge : non, et le modèle prend le contrepied.** Un seul graphe pour tous les participants, un nœud
par argument quelle que soit la diversité des formulations, et des poids agrégés par sondage. C'est
exactement le vote que le projet refuse pour le merge.

## 6. Ce que produit oAMF

oAMF est un framework modulaire d'argument mining : chaque module est un service web qui reçoit et
rend du xAIF, à l'exception du premier, qui part du texte brut, et un pipeline est un graphe orienté de
modules
([The Open Argument Mining Framework](https://aclanthology.org/2025.acl-demo.31.pdf)).

### Entités et relations

Celles de xAIF : `L`, `I`, `RA`, `CA`, `MA`, `TA`, `YA`, plus `participants` et `locutions`. Le
classifieur de type de proposition range les I-nodes en `Value`, `Policy` ou `Fact`. Le classifieur de
schémas remplace l'inférence par défaut par un schéma de Walton nommé (« Argument From Analogy »).

### Vocabulaire contrôlé

Partiel : types de nœuds et types de propositions sont fermés ; les schémas sont un catalogue externe
(Walton, pragma-dialectique).

### Gradué ou voté

Non. Un module d'évaluation, CASS, compare deux xAIF et calcule des scores (Macro F1, Kappa), mais ces
scores notent la qualité de l'extraction, pas la force d'un argument.

### Attribué à un locuteur

Oui, par les locutions et la table `participants` : chaque L-node porte un `personID`, et un nœud `TA`
de type *Asserting* ancre la locution à son contenu.

### État

Actif : démo ACL 2025, dépôt `arg-tech/oAMF` (GPL-3.0, commits 2025), bibliothèque `xaif` sur PyPI.

### Les trois cas

**Facette : non.** Le plus proche est le classifieur `Fact`/`Value`/`Policy`, qui trie des claims par
type de proposition. C'est un axe voisin du diagnostic fact/institution/agent, pas le même : il ne dit
rien d'une projection.

**Claim attribué : oui pour l'énonciation.** L-node plus participant plus `TA` donnent « Zemmour a
asserté ceci ». L'interprétation de *souverainiste* reste dans le texte de l'I-node.

**Merge : non.** Les nœuds `MA` sont produits par des modules comme relations de contenu ; ils ne sont
portés par aucun utilisateur et ne se refusent pas.

## 7. Ce que produit ReClaim

ReClaim est une bibliothèque Python de décomposition : elle transforme un texte en claims atomiques,
et les décontextualise. « A claim is a minimal unit of information that can be independently evaluated
for truthfulness » ; « Extracted claims are decontextualized to ensure they can be further processed
without reference to the source text »
([README](https://github.com/stat-ml/reclaim)). Pour du texte généré par un LLM, elle aligne chaque
claim sur les tokens qui l'ont produit. Une seconde fonction annote les claims en `faithful` et
`factual` par rapport à un contexte.

### Entités et relations

Un seul type : `Claim`, avec `claim_text` et des champs d'alignement. Aucune relation, aucun graphe,
aucun schéma, aucun locuteur.

### Gradué ou voté

Non. Les annotations sont booléennes (fidèle / factuel).

### Attribué à un locuteur

Non, et la décontextualisation l'exclut : « He was a famous painter » devient un claim sans
antécédent.

### État

Récent et vivant (créé en novembre 2025, commits en 2026, MIT), mais petit : 2 étoiles, 12
contributions, un seul auteur principal.

### Les trois cas

Trois fois non. Le point à retenir est plus fort : la décontextualisation est l'opération inverse de
la facette et du claim attribué. Elle dissout le point de vue et l'énonciation pour obtenir un atome
comparable. Utile en amont pour normaliser des paraphrases, dangereux si on l'applique au texte cité.

## Tableau récapitulatif

| Modèle | Facette | Claim attribué | Merge | Gradué / voté | Locuteur | État |
|---|---|---|---|---|---|---|
| AIF / xAIF | non | énonciation oui, interprétation non | non | non | L-node + `personID` | maintenu par l'écosystème |
| IBIS | non | non | non | non | auteur du nœud | méthode vivante, spec absente |
| Argdown | non | non | déclarée, globale | non | absent | actif |
| Toulmin | non | non | non | qualifier modal | présupposé | schéma de référence |
| Carneades | non | oui, comme argument | non (vote agrégé) | poids + standards de preuve | prémisse `W asserts` | maintenance faible |
| oAMF | non | énonciation oui | non | non (scores d'extraction) | L-node + participants | actif |
| ReClaim | non | non (dissout) | non | non | absent | actif, petit |

## Ce qu'aucun modèle ne fait

Trois constats traversent les sept modèles.

1. **Tous supposent un graphe unique et un nœud canonique par claim.** Carneades l'écrit noir sur
   blanc, AIF le suppose par construction, Argdown le déplace sur l'auteur du document, IBIS sur
   l'auteur de la carte. L'assertion de merge personnelle et le refus sans arbitre sont structurellement
   absents : ce n'est pas une lacune d'implémentation, c'est une hypothèse partagée.

2. **Tous traitent le contenu comme une proposition, jamais comme une lecture.** L'endroit où un
   terme pourrait rester ouvert est le warrant (Toulmin), une prémisse définitionnelle (Carneades), ou
   le texte libre d'un I-node (AIF). Aucun n'a d'objet « interprétation de tel terme par tel locuteur ».
   La facette et la pluralité de *souverainiste* tombent dans le même trou.

3. **La seule gradation qui existe est agrégée.** Poids par sondage chez Carneades, qualifier modal
   chez Toulmin, scores d'extraction chez oAMF. Aucune stance par utilisateur sur un claim, alors que
   le projet superpose des vues.

## Recommandation

### Socle pris tel quel

**AIF/xAIF comme modèle de graphe interne et comme format de sortie.** La raison est l'invariant du
projet, « un lien est un claim » : AIF le réalise par la réification, chaque relation étant un nœud
`RA`, `CA` ou `PA`, et il autorise un S-node à viser un autre S-node. C'est le seul modèle de la liste
où un lien est un nœud, donc la seule où un lien puisse lui-même être attaqué ou fusionné comme un
claim. La paire L-node/I-node donne en prime l'attribution d'énonciation sans effort de conception.

### Emprunts partiels

- **Argdown** : la classe d'équivalence comme primitive de merge déclaré, mais portée par un
  utilisateur et révisable, pas globale. Garder aussi la CLI et le web component pour la carte de
  démonstration, avec export JSON, DOT et SVG.
- **Carneades** : la direction pro/con, la distinction strict/défaisable, le standard de preuve par
  statement, et surtout la forme « W asserts that S » comme prémisse pour le claim attribué. Ne pas
  prendre les poids par sondage.
- **Toulmin** : le qualifier sur un claim, et le warrant comme emplacement du sens d'un terme.
- **IBIS** : issue/position comme couche question, et son vocabulaire de liens (`responds-to`,
  `objects-to`, `specializes`) comme noms de claim-relations.
- **Schémas de Walton** : un champ `scheme` sur les claim-relations, et les questions critiques comme
  liste d'attaques possibles d'un lien. oAMF fournit déjà un classifieur.
- **oAMF** : la chaîne d'extraction et le format xAIF en entrée, si la démo ingère du texte.
- **ReClaim** : atomisation en amont uniquement, jamais sur un texte cité.

### Ce qui restera un modèle interne

Trois objets, parce qu'aucun modèle public ne les a :

- la **facette**, opération à trois places (notion, point de vue, projection) ;
- l'**interprétation d'un terme par un locuteur**, attachée au claim attribué ;
- l'**assertion de merge**, avec son porteur, son refus et l'absence de nœud canonique. La couche de
  superposition par utilisateur est le seul endroit où elle peut vivre, et elle ne se dérive d'aucun
  des sept modèles.

### Exports crédibles

- **xAIF en JSON** : le plus crédible, adossé à une spécification et à une chaîne d'outils vivante.
  Une vue utilisateur s'exporte en un xAIF ; la superposition, non.
- **Argdown** : source lisible et export JSON, DOT, GraphML, SVG, utile pour montrer et pour relire.
- **GraphML/DOT** : pour les visualisations et les outils de graphe.
- **CSV** : la table des claims et de leurs relations, si un tiers veut recalculer.

Chaque export aplatit quelque chose : soit on choisit une vue, soit on exporte l'union et on perd qui
affirme quoi. Ce compromis se documente au moment de l'export.

## Sources

- AIF Specification, Argumentation Research Group, University of Dundee, 8 novembre 2011 —
  <https://www.arg.tech/wp-content/uploads/2011/09/aif-spec.pdf>
- xAIF, tutoriel du format — <https://github.com/arg-tech/xaif/blob/main/docs/tutorial.md>
- oAMF, *The Open Argument Mining Framework*, ACL 2025 demo —
  <https://aclanthology.org/2025.acl-demo.31.pdf> ; dépôt <https://github.com/arg-tech/oAMF>
- Conklin & Begeman, *gIBIS: a hypertext tool for exploratory policy discussion*, CSCW 1988 —
  <https://dl.acm.org/doi/10.1145/62266.62278>
- Bieber et al., *Fourth generation hypermedia*, IJHCS 1997, table 2 (structure de liens gIBIS) —
  <https://web.njit.edu/~bieber/pub/bva97.pdf>
- Vocabulaire IBIS RDF (déprécié) — <https://hyperdata.it/xmlns/ibis/>
- Argdown, *The Syntax* — <https://argdown.org/syntax/> ; API `@argdown/core` —
  <https://argdown.org/argdown-core/interfaces/IArgdownResponse.html>,
  <https://argdown.org/argdown-core/interfaces/IEquivalenceClass.html> ; CLI —
  <https://argdown.org/guide/installing-the-commandline-tool.html> ; dépôt
  <https://github.com/argdown/argdown>
- Toulmin, *The Uses of Argument*, ch. 3, extrait —
  <https://iphils.uj.edu.pl/~a.trybus/classes/ct/The.Uses.of.Argument.Excerpt.pdf>
- Hitchcock, notes sur *The Uses of Argument* — <https://www.humanities.mcmaster.ca/~hitchckd/toulmin.htm>
- Gordon, *Carneades 3.7 User Manual* —
  <https://carneades.github.io/manuals/Carneades3.7/carneades-3.7-manual.pdf> ; page du projet
  <https://carneades.github.io/carneades/> ; Carneades 4, guide YAML et dépôt —
  <https://github.com/carneades/carneades-4>
- Walton, Reed & Macagno, *Argumentation Schemes*, Cambridge University Press, 2008 —
  <https://assets.cambridge.org/97805217/23749/frontmatter/9780521723749_frontmatter.pdf>
- ReClaim, README et documentation — <https://github.com/stat-ml/reclaim>,
  <https://pyclaim.readthedocs.io/en/latest/>
