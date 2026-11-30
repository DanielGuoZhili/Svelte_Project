import type { Campaign } from '#lib/domain/campaign.js';
import { campaigns } from '#lib/data/campaigns.js';

export async function listCampaigns(): Promise<Campaign[]> {
  // TODO D3-01: 返回 fixture 的独立副本，不修改源数据。 / Return independent fixture copies without mutating the source.
  return [];
}
