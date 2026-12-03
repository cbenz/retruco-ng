# Catalogue orthogonal de types de relation

Recherche ouverte pour le ticket « Catalogue orthogonal de types de relation ». Le document ne
modifie rien : il propose un catalogue, l'argumente, le teste et dit ce qu'il ne sait pas faire.

Une `Relation` est un nœud sans texte : elle porte un `type`, une arité, et une liste ordonnée de
`members` (des `NodeRef`). Le catalogue ci-dessous est donc une liste fermée de valeurs possibles
pour `type`, chacune avec ses rôles ordonnés. Le reste (schéma de Walton, force, polarité) est
renvoyé à des attributs ou à d'autres objets, et c'est là que se joue l'orthogonalité.

## 1. Ce que la littérature offre déjà

Cinq familles de sources donnent des découpages utilisables : AIF pour la forme des nœuds de
relation, ASPIC+ pour les types de conflit, IBIS pour les liens de discussion, Toulmin et Carneades
pour la structure interne d'un argument, Walton pour les schémas. Aucune ne donne directement le
catalogue cherché, mais trois d'entre elles en donnent des morceaux qu'il serait fautif de
réinventer.

**AIF distingue trois genres de S-nodes et rien de plus.** « Scheme nodes can be rule application
nodes (RA-nodes), which denote specific inference relations, conflict application nodes (CA-nodes),
which denote specific conflict relations, and preference application nodes (PA-nodes), which denote
specific preference relations. »
([AIF Specification](https://www.arg.tech/wp-content/uploads/2011/09/aif-spec.pdf), §1.2.) Le
découpage inference / conflit / préférence est le squelette minimal : il tient parce que les trois
ne se comportent pas pareil dans une évaluation. AIF impose aussi l'arité : un RA-node a « at least
one direct predecessor that fulfils the form premise and exactly one direct successor that fulfils
the form conclusion », un CA-node « exactly one direct predecessor that fulfils the form conflicting
element and exactly one direct successor that fulfils the form conflicted element », et « symmetry is
not automatically assumed so that for a symmetrical conflict a scheme has to be applied twice »
(ibid., définition 1.1 et §1.3.2). Enfin, « I-nodes can only be connected to other I-nodes via
S-nodes » : une relation n'est jamais une arête nue, elle est toujours l'application d'un schéma.

**ASPIC+ découpe le conflit par sa cible, pas par son contenu.** « Arguments can be attacked on a
conclusion of a defeasible inference (rebutting attack), on a defeasible inference step itself
(undercutting attack), or on an ordinary premise (undermining attack). »
([Modgil & Prakken, *The ASPIC+ framework for structured argumentation: a tutorial*](https://webspace.science.uu.nl/~prakk101/pubs/ASPICtutorial.pdf),
§3.3.1.) Le découpage est reconnu et il n'est pas cosmétique : « only the success of undermining and
rebutting attacks is contingent on preferences; undercutting attacks succeed as defeats
independently of any preferences » (ibid., §3.3.2). C'est la raison de garder trois types d'attaque
au lieu d'un.

**IBIS fournit le vocabulaire de discussion, et montre sa limite.** « There are nine kinds of links
in IBIS. For example, a Position Responds-to an Issue, and this is the only place the Responds-to
link can be used. Arguments must be linked to their Positions with either Supports or Objects-to
links. Issues may Generalize or Specialize other Issues, and may also Question or Be-suggested-by
other Issues, Positions, and Arguments. »
([Conklin & Begeman, *gIBIS: A Hypertext Tool for Exploratory Policy Discussion*](https://ase.in.tum.de/lehrstuhl_1/files/teaching/Lehrstuhl/DesignRationaleWiSe2003/conklin_1988.pdf),
p. 140.) L'article annonce neuf liens ; son tableau de fréquences en donne six (Responds-to,
Supports, Objects-to, Questions, Replaces, Generalizes) et le texte y ajoute Specializes et
Be-suggested-by. Un seul type d'objection, `Objects-to` : IBIS ne sait pas dire si
l'objection vise une prémisse, une conclusion ou une inférence. C'est exactement ce qu'ASPIC+ ajoute,
et c'est pourquoi le catalogue reprend `objects-to` en le décomposant plutôt qu'en le recopiant.

**Argdown sépare le logique du dialectique et bute sur l'équivalence.** « ENTAILS, CONTRARY and
CONTRADICTORY are logical relations between two statements » tandis qu'« An UNDERCUT is a
dialectical relation between an argument/statement to an inference of an argument » et qu'« attack
and support relations are dialectical relations from an argument/statement to an argument »
([@argdown/core, RelationType](https://argdown.org/argdown-core/enums/RelationType.html)). Le même
enum dit aussi : « Logical equivalence between statements is missing from this list of relation
types because it is not modeled as an IRelation, but instead as an IEquivalenceClass », et la
documentation ajoute qu'« each equivalence class can only be represented by one statement in an
Argdown argument map »
([Elements of an argument map](https://argdown.org/guide/elements-of-an-argument-map.html)). Argdown
traite donc l'identité de sens comme une opération sur les nœuds, pas comme un lien. C'est un choix
de format, pas une thèse sur l'orthogonalité, et il coûte : l'équivalence n'est ni votable ni
attaquable.

**Toulmin et Carneades séparent ce que le catalogue doit séparer.** Toulmin nomme le warrant, la
règle implicite qui autorise le pas : « Propositions of this kind I shall call warrants (W), to
distinguish them from both conclusions and data. »
([Toulmin, *The Uses of Argument*, extrait](https://iphils.uj.edu.pl/~a.trybus/classes/ct/The.Uses.of.Argument.Excerpt.pdf),
p. 91.) Il ajoute que « Modal qualifiers (Q) and conditions of exception or rebuttal (R) are
distinct both from data and from warrants, and need to be given separate places in our layout »
(ibid., p. 93). Carneades reprend la distinction et la rend calculable : un argument est un triplet
« ⟨c, d, p⟩, where c is a statement, d ∈ {pro, con} »
([Gordon, Prakken & Walton, *The Carneades Model of Argument and Burden of Proof*](https://webspace.science.uu.nl/~prakk101/pubs/GordonPrakkenWalton2007a.pdf),
déf. 3), les prémisses sont « ordinary premise », « assumption » ou « exception » (ibid., déf. 2), et
« An argument is strict if and only if its conclusion must be true, with no exceptions, if its
premises are true », les autres étant defeasible, c'est-à-dire que « the conclusion is only
presumably true when the premises are true »
([Carneades 3.7 User Manual](https://carneades.github.io/manuals/Carneades3.7/carneades-3.7-manual.pdf),
§6.5.3). Conséquence pour le catalogue : `pro`/`con` est une direction, `strict`/`defeasible` est un
attribut, et l'exception est une prémisse d'un genre particulier. Aucun des trois n'est un type de
relation.

**Walton ne donne pas de classification consensuelle des schémas, et le dit.** Le recueil contient
« a compendium of ninety-six schemes »
([*Argumentation Schemes*, front matter](https://assets.cambridge.org/97805217/23749/frontmatter/9780521723749_frontmatter.pdf)).
Le chapitre 10 s'intitule « Refining the Classification of Schemes » et sa première section
« A Proposed General System for Classification of Schemes » (ibid., table des matières) : proposition,
pas consensus. Walton l'écrit lui-même : « So far there is no generally accepted system of
classification for argumentation schemes », avant de retenir trois catégories, Reasoning,
Source-based arguments, Applying rules to cases
([Walton, *Argumentation Schemes & Their Application in Argument Mining*](https://ecampusontario.pressbooks.pub/criticalthinking1234/chapter/__unknown__-29/)).
Les annotations de corpus le confirment à leur manière : les schémas y sont souvent traités par des
« ad hoc restricted typologies »
([Visser et al., *Annotating Argument Schemes*](https://pmc.ncbi.nlm.nih.gov/articles/PMC7888437/)).

Deux conséquences, et elles commandent tout le reste. D'abord, une classification unique des schémas
n'existe pas, donc un catalogue de types de relation ne peut pas être un catalogue de schémas : les
mettre dans le `type` ferait entrer dans la clé primaire une taxonomie contestée. Ensuite, la seule
classification reconnue et stable que la littérature offre est celle des *attaques* (ASPIC+) et celle
des *genres de S-nodes* (AIF) : c'est sur ces deux-là qu'il faut s'appuyer.

Une troisième voie mérite d'être citée parce qu'elle ressemble au catalogue demandé : Katzav et Reed
classent les arguments par « relations of conveyance », et « examples of which include the relations
of genus to species, sameness of meaning, implication, conserved quantity, and singular cause to
effect » ([Godden & Walton, *Advances in the Theory of Argumentation Schemes*](https://informallogic.ca/index.php/informal_logic/article/download/485/453),
p. 270). C'est une typologie de relations, pas de schémas, et elle recoupe trois lignes du catalogue
ci-dessous (spécialisation, identité de sens, implication). Elle ne couvre en revanche ni le conflit
ni la préférence, d'où le recours à AIF et ASPIC+.

Enfin, sur le statut de tout découpage : « Systems of classification are relative to their purposes.
Consequently, there can be no 'correct' typology of reasoning schemes » (Blair, cité ibid., p. 270).
L'orthogonalité n'est donc pas une propriété du monde, c'est une propriété relative à l'usage. La
section 3 défend le découpage contre cet usage précis : un fil contesté, plusieurs visions, des liens
votables.

## 2. Le catalogue

Treize types. Les identifiants sont en anglais et destinés au code ; la sémantique est en une phrase.

| `type` | Arité et rôles ordonnés | Sémantique | Source | Ce que seul ce type permet d'exprimer |
| --- | --- | --- | --- | --- |
| `contradicts` | 2 : [négation, niée] | A et B ne peuvent être vraies ensemble ni fausses ensemble. | Square of Opposition, contradictoires : « cannot both be true and they cannot both be false » ([SEP](https://plato.stanford.edu/entries/square/)) | Le cas où l'une des deux doit être vraie : une réfutation logique, pas une simple opposition. |
| `contrary` | 2 : [excluante, exclue] | A et B ne peuvent être vraies ensemble, mais peuvent être fausses toutes les deux. | Ibid. : « cannot both be true but can both be false » | L'incompatibilité sans épuisement : deux réponses fausses à la même question. |
| `entails` | 2 : [antécédent, conséquent] | La vérité de A suffit nécessairement à celle de B. | « the (joint) truth of the premises is necessarily sufficient for the truth of the conclusions » ([SEP, Logical Consequence](https://plato.stanford.edu/entries/logical-consequence/)) | La conséquence détachable, vraie indépendamment de qui l'affirme et de toute préférence. |
| `presupposes` | 2 : [porteur, présupposé] | A tient B pour acquis sans l'affirmer ; B survit à la négation de A. | « information as being taken for granted, rather than being part of the main propositional content » ([SEP, Presupposition](https://plato.stanford.edu/entries/presupposition/)) | Le contenu non asserté qu'il faut concéder pour que A ait une valeur de vérité. Aucun autre type ne survit à la négation. |
| `same-as` | 2 : [formulation, formulation] | A et B disent la même chose : chacune entraîne l'autre. | Équivalence comme classe : « not modeled as an IRelation, but instead as an IEquivalenceClass » ([Argdown](https://argdown.org/argdown-core/enums/RelationType.html)) | Le seul type qui autorise à recoudre deux formulations sans prétendre que l'une appuie l'autre. |
| `specializes` | 2 : [spécifique, général] | A est un cas particulier de B ; l'inverse se lit `generalizes`. | « Issues may Generalize or Specialize other Issues » ([Conklin & Begeman](https://ase.in.tum.de/lehrstuhl_1/files/teaching/Lehrstuhl/DesignRationaleWiSe2003/conklin_1988.pdf)) ; `skos:broader` et `skos:narrower` sont inverses ([SKOS](https://www.w3.org/TR/skos-reference/), §8) | La hiérarchie de notions sans implication : une espèce ne contredit pas son genre, elle le restreint. |
| `replaces` | 2 : [remplaçante, remplacée] | A prend la place de B dans l'histoire du débat, sans que B cesse d'être ce qu'elle était. | Un des neuf liens IBIS (ibid., et tableau des fréquences) | La succession historique : une thèse reformulée après coup, distincte d'une réfutation. |
| `prefer` | 2 : [préférée, dépréciée] | A vaut mieux que B, pour une raison qui n'est pas de vérité. | PA-node : « exactly one direct predecessor […] preferred element and exactly one direct successor […] dispreferred element » ([AIF](https://www.arg.tech/wp-content/uploads/2011/09/aif-spec.pdf)) | L'ordre qui décide quel conflit se résout, sans affirmer que le perdant est faux. |
| `inference` | n : [prémisse+, conclusion], avec attributs `scheme` et `defeasible` | Les prémisses soutiennent la conclusion par application d'un schéma, sous réserve de ses questions critiques. | RA-node : « at least one direct predecessor that fulfils the form premise and exactly one direct successor that fulfils the form conclusion » (ibid.) ; warrants de Toulmin (p. 91) | Le seul type n-aire et le seul qui porte un warrant : il dit *comment* les prémisses soutiennent, donc il peut être attaqué là. |
| `rebut` | 2 : [objection, conclusion visée] | A attaque la conclusion d'une inférence défaisable en établissant une conclusion contraire. | « attacked on a conclusion of a defeasible inference (rebutting attack) » ([ASPIC+](https://webspace.science.uu.nl/~prakk101/pubs/ASPICtutorial.pdf)) | L'attaque sur le fond de la conclusion, qui laisse l'inférence intacte et se résout par préférence. |
| `undercut` | 2 : [objection, inférence visée] | A attaque l'étape d'inférence elle-même : le schéma ne s'applique pas, ou son warrant ne vaut pas ici. | « on a defeasible inference step itself (undercutting attack) » (ibid.) ; « conditions of exception or rebuttal (R) » ([Toulmin](https://iphils.uj.edu.pl/~a.trybus/classes/ct/The.Uses.of.Argument.Excerpt.pdf), p. 93) ; `UNDERCUT` d'Argdown | L'objection qui ne porte ni sur A ni sur B mais sur le passage de l'un à l'autre. C'est le cas test n° 4. |
| `undermine` | 2 : [objection, prémisse visée] | A attaque une prémisse de l'argument visé. | « on an ordinary premise (undermining attack) » (ASPIC+, ibid.) | L'attaque d'une prémisse sans toucher au reste : la seule qui laisse la conclusion sans appui tout en restant locale. |
| `question` | 2 : [interrogation, visée] | A demande à B de quoi elle procède, sans affirmer le contraire. | « may also Question » ([Conklin & Begeman](https://ase.in.tum.de/lehrstuhl_1/files/teaching/Lehrstuhl/DesignRationaleWiSe2003/conklin_1988.pdf)) | Le refus d'endosser une charge de preuve, distinct d'une objection : rien n'est affirmé, donc rien n'est réfutable. |

Trois choses ne sont pas des types, et c'est délibéré.

- `supports` et `attacks` génériques : le premier est une `inference` à une prémisse, le second une
  disjonction de `rebut`, `undercut`, `undermine`. Les garder en plus serait admettre deux façons de
  dire la même chose.
- `objects-to` d'IBIS : même raison, en plus grossier. Le recopier reviendrait à perdre exactement ce
  qu'ASPIC+ apporte.
- `responds-to` : la relation d'un claim à sa question est déjà portée par l'invariant « un claim
  répond à au moins une question » (`docs/idea.md`) ; ce n'est pas une relation entre deux claims.

Et trois choses sont des attributs, pas des types.

- Le **schéma** de Walton est un champ de l'`inference`, pas une valeur de `type`. La classification
  des schémas est contestée (section 1), et 96 schémas dans la clé primaire rendraient le catalogue
  inutilisable.
- Le **caractère strict ou défaisable** est un booléen de l'`inference` (Carneades, §6.5.3), pas un
  type. Un `entails` est le cas strict d'une `inference` logique.
- La **polarité** `pro`/`con` de Carneades est une direction relative à une cible, pas un type : un
  argument pro-A est un argument con-¬A.

## 3. L'argument d'orthogonalité

Un type est orthogonal s'il prend sa valeur sur un axe et un seul, et si les autres axes sont
ailleurs. Le catalogue reconnaît six axes.

1. **Contenu vériconditionnel** : `contradicts`, `contrary`, `entails`, `presupposes`, `same-as`.
   Ces cinq se distinguent par leur table de vérité, pas par leur rhétorique : les contradictoires
   s'excluent et s'épuisent, les contraires s'excluent seulement, l'implication va dans un sens,
   l'équivalence dans les deux, la présupposition survit à la négation. C'est le découpage le plus
   solide du catalogue, parce qu'il est vérifiable.
2. **Structure conceptuelle** : `specializes` (et son inverse `generalizes`), `replaces`. La
   subsomption et la succession ne sont pas des affaires de vérité. Katzav et Reed rangent le
   genre-à-espèce parmi les relations de conveyance, donc dans le warrant, ce qui confirme que ce
   n'est pas une implication ordinaire.
3. **Inférence** : `inference`, seul type productif et seul type n-aire. C'est lui qui porte le
   schéma, donc le warrant de Toulmin.
4. **Attaque** : `rebut`, `undercut`, `undermine`, disjoints par construction parce que leur deuxième
   rôle est d'un genre différent (conclusion, inférence, prémisse). C'est le découpage ASPIC+, et sa
   justification est comportementale : les trois ne se résolvent pas de la même façon.
5. **Ordre** : `prefer`. Il n'affirme aucun conflit, il arbitre.
6. **État du débat** : `question`. Il n'affirme rien du tout.

Pourquoi pas un autre découpage ? Parce que les alternatives existent, ont été essayées, et perdent
quelque chose que ce projet utilise.

- **Dung, une seule relation d'attaque.** Insuffisant : la préférence ne s'applique pas de la même
  façon aux trois attaques, et ASPIC+ le dit explicitement. Une relation unique interdirait de
  représenter le cas test n° 4 autrement que comme une attaque ordinaire.
- **IBIS, `objects-to` unique.** Même perte, sans la formalisation. IBIS reste utile pour
  `specializes`, `replaces` et `question`, qu'ASPIC+ n'a pas.
- **Les schémas de Walton comme types.** Trois raisons de refuser : pas de classification consensuelle
  (section 1), les schémas se recouvrent (l'article de Walton lui-même note que les schémas complexes
  sont construits à partir des simples), et un schéma n'est pas une relation mais une règle
  d'inférence, donc il appartient à l'`inference`.
- **La table périodique de Wagemans.** Elle classe un argument par trois paramètres, « form,
  substance, and lever » ([PTA](https://periodic-table-of-arguments.org/theoretical-framework/)) :
  c'est une classification d'arguments entiers, pas de liens entre deux nœuds. Elle décrit bien
  l'intérieur d'une `inference`, pas le catalogue.
- **Pro/con de Carneades.** C'est une direction, pas un type : le garder comme type dupliquerait
  chaque ligne du catalogue en deux.
- **La typologie des relations de conveyance de Katzav et Reed.** La plus proche parente du catalogue,
  et elle confirme l'axe 1, mais elle ignore le conflit et la préférence, donc elle ne peut pas
  porter un graphe contesté.

Où le découpage échoue. Six recouvrements, avec la règle de décision que je propose pour chacun.

1. **`entails` contre `inference` stricte.** Une inférence déductive et une implication sont le même
   fait décrit deux fois. Règle : une `inference` est toujours défaisable ; le cas strict s'écrit
   `entails`. Un nœud `inference` avec `defeasible: false` est invalide.
2. **`contradicts` contre `contrary`.** Les utilisateurs ne feront pas la différence, et le risque est
   documenté par le projet lui-même : « les affirmations ne se recollent pas par négation »
   (`docs/idea.md`). Règle : `contradicts` exige une négation littérale, tout le reste est `contrary`.
   Sans cette règle, `contradicts` devient le type par défaut et le catalogue perd sa valeur
   diagnostique.
3. **`undercut` contre `undermine` sur un warrant explicite.** Si le warrant est écrit comme un
   claim, l'attaquer est un `undermine` ; s'il reste implicite, c'est un `undercut`. La même
   objection change de type selon la rédaction de l'argument. C'est une fuite réelle, et elle est
   irréductible : la règle est de ne jamais écrire un warrant comme un claim quand il est attaqué
   comme warrant.
4. **`specializes` contre `entails`.** Un claim universel entraîne son instance ; la spécialisation
   n'est pas pour autant une implication. Règle : `specializes` relie des notions, `entails` relie des
   propositions.
5. **`replaces` contre `contrary`.** Une thèse qui en remplace une autre la contredit presque
   toujours. `replaces` enregistre l'acte historique, `contrary` le rapport logique ; les deux peuvent
   coexister sur la même paire, et c'est une information, pas un doublon.
6. **`same-as` contre l'assertion de merge.** Le glossaire définit la seconde comme orientée, datée,
   révocable et refusable par les autres visions. `same-as` est un claim comme un autre, votable par
   tous. Si le stockage confond les deux, le type sera surchargé. Règle : `same-as` est un fait
   asserté, le merge est un acte d'une vision ; objets distincts, même contenu.

Il reste un échec de fond, qu'aucune règle ne répare : le catalogue est orthogonal *par rapport à
l'usage* défini en introduction, pas dans l'absolu, conformément à ce que dit Blair de toute
typologie. Un usage différent (analyse juridique, extraction automatique) demanderait un autre
découpage.

## 4. Test d'expressivité sur cinq cas du projet

| Cas | Encodage | Ce que ça produit | Ce qui reste ambigu |
| --- | --- | --- | --- |
| A contredit B | `contradicts(A, B)` | Un lien votable ; la réfutation est un nœud, pas un commentaire. | Si A et B répondent à deux questions différentes, c'est `contrary`, et le modèle ne sait pas le dire automatiquement. |
| A et B disent la même chose | `same-as(A, B)` | Un lien votable, révocable, attaquable. | Distinct de l'assertion de merge, qui est un acte orienté par une vision ; les deux doivent rester séparés. |
| A entraîne B | `entails(A, B)`, ou `inference([A], B, scheme: …)` si le pas est défaisable | Deux objets différents, ce qui est le but : le premier se conteste par la logique, le second par les questions critiques du schéma. | La frontière entre les deux est une décision d'auteur, pas un fait. |
| Cette objection attaque l'inférence entre A et B, pas A | `inference([A], B, …)` puis `undercut(C, inf)` | L'inférence est un nœud, donc une cible. C'est le cas qui justifie « un lien est un claim ». | Rien, à condition que l'inférence soit réifiée. Une arête nue ne pourrait pas être attaquée. |
| A présuppose B | `presupposes(A, B)` | B devient un claim à part entière, avec ses stances, attaquable comme prémisse implicite. | L'attaquer est un `undermine` sur B ; le catalogue n'a pas de type « lever la présupposition ». |

Le quatrième cas est le test décisif du modèle, pas du catalogue : il ne fonctionne que parce qu'une
relation est elle-même un claim. AIF l'avait déjà posé (« I-nodes can only be connected to other
I-nodes via S-nodes »), et `docs/idea.md` en tire la même conséquence.

## 5. L'arité

**Binaires par nature** : `contradicts`, `contrary`, `entails`, `presupposes`, `same-as`,
`specializes`/`generalizes`, `replaces`, `prefer`, `rebut`, `undercut`, `undermine`, `question`. Douze
types sur treize, et ce n'est pas un hasard : la littérature est binaire partout, AIF compris, qui
impose exactement un élément de chaque côté d'un CA-node ou d'un PA-node.

**N-aire** : `inference` seule, avec au moins une prémisse et exactement une conclusion. C'est la
contrainte AIF, et elle est juste : plusieurs prémisses peuvent soutenir une conclusion, plusieurs
conclusions ne sont jamais tirées d'un seul pas sans être décomposables.

**Le cas `undercut`.** Il est binaire, mais son second rôle n'est pas un contenu : c'est une
inférence, donc un nœud qui a lui-même n prémisses. Attaquer l'inférence, c'est attaquer le pas, pas
l'une des prémisses. C'est ce qui permet d'exprimer le cas test n° 4 sans type ternaire.

**Le refus quand la relation lie plus de deux nœuds.** Une stance négative porte sur le claim, donc
sur la relation entière : on refuse « A et B entraînent C », pas « la deuxième prémisse de cette
inférence ». Trois conséquences pratiques.

1. Un refus partiel doit devenir un autre lien. « A et B entraînent C, mais seulement si D » n'est pas
   un refus de l'inférence : c'est une inférence concurrente à trois prémisses, ou un `undercut` sur
   la première.
2. Un nœud d'inférence dont une seule prémisse est contestée n'est pas à moitié refusé : il est
   `undermine` sur cette prémisse, et l'inférence reste tenue par ceux qui acceptent la prémisse.
   L'évaluation est donc structurelle, pas majoritaire : c'est exactement ce que `docs/idea.md`
   cherche à préserver.
3. Une relation n-aire ne peut pas être scindée en relations binaires sans perte. Décomposer
   « A et B entraînent C » en « A entraîne C » et « B entraîne C » change le sens, et souvent le rend
   faux. Il faut donc accepter que certaines relations ne soient refusables qu'en bloc.

Corollaire : toute relation à plus de deux nœuds qui doit être refusable par partie doit être un
`inference`, parce que c'est le seul type dont les rôles sont séparables par d'autres liens. Les
autres types n-aires seraient ingérables.

## 6. Cas non couverts

Ce qu'aucun type du catalogue ne sait dire, avec ce qu'il faut accepter de perdre.

1. **Deux claims qui ne se rencontrent pas.** « A et B répondent à des questions différentes » est le
   diagnostic central du produit (`docs/idea.md`), et aucun type ne l'exprime. `contrary` dit qu'elles
   s'excluent, pas qu'elles parlent d'autre chose. Perte : la non-rencontre reste un calcul sur les
   questions, jamais un lien votable.
2. **L'attaque sur le vocabulaire.** `docs/idea.md` prévoit l'objection sur « terme équivoque ». Le
   catalogue ne lie que des claims : une objection sur le sens d'un mot n'a pas de cible. Perte : elle
   se replie sur `undercut`, avec une perte de précision.
3. **Le claim attribué.** « Zemmour affirme que Le Pen est souverainiste » est une relation d'une
   personne à un claim, et une personne n'est pas un claim. Perte : le lien `dit que` reste hors
   catalogue ; il demande un autre type de nœud.
4. **La conjonction.** « A et B ensemble contredisent C » n'a pas de forme : `contradicts` est
   binaire et il n'existe pas de claim conjonctif. Contournement : une `inference` à deux prémisses
   vers ¬C. Perte : ce n'est plus une contradiction mais une inférence.
5. **La pertinence.** « Même si c'est vrai, ça ne change rien à la conclusion » n'est ni `rebut` ni
   `undermine`, et `undercut` ne le couvre qu'en forçant. Perte : la pertinence se dit comme
   inapplicabilité d'un schéma, ce qui est parfois faux.
6. **La force et le degré.** Toulmin a un qualifier, Carneades des standards de preuve. Le catalogue
   n'a que `prefer` pour l'ordre. Perte : « cette inférence est faible » n'est pas un lien ; c'est un
   attribut de l'inférence, et il n'est pas votable séparément.
7. **La relation causale du monde.** « A cause B » est un claim atomique, pas un type. La causalité
   n'entre dans le graphe que comme schéma d'inférence (« argument from cause to effect »). Perte : on
   ne peut pas requêter les chaînes causales comme des liens.
8. **La facette.** `docs/idea.md` distingue la facette (« l'immigration de travail ») de
   l'interprétation. `specializes` en est le plus proche, mais une facette est une projection, pas un
   sous-type. Perte : la facette reste une propriété du claim, pas une relation.
9. **La concession.** « Oui, mais » est un enchaînement rhétorique qui combine une `undermine` et un
   soutien maintenu. Perte : la forme du geste, sa lisibilité dans une carte.
10. **La taxonomie des sophismes.** `undercut` peut porter un attribut nommant la fallacy, mais le
    catalogue ne hiérarchise pas les sophismes. Perte : une pétition de principe et un homme de
    paille sont le même type, avec une étiquette différente.

Deux pertes sont plus lourdes que les autres et méritent d'être assumées explicitement : la première
(la non-rencontre) parce qu'elle touche le diagnostic du produit, et la neuvième (la concession) parce
qu'elle est la figure la plus fréquente d'un fil contesté. Aucune des deux ne se répare en ajoutant un
type : la première est un calcul sur les questions, la seconde une combinaison de liens existants.
Ajouter un type pour l'une ou l'autre casserait l'orthogonalité sans rien rendre.

## 7. Sources

- AIF Specification, Argumentation Research Group, University of Dundee, 2011.
  <https://www.arg.tech/wp-content/uploads/2011/09/aif-spec.pdf>
- Modgil & Prakken, *The ASPIC+ framework for structured argumentation: a tutorial*, Argument &
  Computation. <https://webspace.science.uu.nl/~prakk101/pubs/ASPICtutorial.pdf>
- Gordon, Prakken & Walton, *The Carneades Model of Argument and Burden of Proof*, Artificial
  Intelligence 171, 2007. <https://webspace.science.uu.nl/~prakk101/pubs/GordonPrakkenWalton2007a.pdf>
- Gordon, *Carneades 3.7 User Manual*. <https://carneades.github.io/manuals/Carneades3.7/carneades-3.7-manual.pdf>
- Toulmin, *The Uses of Argument*, extrait ch. 3. <https://iphils.uj.edu.pl/~a.trybus/classes/ct/The.Uses.of.Argument.Excerpt.pdf>
- Conklin & Begeman, *gIBIS: A Hypertext Tool for Exploratory Policy Discussion*, MCC, 1988.
  <https://ase.in.tum.de/lehrstuhl_1/files/teaching/Lehrstuhl/DesignRationaleWiSe2003/conklin_1988.pdf>
- Walton, Reed & Macagno, *Argumentation Schemes*, Cambridge University Press, 2008 (front matter et
  table des matières). <https://assets.cambridge.org/97805217/23749/frontmatter/9780521723749_frontmatter.pdf>
- Walton, *Argumentation Schemes & Their Application in Argument Mining*, in *Studies in Critical
  Thinking*. <https://ecampusontario.pressbooks.pub/criticalthinking1234/chapter/__unknown__-29/>
- Godden & Walton, *Advances in the Theory of Argumentation Schemes*, Informal Logic 27(3), 2008.
  <https://informallogic.ca/index.php/informal_logic/article/download/485/453>
- Visser, Lawrence, Reed et al., *Annotating Argument Schemes*, Argumentation, 2020.
  <https://pmc.ncbi.nlm.nih.gov/articles/PMC7888437/>
- Wagemans, *Periodic Table of Arguments*, cadre théorique.
  <https://periodic-table-of-arguments.org/theoretical-framework/>
- Argdown, `RelationType` et *Elements of an argument map*.
  <https://argdown.org/argdown-core/enums/RelationType.html> et
  <https://argdown.org/guide/elements-of-an-argument-map.html>
- Stanford Encyclopedia of Philosophy : *The Traditional Square of Opposition*,
  <https://plato.stanford.edu/entries/square/> ; *Presupposition*,
  <https://plato.stanford.edu/entries/presupposition/> ; *Logical Consequence*,
  <https://plato.stanford.edu/entries/logical-consequence/>
- W3C, *SKOS Simple Knowledge Organization System Reference*, §8.
  <https://www.w3.org/TR/skos-reference/>
