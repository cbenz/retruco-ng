# A merge is a stance on a `same-as` relation

When a locutor says "your node and mine are the same", that is a stance `agree` on a `same-as`
relation, held by that locutor and dated. Revoking it is a later stance. Another locutor refusing it
is their own stance `disagree` on the same relation. No merge object is stored, and identity is not a
type in the model.

## Considered options

- **A stored `NodeMerge` object.** The first model had one, with a who-merges-whom pair and a
  `responses` map from locutor to accepted or refused. Two prototypes broke it. A refusal had no date
  or source, so answering a merge was the one position in the graph not held as a stance. A merged
  cluster had no date, since a union of two dated merges is not a dated object. And reaffirming or
  revoking had no identity: `reaffirm` created a new merge and lost the responses, `withdraw` deleted
  the row. The object froze a single truth about which nodes are one.
- **An equivalence class, as in Argdown.** Rejected for the same reason in a different shape: a class
  is global, has no holder, and cannot be refused. Plurality of views is the point of the demo.

## Consequences

The cluster is computed per reader from the `same-as` relations that reader holds, so two spaces can
show two different clusters of the same nodes with no arbiter. The fields of a merge and the display
of a cluster merged again and again remain open in #7.

Refs: #2, #3, #6.
