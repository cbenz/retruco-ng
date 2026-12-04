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
- A statement is a card: header with its kind (`proposition` or `question`) and
  the name of its locutor, its sentence, then its **creation date**. A sentence stands on its own: a reformulation is the relation's
  business, not a phrase opener.
- A relation is a card sitting on an edge: its header reads its type from the model
  — `inference`, `same-as`, `undercut`, `answers`, `rebut`, or any of the fourteen —
  and the name of its locutor. No `relation` label: a floating node on an edge is
  read as a relation. There is one edge per pair of members (a premise and the
  conclusion; the two members of a binary relation), and the edge runs from its
  source to the card, then on to its target, so the card is never beside its edge.
  The edge carries an arrowhead on the member that plays the target role; a
  symmetric relation carries none.
- A stance is a node drawn folded at the foot of the node it targets: one line
  per stance, with the locutor's name, its kind (`agree`, `disagree`, `examine`)
  and **the date that person took the position**. Two locutors holding a position
  on the same statement draw two lines. The lines are read-only: stances are
  edited in the node's editor.
- A locutor is a field, not a card: its name sits in the header of the node it
  wrote, and on each stance line, always with the same dot and the same colour.
  Drawing it as a node was tried and reverted — see below.
- **Double-click a card** to open its editor. It edits the node's `text` or
  `type`, its `kind`, its `locutor` and its `date`, and, for a statement, the
  stances held on it: each row changes the stance's `kind`, `locutor` and `date`,
  `×` deletes the stance node, `+ stance` adds a draft one. A single click on a
  card does nothing, so reading never opens a modal. Closing the editor writes the
  draft back in memory.
- A locutor is a field, but it can be edited or created from its select: `aucun`
  clears it — the model allows a node with no locutor, whose author is unknown —
  and `+ locutor externe` asks for a name only. There is no user catalogue in a
  prototype, so a typed locutor is necessarily `external`; `user` is reserved for
  the people who use the tool. The locutor node is created at once, while the node
  pointing at it records the choice when the dialog closes.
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

- **Stances are folded, locutors are not drawn.** Both were drawn for a while, and
  the result failed: one thin line per node to its locutor, so eleven lines from a
  single box, and the eye followed the web instead of the sentences. A stance card
  also took more room than the sentence it targets. The drawing keeps the model's
  nodes but folds the two that are a field or a footer: the locutor in the header,
  the stance in a line under the statement. What it costs is addressability — a
  folded stance cannot be the target of an edge, though the model allows it.
- **A statement card prints its kind, not its node kind.** `statement` is the node;
  `proposition` and `question` are its `kind`. Printing both said the same thing
  twice, and a question card reading `question` alone stopped looking like a second
  node kind once the kind was named as a kind.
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
- **An edge anchors anywhere on a node border.** A custom edge computes the point
  where the line between two node centres crosses each border, so an edge never
  hangs off a fixed side and two edges may meet a card at two different points. It
  is a straight segment: a bezier round a relation card looked arbitrary, and a
  bend hidden behind the card says the same thing with less curve.
- **Edge direction carries the target, not the order.** An inference has ordered
  members (premises, then conclusion) and the pill draws one edge per member, with
  a single arrowhead on the conclusion. What supports what is read from the arrow
  and the wording, not from a ranked list.
