<script>
  let { node, stances, onclose } = $props();
</script>

<svelte:window
  onkeydown={(event) => {
    if (event.key === 'Escape') onclose();
  }}
/>

<div class="shade" role="presentation" onclick={onclose} onkeydown={() => {}}>
  <div
    class="sheet"
    role="dialog"
    aria-modal="true"
    tabindex="-1"
    onclick={(event) => event.stopPropagation()}
    onkeydown={(event) => event.stopPropagation()}
  >
    <p class="quote">«&nbsp;{node.text}&nbsp;»</p>

    <ul class="list">
      {#each stances as stance (stance.id)}
        <li>
          <span class="who">{stance.locutor}</span>
          <span class={['sense', stance.kind]}>{stance.sense}</span>
          <span class="when">{stance.dateLabel}</span>
        </li>
      {/each}
    </ul>

    <div class="actions">
      <button class="close" onclick={onclose}>Fermer</button>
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
    background: rgb(38 34 28 / 24%);
    padding: 24px;
  }

  .sheet {
    width: min(400px, 100%);
    padding: 22px 24px 18px;
    background: #fdfcf9;
    border-radius: 6px;
    box-shadow: 0 18px 40px rgb(30 26 20 / 24%);
    font-family: ui-sans-serif, system-ui, sans-serif;
    color: #26221c;
  }

  .quote {
    margin: 0 0 16px;
    font-family: 'Iowan Old Style', 'Palatino Linotype', Palatino, Georgia, serif;
    font-size: 14px;
    line-height: 1.45;
    color: #5d564a;
  }

  .list {
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .list li {
    display: flex;
    align-items: baseline;
    gap: 8px;
    padding: 8px 0;
    border-top: 1px solid #ece8de;
    font-size: 13px;
  }

  .who {
    min-width: 56px;
    font-weight: 600;
  }

  .sense {
    padding: 1px 8px;
    border-radius: 999px;
    font-size: 11.5px;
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

  .when {
    margin-left: auto;
    color: #8a8172;
    font-size: 11.5px;
  }

  .actions {
    display: flex;
    justify-content: flex-end;
    margin-top: 16px;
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
