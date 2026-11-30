<script lang="ts">
  import type { PageProps } from './$types';
  let { form }: PageProps = $props();
  // TODO D6-05: 使用 action 返回值回显错误及非敏感输入。 / Render action errors and non-sensitive submitted values.
</script>
<svelte:head><title>Create Campaign | DrillWatch</title></svelte:head>
<h1>Create Campaign</h1>
<form method="POST">
  <label>Name <input name="name" /></label>
  <label>Department <select name="department"><option value="Engineering">Engineering</option><option value="Finance">Finance</option><option value="Sales">Sales</option><option value="Operations">Operations</option></select></label>
  <label>Participants <input name="participants" type="number" /></label>
  <!-- TODO D6-06: 启用提交，添加合理 HTML 校验，但服务端仍须独立验证。 / Enable submit and add HTML validation; still validate independently on the server. -->
  <button type="submit" disabled>Create campaign</button>
</form>
