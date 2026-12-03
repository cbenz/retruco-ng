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
- A statement is a box: its type and its author in the header, its sentence, then
  a discreet line with its **creation date** (`Écrite le 12 septembre 2026`, `Posée
  le 10 septembre 2026` for a question). No identifier is ever shown.
- A relation is a node too, drawn as a narrow pill carrying its screen wording:
  **répond à** (an answer and its question), **donc** (premises, conclusion), **la
  même chose, dit autrement** (two formulations, one edge per member), **attaque
  le passage** (an objection, and the inference it attacks — the relation targets
  the relation node, not its ends). Edges carry an arrowhead on the member that
  plays the target role; a symmetric relation carries none.
- A stance is a line at the foot of the statement it targets, one per locutor:
  `moi pour 20 sept. 2026`, `bruno contre 22 sept. 2026`. The line shows who holds
  it, how, and **the date that person took the position**, which is not the
  statement's creation date. Clicking the line opens the list of stances on that
  statement.
- One click on a node opens an editor for its sentence, its kind and its date; a
  relation's editor carries its wording and its date. Closing the modal writes
  the draft back in memory.
- The reading date at the top hides every node dated after it, and the edges
  attached to them. Nodes and the header both use creation dates, so dragging the
  slider left reads the graph backwards in time.
- The demo has two locutors only: me, and Bruno — an external locutor, not a
  Retruco user. His phrase and his stance live in my space; they are read, not
  held.
- A node coming from another space already has its style (grey text, dotted
  outline, washed fill). The demo contains none: another space is not another
  locutor.

The screen never names a model type: no `inference`, `undercut`, `same-as`,
`answers`, `Stance` or `Relation` is visible anywhere.

## Where the drawing decides beyond the model

- **A stance is a line, not a box.** The model makes it a node with a kind, a date
  and a source; the screen folds it onto its target. The reader gains who-holds-
  what-since-when in one glance, and the stance loses its own address: it cannot be
  cited or linked like a node.
- **Creation date and stance date are drawn side by side.** They are two different
  acts: the statement is written on one day, the position is taken on another. The
  box labels the first (`Écrite le`), the stance line carries the second.
- **A relation has no visible author.** Every relation pill is mine in this demo, so
  the pill stays a word and the author is not drawn. When an external locutor
  asserts a relation, the pill will need the same author dot as a statement.
- **Edge direction carries the target, not the order.** An inference has ordered
  members (premises, then conclusion) and the pill draws one edge per member, with
  a single arrowhead on the conclusion. What supports what is read from the arrow
  and the wording, not from a ranked list.
