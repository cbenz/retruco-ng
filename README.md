# retruco-ng

Read a contested online thread as a graph of arguments instead of a chronological
list of comments.

In truco, a *retruco* is the raise that answers a raise; here it is an objection
that answers an objection, which is what a discussion thread already is under the
noise.

## The problem

On a contested topic, a Reddit thread costs hours of reading to find the same
arguments again and again, reworded. Measured on an r/france thread (788
comments, a school trip to Puy du Fou): 44% of comments carried one of 10
canonical arguments, about 36 rewordings per argument. Lexical similarity
detected only 4% of that: the redundancy is pragmatic, not textual.

## The diagnostic that justifies the tool

A thread constantly conflates three distinct questions, and people believe they
disagree while answering different ones.

- fact — is the venue ideologically marked? (arbitrable)
- institution — should a public school organize the trip? (normative)
- agent — what should this person do with their resources? (normative)

Separating arbitrable-fact nodes from non-arbitrable-norm nodes is the feature
that stops the loop. A better summary does not replace it.

Each normative node is attached to a current of thought (Weber's ethics of
conviction vs responsibility, Walton on *tu quoque*, Hirschman's exit/voice).

## Status

Explored, not started. A rules-only prototype (no LLM) already resolved 51% of a
thread's edges from the Reddit `parent_id` tree plus French discourse markers.
An LLM is needed for four tasks only: implicit relations, splitting a comment
into several claims, normalizing paraphrases into one node, arbitrating ambiguous
cases.

## Pointers

- Prior art, pipeline and pitfalls: `~/Notes/topics/dev/tools/argumentation.md`
- The original idea note: `~/Notes/projects/ideas/graphe-arguments-discussions.md`
