export type ReportStatus = 'Pending' | 'Investigating' | 'Resolved';

export interface SecurityReport {
  id: string;
  campaignId: string;
  subject: string;
  status: ReportStatus;
}

export function canTransitionReport(from: ReportStatus, to: ReportStatus): boolean {
  // TODO D7-01: 只允许 Pending → Investigating → Resolved，拒绝跳步及回退。
  // Allow only Pending → Investigating → Resolved; reject skipping and reversal.
  throw new Error('TODO D7-01: 实现报告状态规则 / Implement report transition rules');
}
