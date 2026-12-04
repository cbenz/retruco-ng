# AIF/xAIF is an exchange format behind a seam

The internal model is ours: four node kinds and fourteen relation types, defined in `docs/model.md`.
AIF/xAIF is one format we export to and import from, isolated behind a seam, so it can be replaced
without touching the model.

## Considered options

- **AIF as the model.** The research on existing models recommended AIF/xAIF as the internal graph
  basis, on the strength of it being the only public model where a link is a node, which is the same
  reification our model needs. Rejected after the catalogue work: AIF brings its own S-node kinds
  (RA, CA, PA), imposes its arity on relations and a schema per application, and forces our stances
  and per-locutor merges into shapes it does not have. Using it as the foundation lets an exchange
  format dictate the internal vocabulary.
- **Argdown as the model.** Argdown separates syntax from model, but its model has no node for a
  relation, so a link would stop being attackable and mergeable.

## Consequences

AIF remains useful as a precedent for reification and as the main export format. Any exporter
flattens the superposition, either by picking one view or by dropping who asserts what, and that loss
belongs to the export layer.

Refs: #2, #6.
