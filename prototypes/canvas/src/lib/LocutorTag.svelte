<script>
  let { name, tone = '#8a8172' } = $props();
</script>

<span class="tag">
  <span class="dot" style:background={tone}></span>{name}
</span>

<style>
  .tag {
    display: inline-flex;
    align-items: center;
    gap: 5px;
  }

  .dot {
    flex: none;
    width: 6px;
    height: 6px;
    border-radius: 50%;
  }
</style>
