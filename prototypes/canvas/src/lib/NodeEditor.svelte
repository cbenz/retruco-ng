<script>
  import { untrack } from 'svelte';

  let { node, oncommit, onclose } = $props();

  // The editor works on a draft; closing it commits the draft back to the graph.
  let isStatement = $derived(node.type === 'statement');
  let text = $state(untrack(() => node.text ?? ''));
  let kind = $state(untrack(() => node.kind ?? 'proposition'));
  let label = $state(untrack(() => node.label ?? ''));
  let date = $state(untrack(() => node.date ?? ''));

  function close() {
    if (isStatement) {
      oncommit({ text: text.trim(), kind, date });
    } else {
      oncommit({ label, date });
    }
    onclose();
  }
</script>

<svelte:window
  onkeydown={(event) => {
    if (event.key === 'Escape') close();
  }}
/>

<div
  class="shade"
  role="presentation"
  onclick={close}
  onkeydown={() => {}}
>
  <div
    class="sheet"
    role="dialog"
    aria-modal="true"
    aria-label={isStatement ? 'Modifier cette phrase' : 'Modifier ce lien'}
    tabindex="-1"
    onclick={(event) => event.stopPropagation()}
    onkeydown={(event) => event.stopPropagation()}
  >
    {#if isStatement}
      <label class="field">
        <span class="caption">Phrase</span>
        <textarea bind:value={text} rows="4"></textarea>
      </label>

      <label class="field">
        <span class="caption">Kind</span>
        <select bind:value={kind}>
          <option value="proposition">affirmation</option>
          <option value="question">question</option>
        </select>
      </label>
    {:else}
      <label class="field">
        <span class="caption">Libellé</span>
        <input bind:value={label} type="text" />
      </label>
    {/if}

    <label class="field">
      <span class="caption">Date</span>
      <input bind:value={date} type="date" />
    </label>

    <div class="actions">
      <button class="close" onclick={close}>Fermer</button>
    </div>
  </div>
</div>

<style>
  .shade {
    position: fixed;
    inset: 0;
    z-index: 50;
    display: grid;
    place-items: center;
    background: rgb(38 34 28 / 32%);
    padding: 24px;
  }

  .sheet {
    width: min(460px, 100%);
    padding: 22px 24px 18px;
    background: #fdfcf9;
    border-radius: 6px;
    box-shadow: 0 18px 40px rgb(30 26 20 / 24%);
    font-family: ui-sans-serif, system-ui, sans-serif;
    color: #26221c;
  }

  .field {
    display: block;
    margin: 0 0 16px;
  }

  .caption {
    display: block;
    margin: 0 0 6px;
    font-size: 10.5px;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: #8a8172;
  }

  textarea,
  select,
  input {
    width: 100%;
    box-sizing: border-box;
    padding: 8px 10px;
    border: 1px solid #cfc9bd;
    border-radius: 3px;
    background: #fff;
    color: inherit;
    font: inherit;
    font-size: 14px;
  }

  textarea {
    font-family: 'Iowan Old Style', 'Palatino Linotype', Palatino, Georgia, serif;
    font-size: 15px;
    line-height: 1.45;
    resize: vertical;
  }

  .actions {
    display: flex;
    justify-content: flex-end;
    margin-top: 6px;
  }

  .close {
    padding: 7px 16px;
    border: 1px solid #26221c;
    border-radius: 3px;
    background: #26221c;
    color: #fdfcf9;
    font: inherit;
    font-size: 13px;
    cursor: pointer;
  }
</style>
