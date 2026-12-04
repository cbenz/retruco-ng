<script>
  import { Handle, Position } from '@xyflow/svelte';
  import { graph } from './model.svelte.js';
  import LocutorTag from './LocutorTag.svelte';

  let { data } = $props();

  const hidden = 'opacity: 0; pointer-events: none; width: 1px; height: 1px; border: 0;';
</script>

<div
  class={['pill', data.relation, data.muted && 'is-muted']}
  ondblclick={(event) => {
    event.stopPropagation();
    graph.editing = data.id;
  }}
  title="Double-clic pour modifier"
>
  <!-- A relation can itself be a member of another relation, so it takes edges too. -->
  <Handle type="source" position={Position.Left} id="left" style={hidden} tabindex={-1} />
  <Handle type="source" position={Position.Right} id="right" style={hidden} tabindex={-1} />
  <Handle type="source" position={Position.Top} id="top" style={hidden} tabindex={-1} />
  <Handle type="source" position={Position.Bottom} id="bottom" style={hidden} tabindex={-1} />
  <Handle type="target" position={Position.Left} id="left" style={hidden} tabindex={-1} />
  <Handle type="target" position={Position.Right} id="right" style={hidden} tabindex={-1} />
  <Handle type="target" position={Position.Top} id="top" style={hidden} tabindex={-1} />
  <Handle type="target" position={Position.Bottom} id="bottom" style={hidden} tabindex={-1} />

  <span class="head">
    <span class="kind">{data.kindLabel}</span>
    <span class="who">
      <LocutorTag name={data.locutorLabel} tone={data.locutorTone} />
    </span>
  </span>
</div>

<style>
  .pill {
    display: inline-flex;
    flex-direction: column;
    gap: 2px;
    padding: 6px 13px 7px;
    border: 1px solid #c4bcac;
    border-radius: 5px;
    background: #f1ede3;
    color: #4a4335;
    font-family: ui-sans-serif, system-ui, sans-serif;
    font-size: 12.5px;
    line-height: 1.35;
    white-space: nowrap;
    box-shadow: 0 1px 2px rgb(40 34 24 / 6%);
    cursor: default;
  }

  .who {
    margin-left: auto;
    color: #8a8172;
    letter-spacing: 0.05em;
    text-transform: none;
    font-size: 10.5px;
  }

  .head {
    display: flex;
    align-items: baseline;
    gap: 10px;
    font-size: 9px;
    letter-spacing: 0.09em;
    text-transform: uppercase;
  }

  .pill.inference {
    background: #f6efdc;
    border-color: #d8c79c;
    color: #5c4a1d;
  }

  .pill.same-as {
    background: #eef0f2;
    border-color: #c2c8ce;
    color: #3f474f;
  }

  .pill.undercut {
    background: #f6e8e4;
    border-color: #d9b9ae;
    color: #74382a;
  }

  .pill.rebut {
    background: #f7ece6;
    border-color: #dfc3b2;
    color: #7a4530;
  }

  .pill.answers {
    background: #eef1ea;
    border-color: #c3cbb8;
    color: #43543a;
  }

  .pill.is-muted {
    background: #f7f6f2;
    border-style: dotted;
    border-color: #cfc9bd;
    color: #8a8172;
    box-shadow: none;
  }
</style>
