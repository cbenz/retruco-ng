<script>
  import { BaseEdge, getBezierPath, Position, useInternalNode } from '@xyflow/svelte';

  let { id, source, target, markerEnd, style } = $props();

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

  /**
   * Where the segment between two node centres crosses the border of `node`:
   * the anchor is any point of the border, not one of four sides.
   */
  function borderPoint(node, other) {
    const a = box(node);
    const b = box(other);
    const cx = a.x + a.width / 2;
    const cy = a.y + a.height / 2;
    const w = a.width / 2;
    const h = a.height / 2;
    if (!w || !h) return { x: cx, y: cy };

    const x = (b.x + b.width / 2 - cx) / (2 * w);
    const y = (b.y + b.height / 2 - cy) / (2 * h);
    const scale = 1 / (Math.abs(x) + Math.abs(y) || 1);
    const sx = scale * x;
    const sy = scale * y;

    return { x: w * (sx + sy) + cx, y: h * (sy - sx) + cy };
  }

  function sideOf(box_, point) {
    const tolerance = 1;
    if (Math.abs(point.x - box_.x) <= tolerance) return Position.Left;
    if (Math.abs(point.x - (box_.x + box_.width)) <= tolerance) return Position.Right;
    if (Math.abs(point.y - box_.y) <= tolerance) return Position.Top;
    return Position.Bottom;
  }

  let path = $derived.by(() => {
    const from = sourceNode.current;
    const to = targetNode.current;
    if (!from || !to) return '';

    const sourceBox = box(from);
    const targetBox = box(to);
    const start = borderPoint(from, to);
    const end = borderPoint(to, from);

    const [d] = getBezierPath({
      sourceX: start.x,
      sourceY: start.y,
      sourcePosition: sideOf(sourceBox, start),
      targetX: end.x,
      targetY: end.y,
      targetPosition: sideOf(targetBox, end),
      curvature: 0.3,
    });

    return d;
  });
</script>

{#if path}
  <BaseEdge {id} {path} {markerEnd} {style} />
{/if}
