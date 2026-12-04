<script>
  let { locutors, value = $bindable(''), allowNone = true, onrequest } = $props();

  function pick(event) {
    const next = event.currentTarget.value;
    if (next === '__new__') {
      // The creation form lives in the dialog, so the select keeps its value.
      event.currentTarget.value = value;
      onrequest();
      return;
    }
    value = next;
  }
</script>

<select {value} onchange={pick}>
  {#if allowNone}
    <option value="">aucun</option>
  {/if}
  {#each locutors as entry (entry.id)}
    <option value={entry.id}>{entry.name}</option>
  {/each}
  <option value="__new__">+ nouveau locutor</option>
</select>

<style>
  select {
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
</style>
