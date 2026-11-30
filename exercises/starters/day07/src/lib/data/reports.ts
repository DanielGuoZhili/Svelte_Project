import type { SecurityReport } from '#lib/domain/report.js';

// 虚构报告，无真实邮箱或工作内容。 / Synthetic reports without real email addresses or work content.
export const reports: readonly SecurityReport[] = [
  { id: 'RPT-001', campaignId: 'CMP-001', subject: 'Synthetic invoice message', status: 'Pending' },
  { id: 'RPT-002', campaignId: 'CMP-004', subject: 'Synthetic password reset message', status: 'Investigating' },
  { id: 'RPT-003', campaignId: 'CMP-001', subject: 'Synthetic delivery notice', status: 'Resolved' }
];
