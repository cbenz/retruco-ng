# The data model

The graph a contested thread becomes: four kinds of node, fourteen kinds of relation, three kinds of
stance. Vocabulary is in [`GLOSSARY.md`](../GLOSSARY.md); the reasons behind each shape are in
[`docs/adr/`](adr/). This is the document to read before writing code against the model.

Everything is a node. A relation is a node, a stance is a node, a locutor is a node. That one choice
is what makes a link attackable, datable and contestable like anything else.

## Common fields

Every node carries an `id`, unique within the graph, and an epistemic `date` (see [Time](#time)).
A node may also carry a `locutor`; when it does not, its author is unknown or ignored.

The field names below are the model's. The canvas prototype (`prototypes/canvas/`, branch
`prototype/canvas`) carries the same fields under two shorter names, `author` for `locutor` and
`relation` for `type`.

## Node kinds

### Statement

```js
{ id, space, locutor, date, kind: 'proposition' | 'question', text }
```

`space` is the boundary that stores the node.

A statement carries a text and nothing else. `kind` is the only distinction between a proposition and
a question: a question has no truth value.

Invariants:

- A statement used as a claim answers at least one question through an `answers` relation, or it is
  not admissible as a claim.
- A statement is never a relation and never carries members. Support, attack and equivalence are
  relations, not fields.

### Relation

```js
{ id, space, locutor, date, type, members: [nodeRef, ...], ...attributes }
```

A relation carries structure and no text. `type` picks one of the fourteen below, and the type fixes
the arity and the meaning of each position in `members`. Members are ordered, and they may point at
nodes living in another space.

Invariants:

- Arity belongs to the type. A relation whose `members` length disagrees with its type is invalid.
- `inference` is the only n-ary type: at least one premise and exactly one conclusion.
- A relation with more than two members that must be refusable part by part has to be an `inference`.
  Refusing an n-ary relation refuses the whole relation.
- A stored `inference` is defeasible. The strict case is written `entails`, so `defeasible: false` is
  invalid on a stored inference.

### Locutor

```js
{ id, kind: 'user' | 'external', name, catalogue: { wikidata?, wikipedia? } }
```

Who speaks. A `user` uses the tool; an `external` figure does not and is read inside someone's space.
The catalogue metadata is shared, so the same figure is one locutor across spaces.

### Stance

```js
{ id, locutor, target: nodeRef, kind: 'agree' | 'disagree' | 'examine', date, source? }
```

A locutor's position on a target node. The target may be any node, including a relation and a stance.
`source` is a URL or a reference for where the position was voiced.

Invariants:

- A stance is never rewritten. Revising means adding a stance with a later date.
- A stance outlives disagreement: an assertion survives in its author's view when another locutor
  refuses it, and the count shows the opposition. No arbiter decides.

## Stance kinds

Three, and none of them describes an argument. How a position is attacked is a relation, not a stance.

| `kind` | Meaning |
| --- | --- |
| `agree` | The locutor holds the target. |
| `disagree` | The locutor rejects the target. |
| `examine` | The locutor keeps the target without holding or rejecting it. |

## Relation types

Fourteen. Each takes its value on one axis and one axis only: truth-conditional content, conceptual
structure, inference, attack, order, debate state.

| `type` | Arity and ordered roles | Meaning | Extra attributes |
| --- | --- | --- | --- |
| `contradicts` | 2: [negation, negated] | Cannot both be true, cannot both be false. | |
| `contrary` | 2: [excluding, excluded] | Cannot both be true, may both be false. | |
| `entails` | 2: [antecedent, consequent] | The truth of the first necessarily gives the second. | |
| `presupposes` | 2: [bearer, presupposed] | Taken for granted by the bearer, and survives its negation. | |
| `same-as` | 2: [formulation, formulation] | Each entails the other. Held by a stance, it makes two nodes one for that locutor. | |
| `specializes` | 2: [specific, general] | A case of the general, without implication. | |
| `replaces` | 2: [replacing, replaced] | Takes the replaced node's place in the history of the debate. | |
| `inference` | n: [premise+, conclusion] | The premises support the conclusion through a scheme, defeasible by default. | `scheme`, `defeasible` |
| `rebut` | 2: [objection, targeted conclusion] | Attacks the conclusion, leaves the inference. | |
| `undercut` | 2: [objection, targeted inference] | Attacks the step itself. The objection's content is a statement of its own; the relation only ties it to the inference. | `fallacy` |
| `undermine` | 2: [objection, targeted premise] | Attacks a premise. | |
| `prefer` | 2: [preferred, dispreferred] | Decides which conflict wins, without calling the loser false. | |
| `question` | 2: [demand, target] | Asks what the target rests on, asserts nothing. | |
| `answers` | 2: [answer, question] | A statement answering a question. This is what makes two spaces comparable. | |

Attributes:

- `scheme` on `inference` names the Walton scheme applied, as free text. Schemes are attributes
  because no classification of them is agreed on; putting them in `type` would put a contested
  taxonomy in the primary key.
- `defeasible` is `true` on every stored `inference`.
- `fallacy` on `undercut` names the fallacy when one is named. The model does not rank fallacies.

Where two types overlap, one rule each:

- `contradicts` requires a literal negation; everything else is `contrary`.
- `specializes` links notions, `entails` links propositions.
- `replaces` and `contrary` may both hold on the same pair: one records the historical act, the other
  the logical relation.
- A warrant written as a statement is attacked by `undermine`; an implicit warrant is attacked by
  `undercut`.

## Computed, never stored

Three things readers see and the store does not hold.

**Cluster.** The set of nodes a reader sees as one, computed at read time from the `same-as` relations
and the stances that hold them at the reader's date. Never canonical, different for two readers.

**Non-encounter.** Two statements answering different questions, computed from their `answers`
relations. It is a diagnosis, not a claim, and it is deliberately not votable.

**Concession.** "Yes, but": an `undermine` on a premise combined with support that is maintained. A
combination of relations, so it has no type of its own.

**Merge** is not in this list. It is stored, as a stance `agree` on a `same-as` relation, and it is
dated, sourced, revocable and refusable by another locutor. There is no merge object, and no identity
type.

## Time

The date on a node is epistemic, not an audit timestamp.

- A stance is dated the day its locutor holds it.
- A statement, a relation and a locutor are dated the day they enter the graph, because none of them
  exists before someone writes it.
- A reading date is the date a reader looks. It fixes what is visible, which cluster holds, and which
  conflicts are decided. No node is ever read before its own date.

So a revision is a later stance, an addition after a seam is a node with a later date, and reading the
graph twice at two dates is a normal operation rather than a replay.

## Exchange

AIF/xAIF is an exchange format behind a seam, not the internal model: it can be replaced without
touching anything above. See [ADR-0005](adr/0005-aif-behind-a-seam.md).

## What the model does not express

Non-encounter as a link, an attack on a word's meaning, the facet, the attributed claim.
The catalogue's assumed losses are listed with their reasons in `docs/research/relation-types.md`
(branch `research/relation-types`, commit `f4b573b`), which is not merged.
