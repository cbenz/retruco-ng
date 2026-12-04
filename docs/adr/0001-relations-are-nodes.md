# A relation is a node

Every relation in the graph is a node with its own id and date, not an edge between two nodes. A
relation carries a type, an ordered list of members and no text, and because it is a node it can be
dated, sourced, targeted and contested like a statement.

## Considered options

- **A link as an edge.** Natural for a graph library, and it is what AIF and Argdown do for simple
  support. Rejected because an edge cannot be a target: an objection on a step of reasoning ("this
  does not follow") would have nowhere to attach. Reifying the step is what makes the decisive test
  of the demo work: a counter-argument on a link rather than on a statement.
- **A link as a statement with a `kind`.** Kept briefly during the prototype rounds and rejected:
  relations carry no text and have a fixed arity per type, so modelling them as a statement subtype
  overloads `text` and pushes arity into validation.

An edge remains the rendering, not the storage.

## Consequences

Arity belongs to the type, so a relation whose members disagree with its type is invalid. The
`inference` type is the only n-ary one, and refusing an n-ary relation refuses it whole.

Refs: #6, #9.
