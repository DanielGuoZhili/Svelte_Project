import { fail } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';
import { listReports, transitionReport } from '#lib/server/report-repository.js';

export const load: PageServerLoad = async () => {
  // TODO D7-04: 加载报告，返回可序列化的数据。 / Load reports and return serializable data.
  return { reports: [] };
};

export const actions = {
  update: async ({ request }) => {
    // TODO D7-05: 校验 FormData 并调用 transitionReport；返回明确的成功或错误。
    // Validate FormData and call transitionReport; return an explicit success or failure.
    return fail(501, { message: 'TODO: 实现报告处理 / Implement report triage' });
  }
} satisfies Actions;
