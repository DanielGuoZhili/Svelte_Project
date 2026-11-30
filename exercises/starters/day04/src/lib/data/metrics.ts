import type { MetricSample } from '#lib/domain/metrics.js';

// 虚构聚合数据，不包含真实人员信息。 / Synthetic aggregates without real personal data.
export const metricSamples: readonly MetricSample[] = [
  { campaignId: 'CMP-001', delivered: 100, clicked: 20, reported: 30, assigned: 120, trained: 90 },
  { campaignId: 'CMP-002', delivered: 80, clicked: 8, reported: 40, assigned: 80, trained: 80 },
  { campaignId: 'CMP-003', delivered: 0, clicked: 0, reported: 0, assigned: 65, trained: 0 },
  { campaignId: 'CMP-004', delivered: 90, clicked: 9, reported: 45, assigned: 95, trained: 76 },
  { campaignId: 'CMP-005', delivered: 130, clicked: 13, reported: 65, assigned: 140, trained: 140 }
];
