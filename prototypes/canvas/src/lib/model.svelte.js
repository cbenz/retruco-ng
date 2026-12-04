/**
 * Demo data for one space, shaped after docs/model.md.
 *
 * Everything is a node: statements, relations, locutors and stances are all
 * drawn on the canvas, and every node carries a `locutor` field pointing at the
 * locutor node that wrote it. Names are the model's, with no translation.
 */

/** The fourteen relation types of the model; a relation picks one. */
export const RELATION_TYPES = [
  'contradicts',
  'contrary',
  'entails',
  'presupposes',
  'same-as',
  'specializes',
  'replaces',
  'inference',
  'rebut',
  'undercut',
  'undermine',
  'prefer',
  'question',
  'answers',
];

/** The three stance kinds. */
export const STANCE_KINDS = ['agree', 'disagree', 'examine'];

/** The two kinds a statement takes. */
export const STATEMENT_KINDS = ['proposition', 'question'];

const frenchDate = new Intl.DateTimeFormat('fr-FR', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
});

const frenchShortDate = new Intl.DateTimeFormat('fr-FR', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
});

export const TODAY = '2026-12-31';
export const EARLIEST = '2026-09-01';

export function dayNumber(isoDate) {
  return Date.UTC(
    Number(isoDate.slice(0, 4)),
    Number(isoDate.slice(5, 7)) - 1,
    Number(isoDate.slice(8, 10)),
  ) / 86_400_000;
}

export function dateFromDayNumber(day) {
  return new Date(day * 86_400_000).toISOString().slice(0, 10);
}

export function formatDate(isoDate) {
  return frenchDate.format(new Date(`${isoDate}T12:00:00Z`));
}

export function formatShortDate(isoDate) {
  return frenchShortDate.format(new Date(`${isoDate}T12:00:00Z`));
}

class Graph {
  /** The reading date: no node is read before its own date. */
  readingDate = $state(TODAY);

  /** A locutor is a node: who speaks. `user` uses the tool, `external` does not. */
  locutors = $state([
    {
      id: 'moi',
      type: 'locutor',
      space: 'moi',
      kind: 'user',
      name: 'Moi',
      date: '2026-09-01',
    },
    {
      id: 'villiers',
      type: 'locutor',
      space: 'moi',
      kind: 'external',
      name: 'Philippe de Villiers',
      date: '2026-09-01',
    },
  ]);

  statements = $state([
    {
      id: 'q1',
      type: 'statement',
      space: 'moi',
      kind: 'question',
      locutor: 'moi',
      date: '2026-09-10',
      text: 'Le Puy du Fou est-il idéologiquement marqué ?',
    },
    {
      id: 's1',
      type: 'statement',
      space: 'moi',
      kind: 'proposition',
      locutor: 'moi',
      date: '2026-09-12',
      text: "Le Puy du Fou met en scène l'histoire de Vendée du point de vue des insurgés.",
    },
    {
      id: 's3',
      type: 'statement',
      space: 'moi',
      kind: 'proposition',
      locutor: 'moi',
      date: '2026-09-12',
      text: "Ce parc raconte la Révolution comme une résistance qui avait raison d'être.",
    },
    {
      id: 's2',
      type: 'statement',
      space: 'moi',
      kind: 'proposition',
      locutor: 'moi',
      date: '2026-09-18',
      text: "Il accueille plus d'un million et demi de visiteurs par an, dont beaucoup de scolaires.",
    },
    {
      id: 's4',
      type: 'statement',
      space: 'moi',
      kind: 'proposition',
      locutor: 'moi',
      date: '2026-09-19',
      text: "L'endroit porte donc une lecture politique de l'histoire de France.",
    },
    {
      id: 'o1',
      type: 'statement',
      space: 'moi',
      kind: 'proposition',
      locutor: 'villiers',
      date: '2026-10-02',
      text: "Ce n'est pas une opinion : la République a menti sur la Vendée, et le Puy du Fou se contente de le montrer.",
    },
  ]);

  /** Relations are nodes: a type, an ordered list of members, a date. */
  relations = $state([
    {
      id: 'r-ans',
      type: 'relation',
      space: 'moi',
      locutor: 'moi',
      relation: 'answers',
      date: '2026-09-12',
      // the answer, then the question it answers
      members: ['s1', 'q1'],
    },
    {
      id: 'r-same',
      type: 'relation',
      space: 'moi',
      locutor: 'moi',
      relation: 'same-as',
      date: '2026-09-12',
      members: ['s1', 's3'],
    },
    {
      id: 'r-inf',
      type: 'relation',
      space: 'moi',
      locutor: 'moi',
      relation: 'inference',
      date: '2026-09-19',
      // premises, then the conclusion
      members: ['s1', 's2', 's4'],
    },
    {
      id: 'r-und',
      type: 'relation',
      space: 'moi',
      locutor: 'moi',
      relation: 'undercut',
      date: '2026-10-02',
      // an objection, then the relation it attacks
      members: ['o1', 'r-inf'],
    },
  ]);

  /**
   * Stances are nodes: a locutor (field), a target (field), a kind and a date.
   * Two locutors may hold a stance on the same statement; each stance is its own
   * node, dated and sourceable.
   */
  stances = $state([
    {
      id: 'p1',
      type: 'stance',
      space: 'moi',
      locutor: 'moi',
      target: 's4',
      kind: 'agree',
      date: '2026-09-20',
    },
    {
      id: 'p2',
      type: 'stance',
      space: 'moi',
      locutor: 'villiers',
      target: 'o1',
      kind: 'agree',
      date: '2026-10-02',
    },
    {
      id: 'p3',
      type: 'stance',
      space: 'moi',
      locutor: 'moi',
      target: 'o1',
      kind: 'examine',
      date: '2026-10-04',
    },
  ]);

  /** Hand-placed layout; dragging a node writes back here. */
  positions = $state({
    q1: { x: 0, y: 0 },
    s1: { x: 0, y: 200 },
    s3: { x: 780, y: 190 },
    s2: { x: 0, y: 470 },
    s4: { x: 780, y: 460 },
    o1: { x: 0, y: 740 },
    // Relations sit on the edge that joins their members.
    'r-ans': { x: 70, y: 118 },
    'r-same': { x: 440, y: 208 },
    'r-inf': { x: 490, y: 490 },
    'r-und': { x: 300, y: 630 },
  });

  /** Node id whose editor is open, if any. */
  editing = $state(null);
  isRead(node) {
    return dayNumber(node.date) <= dayNumber(this.readingDate);
  }

  statement(id) {
    return this.statements.find((s) => s.id === id);
  }

  relation(id) {
    return this.relations.find((r) => r.id === id);
  }

  stance(id) {
    return this.stances.find((s) => s.id === id);
  }

  /** Positions on one node, read at the current reading date. */
  stancesOn(nodeId) {
    return this.stances.filter((stance) => stance.target === nodeId && this.isRead(stance));
  }

  locutor(id) {
    return this.locutors.find((l) => l.id === id);
  }

  /**
   * A locutor is a node. The demo has no user catalogue, so a locutor typed here
   * is necessarily external: `user` is reserved for the people who use the tool.
   */
  addLocutor(name) {
    const id = `locutor-${this.locutors.length + 1}`;
    this.locutors.push({
      id,
      type: 'locutor',
      space: 'moi',
      kind: 'external',
      name,
      date: this.readingDate,
    });
    return id;
  }

  locutorName(id) {
    return this.locutor(id)?.name ?? 'unknown';
  }

  /**
   * Replace the stances held on one target. A stance is a node, so deleting one
   * deletes a node, and a new draft row creates one.
   */
  setStances(target, drafts) {
    const kept = new Set(drafts.map((draft) => draft.id).filter(Boolean));

    for (const stance of this.stances.filter((stance) => stance.target === target)) {
      if (!kept.has(stance.id)) {
        this.stances.splice(this.stances.indexOf(stance), 1);
      }
    }

    for (const draft of drafts) {
      if (draft.id) {
        const stance = this.stance(draft.id);
        if (stance) {
          Object.assign(stance, {
            kind: draft.kind,
            locutor: draft.locutor,
            date: draft.date,
          });
        }
      } else {
        this.stances.push({
          id: `stance-${this.stances.length + 1}-${target}`,
          type: 'stance',
          space: 'moi',
          locutor: draft.locutor,
          target,
          kind: draft.kind,
          date: draft.date,
        });
      }
    }
  }

  node(id) {
    return this.statement(id) ?? this.relation(id) ?? this.stance(id) ?? this.locutor(id);
  }

  update(id, patch) {
    const node = this.node(id);
    if (!node) return;
    for (const [key, value] of Object.entries(patch)) {
      if (value !== undefined) node[key] = value;
    }
  }

  move(nodes) {
    for (const node of nodes) this.positions[node.id] = { ...node.position };
  }
}

export const graph = new Graph();
