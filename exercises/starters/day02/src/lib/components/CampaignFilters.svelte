<script lang="ts">
  import type { CampaignStatus } from '#lib/domain/campaign.js';
  // TODO D2-03: 声明 search、status、onSearchChange、onStatusChange、onReset props。
  // Declare search, status, onSearchChange, onStatusChange, and onReset props.
  // TODO D2-04: 通过 callback 通知父组件，不修改只读 props。 / Notify the parent with callbacks; do not mutate read-only props.
</script>
<section aria-label="Campaign filters">
  <label>Search campaigns <input type="search" disabled /></label>
  <label>Status <select disabled><option>All</option><option>Draft</option><option>Active</option><option>Completed</option></select></label>
  <button type="button" disabled>Reset filters</button>
</section>
