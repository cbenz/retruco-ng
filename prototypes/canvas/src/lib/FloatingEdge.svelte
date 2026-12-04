<script>
  import { BaseEdge, useInternalNode } from '@xyflow/svelte';

  let { id, source, target, data, markerEnd, style } = $props();

  const sourceNode = useInternalNode(() => ({ id: source }));
  const targetNode = useInternalNode(() => ({ id: target }));

  function box(node) {
    const position = node.internals.positionAbsolute;
    return {
      x: position.x,
      y: position.y,
      width: node.measured?.width ?? 0,
      height: node.measured?.height ?? 0,
    };
  }

  /** Where the segment from a node's centre to `point` leaves the node's border. */
  function borderToward(node, point) {
    const a = box(node);
    const cx = a.x + a.width / 2;
    const cy = a.y + a.height / 2;
    const dx = point.x - cx;
    const dy = point.y - cy;
    const w = a.width / 2;
    const h = a.height / 2;
    if (!w || !h || (!dx && !dy)) return { x: cx, y: cy };

    const scale = 1 / Math.max(Math.abs(dx) / w, Math.abs(dy) / h);
    return { x: cx + dx * scale, y: cy + dy * scale };
  }

  /**
   * The edge runs from its source to the point the relation card occupies, then on
   * to its target: the card is laid over the bend, so it is never beside its edge.
   */
  let path = $derived.by(() => {
    const from = sourceNode.current;
    const to = targetNode.current;
    if (!from || !to) return '';

    const via = data?.via;
    if (!via) {
      const start = borderToward(from, { ...box(to), x: box(to).x + box(to).width / 2, y: box(to).y + box(to).height / 2 });
      const end = borderToward(to, { ...box(from), x: box(from).x + box(from).width / 2, y: box(from).y + box(from).height / 2 });
      return `M ${start.x},${start.y} L ${end.x},${end.y}`;
    }

    const start = borderToward(from, via);
    const end = borderToward(to, via);
    return `M ${start.x},${start.y} L ${via.x},${via.y} L ${end.x},${end.y}`;
  });
</script>

{#if path}
  <BaseEdge {id} {path} {markerEnd} {style} />
{/if}
