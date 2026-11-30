<script lang="ts">
  import type { PageProps } from './$types';
  import { canTransition } from '#lib/domain/campaign-transitions.js';
  let { data }: PageProps = $props();
  // TODO D5-03: 从加载数据初始化本页预览状态。 / Initialize page-local preview state from loaded data.
  // TODO D5-04: 用规则计算下一状态；刷新时恢复 server 数据。 / Derive the next allowed state; refresh restores server data.
</script>
<svelte:head><title>Campaign Details | DrillWatch</title></svelte:head>
<h1>Campaign Details</h1>
<p>Local preview only. Changes are not saved until Day 6.</p>
<!-- TODO D5-05: 展示字段并连接合法操作；Completed 无后续操作。 / Display fields and connect allowed actions; Completed has no next action. -->
<button type="button" disabled>Next state</button>
<a href="/campaigns">Back to campaigns</a>
