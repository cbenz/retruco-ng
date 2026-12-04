<script>
  import { Handle, Position } from '@xyflow/svelte';
  import { graph } from './model.svelte.js';

  let { data } = $props();

  const hidden = 'opacity: 0; pointer-events: none; width: 1px; height: 1px; border: 0;';
</script>

<div class={['pill', data.kind, data.muted && 'is-muted']}>
  <Handle type="source" position={Position.Left} id="left" style={hidden} tabindex={-1} />
  <Handle type="source" position={Position.Right} id="right" style={hidden} tabindex={-1} />
  <Handle type="source" position={Position.Top} id="top" style={hidden} tabindex={-1} />
  <Handle type="source" position={Position.Bottom} id="bottom" style={hidden} tabindex={-1} />

  <span class="head">
    <span class="type">stance</span>
    <span class="who">{data.locutorLabel}</span>
    <button
      class="edit"
      title="Modifier cette position"
      aria-label="Modifier cette position"
      onclick={(event) => {
        event.stopPropagation();
        graph.editing = data.id;
      }}
      onpointerdown={(event) => event.stopPropagation()}
    >
      Edit
    </button>
  </span>
  <span class="body">
    <span class="sense">{data.sense}</span>
    <span class="date">{data.dateLabel}</span>
  </span>
</div>

<style>
  .pill {
    display: inline-flex;
    flex-direction: column;
    gap: 2px;
    padding: 6px 12px 7px;
    border: 1px solid #c4bcac;
    border-radius: 5px;
    background: #f4f1ea;
    color: #4a4335;
    font-family: ui-sans-serif, system-ui, sans-serif;
    font-size: 12.5px;
    line-height: 1.35;
    white-space: nowrap;
    box-shadow: 0 1px 2px rgb(40 34 24 / 6%);
    cursor: default;
  }

  .head {
    display: flex;
    align-items: baseline;
    gap: 10px;
    font-size: 9px;
    letter-spacing: 0.09em;
    text-transform: uppercase;
  }

  .type {
    color: #a89e8b;
  }

  .who {
    margin-left: auto;
    color: #6f6757;
    letter-spacing: 0.05em;
    text-transform: none;
    font-size: 10.5px;
  }

  .edit {
    padding: 0 4px;
    border: 1px solid transparent;
    border-radius: 3px;
    background: none;
    color: #a89e8b;
    font: inherit;
    font-size: 9px;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    cursor: pointer;
  }

  .edit:hover {
    border-color: currentColor;
    color: #26221c;
  }

  .body {
    display: flex;
    align-items: baseline;
    gap: 10px;
  }

  .sense {
    font-size: 12.5px;
  }

  .date {
    margin-left: auto;
    color: #8a8172;
    font-size: 10.5px;
  }

  .pill.agree .sense {
    color: #3d5530;
  }

  .pill.disagree .sense {
    color: #7a3a2c;
  }

  .pill.examine .sense {
    color: #6b6047;
  }

  .pill.is-muted {
    background: #f7f6f2;
    border-style: dotted;
    border-color: #cfc9bd;
    color: #8a8172;
    box-shadow: none;
  }
</style>
