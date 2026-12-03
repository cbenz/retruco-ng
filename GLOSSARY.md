# Retruco

A contested thread read as a graph of statements held by locutors and linked by relations, where each
person keeps their own space and where spaces connect only through personal, dated positions. The
design rationale lives in `docs/idea.md` (French). The relation catalogue is justified in
`docs/research/relation-types.md` on branch `research/relation-types` (commit `f4b573b`), which is a
primary source and is not merged.

## Nodes

Everything the graph is made of is a node. Four kinds, no others.

**Node**:
Anything the graph can hold, target or reference: a statement, a relation, a locutor, a stance.
_Avoid_: entity, object, element

**NodeRef**:
A reference from one node to another node, by id. It may point at a node living in another space,
which is what makes spaces comparable at all.
_Avoid_: link, pointer, edge, foreign key

**Statement**:
A node that carries a text, and nothing else: a proposition, or a question. A question is a
statement with no truth value; that is the only difference.
_Avoid_: claim, assertion, proposition-as-node

**Relation**:
A node that carries structure and no text: a type, an ordered list of members (NodeRefs), and the
semantics its type gives those members. A relation is a node so that it can be dated, sourced,
targeted and contested like anything else. Arity belongs to the type.
_Avoid_: link, edge, connection, arc

**Locutor**:
A node standing for who speaks: `user` or `external`, with catalogue metadata (Wikidata, Wikipedia).
A node may exist without one; an unattributed node is a node whose locutor is unknown or ignored.
_Avoid_: author, source, speaker, actor

**Stance**:
A node where a locutor takes a position on a target node. It carries a kind, a date and a source, and
it is never rewritten: revising means adding a stance.
_Avoid_: vote, agreement, rating, position

## Stance kinds

Three, and none of them describes an argument. How a position is attacked is a relation, not a
stance.

**`agree`** — the locutor holds the target.
**`disagree`** — the locutor rejects the target.
**`examine`** — the locutor keeps the target without holding or rejecting it.

## Relation types

Fourteen. Each takes its value on one axis and one only.

Vériconditional content:

- **`contradicts`** — 2, [negation, negated]. Cannot both be true, cannot both be false.
- **`contrary`** — 2, [excluding, excluded]. Cannot both be true, may both be false.
- **`entails`** — 2, [antecedent, consequent]. The truth of the one necessarily gives the other.
- **`presupposes`** — 2, [bearer, presupposed]. Taken for granted, survives negation of the bearer.
- **`same-as`** — 2, [formulation, formulation]. Each entails the other. Asserted by a stance, this is
  what makes two nodes one for the locutor who asserts it.

Conceptual structure:

- **`specializes`** — 2, [specific, general]. A case of, without implication; read `generalizes` the
  other way.
- **`replaces`** — 2, [replacing, replaced]. Takes the other's place in the history of the debate.

Inference:

- **`inference`** — n, [premise+, conclusion], with `scheme` and `defeasible` attributes. The only
  n-ary type, and the only one carrying a warrant.

Attack, after ASPIC+:

- **`rebut`** — 2, [objection, targeted conclusion]. Attacks the conclusion, leaves the inference.
- **`undercut`** — 2, [objection, targeted inference]. Attacks the step itself, carrying a `fallacy`
  attribute when one is named. The objection's content is a statement of its own; the relation only
  ties it to the inference.
- **`undermine`** — 2, [objection, targeted premise]. Attacks a premise.

Order and debate state:

- **`prefer`** — 2, [preferred, dispreferred]. Decides which conflict wins, without calling the loser
  false.
- **`question`** — 2, [demand, target]. Asks what the target rests on, asserts nothing.

Structural link to the question tree:

- **`answers`** — 2, [answer, question]. A statement answering a question. Every statement must
  answer at least one question, or it is not admissible as a claim. This relation is what makes two
  spaces comparable.

## What is computed, never stored

**Identity**:
The act of one locutor holding a `same-as` relation. There is no separate identity type and no merge
object: a merge is that stance, dated and revocable.

**Cluster**:
The set of nodes a reader sees as one, computed at read time from the `same-as` relations that reader
holds. Never stored, never canonical.

**Non-encounter**:
Two statements answering different questions. Computed from `answers`, never a relation: it is the
diagnosis, not a claim.

**Concession**:
"yes, but": an `undermine` plus a maintained support. No type, because it is a combination and not a
relation.

## Spaces

**Space**:
A boundary of storage and reading rights. It is not a signature: statements by Zemmour or Montaigne
can live in my space without me becoming their locutor.
_Avoid_: vision, account, tenant, workspace, layer

**Layer**:
A dated snapshot of an interconnection: the nodes a space exposes at that date and the nodes it
fetches from others. It has a date, not a locutor.
_Avoid_: view, filter, projection, permission set

**Interconnection**:
The computed state where two spaces see each other's nodes through NodeRefs and `same-as` relations.
Nodes coming from another space are shown muted, outside the reader's own space.
_Avoid_: sync, federation, merge

## Time

**Date**:
The only epistemic dimension, and every node carries one. A stance is dated the day the locutor holds
it; a statement, a relation and a locutor are dated the day they enter the graph, because none of
them exists before someone writes it. Reading the graph always means reading it as of a date.

**Reading date**:
The date at which a reader looks. It fixes what is visible, which cluster holds, and which conflicts
are decided. No node is ever read before its date.
