# An attack is a relation, not a stance

Attacking an argument is done with a relation (`rebut`, `undercut`, `undermine`), not with a stance
kind. A stance says only the polarity one locutor has towards one node: `agree`, `disagree`,
`examine`. What the objection targets, and on what grounds, is a relation between the objection's own
statement and the node it attacks.

## Considered options

- **`critical` and `fallacy` as stance kinds.** The first model had five stance kinds, adding a vague
  objection and a named fallacy to the three polarities. Rejected because it gave two vocabularies for
  the same gesture: "I disagree because it does not follow" could be written as a stance or as a
  relation, and the two would not be comparable. The stance would also have to carry the target of the
  attack, which is a second node and therefore a relation.
- **One generic `objects-to`, as in IBIS.** Rejected because ASPIC+ shows the three attacks behave
  differently: only rebutting and undermining depend on preferences, and undercutting succeeds
  regardless. Folding them into one type loses exactly that distinction.

## Consequences

`fallacy` survives as an attribute of `undercut` rather than as a stance kind, so a fallacy is named
where the step is attacked. The kind of an attack is a value of `type` on the relation, so the
catalogue of relations owns the vocabulary of attack.

Refs: #6, #9.
