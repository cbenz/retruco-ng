<script>
  import { Handle, Position } from '@xyflow/svelte';

  let { data } = $props();

  const hidden = 'opacity: 0; pointer-events: none; width: 1px; height: 1px; border: 0;';
</script>

<div class={['locutor', data.kind, data.muted && 'is-muted']}>
  <Handle type="target" position={Position.Left} id="left" style={hidden} tabindex={-1} />
  <Handle type="target" position={Position.Right} id="right" style={hidden} tabindex={-1} />
  <Handle type="target" position={Position.Top} id="top" style={hidden} tabindex={-1} />
  <Handle type="target" position={Position.Bottom} id="bottom" style={hidden} tabindex={-1} />

  <span class="head">
    <span class="type">locutor</span>
    <span class="kind">{data.kindLabel}</span>
  </span>
  <span class="name">{data.name}</span>
</div>

<style>
  .locutor {
    display: inline-flex;
    flex-direction: column;
    gap: 3px;
    min-width: 150px;
    padding: 8px 14px 9px;
    border: 1px solid #b9b2a3;
    border-radius: 5px;
    background: #f2efe7;
    color: #3a352c;
    font-family: ui-sans-serif, system-ui, sans-serif;
    box-shadow: 0 1px 2px rgb(40 34 24 / 8%);
    cursor: default;
  }

  .head {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 12px;
    font-size: 9px;
    letter-spacing: 0.09em;
    text-transform: uppercase;
    color: #a89e8b;
  }

  .kind {
    color: #6f6757;
    letter-spacing: 0.05em;
    text-transform: none;
    font-size: 10.5px;
  }

  .name {
    font-family: 'Iowan Old Style', 'Palatino Linotype', Palatino, Georgia, serif;
    font-size: 14px;
  }

  .locutor.external {
    border-color: #cdb9a9;
    background: #f7efe9;
  }

  .locutor.is-muted {
    border-style: dotted;
    background: #f7f6f2;
    color: #8a8172;
  }
</style>
