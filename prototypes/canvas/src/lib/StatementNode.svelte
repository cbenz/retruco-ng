<script>
  import { Handle, Position } from '@xyflow/svelte';
  import { graph } from './model.svelte.js';

  let { data } = $props();

  const hidden = 'opacity: 0; pointer-events: none; width: 1px; height: 1px; border: 0;';
</script>

<div
  class={['statement', data.kind === 'question' && 'is-question', data.muted && 'is-muted']}
>
  <Handle type="target" position={Position.Left} id="left" style={hidden} tabindex={-1} />
  <Handle type="target" position={Position.Right} id="right" style={hidden} tabindex={-1} />
  <Handle type="target" position={Position.Top} id="top" style={hidden} tabindex={-1} />
  <Handle type="target" position={Position.Bottom} id="bottom" style={hidden} tabindex={-1} />

  <p class="text">{data.text}</p>

  <p class="meta">
    <span>{data.kindLabel}</span>
    <span class="dot">·</span>
    <span>{data.dateLabel}</span>
  </p>

  {#if data.stances.length > 0}
    <ul class="stances">
      {#each data.stances as stance (stance.id)}
        <li>
          <button
            class={['stance', stance.kind]}
            title="Voir les positions sur cette phrase"
            onclick={(event) => {
              event.stopPropagation();
              graph.listing = data.id;
            }}
            onpointerdown={(event) => event.stopPropagation()}
          >
            {stance.locutor} · {stance.sense}
          </button>
        </li>
      {/each}
    </ul>
  {/if}
</div>

<style>
  .statement {
    width: 300px;
    padding: 14px 16px 12px;
    box-sizing: border-box;
    background: #fdfcf9;
    border: 1px solid #cfc9bd;
    border-radius: 4px;
    box-shadow: 0 1px 2px rgb(40 34 24 / 8%);
    font-family: 'Iowan Old Style', 'Palatino Linotype', Palatino, Georgia, serif;
    color: #26221c;
    cursor: pointer;
  }

  .statement.is-question {
    width: 340px;
    background: transparent;
    border-style: solid;
    border-color: #a89e8b;
    border-radius: 2px;
    box-shadow: none;
  }

  .statement.is-question .text {
    font-size: 19px;
    font-style: italic;
  }

  .text {
    margin: 0;
    font-size: 15px;
    line-height: 1.42;
  }

  .meta {
    margin: 10px 0 0;
    display: flex;
    gap: 6px;
    font-family: ui-sans-serif, system-ui, sans-serif;
    font-size: 10.5px;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: #8a8172;
  }

  .dot {
    opacity: 0.6;
  }

  .stances {
    display: flex;
    flex-wrap: wrap;
    gap: 5px;
    margin: 9px 0 0;
    padding: 0;
    list-style: none;
  }

  .stance {
    padding: 2px 8px;
    border: 1px solid #cdc6b8;
    border-radius: 999px;
    background: #f4f1ea;
    color: #5d564a;
    font-family: ui-sans-serif, system-ui, sans-serif;
    font-size: 11px;
    line-height: 1.5;
    cursor: pointer;
  }

  .stance:hover {
    border-color: #a89e8b;
    color: #26221c;
  }

  .stance.agree {
    background: #e8efe3;
    border-color: #b8c9ac;
    color: #3d5530;
  }

  .stance.disagree {
    background: #f6e6e2;
    border-color: #d9b7ae;
    color: #7a3a2c;
  }

  .stance.examine {
    background: #f2efe4;
    border-color: #d3cab4;
    color: #6b6047;
  }

  /* A node from another space reads muted: grey text, dotted outline, pale fill. */
  .statement.is-muted {
    background: #f7f6f2;
    border-style: dotted;
    border-color: #cfc9bd;
    color: #8a8172;
    box-shadow: none;
  }
</style>
