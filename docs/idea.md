# Argument graph of discussions

Explored, not started. The idea: read a contested thread as a graph of arguments rather than
as a chronological sequence of comments.

## Problem

- On a contested topic, a Reddit thread costs hours of reading to find the same arguments
  again and again, reworded.
- Measured on an r/france thread (788 comments, a school trip to Puy du Fou): 44% of comments
  carried one of 10 canonical arguments, about 36 rewordings per argument. Lexical similarity
  detected only 4% of that: the redundancy is pragmatic, not textual.

## The diagnosis that justifies the tool

A thread constantly conflates three distinct questions; people believe they disagree while
answering different ones, each winning one and losing the others.

- fact — is Puy du Fou ideologically marked? (arbitrable)
- institution — should a public school organize the trip? (normative)
- agent — what should this person do, with their resources and situation? (normative)

Separating arbitrable-fact nodes from non-arbitrable-norm nodes is the feature that stops the
loop. A better summary does not replace it.

## Philosophical grounding

Each normative node is attached to a current. Example on the "consistency of convictions versus
right to paradox" debate:

- Weber, *The Scholar and the Politician* — ethics of conviction against ethics of
  responsibility: this is the thread's real cleavage
- Walton, *Ad Hominem Arguments* — *tu quoque* is fallacious in an epistemic context, valid in
  a deliberative one
- Wolf, *Moral Saints* — the moral saint is not a model of a life
- Murphy, *Moral Demands in Nonideal Theory* — fair-share principle: one owes one's share of the
  effort, not the whole of it
- Hirschman, *Exit, Voice and Loyalty* — boycott = *exit*, counter-speech = *voice*

## Validated prototype

Rules alone, no LLM: the Reddit reply graph (`parent_id`) plus French discourse markers
(`pas d'accord`, `sauf que`, `tu fais pareil`…) resolved 51% of a thread's edges, the rest
needing a model. The LLM is needed for four tasks only: implicit relations, splitting a comment
into several claims, normalizing paraphrases into one node, arbitrating ambiguous cases. The
output was Argdown text compiled into a map.

## Building blocks

See `~/Notes/topics/dev/tools/argumentation.md`.

- semantic deduplication of claims — the critical piece, and the one nobody assembles
- extraction and relations — oAMF, ReClaim
- format — Argdown; interface — its web component, or Cytoscape.js
- the gap: no open-source tool does the whole chain from a URL

## Obstacles

- Reddit ingestion is fragile: API closed, go through arctic-shift or pullpush
- the whole quality rests on claim normalization, a real NLP problem
- the value assumes a reading volume I do not always have
