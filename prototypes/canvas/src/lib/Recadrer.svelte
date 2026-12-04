<script>
  import { onMount } from 'svelte';
  import { useSvelteFlow } from '@xyflow/svelte';

  const flow = useSvelteFlow();

  // The graph has to be measured before it can be framed, and the store answers
  // fitView only once the pane exists. Retry a few times, and stop as soon as
  // the viewport has moved off its identity transform.
  onMount(() => {
    const timers = [200, 700, 1500].map((delay) =>
      setTimeout(() => {
        const viewport = document.querySelector('.svelte-flow__viewport');
        if (viewport?.style.transform === 'translate(0px, 0px) scale(1)') {
          flow.fitView({ padding: '8%' });
        }
      }, delay),
    );
    return () => timers.forEach(clearTimeout);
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
