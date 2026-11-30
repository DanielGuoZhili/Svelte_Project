import type { SecurityReport, ReportStatus } from '#lib/domain/report.js';

export async function listReports(): Promise<SecurityReport[]> {
  // TODO D7-02: 采用 Day 6 的本地存储边界，读写独立 reports.json。 / Reuse the Day 6 local storage boundary with a separate reports.json.
  return [];
}

export async function transitionReport(id: string, target: ReportStatus): Promise<SecurityReport> {
  // TODO D7-03: 服务端检查 ID、目标状态和当前状态，拒绝非法变更后再持久化。
  // Validate ID, target, and current status on the server; persist only allowed transitions.
  throw new Error('TODO D7-03: 实现报告状态保存 / Implement report transition persistence');
}
