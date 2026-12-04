# Every node has an epistemic date, and the reading date fixes what is visible

The date on a node is the date the thing it states is held or enters the graph, not the date the row
was written. A stance is dated the day its locutor holds it; a statement, a relation and a locutor are
dated the day they enter the graph, because none of them exists before someone writes it. A reader
looks at the graph as of a reading date, which decides what is visible, which cluster holds, and which
conflicts are decided.

## Considered options

- **Only stances carry a date.** The earlier model gave stances the only epistemic date, and treated
  the creation of a node as an audit timestamp that never decides what a reader sees. Rejected on the
  superposition prototype: a node added after the seam of two spaces had no way to be narrated, since
  its date was invisible to reading. Under the current rule, "this statement was added later" is a
  fact the graph can tell.
- **No dates, only an append-only log.** Rejected because the point of a contested thread is that
  positions are held at different times, and a log answers "when" only for the whole graph.

## Consequences

Reading at a date is the normal operation, not a replay, so a revision is a later stance rather than
an edit. A creation timestamp may still exist for audit, and it never decides visibility.

Refs: #3, #6.
