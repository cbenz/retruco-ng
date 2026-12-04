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
    STATEMENT_LABELS,
    RELATION_TYPES,
    STANCE_KINDS,
  } from './lib/model.svelte.js';
  import StatementNode from './lib/StatementNode.svelte';
  import RelationNode from './lib/RelationNode.svelte';
  import StanceNode from './lib/StanceNode.svelte';
  import LocutorNode from './lib/LocutorNode.svelte';
  import NodeEditor from './lib/NodeEditor.svelte';
  import Recadrer from './lib/Recadrer.svelte';

  const nodeTypes = {
    statement: StatementNode,
    relation: RelationNode,
    stance: StanceNode,
    locutor: LocutorNode,
  };

  /**
   * Hand-laid ports: which side of a relation reaches which side of a member.
   * A relation node is a node, so it has no inherent direction on screen.
   */
  const PORTS = {
    'r-ans': [
      { source: 'bottom', target: 'right' },
      { source: 'top', target: 'right' },
    ],
    'r-same': [
      { source: 'left', target: 'right' },
      { source: 'right', target: 'left' },
    ],
    'r-inf': [
      { source: 'top', target: 'bottom' },
      { source: 'left', target: 'right' },
      { source: 'right', target: 'left' },
    ],
    'r-und': [
      { source: 'left', target: 'right' },
      { source: 'top', target: 'bottom' },
    ],
    p1: [{ source: 'left', target: 'right' }],
    p2: [{ source: 'top', target: 'bottom' }],
    p3: [{ source: 'left', target: 'right' }],
  };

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
          kindLabel: STATEMENT_LABELS[statement.kind],
          locutor: statement.locutor,
          locutorLabel: graph.locutorName(statement.locutor),
          dateLabel: formatDate(statement.date),
          createdLabel: statement.kind === 'question' ? 'Posée le' : 'Écrite le',
          muted: statement.space !== 'moi',
        },
      });
    }

    for (const relation of graph.relations) {
      list.push({
        id: relation.id,
        type: 'relation',
        position: { ...graph.positions[relation.id] },
        hidden: !graph.isRead(relation),
        data: {
          id: relation.id,
          relation: relation.relation,
          kindLabel: relation.relation,
          muted: relation.space !== 'moi',
        },
      });
    }

    for (const stance of graph.stances) {
      list.push({
        id: stance.id,
        type: 'stance',
        position: { ...graph.positions[stance.id] },
        hidden: !graph.isRead(stance),
        data: {
          id: stance.id,
          locutorLabel: graph.locutorName(stance.locutor),
          kind: stance.kind,
          kindLabel: stance.kind,
          dateLabel: formatShortDate(stance.date),
          muted: stance.space !== 'moi',
        },
      });
    }

    for (const locutor of graph.locutors) {
      list.push({
        id: locutor.id,
        type: 'locutor',
        position: { ...graph.positions[locutor.id] },
        hidden: !graph.isRead(locutor),
        data: {
          name: locutor.name,
          kindLabel: locutor.kind,
          muted: locutor.space !== 'moi',
        },
      });
    }

    return list;
  });

  /**
   * Which member the arrows point at, per relation type: the conclusion for an
   * inference, the question for an answer, the inference for an attack. A
   * same-as is symmetric, so it carries no arrow.
   */
  const ARROW_ON = { inference: -1, answers: 1, undercut: 1, 'same-as': null };

  function arrowIndex(relation, count) {
    const rule = ARROW_ON[relation.relation] ?? null;
    if (rule === null) return null;
    return rule === -1 ? count - 1 : rule;
  }

  let edges = $derived.by(() => {
    const list = [];

    for (const relation of graph.relations) {
      if (!graph.isRead(relation)) continue;

      const ports = PORTS[relation.id] ?? [];
      const arrow = arrowIndex(relation, relation.members.length);

      relation.members.forEach((memberId, index) => {
        const member = graph.node(memberId);
        if (!member || !graph.isRead(member)) return;

        const port = ports[index] ?? { source: 'right', target: 'left' };

        list.push({
          id: `${relation.id}-${memberId}`,
          source: relation.id,
          target: memberId,
          sourceHandle: port.source,
          targetHandle: port.target,
          type: 'default',
          markerEnd: index === arrow ? { type: 'arrowclosed', color: '#8a8578', width: 14, height: 14 } : undefined,
        });
      });
    }

    for (const stance of graph.stances) {
      if (!graph.isRead(stance)) continue;

      const target = graph.node(stance.target);
      if (!target || !graph.isRead(target)) continue;

      const port = PORTS[stance.id]?.[0] ?? { source: 'right', target: 'left' };

      list.push({
        id: `${stance.id}-${stance.target}`,
        source: stance.id,
        target: stance.target,
        sourceHandle: port.source,
        targetHandle: port.target,
        type: 'default',
        markerEnd: { type: 'arrowclosed', color: '#8a8578', width: 14, height: 14 },
      });
    }

    // Attribution: every node points at the locutor it carries in its field.
    for (const node of [...graph.statements, ...graph.relations, ...graph.stances]) {
      if (!node.locutor || !graph.isRead(node)) continue;

      const locutor = graph.locutor(node.locutor);
      if (!locutor || !graph.isRead(locutor)) continue;

      list.push({
        id: `${node.id}-locutor-${locutor.id}`,
        source: node.id,
        target: locutor.id,
        sourceHandle: 'left',
        targetHandle: 'right',
        type: 'default',
        style: 'stroke: #d3ccbd; stroke-width: 1;',
      });
    }

    return list;
  });

  let editing = $derived.by(() => {
    const node = graph.editing ? graph.node(graph.editing) : null;
    if (!node || !graph.isRead(node)) return null;
    if (node.type === 'statement') {
      return { id: node.id, type: 'statement', text: node.text, kind: node.kind, date: node.date };
    }
    if (node.type === 'stance') {
      return { id: node.id, type: 'stance', kind: node.kind, date: node.date };
    }
    if (node.type === 'relation') {
      return { id: node.id, type: 'relation', relation: node.relation, date: node.date };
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
    stances={STANCE_KINDS}
    oncommit={(patch) => graph.update(editing.id, patch)}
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
