export type CampaignStatus = 'Draft' | 'Active' | 'Completed';

export interface Campaign {
  id: string;
  name: string;
  department: string;
  status: CampaignStatus;
  participants: number;
}
