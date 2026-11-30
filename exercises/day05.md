# Day 05 — Campaign Details & State Transitions / 活动详情与状态流转

[从这里开始 / Start here](START_HERE.md) · [前一天 / Previous](day04.md) · [下一天 / Next](day06.md)

> **先看本文件，再写下面指定的代码。 / Read this file, then write in the locations below.**
> 不需要逐个寻找补充文档；讲解、任务、提示和验收都在这里。 / Knowledge, tasks, hints, and acceptance are all here.

- **看哪里 / Read:** `exercises/day05.md`（就是本文件 / this file）
- **写哪里 / Write:** `src/lib/domain/campaign-transitions.ts` → `src/routes/campaigns/[id]/+page.server.ts` → `src/routes/campaigns/[id]/+page.svelte`
- **直接打开 / Open:** [起始代码目录与复制规则 / Starter directory and copy rules](starters/day05/README.md)
- **前置条件 / Prerequisite:** 完成并验收 Day 4，保留自己的实现。 / Complete and verify Day 4, preserving your implementation.
- **预计耗时 / Estimate:** 90–150 分钟 / minutes
- **当前状态 / Status:** 材料已准备，学习者功能待实现和验收。 / Materials ready; learner implementation and acceptance pending.

## 1. 今日目标 / Today’s Goal — See

中文：建立动态详情路由和纯状态规则。在详情页做明确标注的本地状态预览，Day 6 再实现真正持久化；今天不假装 UI 改动已写入服务器。

English: Add a dynamic detail route and pure transition rules. Implement an explicitly labeled local preview; Day 6 will persist changes. Do not present today's UI changes as server writes.

## 2. 预期效果 / Expected Result — See

中文：列表名称可进入 `/campaigns/CMP-003`。Draft 可以预览变为 Active，再变 Completed；非法跳步、回退、自转移都不允许。刷新恢复源数据，未知 ID 显示 404。

English: Campaign names link to detail routes. CMP-003 can preview Draft → Active → Completed. Skips, reversals and self-transitions are invalid. Refresh restores source data; an unknown ID returns 404.

## 3. 知识迁移 / Knowledge Transfer — Map

| 概念 / Concept | SvelteKit / Svelte | React / Vue 生态 / ecosystems |
| --- | --- | --- |
| 动态路径 / Dynamic route | `[id]` + params.id in load | router params / dynamic pages |
| 错误响应 / Error response | error(404, ...) in server load | framework route error handling |
| 业务规则 / Business rule | 纯 TS canTransition / pure TS function | 同样独立于 UI / likewise separate from UI |
| 页面本地状态 / Page-local state | $state 初始化 + 确定的重建边界 / initialization plus explicit remount boundary | local component state |

中文：按钮可用性只是 UX，服务端以后仍要验证。允许矩阵只有 Draft→Active、Active→Completed 为 true，其余七种组合都为 false。

English: Button availability is UX; the server must later enforce the same rules. Only Draft→Active and Active→Completed are true; the other seven pairs are false.

中文：SvelteKit 可以复用同一详情组件。请在页面加 `{#key data.campaign.id}` 包住使用局部预览状态的独立子组件，让切换不同 ID 时重建；不要用 effect 无条件覆盖用户正在操作的状态。子组件可在本页目录创建 `CampaignPreview.svelte`。

English: SvelteKit can reuse a detail component. Put a preview child component inside a key block keyed by data.campaign.id so switching IDs remounts preview state. Do not indiscriminately overwrite local state with an effect. Create CampaignPreview.svelte beside the page.

官方文档 / Official docs: [routing](https://svelte.dev/docs/kit/routing), [errors](https://svelte.dev/docs/kit/errors), [key](https://svelte.dev/docs/svelte/key).

## 4. 最小实验 / Mini Experiment — Try

中文：不用 UI，列出三个状态之间的 3×3 矩阵，自己调用规则函数验证 9 个组合。再解释为什么 Completed→Draft 会破坏业务含义。

English: Without UI, draw the 3×3 transition matrix and call your rule function for all nine pairs. Explain why Completed→Draft breaks the business meaning.

中文：实验用于隔离今天的新机制，不作为新的生产页面。预测→运行→解释后，回到下方真实功能。 / English: Isolate today's new mechanism without creating another production page. Predict, run, explain, then return to the real feature.

## 5. 实现任务 / Implementation Tasks — Build

| TODO | 要写的内容 / Your task |
| --- | --- |
| D5-01 | 实现唯一合法的两个转换 / Implement only the two allowed transitions |
| D5-02 | load 读取 params.id，从 repository 查找；找不到 404 / Load by params.id from repository; return 404 when absent |
| D5-03/04 | 自己创建 CampaignPreview，持有局部 previewStatus；以 ID 为 key 重建 / Create CampaignPreview with local previewStatus, remounted by keyed ID |
| D5-05 | 展示所有字段；用规则决定按钮；写明 Local preview / Render all fields and rule-based buttons with a Local preview label |
| D5-06（列表 / list） | 名称链接到详情；不破坏 keyed each 或筛选 / Link names to details without breaking keyed rendering or filters |

中文：复制三个新 starter 文件，先完成 D5-01；新建预览子组件由你自己写。不要修改全量 Campaign fixtures，不把客户端预览状态共享给别的访问者。

English: Copy three new starter files and start with D5-01. Write the preview child yourself. Do not mutate campaign fixtures or share client preview state across visitors.

### 当天起始代码 / Today’s starter files

- [读取模板 / Read template: `src/lib/domain/campaign-transitions.ts`](starters/day05/src/lib/domain/campaign-transitions.ts) → `src/lib/domain/campaign-transitions.ts`
- [读取模板 / Read template: `src/routes/campaigns/[id]/+page.server.ts`](starters/day05/src/routes/campaigns/[id]/+page.server.ts) → `src/routes/campaigns/[id]/+page.server.ts`
- [读取模板 / Read template: `src/routes/campaigns/[id]/+page.svelte`](starters/day05/src/routes/campaigns/[id]/+page.svelte) → `src/routes/campaigns/[id]/+page.svelte`

中文：复制前检查目标是否存在；存在时手工合并，禁止覆盖。模板的空数组、501 和 throw 是明确未实现的占位，到当天完成后必须移除。 / English: Check each destination before copying. Merge manually when it exists. Empty arrays, 501 responses, and throws are unfinished placeholders that must be removed when implementing the day.

## 6. 验收标准 / Acceptance Criteria — Verify

- [ ] CMP-003：Draft→Active→Completed；Completed 没有下一步按钮。 / CMP-003 supports both legal transitions and stops at Completed.
- [ ] 规则函数的九种组合有明确结果，只有两个为 true。 / All nine rule combinations are checked; only two return true.
- [ ] `/campaigns/does-not-exist` 返回 404，而非 200 或模板 501。 / Unknown IDs return 404, not 200 or starter 501.
- [ ] 从 CMP-003 切换到 CMP-002，显示正确的 Completed，不残留之前的预览。 / Switching IDs resets preview to the correct campaign state.
- [ ] 刷新恢复源状态；页面清楚说明尚未保存。 / Refresh restores source status, with the unsaved preview explicitly labeled.
- [ ] 列表、Dashboard、组件及导航无退化。 / Lists, dashboard, components, and navigation remain functional.

### 每日检查 / Daily checks

```sh
npm run check
npm run build
npm run dev
```

中文：dev 已在运行就复用终端输出的地址，不要再启动第二个实例。打开今日路由逐项操作；check/build 成功不代表业务验收通过。无需今天安装测试框架。记录实际输入、预期、结果和问题。

English: Reuse an existing dev server and its printed address instead of starting another instance. Test today's route manually. Passing check/build does not prove business acceptance. No test framework is needed today. Record inputs, expectations, actual results, and issues.

### 卡住时看这里 / Progressive hints

中文：先描述问题再展开一层提示，试完再看下一层。 / English: Describe the failure and open one level at a time, trying it before continuing.

<details><summary>Level 1 — 定位方向 / Investigation</summary>

中文：跳到另一个 ID 却保留旧状态？先检查组件是否复用，以及状态初始化执行了几次。

English: If another ID keeps the previous status, inspect component reuse and initialization frequency.

</details>

<details><summary>Level 2 — 原理与文档 / Principle and docs</summary>

中文：初始赋值不是永久同步。以 ID 为 key 重建局部预览组件，明确数据和临时 UI 状态的边界。查 key 与 routing 文档。

English: Initialization is not ongoing synchronization. Key the preview child by ID to define a clear boundary between loaded data and temporary UI state.

</details>

<details><summary>Level 3 — 伪代码 / Pseudocode</summary>

```text
load 根据 ID 返回活动 / load finds campaign by ID
以活动 ID 为 key 创建 preview / key preview by campaign ID
按纯规则决定下一步 / decide the next step through the pure rule
点击只改变局部状态 / click changes local state only
```

</details>

中文：Level 4 仅在你明确要求时由 AI 展示独立参考示例；不会代改业务代码。本机 `answers/day05/` 与 `.learning-local/` 都被 Git 忽略，别提前打开。Day 2–7 的本地参考是思路与 Review 核对，不是已完成的可运行应用。

English: Level 4 independent reference examples are shown only on explicit request; AI does not edit core business code. Local answers and reflections are Git ignored. Days 2–7 references are reasoning/review guides, not a completed runnable application.

## 7. 独立变式 / Stretch Challenge

中文：增加“恢复本地预览”按钮，不发请求；说明它和 Day 6 的持久化撤销为何不同。

English: Add a Reset local preview button without a request, and explain why it differs from undoing a persisted transition.

中文：变式没有答案；时间不足可暂缓，但 Day 7 的独立修改关必须实际验证。 / English: No stretch solution is supplied. It may be deferred, but Day 7's independent-modification gate requires actual evidence.

## 8. 面试与回忆 / Interview & Recall

**Why is disabling a button insufficient to enforce a business rule? / 为什么禁用按钮不足以保证业务规则？**

中文：关闭代码，先用自己的话说 30–60 秒；可以先中文梳理，再用英文说一次。 / English: Close the code and speak in your own words for 30–60 seconds. Organize your answer in Chinese first if needed, then repeat in English.

<details><summary>自己回答后展开 / Open after answering</summary>

服务端验证 / server validation；可伪造请求 / crafted requests；状态矩阵 / transition matrix；404；临时与持久状态 / transient versus persisted state。

中文：要用今天的实现举例，别只背术语。 / English: Support the answer with today's implementation instead of reciting terminology.

</details>

## 9. 提交与反思 / Commit & Reflection

- [ ] 自测完成，向 AI 请求只读 Review，自己修改发现的问题。 / Verify, request read-only review, and fix findings yourself.
- [ ] 填写 `.learning-local/reflections/day-05.md`，记录耗时、错误、提示级别及口头回答。 / Record time, mistakes, hint level, and recall in the local reflection.
- [ ] 查看 diff 和 staged diff；答案、runtime 数据和个人记录都不入 Git。 / Inspect diff and staged diff; exclude answers, runtime data, and personal records.
- [ ] 实际功能通过后由你提交至少一个真实语义 commit；不制造空提交、回填日期或自动 Push。 / Make at least one meaningful learner commit after verification; no empty commits, backdating, or automatic push.

建议 Commit Message / Suggested commit message: `feat: add campaign details and transition previews`

```sh
git diff
git status --short
# 自己选择完成的文件再 stage / Stage only the files you actually completed
git diff --cached
```

中文：AI 本次只准备题目和模板，不替你完成上述验收、Commit 或申请。Day 8–14 仍只有路线图。 / English: AI prepared materials and templates, not your acceptance, commits, or application. Days 8–14 remain roadmap only.
