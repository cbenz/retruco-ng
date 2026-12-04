<script>
  import { Background, Panel, SvelteFlow } from '@xyflow/svelte';
  import {
    graph,
    formatDate,
    formatShortDate,
    dayNumber,
    dateFromDayNumber,
    EARLIEST,
    TODAY,
    RELATION_TYPES,
    STANCE_KINDS,
  } from './lib/model.svelte.js';
  import StatementNode from './lib/StatementNode.svelte';
  import RelationNode from './lib/RelationNode.svelte';
  import FloatingEdge from './lib/FloatingEdge.svelte';
  import NodeEditor from './lib/NodeEditor.svelte';
  import Recadrer from './lib/Recadrer.svelte';

  const nodeTypes = { statement: StatementNode, relation: RelationNode };
  const edgeTypes = { floating: FloatingEdge };

  const TONES = ['#7d8a6b', '#b07a5c', '#7a7f96', '#a08a5c'];

  function toneOf(locutorId) {
    const index = graph.locutors.findIndex((locutor) => locutor.id === locutorId);
    return index >= 0 ? TONES[index % TONES.length] : '#b9b2a3';
  }

  /** Nominal card sizes, used to centre a relation card on its edge. */
  const NOMINAL = {
    statement: { width: 300, height: 112 },
    question: { width: 340, height: 92 },
    relation: { width: 190, height: 46 },
  };

  function sizeOf(node) {
    if (!node || node.type === 'relation') return NOMINAL.relation;
    return node.kind === 'question' ? NOMINAL.question : NOMINAL.statement;
  }

  /** Where the centre of a node sits, relations included (they follow their edge). */
  function centerOf(id, seen = new Set()) {
    const node = graph.node(id);
    if (!node) return { x: 0, y: 0 };
    if (node.type === 'relation') return relationCenter(node, seen);

    const position = graph.positions[id] ?? { x: 0, y: 0 };
    const size = sizeOf(node);
    return { x: position.x + size.width / 2, y: position.y + size.height / 2 };
  }

  function relationCenter(relation, seen = new Set()) {
    if (seen.has(relation.id)) return { x: 0, y: 0 };
    seen.add(relation.id);

    const pair = pairsOf(relation)[0];
    if (!pair) return { x: 0, y: 0 };

    const a = centerOf(pair[0], seen);
    const b = centerOf(pair[1], seen);
    return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
  }

  /** A relation card sits on the middle of the edge it decorates. */
  function relationPosition(relation) {
    const center = relationCenter(relation, new Set());
    return {
      x: center.x - NOMINAL.relation.width / 2,
      y: center.y - NOMINAL.relation.height / 2,
    };
  }

  let readingDay = $derived(dayNumber(graph.readingDate));

  let nodes = $derived.by(() => {
    const list = [];

    for (const statement of graph.statements) {
      list.push({
        id: statement.id,
        type: 'statement',
        position: { ...graph.positions[statement.id] },
        hidden: !graph.isRead(statement),
        data: {
          id: statement.id,
          text: statement.text,
          kind: statement.kind,
          locutor: statement.locutor,
          locutorLabel: graph.locutorName(statement.locutor),
          locutorTone: toneOf(statement.locutor),
          dateLabel: formatDate(statement.date),
          createdLabel: statement.kind === 'question' ? 'Posée le' : 'Écrite le',
          muted: statement.space !== 'moi',
          stances: graph
            .stancesOn(statement.id)
            .map((stance) => ({
              id: stance.id,
              locutorLabel: graph.locutorName(stance.locutor),
              locutorTone: toneOf(stance.locutor),
              kind: stance.kind,
              dateLabel: formatShortDate(stance.date),
            })),
        },
      });
    }

    for (const relation of graph.relations) {
      list.push({
        id: relation.id,
        type: 'relation',
        position: relationPosition(relation),
        draggable: false,
        hidden: !graph.isRead(relation),
        data: {
          id: relation.id,
          relation: relation.relation,
          kindLabel: relation.relation,
          locutorLabel: graph.locutorName(relation.locutor),
          locutorTone: toneOf(relation.locutor),
          muted: relation.space !== 'moi',
        },
      });
    }

    return list;
  });

  /**
   * A relation is a node decorating one edge between two of its members, not a
   * hub with one edge per member. Premises reach the conclusion; a binary
   * relation gets one edge between its two members.
   */
  const PAIRS = {
    'r-ans': [['s1', 'q1']],
    'r-same': [['s1', 's3']],
    'r-inf': [
      ['s1', 's4'],
      ['s2', 's4'],
    ],
    'r-und': [['o1', 'r-inf']],
  };

  /** Relations whose edge carries an arrowhead on its target member. */
  const ARROWED = new Set(['inference', 'answers', 'undercut', 'rebut', 'undermine']);

  function pairsOf(relation) {
    const known = PAIRS[relation.id];
    if (known) return known;
    const [first, ...rest] = relation.members;
    return rest.map((member) => [first, member]);
  }

  let edges = $derived.by(() => {
    const list = [];

    for (const relation of graph.relations) {
      if (!graph.isRead(relation)) continue;

      for (const [from, to] of pairsOf(relation)) {
        const source = graph.node(from);
        const target = graph.node(to);
        if (!source || !target) continue;
        if (!graph.isRead(source) || !graph.isRead(target)) continue;

        list.push({
          id: `${relation.id}-${from}-${to}`,
          source: from,
          target: to,
          // The handles only give the renderer something to look up: the
          // floating edge computes both anchors on the node borders.
          sourceHandle: 'right',
          targetHandle: 'left',
          type: 'floating',
          data: { via: relationCenter(relation, new Set()) },
          markerEnd: ARROWED.has(relation.relation)
            ? { type: 'arrowclosed', color: '#8a8578', width: 14, height: 14 }
            : undefined,
        });
      }
    }

    return list;
  });

  let editing = $derived.by(() => {
    const node = graph.editing ? graph.node(graph.editing) : null;
    if (!node || !graph.isRead(node)) return null;
    if (node.type === 'statement') {
      return {
        id: node.id,
        type: 'statement',
        text: node.text,
        kind: node.kind,
        locutor: node.locutor ?? '',
        date: node.date,
        stances: graph.stances
          .filter((stance) => stance.target === node.id)
          .map((stance) => ({
            key: stance.id,
            id: stance.id,
            kind: stance.kind,
            locutor: stance.locutor,
            date: stance.date,
          })),
      };
    }
    if (node.type === 'stance') {
      return null;
    }
    if (node.type === 'relation') {
      return {
        id: node.id,
        type: 'relation',
        relation: node.relation,
        locutor: node.locutor ?? '',
        date: node.date,
      };
    }
    return null;
  });
</script>

<div class="app">
  <header>
    <p class="space">Mon espace</p>

    <label class="reading">
      <span class="caption">Lu au</span>
      <span class="day">{formatDate(graph.readingDate)}</span>
      <input
        type="range"
        min={dayNumber(EARLIEST)}
        max={dayNumber(TODAY)}
        value={readingDay}
        oninput={(event) => {
          graph.readingDate = dateFromDayNumber(Number(event.currentTarget.value));
        }}
      />
    </label>
  </header>

  <main>
    <SvelteFlow
      {nodes}
      {edges}
      {nodeTypes}
      {edgeTypes}
      fitView
      fitViewOptions={{ padding: '8%' }}
      minZoom={0.2}
      maxZoom={1.8}
      nodesConnectable={false}
      deleteKey={[]}
      onnodedragstop={({ nodes: dragged }) => graph.move(dragged)}
    >
      <Background gap={26} size={1} patternColor="#ddd8cd" />
      <Panel position="top-right">
        <Recadrer />
      </Panel>
    </SvelteFlow>
  </main>
</div>

{#if editing}
  <NodeEditor
    node={editing}
    dictionary={RELATION_TYPES}
    stanceKinds={STANCE_KINDS}
    locutors={graph.locutors}
    stances={editing.stances ?? []}
    oncreatelocutor={(name) => graph.addLocutor(name)}
    oncommit={(patch) => {
      graph.update(editing.id, {
        text: patch.text,
        kind: patch.kind,
        relation: patch.relation,
        locutor: patch.locutor,
        date: patch.date,
      });
      if (patch.stances) graph.setStances(editing.id, patch.stances);
    }}
    onclose={() => {
      graph.editing = null;
    }}
  />
{/if}

<style>
  .app {
    display: flex;
    flex-direction: column;
    height: 100vh;
    height: 100dvh;
  }

  header {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 24px;
    padding: 14px 22px;
    border-bottom: 1px solid #e3ded3;
    background: #faf8f3;
  }

  .space {
    margin: 0;
    font-family: 'Iowan Old Style', 'Palatino Linotype', Palatino, Georgia, serif;
    font-size: 16px;
    letter-spacing: 0.01em;
    color: #26221c;
  }

  .reading {
    display: flex;
    align-items: center;
    gap: 10px;
    font-family: ui-sans-serif, system-ui, sans-serif;
  }

  .caption {
    font-size: 10.5px;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: #8a8172;
  }

  .day {
    min-width: 128px;
    font-size: 12.5px;
    color: #26221c;
  }

  input[type='range'] {
    width: 180px;
    accent-color: #7d7462;
  }

  main {
    flex: 1;
    min-height: 0;
    position: relative;
  }

  main :global(.svelte-flow) {
    --xy-background-color: #f6f4ef;
    --xy-edge-stroke: #b3aa99;
    --xy-edge-stroke-width: 1.4;
    --xy-edge-stroke-selected: #8a8172;
  }
</style>
