# Day 07 — Report Triage & MVP Review / 报告处理与 MVP 验收

[从这里开始 / Start here](START_HERE.md) · [前一天 / Previous](day06.md)

> **先看本文件，再写下面指定的代码。 / Read this file, then write in the locations below.**
> 不需要逐个寻找补充文档；讲解、任务、提示和验收都在这里。 / Knowledge, tasks, hints, and acceptance are all here.

- **看哪里 / Read:** `exercises/day07.md`（就是本文件 / this file）
- **写哪里 / Write:** `src/lib/domain/report.ts` → `src/lib/server/report-repository.ts` → `src/routes/reports/+page.server.ts` → `+page.svelte`
- **直接打开 / Open:** [起始代码目录与复制规则 / Starter directory and copy rules](starters/day07/README.md)
- **前置条件 / Prerequisite:** 完成并验收 Day 6，保留自己的实现。 / Complete and verify Day 6, preserving your implementation.
- **预计耗时 / Estimate:** 120–180 分钟，可拆两次 / minutes, split into two sessions
- **当前状态 / Status:** 材料已准备，学习者功能待实现和验收。 / Materials ready; learner implementation and acceptance pending.

## 1. 今日目标 / Today’s Goal — See

中文：用第一周已有模式独立组合 Report Triage，随后完整演示 MVP，做代码解释和独立变式三关。今天验收学习能力，不自动注册或提交申请。

English: Assemble Report Triage from the week's existing patterns, then pass three gates: demonstrate the MVP, explain its implementation, and implement an independent variation. No automatic registration or application occurs.

## 2. 预期效果 / Expected Result — See

中文：`/reports` 显示三条虚构报告、状态筛选和全量 Pending 数。Pending→Investigating→Resolved 必须通过服务端写入，刷新保留；空状态及失败反馈明确。完成一条创建活动→状态流转→看板→报告处理的演示路径。

English: `/reports` displays three synthetic reports, filtering, and total pending count. Persist Pending→Investigating→Resolved through server actions, with visible empty and error states. Demonstrate creation, campaign transitions, dashboard metrics, and report triage.

## 3. 知识迁移 / Knowledge Transfer — Map

| 复用知识 / Reused knowledge | Svelte / Kit | React / Vue 对照 / comparison |
| --- | --- | --- |
| 筛选与统计 / Filters and counts | $state + $derived | local state + computation / ref + computed |
| 服务端读取 / Server reads | load + repository | framework loader / server data |
| 变更 / Mutation | named action + POST form | server mutation pattern |
| 规则 / Rules | pure transition predicate | 同样的 TypeScript 领域逻辑 / same TS domain logic |

中文：报告与 Campaign 是不同状态机，报告 Completed 不是合法状态；Campaign Completed 也不自动解决报告。Pending 统计来自全量报告，不随筛选变。resolved 是处理流程结果，不宣称邮件威胁已在真实系统解除。

English: Reports and campaigns are separate state machines: Completed is not a report status, and completing a campaign does not resolve reports. Total pending count is independent of filtering. Resolution models a demo triage outcome, not real email threat remediation.

中文：报告存储用 `.drillwatch-local/reports.json`，独立于 campaigns.json。只有不存在时 seed，坏文件报错。沿用单人本机限制，不新增登录、邮件发送或真实安全数据。

English: Store reports separately in .drillwatch-local/reports.json. Seed only when missing and report corruption. Keep the local single-user limitation; do not add authentication, mail sending, or real security data.

官方文档 / Official docs: [actions](https://svelte.dev/docs/kit/form-actions), [load](https://svelte.dev/docs/kit/load), [state management](https://svelte.dev/docs/kit/state-management).

## 4. 最小实验 / Mini Experiment — Try

中文：关掉前两天实现，凭记忆画出“表单 → action → 规则 → repository → load → UI”的链路，再对照自己的代码找遗漏。先为 Report 的九种状态组合写预期表。

English: Close earlier implementations and draw the form → action → rule → repository → load → UI flow from memory. Compare it with your code. First write expected outcomes for the nine report transition pairs.

中文：实验用于隔离今天的新机制，不作为新的生产页面。预测→运行→解释后，回到下方真实功能。 / English: Isolate today's new mechanism without creating another production page. Predict, run, explain, then return to the real feature.

## 5. 实现任务 / Implementation Tasks — Build

| TODO | 要写的内容 / Your task |
| --- | --- |
| D7-01 | 两个合法 Report 转换，其余组合 false / Implement two legal report transitions; all other pairs false |
| D7-02/03 | 实现独立 reports 存储；服务器读取最新状态后验证和写入 / Implement separate report storage; validate against latest state before saving |
| D7-04/05 | typed load 与 named update action；校验 ID、target，返回成功或失败 / Implement typed load and named update action; validate ID and target |
| D7-06/07 | 以 ID keyed 渲染；状态筛选、全量 Pending 数、空状态、错误、POST 操作 / Render keyed rows, filtering, total pending count, empty/error states, POST controls |
| D7-08（layout） | 启用 Reports 导航 / Activate Reports navigation |
| D7-09（README） | 按实际功能更新项目状态、运行说明、限制及 AI/作者分工 / Update actual project status, running instructions, limitations and authorship |

中文：复制五个新 starter 文件；先完成状态规则，再做 repository 和 action，最后连接 UI。让列表显示关联 Campaign 链接；不复制 Day 6 的函数后忘记替换 union 或文件路径。

English: Copy five new starter files. Start with rules, then repository and action, then UI. Link related campaigns. If reusing Day 6 patterns, verify unions and storage paths instead of blindly copying.

### 当天起始代码 / Today’s starter files

- [读取模板 / Read template: `src/lib/data/reports.ts`](starters/day07/src/lib/data/reports.ts) → `src/lib/data/reports.ts`
- [读取模板 / Read template: `src/lib/domain/report.ts`](starters/day07/src/lib/domain/report.ts) → `src/lib/domain/report.ts`
- [读取模板 / Read template: `src/lib/server/report-repository.ts`](starters/day07/src/lib/server/report-repository.ts) → `src/lib/server/report-repository.ts`
- [读取模板 / Read template: `src/routes/reports/+page.server.ts`](starters/day07/src/routes/reports/+page.server.ts) → `src/routes/reports/+page.server.ts`
- [读取模板 / Read template: `src/routes/reports/+page.svelte`](starters/day07/src/routes/reports/+page.svelte) → `src/routes/reports/+page.svelte`

中文：复制前检查目标是否存在；存在时手工合并，禁止覆盖。模板的空数组、501 和 throw 是明确未实现的占位，到当天完成后必须移除。 / English: Check each destination before copying. Merge manually when it exists. Empty arrays, 501 responses, and throws are unfinished placeholders that must be removed when implementing the day.

## 6. 验收标准 / Acceptance Criteria — Verify

- [ ] 初始 3 条，Pending / Investigating / Resolved 各 1；总 Pending 数为 1。 / Initially 3 reports, one per status, total pending 1.
- [ ] 对 RPT-001 连续处理两步，刷新仍 Resolved，总 Pending 变 0。 / Advance RPT-001 twice; refresh retains Resolved and total pending becomes 0.
- [ ] Pending→Resolved、Resolved→Pending、自转移、未知 target：400 且不写入。 / Reject skipped, reversed, self, or unknown transitions with 400 and no write.
- [ ] 不存在的报告 ID：404；篡改字段也不能越过服务端规则。 / Missing report IDs return 404; crafted fields cannot bypass rules.
- [ ] 空筛选显示 Empty State；错误清楚可见；无空按钮或 501 模板残留。 / Empty filters show an empty state; errors are visible; no placeholder 501 or inert buttons remain.
- [ ] 操作报告不改变 Campaign 状态；两种数据文件互不覆盖。 / Report updates do not alter campaign status or overwrite campaign storage.
- [ ] 演示路径与既有筛选、校验、持久化、导航均可运行。 / The full journey, filters, validation, persistence and navigation work.

### 三关 / Three gates

1. **能运行 / Run:** 从启动到演示上述路径，执行 check/build，记录真实结果。 / Start, demonstrate the journey, run check/build, and record actual results.
2. **能解释 / Explain:** 逐段解释你写的 state、derived、load、action、规则和文件存储限制，承认未做登录/生产部署。 / Explain state, derived, load, actions, rules, and storage limitations, including missing auth/production deployment.
3. **能独立改 / Modify independently:** 关闭参考和 AI 代写，完成下方变式并解释选择。 / Close references and complete the variation without AI-authored code, then explain it.

中文：没通过就记录缺口并继续练；Day 7 是条件节点，不是截止即过关。三关通过也只由本人决定是否注册，本任务不执行申请。

English: Record gaps and continue learning if a gate fails. Day 7 is conditional, not an automatic pass date. Even after passing, registration is a separate user decision; this task submits nothing.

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

中文：状态看似更新但刷新丢失？检查是否只改了本地 state，或写错报告文件。

English: If refresh loses a transition, check for a client-only update or the wrong storage file.

</details>

<details><summary>Level 2 — 原理与文档 / Principle and docs</summary>

中文：UI、action、repository 分别负责展示、请求边界、保存；纯规则复用于服务端。隐藏按钮不能代替验证。

English: UI displays, actions validate request boundaries, and repositories save. Reuse pure rules server-side; hidden controls do not enforce rules.

</details>

<details><summary>Level 3 — 伪代码 / Pseudocode</summary>

```text
POST ID + target → 检查字段 / validate fields
读取最新报告 → 检查合法边 / read latest report and check transition
保存 → 返回结果 → 重跑 load → UI / save → result → rerun load → UI
```

</details>

中文：Level 4 仅在你明确要求时由 AI 展示独立参考示例；不会代改业务代码。本机 `answers/day07/` 与 `.learning-local/` 都被 Git 忽略，别提前打开。Day 2–7 的本地参考是思路与 Review 核对，不是已完成的可运行应用。

English: Level 4 independent reference examples are shown only on explicit request; AI does not edit core business code. Local answers and reflections are Git ignored. Days 2–7 references are reasoning/review guides, not a completed runnable application.

## 7. 独立变式 / Stretch Challenge

中文：独立给 Reports 加 Campaign 筛选，必须与状态筛选 AND；Reset 恢复两者。提交前口述新增了哪些源状态、哪些值是派生值。该题不提供答案。

English: Independently add a campaign filter to Reports, combined with status using AND, and reset both. Explain which values are source and derived before committing. No reference solution is supplied.

中文：变式没有答案；时间不足可暂缓，但 Day 7 的独立修改关必须实际验证。 / English: No stretch solution is supplied. It may be deferred, but Day 7's independent-modification gate requires actual evidence.

## 8. 面试与回忆 / Interview & Recall

**How do you keep UI state and server state consistent? / 如何保持 UI 状态与服务端状态一致？**

中文：关闭代码，先用自己的话说 30–60 秒；可以先中文梳理，再用英文说一次。 / English: Close the code and speak in your own words for 30–60 seconds. Organize your answer in Chinese first if needed, then repeat in English.

<details><summary>自己回答后展开 / Open after answering</summary>

服务端权威 / server authority；验证与持久化 / validation and persistence；load 更新 / load refresh；避免假成功 / avoid false success；限制与权衡 / limitations and trade-offs。

中文：要用今天的实现举例，别只背术语。 / English: Support the answer with today's implementation instead of reciting terminology.

</details>

## 9. 提交与反思 / Commit & Reflection

- [ ] 自测完成，向 AI 请求只读 Review，自己修改发现的问题。 / Verify, request read-only review, and fix findings yourself.
- [ ] 填写 `.learning-local/reflections/day-07.md`，记录耗时、错误、提示级别及口头回答。 / Record time, mistakes, hint level, and recall in the local reflection.
- [ ] 查看 diff 和 staged diff；答案、runtime 数据和个人记录都不入 Git。 / Inspect diff and staged diff; exclude answers, runtime data, and personal records.
- [ ] 实际功能通过后由你提交至少一个真实语义 commit；不制造空提交、回填日期或自动 Push。 / Make at least one meaningful learner commit after verification; no empty commits, backdating, or automatic push.

建议 Commit Message / Suggested commit message: `feat: add report triage and review the week one mvp`

```sh
git diff
git status --short
# 自己选择完成的文件再 stage / Stage only the files you actually completed
git diff --cached
```

中文：AI 本次只准备题目和模板，不替你完成上述验收、Commit 或申请。Day 8–14 仍只有路线图。 / English: AI prepared materials and templates, not your acceptance, commits, or application. Days 8–14 remain roadmap only.
