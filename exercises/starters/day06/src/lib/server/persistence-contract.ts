import type { Campaign, CampaignStatus } from '#lib/domain/campaign.js';

export interface NewCampaignInput {
  name: string;
  department: string;
  participants: number;
}

export interface CampaignRepository {
  listCampaigns(): Promise<Campaign[]>;
  createCampaign(input: NewCampaignInput): Promise<Campaign>;
  transitionCampaign(id: string, target: CampaignStatus): Promise<Campaign>;
}

// TODO D6-01: 在已有 campaign-repository.ts 中实现此契约，不替换已有学习成果。
// Implement this contract in the existing campaign-repository.ts; preserve earlier learner work.
// TODO D6-02: 仅服务端读写 .drillwatch-local/campaigns.json；不存在时从 fixtures 初始化。
// Read/write .drillwatch-local/campaigns.json on the server only; seed from fixtures when absent.
