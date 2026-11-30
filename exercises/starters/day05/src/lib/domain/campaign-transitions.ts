import type { CampaignStatus } from '#lib/domain/campaign.js';

export function canTransition(from: CampaignStatus, to: CampaignStatus): boolean {
  // TODO D5-01: 只允许 Draft → Active 和 Active → Completed。 / Allow only Draft → Active and Active → Completed.
  throw new Error('TODO D5-01: 实现状态规则 / Implement transition rules');
}
