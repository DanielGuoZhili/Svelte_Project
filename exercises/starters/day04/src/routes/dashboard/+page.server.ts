import type { PageServerLoad } from './$types';
import { listCampaigns } from '#lib/server/campaign-repository.js';
import { metricSamples } from '#lib/data/metrics.js';

export const load: PageServerLoad = async () => {
  // TODO D4-02: 返回 campaigns 和只读的 metricSamples。 / Return campaigns and read-only metricSamples.
  return { campaigns: [], metricSamples: [] };
};
