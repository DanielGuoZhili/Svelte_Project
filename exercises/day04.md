# Day 04 — Security Dashboard & Metrics / 安全指标看板

[从这里开始 / Start here](START_HERE.md) · [前一天 / Previous](day03.md) · [下一天 / Next](day05.md)

> **先看本文件，再写下面指定的代码。 / Read this file, then write in the locations below.**
> 不需要逐个寻找补充文档；讲解、任务、提示和验收都在这里。 / Knowledge, tasks, hints, and acceptance are all here.

- **看哪里 / Read:** `exercises/day04.md`（就是本文件 / this file）
- **写哪里 / Write:** `src/lib/domain/metrics.ts` → `src/routes/dashboard/+page.server.ts` → `src/routes/dashboard/+page.svelte`
- **直接打开 / Open:** [起始代码目录与复制规则 / Starter directory and copy rules](starters/day04/README.md)
- **前置条件 / Prerequisite:** 完成并验收 Day 3，保留自己的实现。 / Complete and verify Day 3, preserving your implementation.
- **预计耗时 / Estimate:** 90–150 分钟 / minutes
- **当前状态 / Status:** 材料已准备，学习者功能待实现和验收。 / Materials ready; learner implementation and acceptance pending.

## 1. 今日目标 / Today’s Goal — See

中文：复用 Campaign 数据，加入部门筛选、Delivered、Click Rate、Report Rate、Training Completion。用纯函数算业务指标，页面只做响应式选择及展示。

English: Reuse Campaign data to build department filtering and four dashboard metrics: delivered, click rate, report rate, and training completion. Keep business calculations pure; use the page for reactive selection and display.

## 2. 预期效果 / Expected Result — See

中文：`/dashboard` 可从导航进入，All 显示汇总，选 Engineering 或 Sales 后数值改变；Sales 送达为 0，显示 0.0% 而非 NaN。用文字和简单 CSS 比例条，不引入图表库。

English: Navigation opens `/dashboard`. All shows aggregates; Engineering and Sales change the values. Sales has zero deliveries and displays 0.0%, never NaN. Use text and basic CSS bars, without a chart library.

## 3. 知识迁移 / Knowledge Transfer — Map

| 概念 / Concept | Svelte | React | Vue 3 |
| --- | --- | --- | --- |
| 部门输入 / Department input | $state + bind:value | useState + onChange | ref + v-model |
| 选择样本 / Select samples | $derived.by | render calculation | computed |
| 指标函数 / Metric function | 普通 TypeScript 纯函数 / plain pure TS | 同左 / same | 同左 / same |

中文：Click Rate = sum(clicked) / sum(delivered) × 100；Report Rate 同理；Completion 用 trained / assigned。不要平均各活动的百分比。保留数值精度，最终显示才保留 1 位小数。Clicked 与 Reported 可以是同一个人的不同事件，不把两者相加当互斥人群。

English: Divide aggregated numerators by aggregated denominators, then multiply by 100. Completion uses trained over assigned. Do not average campaign percentages. Round only for display to one decimal. Clicked and reported counts may overlap, so do not treat them as mutually exclusive people.

中文：输入今天是可信虚构聚合数据；纯函数空输入或分母为 0 返回 0。拒绝非有限数、负数、clicked/reported 超过 delivered、trained 超过 assigned 的坏样本，使用明确错误，不悄悄 clamp。

English: Today's input is trusted synthetic aggregate data. Empty input and zero denominators yield zero rates. Reject non-finite/negative counts, clicked or reported above delivered, and trained above assigned with an explicit error rather than silently clamping.

官方文档 / Official docs: [$derived](https://svelte.dev/docs/svelte/$derived), [scoped CSS](https://svelte.dev/docs/svelte/scoped-styles).

## 4. 最小实验 / Mini Experiment — Try

中文：纸上算两组 (delivered=10, clicked=5) 与 (delivered=90, clicked=9) 的总体点击率；比较平均百分比。自己写最小纯函数计算并加入空数组试验，不粘贴 Dashboard 答案。

English: Calculate the combined click rate for (10 delivered, 5 clicked) and (90 delivered, 9 clicked). Compare it with averaging percentages. Write a small pure function and try empty input, without copying a dashboard solution.

中文：实验用于隔离今天的新机制，不作为新的生产页面。预测→运行→解释后，回到下方真实功能。 / English: Isolate today's new mechanism without creating another production page. Predict, run, explain, then return to the real feature.

## 5. 实现任务 / Implementation Tasks — Build

| TODO | 要写的内容 / Your task |
| --- | --- |
| D4-01 | calculateMetrics 验证输入、汇总计数并返回 0–100 百分比 / Validate, sum counts, return percentage values from 0 to 100 |
| D4-02 | server load 返回既有 Campaigns 与新 metricSamples / Return existing campaigns and new metricSamples from server load |
| D4-03/04 | 从 department 派生 Campaign IDs，再筛选样本并计算指标 / Derive campaign IDs from department, then select samples and calculate metrics |
| D4-05/06 | 显示数量与百分比，添加 CSS 比例条及局部样式 / Render counts, rates, CSS bars and scoped styles |
| D4-07（layout） | 把 Dashboard 的后续占位改为真实链接 / Activate the Dashboard navigation link |

中文：复制当天 starter 的四个新文件；先完成纯函数，用 Try 的小数据验证，再写页面。今天固定数据不会触发异常页面；坏数据试验在独立脚本或控制台调用纯函数，结束后恢复，不破坏 fixtures。

English: Copy today's four new files. Implement and verify the pure function with small inputs before writing the page. Test invalid data separately and restore any temporary changes; do not alter fixtures.

### 当天起始代码 / Today’s starter files

- [读取模板 / Read template: `src/lib/data/metrics.ts`](starters/day04/src/lib/data/metrics.ts) → `src/lib/data/metrics.ts`
- [读取模板 / Read template: `src/lib/domain/metrics.ts`](starters/day04/src/lib/domain/metrics.ts) → `src/lib/domain/metrics.ts`
- [读取模板 / Read template: `src/routes/dashboard/+page.server.ts`](starters/day04/src/routes/dashboard/+page.server.ts) → `src/routes/dashboard/+page.server.ts`
- [读取模板 / Read template: `src/routes/dashboard/+page.svelte`](starters/day04/src/routes/dashboard/+page.svelte) → `src/routes/dashboard/+page.svelte`

中文：复制前检查目标是否存在；存在时手工合并，禁止覆盖。模板的空数组、501 和 throw 是明确未实现的占位，到当天完成后必须移除。 / English: Check each destination before copying. Merge manually when it exists. Empty arrays, 501 responses, and throws are unfinished placeholders that must be removed when implementing the day.

## 6. 验收标准 / Acceptance Criteria — Verify

| 条件 / Condition | 预期 / Expected |
| --- | --- |
| All | Delivered 400；Click 12.5%；Report 45.0%；Completion 82.2% |
| Engineering | Delivered 230；Click 14.3%；Report 41.3%；Completion 88.5% |
| Sales | Delivered 0；所有比例 0.0% / all rates 0.0% |
| 空样本 / Empty samples | 数量及比例均 0 / zero totals and rates |
| 两组 Try 数据 / Try inputs | 14.0%，不是 30.0% / 14.0%, not 30.0% |
| 负数、非有限、超界计数 / Invalid counts | 明确拒绝 / explicit rejection |

- [ ] 部门筛选即时更新；Campaign 页面仍可用。 / Department changes update metrics immediately; Campaigns still works.
- [ ] 百分比是数值计算结果，显示时才格式化；不出现 NaN/Infinity。 / Rates remain numeric until display formatting; no NaN/Infinity.
- [ ] 不用 effect、图表库或硬编码汇总答案。 / No effects, chart libraries, or hardcoded aggregate answers.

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

中文：总体比率不对？先分开打印汇总分子、分母，再看是否错误地平均了百分比。

English: Inspect aggregated numerators and denominators before checking whether you averaged percentages.

</details>

<details><summary>Level 2 — 原理与文档 / Principle and docs</summary>

中文：可加的是人数计数，不是百分比；derived 负责选择和计算，不负责存储一份可同步副本。

English: Add counts, not percentages. Derived state selects and computes values rather than maintaining synchronized copies.

</details>

<details><summary>Level 3 — 伪代码 / Pseudocode</summary>

```text
验证每个样本 / validate samples
汇总各个计数 / sum counts
安全除法，分母为 0 返回 0 / safe division with zero-denominator handling
最终展示才格式化 / format only for display
```

</details>

中文：Level 4 仅在你明确要求时由 AI 展示独立参考示例；不会代改业务代码。本机 `answers/day04/` 与 `.learning-local/` 都被 Git 忽略，别提前打开。Day 2–7 的本地参考是思路与 Review 核对，不是已完成的可运行应用。

English: Level 4 independent reference examples are shown only on explicit request; AI does not edit core business code. Local answers and reflections are Git ignored. Days 2–7 references are reasoning/review guides, not a completed runnable application.

## 7. 独立变式 / Stretch Challenge

中文：增加一个有明确业务意义的部门比较视图，解释人数不同为什么不能直接平均比率。

English: Add a meaningful department comparison and explain why rates cannot be averaged directly across different population sizes.

中文：变式没有答案；时间不足可暂缓，但 Day 7 的独立修改关必须实际验证。 / English: No stretch solution is supplied. It may be deferred, but Day 7's independent-modification gate requires actual evidence.

## 8. 面试与回忆 / Interview & Recall

**Why should dashboard metrics be pure functions? / 为什么看板指标应写成纯函数？**

中文：关闭代码，先用自己的话说 30–60 秒；可以先中文梳理，再用英文说一次。 / English: Close the code and speak in your own words for 30–60 seconds. Organize your answer in Chinese first if needed, then repeat in English.

<details><summary>自己回答后展开 / Open after answering</summary>

可测试性 / testability；框架无关 / framework independence；加权汇总 / weighted aggregation；分母为零 / zero denominators；展示格式 / display formatting。

中文：要用今天的实现举例，别只背术语。 / English: Support the answer with today's implementation instead of reciting terminology.

</details>

## 9. 提交与反思 / Commit & Reflection

- [ ] 自测完成，向 AI 请求只读 Review，自己修改发现的问题。 / Verify, request read-only review, and fix findings yourself.
- [ ] 填写 `.learning-local/reflections/day-04.md`，记录耗时、错误、提示级别及口头回答。 / Record time, mistakes, hint level, and recall in the local reflection.
- [ ] 查看 diff 和 staged diff；答案、runtime 数据和个人记录都不入 Git。 / Inspect diff and staged diff; exclude answers, runtime data, and personal records.
- [ ] 实际功能通过后由你提交至少一个真实语义 commit；不制造空提交、回填日期或自动 Push。 / Make at least one meaningful learner commit after verification; no empty commits, backdating, or automatic push.

建议 Commit Message / Suggested commit message: `feat: add department dashboard metrics`

```sh
git diff
git status --short
# 自己选择完成的文件再 stage / Stage only the files you actually completed
git diff --cached
```

中文：AI 本次只准备题目和模板，不替你完成上述验收、Commit 或申请。Day 8–14 仍只有路线图。 / English: AI prepared materials and templates, not your acceptance, commits, or application. Days 8–14 remain roadmap only.
