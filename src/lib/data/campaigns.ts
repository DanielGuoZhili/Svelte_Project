import type { Campaign } from '#lib/domain/campaign.js';

// Synthetic training data only.
export const campaigns: readonly Campaign[] = [
  { id: 'CMP-001', name: 'November Awareness', department: 'Engineering', status: 'Active', participants: 120 },
  { id: 'CMP-002', name: 'Password Security', department: 'Finance', status: 'Completed', participants: 80 },
  { id: 'CMP-003', name: 'Holiday Awareness', department: 'Sales', status: 'Draft', participants: 65 },
  { id: 'CMP-004', name: 'Email Safety Training', department: 'Operations', status: 'Active', participants: 95 },
  { id: 'CMP-005', name: 'Security Basics', department: 'Engineering', status: 'Completed', participants: 140 }
];
