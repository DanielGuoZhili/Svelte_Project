<script lang="ts">
  import { campaigns } from '#lib/data/campaigns.js';
  import type { Campaign, CampaignStatus } from '#lib/domain/campaign.js';

  // TODO 01: 创建响应式搜索和状态筛选，初始为空搜索与 All。 / Create reactive search and status states. Initial values: empty search and All.
  // TODO 02: 派生筛选列表，名称搜索与状态条件同时成立。 / Derive filtered campaigns using name search AND status matching.
  // TODO 03: 从全部数据派生 Active 数量，不受筛选影响。 / Derive the active count from ALL campaigns, independent of filters.
  // TODO 04: 实现 resetFilters()，只恢复源状态。 / Implement resetFilters() by restoring source states only.
</script>

<svelte:head>
  <title>Campaign Explorer | DrillWatch</title>
  <meta name="description" content="Day 1 learning starter with synthetic campaign data." />
</svelte:head>

<main>
  <header>
    <p>DrillWatch · Day 1 starter</p>
    <h1>Campaign Explorer</h1>
    <p>Explore synthetic security awareness campaigns.</p>
    <p>This is a runnable exercise scaffold. Filters and campaign rows are TODOs.</p>
  </header>

  <section aria-labelledby="filters-heading">
    <h2 id="filters-heading">Filters</h2>
    <!-- TODO 05: 绑定搜索框和状态选择器，删除 disabled。 / Bind the search input and status select to reactive states; remove disabled. -->
    <label for="campaign-search">Search campaigns</label>
    <input id="campaign-search" type="search" placeholder="Search by campaign name..." disabled />
    <label for="campaign-status">Status</label>
    <select id="campaign-status" disabled>
      <option value="All">All</option>
      <option value="Draft">Draft</option>
      <option value="Active">Active</option>
      <option value="Completed">Completed</option>
    </select>
    <!-- TODO 06: 用 onclick 连接重置按钮，删除 disabled。 / Connect Reset with onclick; remove disabled. -->
    <button type="button" disabled>Reset filters</button>
  </section>

  <section aria-labelledby="results-heading">
    <h2 id="results-heading">Campaigns</h2>
    <p>Fixture records available: {campaigns.length} · Active campaigns: TODO / 待实现</p>
    <!-- TODO 07: 显示派生结果数量和全量 Active 数量。 / Show the derived result count and active campaign count. -->
    <table>
      <caption>Campaign list · Synthetic data only</caption>
      <thead>
        <tr>
          <th scope="col">ID</th><th scope="col">Name</th><th scope="col">Department</th>
          <th scope="col">Status</th><th scope="col">Participants</th>
        </tr>
      </thead>
      <tbody>
        <!-- TODO 08: 用 campaign.id 作 key 渲染列表，替换占位行。 / Replace the placeholder with a keyed each block using campaign.id. -->
        <tr><td colspan="5">TODO: 在这里渲染活动记录。 / Render the campaign rows here.</td></tr>
      </tbody>
    </table>
    <!-- TODO 09: 用 if block 在列表为空时显示 No campaigns found。 / Add an if block showing No campaigns found when the derived list is empty. -->
  </section>
</main>

<style>
  /* TODO 10: 添加局部样式、可读间距、可见焦点及窄屏支持。 / Add scoped CSS, readable spacing, visible focus, and narrow-screen support. */
</style>
