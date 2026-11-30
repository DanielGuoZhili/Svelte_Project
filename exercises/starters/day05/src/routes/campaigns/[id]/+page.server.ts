import { error } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';
import { listCampaigns } from '#lib/server/campaign-repository.js';

export const load: PageServerLoad = async ({ params }) => {
  // TODO D5-02: 按 params.id 查找；不存在则 error(404)，否则返回 campaign。
  // Find by params.id; use error(404) when absent, otherwise return campaign.
  error(501, 'TODO D5-02: 实现活动详情加载 / Implement campaign detail loading');
};
