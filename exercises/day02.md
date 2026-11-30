# Day 02 — App Shell & Reusable Components / 应用布局与复用组件

[从这里开始 / Start here](START_HERE.md) · [前一天 / Previous](day01.md) · [下一天 / Next](day03.md)

> **先看本文件，再写下面指定的代码。 / Read this file, then write in the locations below.**
> 不需要逐个寻找补充文档；讲解、任务、提示和验收都在这里。 / Knowledge, tasks, hints, and acceptance are all here.

- **看哪里 / Read:** `exercises/day02.md`（就是本文件 / this file）
- **写哪里 / Write:** `src/lib/components/StatusBadge.svelte` → `CampaignFilters.svelte` → 现有 / existing `src/routes/campaigns/+page.svelte` → `src/routes/+layout.svelte`
- **直接打开 / Open:** [起始代码目录与复制规则 / Starter directory and copy rules](starters/day02/README.md)
- **前置条件 / Prerequisite:** 完成并验收 Day 1，保留自己的实现。 / Complete and verify Day 1, preserving your implementation.
- **预计耗时 / Estimate:** 90–150 分钟 / minutes
- **当前状态 / Status:** 材料已准备，学习者功能待实现和验收。 / Materials ready; learner implementation and acceptance pending.

## 1. 今日目标 / Today’s Goal — See

中文：在 Day 1 能工作的页面上重构组件。父页面拥有筛选状态与 derived 列表；子组件负责显示和通过 callback 通知变化。建立 Overview / Campaigns / Reports 的导航结构。

English: Refactor the working Day 1 page. Keep filter state and derived results in the parent; children display values and notify changes through callbacks. Establish navigation for Overview, Campaigns, and Reports.

## 2. 预期效果 / Expected Result — See

中文：`/campaigns` 的所有 Day 1 行为不变。每行使用 StatusBadge，筛选区域使用 CampaignFilters。导航先只有 Campaigns 可用；Dashboard 和 Reports 标明后续日期，到 Day 4 / 7 才变为有效链接。

English: Preserve every Day 1 interaction. Use StatusBadge per row and CampaignFilters for controls. Keep Campaigns navigation active; label Dashboard and Reports as coming on Days 4 and 7 until those routes exist.

## 3. 知识迁移 / Knowledge Transfer — Map

| 概念 / Concept | Svelte 5 | React | Vue 3 |
| --- | --- | --- | --- |
| 类型化输入 / Typed inputs | `$props()` + interface | typed props | defineProps |
| 通知父组件 / Notify parent | callback prop | callback prop | defineEmits |
| 页面容器 / Page wrapper | layout + children snippet | layout + children | layout + slot |
| 状态归属 / State ownership | 页面持有，向下传值 / parent state, values down | lifted state | props down, events up |

中文：Props 是组件契约，不是子组件可以随意修改的共享变量。今天用显式 callbacks 练单向数据流，不引入 $bindable、Store 或 Context。Scoped CSS 留在负责相应 UI 的组件。

English: Props define a component contract; they are not arbitrary shared mutable state. Use explicit callbacks to practice one-way data flow today. No $bindable, store, or context is needed. Keep styles with the component owning the UI.

独立例子 / Independent example: `type Props = { label: string; onConfirm: () => void }; let { label, onConfirm }: Props = $props();`，在按钮上自己连接 callback / wire the callback yourself.

官方文档 / Official docs: [$props](https://svelte.dev/docs/svelte/$props), [snippets](https://svelte.dev/docs/svelte/snippet), [routing/layout](https://svelte.dev/docs/kit/routing).

## 4. 最小实验 / Mini Experiment — Try

中文：Playground 写一个 ConfirmButton，父级传入 label 和 onConfirm，点击让父级计数加一。子组件不存计数，不修改 props。

English: Write a ConfirmButton in the Playground. The parent supplies label and onConfirm; clicking increments a parent-owned counter. The child neither stores the count nor mutates props.

中文：实验用于隔离今天的新机制，不作为新的生产页面。预测→运行→解释后，回到下方真实功能。 / English: Isolate today's new mechanism without creating another production page. Predict, run, explain, then return to the real feature.

## 5. 实现任务 / Implementation Tasks — Build

中文：先从 starter 复制两个**新文件**到对应 src 路径，已有页面和 layout 只做手工合并，不覆盖。先只完成 D2-01 并在一行使用 badge，验证后再抽筛选组件。

English: Copy the two **new files** from the starter to their src paths. Manually merge edits into the existing page and layout. First complete D2-01 and use one badge; then extract filters.

| TODO | 要写的内容 / Your task |
| --- | --- |
| D2-01/02 | StatusBadge 接受 CampaignStatus，显示文字及样式 / Accept CampaignStatus; render text and scoped styling |
| D2-03 | 定义 search:string、status、onSearchChange(value:string)、onStatusChange(value)、onReset():void 的 props / Define typed value and callback props |
| D2-04 | input/select 的变化通知父级；Reset 调父级 callback / Notify parent of input/select changes; call parent's reset callback |
| D2-05（页面 / page） | 移入 UI，保留源状态与 derived；用组件替换重复 HTML / Move UI into components, retain source and derived state in parent |
| D2-06（layout） | 保留已有 favicon、children 的 `$props` 和 `{@render children()}`；加导航及主内容布局 / Preserve favicon, children props and rendering; add navigation and content layout |

中文：不要把整个 Day 1 页面复制成另一路由；这个页面就是后续项目的一部分。不要复制 starter 覆盖你已完成的文件。

English: Do not duplicate Day 1 into another route; this page remains part of the project. Never replace completed learner files with templates.

### 当天起始代码 / Today’s starter files

- [读取模板 / Read template: `src/lib/components/CampaignFilters.svelte`](starters/day02/src/lib/components/CampaignFilters.svelte) → `src/lib/components/CampaignFilters.svelte`
- [读取模板 / Read template: `src/lib/components/StatusBadge.svelte`](starters/day02/src/lib/components/StatusBadge.svelte) → `src/lib/components/StatusBadge.svelte`

中文：复制前检查目标是否存在；存在时手工合并，禁止覆盖。模板的空数组、501 和 throw 是明确未实现的占位，到当天完成后必须移除。 / English: Check each destination before copying. Merge manually when it exists. Empty arrays, 501 responses, and throws are unfinished placeholders that must be removed when implementing the day.

## 6. 验收标准 / Acceptance Criteria — Verify

- [ ] Day 1 全部用例仍通过，Reset 和组合筛选未退化。 / All Day 1 cases still pass, including reset and combined filters.
- [ ] 搜索值只有一个 owner；子组件不修改 props，输入变化通过 callback 返回。 / Search has one owner; children use callbacks rather than mutating props.
- [ ] 三种状态文字都正确；无仅靠颜色的状态信息。 / All three status labels are correct; status does not rely on color alone.
- [ ] layout 渲染页面和原 favicon；没有重复主导航或嵌套 main landmarks。 / Layout renders page and favicon without duplicate navigation or nested main landmarks.
- [ ] 键盘能到达控件与导航，未实现的目的地没有坏链接。 / Controls and navigation support keyboard use, with no broken future links.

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

中文：输入后父页面不更新？检查 callback 是否被调用，以及父组件是否真的更新了源变量。

English: If the parent does not update, check whether the callback runs and whether the parent changes its source variable.

</details>

<details><summary>Level 2 — 原理与文档 / Principle and docs</summary>

中文：先画父子接口：value 向下、change 通知向上。查 $props 文档。组件内保留一份相同输入通常会导致不同步。

English: Draw the contract: value down, change notification up. Read $props docs. Duplicating the same input inside a child often causes desynchronization.

</details>

<details><summary>Level 3 — 伪代码 / Pseudocode</summary>

```text
父级持有输入与计算 / parent owns inputs and calculations
子级显示传入值 / child displays supplied values
用户输入 → callback(newValue) → 父级赋值 / user input → callback → parent assignment
```

</details>

中文：Level 4 仅在你明确要求时由 AI 展示独立参考示例；不会代改业务代码。本机 `answers/day02/` 与 `.learning-local/` 都被 Git 忽略，别提前打开。Day 2–7 的本地参考是思路与 Review 核对，不是已完成的可运行应用。

English: Level 4 independent reference examples are shown only on explicit request; AI does not edit core business code. Local answers and reflections are Git ignored. Days 2–7 references are reasoning/review guides, not a completed runnable application.

## 7. 独立变式 / Stretch Challenge

中文：再抽一个 ResultSummary 组件，只传数字与文字，不把数组和筛选实现塞进去。

English: Extract ResultSummary with numeric and text props only; do not move filtering into it.

中文：变式没有答案；时间不足可暂缓，但 Day 7 的独立修改关必须实际验证。 / English: No stretch solution is supplied. It may be deferred, but Day 7's independent-modification gate requires actual evidence.

## 8. 面试与回忆 / Interview & Recall

**Where should filter state live, and why? / 筛选状态应该放在哪里，为什么？**

中文：关闭代码，先用自己的话说 30–60 秒；可以先中文梳理，再用英文说一次。 / English: Close the code and speak in your own words for 30–60 seconds. Organize your answer in Chinese first if needed, then repeat in English.

<details><summary>自己回答后展开 / Open after answering</summary>

单一 owner / single owner；props contract；callback；单向数据流 / one-way data flow；按需求抽象 / abstraction driven by use。

中文：要用今天的实现举例，别只背术语。 / English: Support the answer with today's implementation instead of reciting terminology.

</details>

## 9. 提交与反思 / Commit & Reflection

- [ ] 自测完成，向 AI 请求只读 Review，自己修改发现的问题。 / Verify, request read-only review, and fix findings yourself.
- [ ] 填写 `.learning-local/reflections/day-02.md`，记录耗时、错误、提示级别及口头回答。 / Record time, mistakes, hint level, and recall in the local reflection.
- [ ] 查看 diff 和 staged diff；答案、runtime 数据和个人记录都不入 Git。 / Inspect diff and staged diff; exclude answers, runtime data, and personal records.
- [ ] 实际功能通过后由你提交至少一个真实语义 commit；不制造空提交、回填日期或自动 Push。 / Make at least one meaningful learner commit after verification; no empty commits, backdating, or automatic push.

建议 Commit Message / Suggested commit message: `refactor: extract campaign filters and status badge`

```sh
git diff
git status --short
# 自己选择完成的文件再 stage / Stage only the files you actually completed
git diff --cached
```

中文：AI 本次只准备题目和模板，不替你完成上述验收、Commit 或申请。Day 8–14 仍只有路线图。 / English: AI prepared materials and templates, not your acceptance, commits, or application. Days 8–14 remain roadmap only.
