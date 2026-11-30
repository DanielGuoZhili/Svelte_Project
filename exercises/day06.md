# Day 06 — Form Actions & Persistence / 表单处理与持久化

[从这里开始 / Start here](START_HERE.md) · [前一天 / Previous](day05.md) · [下一天 / Next](day07.md)

> **先看本文件，再写下面指定的代码。 / Read this file, then write in the locations below.**
> 不需要逐个寻找补充文档；讲解、任务、提示和验收都在这里。 / Knowledge, tasks, hints, and acceptance are all here.

- **看哪里 / Read:** `exercises/day06.md`（就是本文件 / this file）
- **写哪里 / Write:** 现有 / existing `src/lib/server/campaign-repository.ts` → `src/routes/campaigns/new/+page.server.ts` → `+page.svelte` → 现有详情 / existing detail route
- **直接打开 / Open:** [起始代码目录与复制规则 / Starter directory and copy rules](starters/day06/README.md)
- **前置条件 / Prerequisite:** 完成并验收 Day 5，保留自己的实现。 / Complete and verify Day 5, preserving your implementation.
- **预计耗时 / Estimate:** 120–180 分钟，可拆两次 / minutes, split into two sessions
- **当前状态 / Status:** 材料已准备，学习者功能待实现和验收。 / Materials ready; learner implementation and acceptance pending.

## 1. 今日目标 / Today’s Goal — See

中文：把创建活动和状态转换搬到服务端，添加校验与本地 JSON 持久化。今天最重，建议拆两次：先验证和保存创建，再把 Day 5 预览升级成 server action。

English: Move campaign creation and transitions to the server with validation and local JSON persistence. Split this heavier day into two sessions: validated creation first, then upgrade Day 5 preview into a server action.

## 2. 预期效果 / Expected Result — See

中文：`/campaigns/new` 可创建 Draft 活动；错误在表单附近显示，合法创建后 303 跳转新详情；刷新和重启本地 server 后仍存在。非法状态请求不会写入。Day 5 的 Local preview 文案移除，改成真实保存反馈。

English: Create Draft campaigns at `/campaigns/new`. Show validation errors near fields and redirect to the new detail with 303 after saving. Data survives refresh and local server restart. Illegal transitions never write. Replace the preview label with real save feedback.

## 3. 知识迁移 / Knowledge Transfer — Map

| 概念 / Concept | SvelteKit | React / Vue 生态 / ecosystems |
| --- | --- | --- |
| 服务端写入 / Server mutation | +page.server.ts actions | server actions / API mutation |
| 原生表单 / Native form | method=POST | HTML form + server handler |
| 字段失败 / Field failure | fail(400, safe values/errors) | validation response + field state |
| 成功跳转 / Success redirect | redirect(303, ...) | framework redirect after POST |

中文：FormDataEntryValue 可能是 string 或 File；先验证类型再 trim 和转换。HTML required/min 等是 UX，不能替代服务端验证。不要把重定向包进会吞掉它的 catch；先处理预期写入失败，再重定向。原生表单应在 JS 禁用时仍工作，use:enhance 本周不是必须。

English: FormData values may be strings or Files; check types before trimming or converting. HTML validation improves UX but does not replace server checks. Do not swallow a redirect inside a broad catch. Native forms must work without JavaScript; use:enhance is optional this week.

中文：存储用 Node 内置 fs，固定路径 `.drillwatch-local/campaigns.json`，目录已忽略。只有文件不存在才从 fixture 初始化；损坏文件要报错，不能悄悄覆盖。文件路径不得来自用户输入。这个是单人、单进程、本机练习；不声称支持并发写、多实例或 serverless。Day 8–14 之前先不引入数据库。

English: Use Node's built-in fs with the fixed ignored path .drillwatch-local/campaigns.json. Seed only when the file is missing; report corruption rather than overwriting it. Never derive the path from user input. This is a local single-user, single-process exercise, without a claim of concurrent-write, multi-instance, or serverless support. Do not install a database now.

官方文档 / Official docs: [form actions](https://svelte.dev/docs/kit/form-actions), [server-only modules](https://svelte.dev/docs/kit/server-only-modules), [Node fs](https://nodejs.org/api/fs.html).

## 4. 最小实验 / Mini Experiment — Try

中文：先在服务器 action 只检查一个临时 text 字段，验证 string / 缺失 / 全空白三种输入并返回失败，不写文件。随后删除该临时实验，迁移到正式字段。

English: First validate a temporary text field in an action for a string, missing value, and whitespace-only value, returning failures without file writes. Remove the temporary experiment before implementing real fields.

中文：实验用于隔离今天的新机制，不作为新的生产页面。预测→运行→解释后，回到下方真实功能。 / English: Isolate today's new mechanism without creating another production page. Predict, run, explain, then return to the real feature.

## 5. 实现任务 / Implementation Tasks — Build

| TODO | 要写的内容 / Your task |
| --- | --- |
| D6-01/02 | 按 persistence-contract 修改已有 repository，实现读、创建及转换；不覆盖 Day 3 成果 / Adapt the existing repository to the contract; implement read, create, transition without replacing earlier work |
| D6-03 | name trim 后 3–80 字符；department 为 4 个固定选项；participants 为 1–10000 整数 / Validate trimmed name length 3–80, a known department, and integer participants 1–10000 |
| D6-04 | ID 由服务端生成且唯一，status 固定 Draft；写成功后 303 到新详情 / Generate a unique ID server-side, fix status to Draft, save, then redirect 303 to details |
| D6-05/06 | 表单显示安全回显和字段错误；保留输入；不接收客户端指定 ID/status / Show safe submitted values and field errors; preserve input; ignore client-supplied ID/status |
| D6-07（详情 / detail） | 添加 named transition action；校验目标 union 和最新已保存状态；非法 400，未知 ID 404 / Add a named transition action; validate target and latest persisted status; invalid 400, missing ID 404 |
| D6-08（详情 UI / detail UI） | 用 POST 表单替代本地预览；成功后显示最新数据，失败有可见反馈 / Replace preview with POST forms; show updated data and visible failure feedback |
| D6-09（列表 / list） | 添加 Create 链接；新记录自动进入既有筛选 / Add a Create link; include new records in existing filters |

中文：先复制当天三个新文件。`persistence-contract.ts` 是接口说明，不是另起一套数据层。详情的 action 与 UI 在你原文件上手工改；保持 Day 5 的纯规则。禁止把默认 action 与 named actions 混在同一路由。

English: Copy today's three new files. The contract describes the interface, not a second data layer. Edit the existing detail action/UI and retain the Day 5 pure rule. Do not mix default and named actions in one route.

中文：新 Campaign 尚无事件，Dashboard 不给它伪造 MetricSample；指标暂时只汇总已存在样本，并在 Dashboard 标明样本覆盖限制。

English: New campaigns have no events. Do not fabricate metric samples for them; dashboard metrics cover existing samples and must disclose that limitation.

### 当天起始代码 / Today’s starter files

- [读取模板 / Read template: `src/lib/server/persistence-contract.ts`](starters/day06/src/lib/server/persistence-contract.ts) → `src/lib/server/persistence-contract.ts`
- [读取模板 / Read template: `src/routes/campaigns/new/+page.server.ts`](starters/day06/src/routes/campaigns/new/+page.server.ts) → `src/routes/campaigns/new/+page.server.ts`
- [读取模板 / Read template: `src/routes/campaigns/new/+page.svelte`](starters/day06/src/routes/campaigns/new/+page.svelte) → `src/routes/campaigns/new/+page.svelte`

中文：复制前检查目标是否存在；存在时手工合并，禁止覆盖。模板的空数组、501 和 throw 是明确未实现的占位，到当天完成后必须移除。 / English: Check each destination before copying. Merge manually when it exists. Empty arrays, 501 responses, and throws are unfinished placeholders that must be removed when implementing the day.

## 6. 验收标准 / Acceptance Criteria — Verify

- [ ] 合法 `Quarterly Drill`、Engineering、10：新增唯一 ID 的 Draft，303 后能查看全部字段。 / Valid input creates a unique Draft and redirects to its detail.
- [ ] 空白/过短/81 字符 name、未知部门、人数 0/-1/1.5/10001/空值/非数字：400 且不新增。 / Invalid names, departments, and counts return 400 without creation.
- [ ] 直接构造 POST 绕过浏览器校验仍被拒绝；客户端 status=Completed 不改变初始 Draft。 / Crafted POSTs cannot bypass validation or force initial Completed.
- [ ] 字段错误后保留安全输入；存储失败不假装成功。 / Preserve safe input on field errors; never report success after write failure.
- [ ] 刷新、重启 server 后新记录仍在，list/detail 使用同一 repository。 / Data survives refresh and server restart; list and detail use one repository.
- [ ] Draft→Active→Completed 持久保存；逆向、自转移、跳步 400；未知 ID 404。 / Persist legal transitions; reject reverse, self, or skipped transitions with 400; unknown IDs return 404.
- [ ] 禁用 JS 后原生创建表单仍工作。 / Native creation works with JavaScript disabled.
- [ ] `.drillwatch-local/` 被 Git 忽略；文件损坏不会被静默覆盖。 / Runtime data is ignored and corruption is not silently overwritten.

中文：从今天起数量不是永远 5，Active 也不是永远 2；重新计算预期值，区分“原始五条 fixture 验收”和“新增数据之后的验收”，不要硬编码旧数字。无需删除数据来假装通过。

English: Counts are no longer permanently 5 and 2 after creation or transitions. Recalculate expectations, separating the original fixture baseline from post-mutation checks. Do not hardcode old counts or delete data to manufacture a pass.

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

中文：点击没有写入？先检查 form method、action 路由、字段 name、服务端返回和保存路径，不先改 UI 样式。

English: Inspect method, action routing, field names, server response, and the fixed save path before editing UI styling.

</details>

<details><summary>Level 2 — 原理与文档 / Principle and docs</summary>

中文：保存属于服务端边界，校验先于写入；error/fail/redirect 的职责不同。catch 只覆盖可恢复写入错误，别吞 redirect。

English: Validate before server-side writes. error, fail, and redirect have different roles; do not swallow a redirect with a broad catch.

</details>

<details><summary>Level 3 — 伪代码 / Pseudocode</summary>

```text
读取 FormData → 类型与业务校验 / read FormData → type and business validation
失败 → fail 与安全回显 / failure → fail with safe values
成功 → read latest file → apply allowed mutation → await save
写成功后 redirect / redirect after save
```

</details>

中文：Level 4 仅在你明确要求时由 AI 展示独立参考示例；不会代改业务代码。本机 `answers/day06/` 与 `.learning-local/` 都被 Git 忽略，别提前打开。Day 2–7 的本地参考是思路与 Review 核对，不是已完成的可运行应用。

English: Level 4 independent reference examples are shown only on explicit request; AI does not edit core business code. Local answers and reflections are Git ignored. Days 2–7 references are reasoning/review guides, not a completed runnable application.

## 7. 独立变式 / Stretch Challenge

中文：加入“重复名称提醒但允许不同 ID”的体验，先明确大小写及空格规范化规则，不引入数据库。

English: Add a duplicate-name warning while allowing distinct IDs. Define normalization rules first; do not add a database.

中文：变式没有答案；时间不足可暂缓，但 Day 7 的独立修改关必须实际验证。 / English: No stretch solution is supplied. It may be deferred, but Day 7's independent-modification gate requires actual evidence.

## 8. 面试与回忆 / Interview & Recall

**Why must form validation run on the server? / 为什么必须做服务端表单校验？**

中文：关闭代码，先用自己的话说 30–60 秒；可以先中文梳理，再用英文说一次。 / English: Close the code and speak in your own words for 30–60 seconds. Organize your answer in Chinese first if needed, then repeat in English.

<details><summary>自己回答后展开 / Open after answering</summary>

不可信输入 / untrusted input；FormData types；fail vs redirect；POST/redirect/GET；持久化边界 / persistence boundary；demo limitations。

中文：要用今天的实现举例，别只背术语。 / English: Support the answer with today's implementation instead of reciting terminology.

</details>

## 9. 提交与反思 / Commit & Reflection

- [ ] 自测完成，向 AI 请求只读 Review，自己修改发现的问题。 / Verify, request read-only review, and fix findings yourself.
- [ ] 填写 `.learning-local/reflections/day-06.md`，记录耗时、错误、提示级别及口头回答。 / Record time, mistakes, hint level, and recall in the local reflection.
- [ ] 查看 diff 和 staged diff；答案、runtime 数据和个人记录都不入 Git。 / Inspect diff and staged diff; exclude answers, runtime data, and personal records.
- [ ] 实际功能通过后由你提交至少一个真实语义 commit；不制造空提交、回填日期或自动 Push。 / Make at least one meaningful learner commit after verification; no empty commits, backdating, or automatic push.

建议 Commit Message / Suggested commit message: `feat: persist validated campaign creation and transitions`

```sh
git diff
git status --short
# 自己选择完成的文件再 stage / Stage only the files you actually completed
git diff --cached
```

中文：AI 本次只准备题目和模板，不替你完成上述验收、Commit 或申请。Day 8–14 仍只有路线图。 / English: AI prepared materials and templates, not your acceptance, commits, or application. Days 8–14 remain roadmap only.
