<script>
  import { onMount } from 'svelte';
  import { useSvelteFlow } from '@xyflow/svelte';

  const flow = useSvelteFlow();

  // The graph has to be measured before it can be framed, and the store answers
  // fitView only once the pane exists. One frame is not enough here.
  onMount(() => {
    const timer = setTimeout(() => flow.fitView({ padding: '8%' }), 300);
    return () => clearTimeout(timer);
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
