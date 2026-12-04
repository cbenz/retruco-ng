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
- A statement is a card: header `statement` (or `question`) and the name of its
  locutor, its sentence, then its **creation date**. A sentence stands on its own:
  a reformulation is the relation's business, not a phrase opener.
- A relation is a card whose header reads `relation` and its type from the model —
  `inference`, `same-as`, `undercut`, `answers`, `rebut`, or any of the fourteen.
  Edges carry an arrowhead on the member that plays the target role; a symmetric
  relation carries none.
- A stance is a card: header `stance` and the name of its locutor, then its kind
  (`agree`, `disagree`, `examine`) and **the date that person took the position**.
  One edge leaves the stance and points at the node it targets, with an arrowhead.
  Two locutors holding a position on the same statement draw two stance nodes.
- A locutor is a card too: header `locutor` and its `kind` (`user` or `external`),
  then the name. Every node points at its locutor with a thin line, because the
  `locutor` field is what attributes it.
- **Double-click a card** to open its editor: a statement's `text`, `kind` and
  `date`, a relation's `type` and `date`, a stance's `kind` and `date`. A single
  click does nothing, so reading never opens a modal. Closing the editor writes the
  draft back in memory.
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

Screen vocabulary: the model's, untranslated. Node kinds (`statement`, `question`,
`relation`, `stance`, `locutor`), relation types (`inference`, `same-as`,
`undercut`, `answers`, …), stance kinds (`agree`, `disagree`, `examine`), locutor
kinds (`user`, `external`), and editor fields (`text`, `kind`, `type`, `date`).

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

- **Every node kind is drawn, locutors included.** The model gives every node a
  `locutor` field, so a locutor box collects a thin line from each node it wrote:
  the drawing shows what attribution costs, and makes the field visible instead of
  keeping it in a header.
- **Creation date and stance date are drawn apart.** They are two different acts:
  the statement is written on one day, the position is taken on another. The box
  labels the first (`Écrite le`), the stance card carries the second.
- **The model's terms are on screen, untranslated.** Issue #10 asked for the
  screen's own French wording (`donc`, `attaque le passage`) and no type name; the
  prototype now does the opposite, on purpose, to test the model's vocabulary
  before inventing another one.
- **A relation has no visible author.** Every relation pill is mine in this demo, so
  the pill stays a kind and a wording; the author is not drawn. When an external
  locutor asserts a relation, the pill will need the same author dot as a
  statement, and the same goes for the kind's own attributes (`scheme`,
  `defeasible`, `fallacy`), which the screen does not show yet.
- **Edge direction carries the target, not the order.** An inference has ordered
  members (premises, then conclusion) and the pill draws one edge per member, with
  a single arrowhead on the conclusion. What supports what is read from the arrow
  and the wording, not from a ranked list.
