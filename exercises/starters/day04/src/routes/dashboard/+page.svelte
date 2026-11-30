<script lang="ts">
  import type { PageProps } from './$types';
  import { calculateMetrics } from '#lib/domain/metrics.js';
  let { data }: PageProps = $props();
  // TODO D4-03: 创建 department 源状态，并派生所选 campaign IDs 与样本。
  // Create department state and derive selected campaign IDs and samples.
  // TODO D4-04: 派生指标，不用 effect 同步统计。 / Derive metrics without synchronizing them through an effect.
</script>
<svelte:head><title>Dashboard | DrillWatch</title></svelte:head>
<h1>Security Dashboard</h1>
<label>Department <select disabled><option>All</option></select></label>
<section aria-label="Security metrics">
  <!-- TODO D4-05: 展示 4 个指标及原生 CSS 比例条。 / Display four metrics and native CSS proportion bars. -->
  <p>TODO: 送达量、点击率、上报率、完成率 / Delivered, click rate, report rate, completion rate</p>
</section>
<style>
  /* TODO D4-06: 明确标注百分比，不能只靠颜色。 / Label percentages explicitly; do not rely on color alone. */
</style>
