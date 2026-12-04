# Canvas — one space, drawn

A standalone prototype for
[issue #10](https://github.com/cbenz/retruco-ng/issues/10): one person's space on
an infinite canvas, read without explanation. Svelte 5 (runes), Vite and Svelte
Flow; nothing else.

## Run

```sh
npm install
npm run dev      # http://localhost:5173
npm run build    # static build in dist/
```

The demo graph lives in `src/lib/model.svelte.js`. Nothing is persisted: edits
live in memory until the page is reloaded.

## What is on screen

- A pan-and-zoom canvas, a dotted neutral background, a **Recadrer** button that
  fits the whole graph.
- A statement is a box: its kind and its author in the header — `statement`, or
  `question` for a question, the glossary's words — its sentence, then a discreet
  line with its **creation date** (`Écrite le 12 septembre 2026`, `Posée le
  10 septembre 2026` for a question). No identifier is ever shown, and a sentence stands on its own:
  a reformulation is the relation's business, not a phrase opener.
- A relation is a node too, and it carries more than one label. Its header names
  the node kind (`relation`) and its kind from the relation dictionary —
  `inference`, `same-as`, `undercut`, `rebut`, `answers` — while its body carries
  the wording that kind shows: **donc** (premises, conclusion), **la même chose,
  dit autrement** (two formulations, one edge per member), **attaque le passage**
  (an objection, and the inference it attacks — the relation targets the relation
  node, not its ends), **répond à** (an answer and its question). Wording is not
  free text: the editor picks the kind, and the dictionary supplies the wording.
  Edges carry an arrowhead on the member that plays the target role; a symmetric
  relation carries none.
- A stance is a node of its own, drawn as a small card: header `stance`, the
  locutor's name, then the sense and **the date that person took the position**
  (`pour`, `20 sept. 2026`). One edge leaves the stance and points at the node it
  targets, with an arrowhead — a statement, a relation, or another stance. Two
  locutors holding a position on the same statement draw two stance nodes, each
  with its own date.
- A small **Edit** button in each card header opens its editor — a statement's
  text, kind and date, a relation's kind and date, a stance's kind and date. A
  click on the card itself does nothing (the card only drags), so reading never
  opens a modal. Closing the editor writes the draft back in memory.
- The reading date at the top hides every node dated after it, and the edges
  attached to them. Nodes and the header both use creation dates, so dragging the
  slider left reads the graph backwards in time.
- The demo has two locutors only: me, and Philippe de Villiers, who runs Puy du
  Fou. He is the external locutor: not a Retruco user, and free to say the most
  divisive thing on the canvas — *« Ce n'est pas une opinion : la République a
  menti sur la Vendée, et le Puy du Fou se contente de le montrer. »* His statement
  and his stance live in my space; they are read, not held.
- A node coming from another space already has its style (grey text, dotted
  outline, washed fill). The demo contains none: another space is not another
  locutor.

Screen vocabulary: node kinds, relation kinds and stance kinds carry the
glossary's English names (`statement`, `question`, `relation`, `stance`,
`inference`, `same-as`, `undercut`, `rebut`, `answers`, `agree`, `disagree`,
`examine`); the wording a relation shows and the sense a stance shows stay French
(`donc`, `pour`, `contre`, `à examiner`).

## Attribution and position are two different things

`docs/model.md` gives a node a `locutor` field: who wrote it. A stance is a node
with a `locutor` field too, plus a target, a kind and a date. So:

- *Someone said this* is the header of the card — the node's own `locutor`.
- *Someone holds or rejects this* is a stance node, aimed at the card.

They are separate because neither implies the other: I can agree with Villiers'
sentence without having written it, and quoting someone is not endorsing them.
That is also why a statement can be the target of several stances, one per
locutor, without any of them owning it.

## Where the drawing decides beyond the model

- **A stance is a node, but a locutor is not drawn.** Every node kind is on the
  canvas, including stances, so a stance can be pointed at and contested like
  anything else. Locutors stay in the headers: they are refered to by a field, not
  by a member, and drawing them would add one box per speaker and a long edge per
  position.
- **Creation date and stance date are drawn apart.** They are two different acts:
  the statement is written on one day, the position is taken on another. The box
  labels the first (`Écrite le`), the stance card carries the second.
- **The relation kind is on screen.** Issue #10 asked for no type name; showing the
  kind from the dictionary answers a simpler need (a relation is a node with a
  type, not a free label), and it is the one place where the prototype contradicts
  the issue. Wording stays French, kind names stay English, as in the glossary.
- **A relation has no visible author.** Every relation pill is mine in this demo, so
  the pill stays a kind and a wording; the author is not drawn. When an external
  locutor asserts a relation, the pill will need the same author dot as a
  statement, and the same goes for the kind's own attributes (`scheme`,
  `defeasible`, `fallacy`), which the screen does not show yet.
- **Edge direction carries the target, not the order.** An inference has ordered
  members (premises, then conclusion) and the pill draws one edge per member, with
  a single arrowhead on the conclusion. What supports what is read from the arrow
  and the wording, not from a ranked list.
