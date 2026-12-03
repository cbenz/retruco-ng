<script>
  import { Handle, Position } from '@xyflow/svelte';

  let { data } = $props();

  const hidden = 'opacity: 0; pointer-events: none; width: 1px; height: 1px; border: 0;';
</script>

<div class={['pill', data.relation, data.muted && 'is-muted']}>
  <!-- A relation can itself be a member of another relation, so it takes edges too. -->
  <Handle type="source" position={Position.Left} id="left" style={hidden} tabindex={-1} />
  <Handle type="source" position={Position.Right} id="right" style={hidden} tabindex={-1} />
  <Handle type="source" position={Position.Top} id="top" style={hidden} tabindex={-1} />
  <Handle type="source" position={Position.Bottom} id="bottom" style={hidden} tabindex={-1} />
  <Handle type="target" position={Position.Left} id="left" style={hidden} tabindex={-1} />
  <Handle type="target" position={Position.Right} id="right" style={hidden} tabindex={-1} />
  <Handle type="target" position={Position.Top} id="top" style={hidden} tabindex={-1} />
  <Handle type="target" position={Position.Bottom} id="bottom" style={hidden} tabindex={-1} />

  <span class="type">Lien</span>
  <span class="label">{data.label}</span>
</div>

<style>
  .pill {
    display: inline-flex;
    align-items: baseline;
    gap: 7px;
    padding: 4px 13px 5px;
    border: 1px solid #c4bcac;
    border-radius: 999px;
    background: #f1ede3;
    color: #4a4335;
    font-family: ui-sans-serif, system-ui, sans-serif;
    font-size: 12px;
    line-height: 1.4;
    white-space: nowrap;
    box-shadow: 0 1px 2px rgb(40 34 24 / 6%);
    cursor: pointer;
  }

  .type {
    font-size: 9px;
    letter-spacing: 0.09em;
    text-transform: uppercase;
    color: #a89e8b;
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
