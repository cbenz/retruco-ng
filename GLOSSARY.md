# Retruco

A contested thread read as a graph of statements held by locutors and linked by relations, where
each person keeps their own space and where spaces are connected only by personal assertions.
Design rationale lives in `docs/idea.md` (French).

## Nodes

Everything the graph is made of is a **node**. There are four kinds and no others.

**Node**:
Anything the graph can hold, target, or reference: a statement, a relation, a locutor, a stance.
_Avoid_: entity, object, element

**NodeRef**:
A reference from one node to another node, by id. It may point at a node living in another space,
which is what makes spaces comparable at all.
_Avoid_: link, pointer, edge, foreign key

**Statement**:
A node that carries a text: a proposition, or a question. It never carries structure.
_Avoid_: claim, assertion, proposition-as-node

**Relation**:
A node that carries structure and no text: a type, an ordered list of members (NodeRefs), and the
semantics its type gives those members. Arity belongs to the type, not to the node.
_Avoid_: link, edge, connection, arc

**Locutor**:
A node standing for who speaks: `user` or `external`, with catalogue metadata (Wikidata, Wikipedia).
A node may exist without one; an unattributed node is a node whose locutor is unknown or ignored.
_Avoid_: author, source, speaker, actor

**Stance**:
A node where a locutor takes a position on a target node (statement, relation, locutor, or another
stance). It carries a kind, a date and a source, and it is never rewritten: revising means adding a
stance.
_Avoid_: vote, agreement, rating, position

## Positions

**Stance kind**:
`agree`, `disagree`, `examine` bear on the content of the target. `critical` bears on the validity
of a relation. `fallacy` bears on the form of the target. Mixing content and form judgements is what
makes a thread look like a fight when it is only two answers to two different questions.

**Rattachement / identity**:
The relation type asserting that two nodes are one. It is a relation like any other, so it is dated,
targetable and contestable through stances. The merge is its effect, computed for a reader, never a
stored object.
_Avoid_: merge as an entity, deduplication, equivalence (a different type), binding

**Cluster**:
The set of nodes a reader sees as one, computed at read time from the identity relations that reader
accepts. Never stored, never canonical.
_Avoid_: merged node, canonical node, union

## Spaces

**Space**:
A boundary of storage and reading rights. It is not a signature: statements by Zemmour or Montaigne
can live in my space without me becoming their locutor.
_Avoid_: vision, account, tenant, workspace, layer

**Layer**:
A dated snapshot of an interconnection: the set of nodes a space exposes at that date and the nodes
it fetches from others. It has a date, not a locutor.
_Avoid_: view, filter, projection (those are computed), permission set

**Interconnection**:
The computed state where two spaces see each other's nodes through NodeRefs and identity relations.
Nodes coming from another space are shown muted, outside the reader's own space.
_Avoid_: sync, federation, merge
