# 从这里开始 / Start Here

**第一天只开两个文件：本题目和代码。 / On Day 1, open just the exercise and its code.**

1. **看题 / Read:** [Day 01](day01.md)。中英双语，按 1–9 节往下读。 / Bilingual; read sections 1–9 in order.
2. **写代码 / Write:** [src/routes/campaigns/+page.svelte](../src/routes/campaigns/+page.svelte)。从 TODO 01 开始，先只完成一小步。 / Start at TODO 01 and complete one small step.
3. **看效果 / View:** dev server 打印的地址加 `/campaigns`。保存文件后自动更新。 / Visit the dev server address plus /campaigns; saving updates the page.

中文：现在的页面是半成品，控件和列表故意留 TODO。答案不是你要编辑的位置。 / English: The running page is deliberately unfinished. Controls and rows remain TODOs. Answers are not where you should code.

## 第一周 / Week 1

| Day | 看哪里 / Read | 写什么 / Build |
| --- | --- | --- |
| 01 | [Day 01 — Campaign Explorer / 活动筛选列表](day01.md) | Runes, binding, keyed lists |
| 02 | [Day 02 — App Shell & Reusable Components / 布局与复用组件](day02.md) | Props, callbacks, scoped CSS |
| 03 | [Day 03 — SvelteKit Server Data Loading / 服务端数据加载](day03.md) | Server load, data flow, SSR |
| 04 | [Day 04 — Security Dashboard & Metrics / 安全指标看板](day04.md) | Pure metrics, department filters |
| 05 | [Day 05 — Campaign Details & State Transitions / 活动详情与状态流转](day05.md) | Dynamic routing, state rules |
| 06 | [Day 06 — Form Actions & Persistence / 表单处理与持久化](day06.md) | Validation, POST actions, local JSON |
| 07 | [Day 07 — Report Triage & MVP Review / 报告处理与 MVP 验收](day07.md) | Report workflow, three learning gates |

中文：每天的题目、知识、Try、任务、提示、验收、面试和反思都在同一个 dayNN.md。不要同时打开七天做；先验收前一天。 / English: Each dayNN.md contains the goal, knowledge, experiment, tasks, hints, acceptance, interview and reflection. Work through one day at a time after verifying the previous day.

## 第二天起，怎么开始写 / Starting from Day 2

1. 打开当天 dayNN.md，先看顶部的“写哪里”。 / Open the day file and read its Write locations.
2. 打开 `exercises/starters/dayNN/README.md`，按映射把**新文件**放进 src。 / Follow the starter map to copy **new files** into src.
3. 如果目标已存在，只手工合并，不覆盖、不删除前一天代码。 / If a destination exists, merge manually; do not overwrite earlier work.
4. 按当天任务修改自己已有的页面，再做验收。 / Adapt your existing pages according to the tasks, then verify.

中文：模板放在 exercises 外围是为了不提前改变你的应用。它们不是完成后的业务功能；模板里的空数组、501、throw 和 disabled 都要由你在对应日期完成。 / English: Keeping templates outside active src prevents premature changes to your app. Templates are unfinished; implement empty-array, 501, throw and disabled placeholders on the relevant day.

## 启动与验证 / Run and verify

```sh
npm run dev
npm run check
npm run build
```

中文：如果 dev 已经在运行，就复用实际地址，不再启动第二个实例。第一次全新 clone 用 npm ci 安装锁定依赖。 / English: Reuse the printed address if dev already runs. Use npm ci for a fresh clone.

## 双语与帮助规则 / Language and help

中文：第一周所有题目、提示、验收与 TODO 都保留中英对照。代码变量、API 和 Commit Message 用英文。你觉得适应后，我们再逐渐减少中文，不自动跳成全英文。 / English: Week 1 exercises, hints, acceptance and TODOs are bilingual. Identifiers, APIs and commit messages stay English. We will gradually reduce Chinese when you feel ready, not on an automatic date.

可以直接对 Mentor 说 / You can ask your mentor:

> 我在 Day 2 的 D2-03 卡住了，先给 Level 1，不要代写。 / I'm stuck on D2-03. Give me Level 1 guidance without writing the solution.

中文：Level 1 定位 → Level 2 原理与官方文档 → Level 3 伪代码 → 明确要求后才给 Level 4 独立示例。Review 默认只读。 / English: Investigation → principle/docs → pseudocode → independent examples only on explicit request. Reviews are read-only by default.

## 本地记录与答案 / Local records and references

中文：`.learning-local/reflections/day-01.md` 到 day-07.md 是你填写的学习记录。`answers/day01/` 是已有 Day 1 本地实现参考；Day 2–7 的 answers/dayNN/ 是设计思路与 Review 核对，不是完整代写代码。这两类目录都忽略，不进 Git。变式不提供答案。 / English: Fill the ignored local reflections for each day. Day 1 has its existing local reference implementation; Days 2–7 have design/review guides, not completed code. Neither directory belongs in Git. Stretch tasks have no answers.

中文：Day 6 才开始本地 JSON 持久化，runtime 在 ignored 的 `.drillwatch-local/`，仅支持单人单进程本机演示。Day 7 过“可运行、可解释、可独立改”三关后，再由本人决定是否注册；AI 不自动提交申请。Day 8–14 暂不出详细题。

English: Day 6 introduces ignored local JSON runtime data for a single-user, single-process demo. Day 7 requires running, explaining and independently modifying the MVP before a separate user registration decision. AI submits nothing. Days 8–14 remain roadmap only.
