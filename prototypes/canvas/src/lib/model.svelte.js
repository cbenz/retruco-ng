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

/**
 * A statement is the node kind; `proposition` and `question` are the two shapes
 * a statement takes. The screen names the node, not the shape, except for a
 * question, whose glossary word is already `question`.
 */
export const STATEMENT_LABELS = {
  proposition: 'statement',
  question: 'question',
};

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
    'r-ans': { x: 330, y: 95 },
    s1: { x: 0, y: 180 },
    'r-same': { x: 390, y: 215 },
    s3: { x: 780, y: 170 },
    s2: { x: 0, y: 455 },
    'r-inf': { x: 390, y: 480 },
    s4: { x: 780, y: 445 },
    o1: { x: 0, y: 730 },
    'r-und': { x: 420, y: 760 },
    p1: { x: 1130, y: 470 },
    p2: { x: 180, y: 1000 },
    p3: { x: 600, y: 1000 },
    moi: { x: -320, y: 340 },
    villiers: { x: -320, y: 980 },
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

  locutor(id) {
    return this.locutors.find((l) => l.id === id);
  }

  locutorName(id) {
    return this.locutor(id)?.name ?? 'unknown';
  }

  node(id) {
    return this.statement(id) ?? this.relation(id) ?? this.stance(id) ?? this.locutor(id);
  }

  update(id, patch) {
    const node = this.node(id);
    if (node) Object.assign(node, patch);
  }

  move(nodes) {
    for (const node of nodes) this.positions[node.id] = { ...node.position };
  }
}

export const graph = new Graph();
