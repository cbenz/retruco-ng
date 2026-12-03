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

  <header class="head">
    <span class="type">{data.kindLabel}</span>
    <span class="author by-{data.author}">
      <span class="who-dot"></span>{data.authorLabel}
    </span>
  </header>

  <p class="text">{data.text}</p>

  <p class="meta">
    <span>{data.createdLabel}</span>
    <span>{data.dateLabel}</span>
  </p>

  {#if data.stances.length > 0}
    <ul class="stances">
      {#each data.stances as stance (stance.id)}
        <li>
          <button
            class="stance"
            title="Voir les positions sur cette phrase"
            onclick={(event) => {
              event.stopPropagation();
              graph.listing = data.id;
            }}
            onpointerdown={(event) => event.stopPropagation()}
          >
            <span class="who">{stance.locutor}</span>
            <span class={['sense', stance.kind]}>{stance.sense}</span>
            <time datetime={stance.date}>{stance.dateLabel}</time>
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

  .head {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 10px;
    margin-bottom: 8px;
    padding-bottom: 6px;
    border-bottom: 1px solid #e6e1d6;
    font-family: ui-sans-serif, system-ui, sans-serif;
    font-size: 10px;
    letter-spacing: 0.09em;
    text-transform: uppercase;
  }

  .type {
    color: #9a9182;
  }

  .author {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    letter-spacing: 0.04em;
    text-transform: none;
    font-size: 11px;
    color: #5d564a;
  }

  .who-dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: #7d8a6b;
  }

  .author.by-bruno .who-dot {
    background: #b07a5c;
  }

  .meta {
    margin: 10px 0 0;
    display: flex;
    align-items: center;
    gap: 8px;
    font-family: ui-sans-serif, system-ui, sans-serif;
    font-size: 10.5px;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: #8a8172;
  }

  .stances {
    margin: 6px 0 0;
    padding: 0;
    list-style: none;
  }

  /* One stance, one line: who holds it, how, and since when. */
  .stance {
    display: flex;
    align-items: baseline;
    gap: 7px;
    width: 100%;
    padding: 4px 0 3px;
    border: 0;
    border-top: 1px solid #ece8de;
    background: none;
    color: #5d564a;
    font-family: ui-sans-serif, system-ui, sans-serif;
    font-size: 11.5px;
    text-align: left;
    cursor: pointer;
  }

  .stance:hover .who {
    color: #26221c;
  }

  .sense {
    padding: 0 7px;
    border-radius: 999px;
    font-size: 10.5px;
    line-height: 1.6;
  }

  .sense.agree {
    background: #e8efe3;
    color: #3d5530;
  }

  .sense.disagree {
    background: #f6e6e2;
    color: #7a3a2c;
  }

  .sense.examine {
    background: #f2efe4;
    color: #6b6047;
  }

  .stance time {
    margin-left: auto;
    color: #8a8172;
    font-size: 10.5px;
    white-space: nowrap;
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
