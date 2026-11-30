# Day 03 — SvelteKit Server Data Loading / 服务端数据加载

[从这里开始 / Start here](START_HERE.md) · [前一天 / Previous](day02.md) · [下一天 / Next](day04.md)

> **先看本文件，再写下面指定的代码。 / Read this file, then write in the locations below.**
> 不需要逐个寻找补充文档；讲解、任务、提示和验收都在这里。 / Knowledge, tasks, hints, and acceptance are all here.

- **看哪里 / Read:** `exercises/day03.md`（就是本文件 / this file）
- **写哪里 / Write:** `src/lib/server/campaign-repository.ts` → `src/routes/campaigns/+page.server.ts` → 现有 / existing `src/routes/campaigns/+page.svelte`
- **直接打开 / Open:** [起始代码目录与复制规则 / Starter directory and copy rules](starters/day03/README.md)
- **前置条件 / Prerequisite:** 完成并验收 Day 2，保留自己的实现。 / Complete and verify Day 2, preserving your implementation.
- **预计耗时 / Estimate:** 90–150 分钟 / minutes
- **当前状态 / Status:** 材料已准备，学习者功能待实现和验收。 / Materials ready; learner implementation and acceptance pending.

## 1. 今日目标 / Today’s Goal — See

中文：把 fixtures 的读取移动到 server repository，经 load 传给页面。保留 Day 1–2 筛选 UI 和状态归属，不为了加载数据增加浏览器 fetch 或 effect。

English: Move fixture reads behind a server repository and deliver them through load. Preserve Day 1–2 UI and state ownership without adding a browser fetch or effect merely to load data.

## 2. 预期效果 / Expected Result — See

中文：直接访问或刷新 `/campaigns` 仍显示五条；查看页面源代码能找到活动名。客户端导航进入该页也有数据。页面不再直接 import fixtures，服务端日志出现在终端而非浏览器。

English: Direct visits and refreshes still show five campaigns; page source contains campaign names. Client navigation also loads data. The page no longer imports fixtures directly, and server logging appears in the terminal.

## 3. 知识迁移 / Knowledge Transfer — Map

| 概念 / Concept | SvelteKit | React 生态 / ecosystem | Vue 生态 / ecosystem |
| --- | --- | --- | --- |
| 页面数据 / Page data | `+page.server.ts` load → data prop | Next.js server data patterns | Nuxt server data patterns |
| 组件接收数据 / Receive data | `$props()` 中读取 PageProps / read PageProps | props | props / async data |
| 服务端边界 / Server boundary | lib/server，不导入客户端 / keep out of client imports | server-only modules | server routes / modules |

中文：普通 React/Vue 组件本身不等于 full-stack loader；上表是框架职责类比。Server load 只在服务器运行，但它返回的数据会传给浏览器，不得返回 secrets、函数或数据库连接。Universal load 可以在不同运行阶段执行，不等于 server-only。

English: Plain React/Vue components are not full-stack loaders; the table compares framework responsibilities. Server load runs on the server, but returned values reach the browser. Do not return secrets, functions, or database connections. Universal load is not server-only.

中文：从 data 派生时持续读取 data.campaigns；不要初始化一次后保留不更新的副本。今天用 async repository 契约，为 Day 6 的文件读取保留空间。

English: Derivations should keep reading data.campaigns instead of freezing an initial copy. Use an async repository contract so Day 6 can introduce file reads.

官方文档 / Official docs: [load](https://svelte.dev/docs/kit/load), [server-only modules](https://svelte.dev/docs/kit/server-only-modules).

## 4. 最小实验 / Mini Experiment — Try

中文：临时让 load 返回一个不敏感的 marker 字符串，并在 load 中打印一条消息；分别刷新和客户端导航，观察消息在哪里出现。删除实验 marker，不添加 endpoint。

English: Temporarily return a non-sensitive marker string from load and log a message there. Compare refresh and client navigation, observing where the log appears. Remove the marker afterward; do not add an endpoint.

中文：实验用于隔离今天的新机制，不作为新的生产页面。预测→运行→解释后，回到下方真实功能。 / English: Isolate today's new mechanism without creating another production page. Predict, run, explain, then return to the real feature.

## 5. 实现任务 / Implementation Tasks — Build

| TODO | 要写的内容 / Your task |
| --- | --- |
| D3-01 | listCampaigns 返回 fixture 独立副本，禁止修改共享 fixture / Return independent fixture copies from listCampaigns; do not mutate shared fixtures |
| D3-02 | typed PageServerLoad 调用 repository 并返回 `{ campaigns }` / Call repository from typed PageServerLoad and return campaigns |
| D3-03（页面 / page） | 使用 PageProps + $props 接收 data；移除直接 fixture import / Receive data through PageProps and $props; remove the fixture import |
| D3-04（页面 / page） | 把列表、总数与 Active 派生的数据源改成 data.campaigns / Derive list, total count and active count from data.campaigns |

中文：从当天 starter 复制两个新文件，再手工修改已完成的页面。先验证 load 返回的数据，再调整 UI；不要把服务端 repository import 到 .svelte 文件。空列表是模板占位，不是最终功能。

English: Copy the two new starter files, then edit your completed page manually. Verify returned data before adapting the UI. Do not import the server repository into a .svelte file. The empty starter array is a placeholder.

### 当天起始代码 / Today’s starter files

- [读取模板 / Read template: `src/lib/server/campaign-repository.ts`](starters/day03/src/lib/server/campaign-repository.ts) → `src/lib/server/campaign-repository.ts`
- [读取模板 / Read template: `src/routes/campaigns/+page.server.ts`](starters/day03/src/routes/campaigns/+page.server.ts) → `src/routes/campaigns/+page.server.ts`

中文：复制前检查目标是否存在；存在时手工合并，禁止覆盖。模板的空数组、501 和 throw 是明确未实现的占位，到当天完成后必须移除。 / English: Check each destination before copying. Merge manually when it exists. Empty arrays, 501 responses, and throws are unfinished placeholders that must be removed when implementing the day.

## 6. 验收标准 / Acceptance Criteria — Verify

- [ ] 直接访问、刷新、从首页导航进入，均显示 5 条，所有 Day 1 筛选仍通过。 / Direct visit, refresh, and home navigation show 5 rows; all Day 1 filters still pass.
- [ ] 浏览器查看源代码可找到 November Awareness；不是只在客户端挂载后出现。 / Page source contains November Awareness before client mounting.
- [ ] 页面组件不直接 import fixtures 或 server repository；数据经 load → data。 / The page imports neither fixtures nor the server repository; data flows through load.
- [ ] 临时返回空数组会触发既有 Empty State；结束后恢复 5 条。 / Temporarily returning an empty array triggers the existing empty state; restore 5 rows afterward.
- [ ] fixture 未被修改，返回数据可序列化；终端和浏览器日志位置能解释。 / Fixtures remain unchanged, returned data is serializable, and log locations are explainable.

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

中文：页面拿不到 campaigns？依次检查 load 返回键、PageProps 接收方式和模板使用的数据源。

English: Check the load return key, PageProps reception, and the source read by the template.

</details>

<details><summary>Level 2 — 原理与文档 / Principle and docs</summary>

中文：load 的 return 对象成为 data。server-only 是代码执行边界，不是返回值的保密承诺。查 load 的 server/universal 章节。

English: The object returned by load becomes data. Server-only execution does not make returned values confidential. Read the server/universal load sections.

</details>

<details><summary>Level 3 — 伪代码 / Pseudocode</summary>

```text
服务端 repository → await load → { campaigns }
页面接收 data → derived 读取 data.campaigns → 现有 UI
server repository → await load → data → derived → existing UI
```

</details>

中文：Level 4 仅在你明确要求时由 AI 展示独立参考示例；不会代改业务代码。本机 `answers/day03/` 与 `.learning-local/` 都被 Git 忽略，别提前打开。Day 2–7 的本地参考是思路与 Review 核对，不是已完成的可运行应用。

English: Level 4 independent reference examples are shown only on explicit request; AI does not edit core business code. Local answers and reflections are Git ignored. Days 2–7 references are reasoning/review guides, not a completed runnable application.

## 7. 独立变式 / Stretch Challenge

中文：为页面加可见的服务器数据来源说明，不泄露本地路径；解释为什么它不是浏览器时钟时间。

English: Display a non-sensitive server-data provenance label without exposing local paths; explain why it is not a browser clock value.

中文：变式没有答案；时间不足可暂缓，但 Day 7 的独立修改关必须实际验证。 / English: No stretch solution is supplied. It may be deferred, but Day 7's independent-modification gate requires actual evidence.

## 8. 面试与回忆 / Interview & Recall

**What is the difference between server load and universal load? / server load 和 universal load 有何区别？**

中文：关闭代码，先用自己的话说 30–60 秒；可以先中文梳理，再用英文说一次。 / English: Close the code and speak in your own words for 30–60 seconds. Organize your answer in Chinese first if needed, then repeat in English.

<details><summary>自己回答后展开 / Open after answering</summary>

运行位置 / execution location；序列化 / serialization；secrets boundary；SSR；data prop；无多余 fetch / no redundant fetch。

中文：要用今天的实现举例，别只背术语。 / English: Support the answer with today's implementation instead of reciting terminology.

</details>

## 9. 提交与反思 / Commit & Reflection

- [ ] 自测完成，向 AI 请求只读 Review，自己修改发现的问题。 / Verify, request read-only review, and fix findings yourself.
- [ ] 填写 `.learning-local/reflections/day-03.md`，记录耗时、错误、提示级别及口头回答。 / Record time, mistakes, hint level, and recall in the local reflection.
- [ ] 查看 diff 和 staged diff；答案、runtime 数据和个人记录都不入 Git。 / Inspect diff and staged diff; exclude answers, runtime data, and personal records.
- [ ] 实际功能通过后由你提交至少一个真实语义 commit；不制造空提交、回填日期或自动 Push。 / Make at least one meaningful learner commit after verification; no empty commits, backdating, or automatic push.

建议 Commit Message / Suggested commit message: `feat: load campaign data through a server repository`

```sh
git diff
git status --short
# 自己选择完成的文件再 stage / Stage only the files you actually completed
git diff --cached
```

中文：AI 本次只准备题目和模板，不替你完成上述验收、Commit 或申请。Day 8–14 仍只有路线图。 / English: AI prepared materials and templates, not your acceptance, commits, or application. Days 8–14 remain roadmap only.
