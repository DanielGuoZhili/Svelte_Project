import { fail, redirect } from '@sveltejs/kit';
import type { Actions } from './$types';

export const actions = {
  default: async ({ request }) => {
    // TODO D6-03: 读取 FormData，验证字段；失败返回 fail(400) 和安全回显值。
    // Read FormData and validate fields; return fail(400) with safe input values on failure.
    // TODO D6-04: 服务器创建唯一 ID 和 Draft 状态，写入成功后 redirect(303)。
    // Create a unique ID and Draft status on the server; redirect(303) only after a successful write.
    return fail(501, { message: 'TODO: 实现活动创建 / Implement campaign creation' });
  }
} satisfies Actions;
