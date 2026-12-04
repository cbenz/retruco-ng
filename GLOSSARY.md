# Retruco

A contested thread read as a graph of statements held by locutors and linked by relations, where each
person keeps their own space and where spaces connect only through personal, dated positions.

The shape of the model is in [`docs/model.md`](docs/model.md), the reasons behind it in
[`docs/adr/`](docs/adr/), and the original idea note in [`docs/idea.md`](docs/idea.md) (French).

## Nodes

**Node**:
Anything the graph can hold, target or reference: a statement, a relation, a locutor, a stance.
_Avoid_: entity, object, element

**NodeRef**:
A reference from one node to another node, by id.
_Avoid_: link, pointer, edge, foreign key

**Statement**:
A node that carries a text and nothing else: a proposition, or a question.
_Avoid_: claim, assertion, proposition-as-node

**Relation**:
A node that carries structure and no text: a type, an ordered list of members, and the semantics its
type gives those members.
_Avoid_: link, edge, connection, arc

**Locutor**:
A node standing for who speaks: a `user`, or an `external` figure read inside someone's space.
_Avoid_: author, source, speaker, actor

**Stance**:
A node where a locutor takes a position on a target node, dated and sourced.
_Avoid_: vote, agreement, rating, position

## Computed

None of these is stored, and none is canonical.

**Cluster**:
The set of nodes a reader sees as one, computed at read time from the `same-as` relations that reader
holds.
_Avoid_: grouping, dedupe

**Non-encounter**:
Two statements answering different questions, computed from their `answers` relations.
_Avoid_: disagreement, mismatch, contradiction

**Concession**:
"Yes, but": an `undermine` on a premise combined with support that is maintained.
_Avoid_: concessive argument, nuance

## Identity

**Merge**:
The act of a locutor holding that two nodes are one, written as a stance on a `same-as` relation.
_Avoid_: merge object, identity, equivalence class, dedupe

## Spaces

**Space**:
A boundary of storage and reading rights.
_Avoid_: vision, account, tenant, workspace, layer

**Layer**:
A dated snapshot of an interconnection: the nodes a space exposes at that date and the nodes it
fetches from others.
_Avoid_: view, filter, projection, permission set

**Interconnection**:
The computed state where two spaces see each other's nodes through NodeRefs and `same-as` relations.
_Avoid_: sync, federation, merge

## Time

**Date**:
The epistemic dimension every node carries: the day a stance is held, or the day a statement, a
relation or a locutor enters the graph.
_Avoid_: timestamp, audit date

**Reading date**:
The date at which a reader looks, which fixes what is visible, which cluster holds, and which
conflicts are decided.
_Avoid_: now, current state
