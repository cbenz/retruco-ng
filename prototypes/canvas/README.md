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
- A statement is a box: its sentence in plain text, then a discreet line with its
  kind and its date. No identifier is ever shown.
- A relation is a node too, drawn as a narrow pill carrying its screen wording:
  **donc** (premises, conclusion), **la même chose, dit autrement** (two
  formulations, one edge per member), **attaque le passage** (an objection, and
  the inference it attacks — the relation targets the relation node, not its
  ends).
- Stances are badges on the statement they target, one per locutor: `moi · pour`,
  `bruno · contre`, `moi · à examiner`. Clicking a badge opens the list of
  stances on that statement, with locutor, sense and date.
- One click on a node opens an editor for its sentence, its kind and its date; a
  relation's editor carries its wording and its date. Closing the modal writes
  the draft back in memory.
- The reading date at the top hides every node dated after it, and the edges
  attached to them.
- A node coming from another space already has its style (grey text, dotted
  outline, washed fill). The demo contains none.

The screen never names a model type: no `inference`, `undercut`, `same-as`,
`answers`, `Stance` or `Relation` is visible anywhere.

## Where the drawing decides beyond the model

- **A stance is a badge, not a box.** The model makes it a node with a kind, a
  date and a source; the screen folds it onto its target. What the reader gains
  in legibility is what they lose in the stance's own addressability.
- **Edge direction does not carry member order.** An inference has ordered
  members (premises, then conclusion) and the pill draws one plain edge per
  member. Reading which side supports which is left to the layout and to the
  wording, not to the geometry.
- **The question sits unlinked.** The demo has no `answers` relation, so the
  question node heads the space without an edge; the toolbar also shows a date,
  not a "space" boundary: the canvas is one space on purpose.
