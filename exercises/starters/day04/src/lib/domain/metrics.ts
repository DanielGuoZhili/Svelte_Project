export interface MetricSample {
  campaignId: string;
  delivered: number;
  clicked: number;
  reported: number;
  assigned: number;
  trained: number;
}

export interface DashboardMetrics {
  delivered: number;
  clickRate: number;
  reportRate: number;
  completionRate: number;
}

export function calculateMetrics(samples: readonly MetricSample[]): DashboardMetrics {
  // TODO D4-01: 先汇总分子分母，再计算百分比；分母为 0 时返回 0。
  // Sum numerators and denominators first; return zero for a zero denominator.
  throw new Error('TODO D4-01: 实现指标计算 / Implement metric calculations');
}
