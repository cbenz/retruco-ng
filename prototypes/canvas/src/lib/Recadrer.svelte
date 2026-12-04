<script>
  import { onMount } from 'svelte';
  import { useSvelteFlow } from '@xyflow/svelte';

  const flow = useSvelteFlow();

  // The graph has to be measured before it can be framed, and the store only
  // answers fitView once the pane exists. Retry until the viewport has moved off
  // its identity transform, then stop.
  onMount(() => {
    let tries = 0;
    const timer = setInterval(() => {
      const viewport = document.querySelector('.svelte-flow__viewport');
      const framed = viewport && viewport.style.transform !== 'translate(0px, 0px) scale(1)';
      if (framed || (tries += 1) > 20) {
        clearInterval(timer);
        return;
      }
      flow.fitView({ padding: '8%' });
    }, 400);
    return () => clearInterval(timer);
  });
</script>

<button onclick={() => flow.fitView({ padding: '8%', duration: 240 })}>Recadrer</button>

<style>
  button {
    padding: 7px 14px;
    border: 1px solid #cfc9bd;
    border-radius: 3px;
    background: #fdfcf9;
    color: #26221c;
    font-family: ui-sans-serif, system-ui, sans-serif;
    font-size: 12.5px;
    cursor: pointer;
    box-shadow: 0 1px 2px rgb(40 34 24 / 6%);
  }

  button:hover {
    border-color: #a89e8b;
  }
</style>
