import type { PageServerLoad } from './$types';
import { listCampaigns } from '#lib/server/campaign-repository.js';

export const load: PageServerLoad = async () => {
  // TODO D3-02: 调用 server repository 并返回 campaigns。 / Call the server repository and return campaigns.
  return { campaigns: [] };
};
