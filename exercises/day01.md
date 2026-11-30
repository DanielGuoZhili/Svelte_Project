# Day 01 — Campaign Explorer / 活动筛选列表

[从这里开始 / Start here](START_HERE.md) · [下一天 / Next](day02.md)

> **先看本文件，再写下面指定的代码。 / Read this file, then write in the locations below.**
> 不需要逐个寻找补充文档；讲解、任务、提示和验收都在这里。 / Knowledge, tasks, hints, and acceptance are all here.

- **看哪里 / Read:** `exercises/day01.md`（就是本文件 / this file）
- **写哪里 / Write:** `src/routes/campaigns/+page.svelte`
- **直接打开 / Open:** [写这里 / Write here: src/routes/campaigns/+page.svelte](../src/routes/campaigns/+page.svelte)
- **前置条件 / Prerequisite:** 无；环境已准备。 / None; the environment is ready.
- **预计耗时 / Estimate:** 90–150 分钟 / minutes
- **当前状态 / Status:** 材料已准备，学习者功能待实现和验收。 / Materials ready; learner implementation and acceptance pending.

## 1. 今日目标 / Today’s Goal — See

中文：用 Runes 实现 DrillWatch 的第一个真实切片：名称搜索、状态筛选及重置。你今天只在一个页面文件里写核心逻辑，数据和类型已提供。

English: Build the first real DrillWatch feature with Runes: name search, status filtering, and reset. Write the core logic in one page file; types and data are supplied.

## 2. 预期效果 / Expected Result — See

中文：访问 `/campaigns`，完成后显示五条活动、Search 输入框、Status 选择器、Reset、结果数量及全量 Active 数量。当前 starter 的控件被禁用、表格是 TODO 占位；这些就是你要替换的部分。

English: At `/campaigns`, the finished page shows five campaigns, search, status selection, reset, result count, and total active count. The starter deliberately has disabled controls and a TODO table row; replace them yourself.

## 3. 知识迁移 / Knowledge Transfer — Map

| 用途 / Intent | Svelte 5 | React | Vue 3 |
| --- | --- | --- | --- |
| 源状态 / Source state | `$state`，直接赋值 / direct assignment | `useState` + setter | `ref`，script 中 `.value` / `.value` in script |
| 派生值 / Derived values | `$derived` / `$derived.by` | render 中计算，必要时 `useMemo` / render calculation; optionally useMemo | `computed` |
| 输入绑定 / Input binding | `bind:value` | value + onChange | `v-model` |
| 列表 / List | keyed `#each` | map + key | v-for + :key |
| 条件 / Condition | `#if` | && / ternary | v-if |
| 点击 / Click | `onclick` | onClick | @click |
| 局部样式 / Scoped styles | `<style>` 默认 scoped / scoped by default | CSS Modules 等 / etc. | style scoped |

中文：用户输入是 Source State；筛选结果和统计是 Derived State。不要分别存一份列表，再用 `$effect` 手动同步。React 的简单派生值也通常直接计算，不需要总用 useMemo。Runes 是编译器语法，不需要 import。

English: User inputs are source state; the filtered list and counts are derived state. Do not store extra copies and synchronize them with `$effect`. React also calculates simple derived values directly; useMemo is optional. Runes are compiler syntax, not imports.

独立语法示例 / Independent syntax example:

```svelte
<script lang="ts">
  let meters = $state(2);
  let centimeters = $derived(meters * 100);
</script>
<p>{centimeters} cm</p>
<button onclick={() => meters = meters + 1}>Add one meter</button>
```

中文：仓库使用 `#lib` alias，TypeScript 文件引用使用 `.js` 后缀，实际解析到 `.ts`。沿用已有写法。

English: This repository uses `#lib` imports with `.js` specifiers resolving to TypeScript sources. Follow the existing convention.

官方文档 / Official docs: [$state](https://svelte.dev/docs/svelte/$state), [$derived](https://svelte.dev/docs/svelte/$derived), [bind](https://svelte.dev/docs/svelte/bind), [each](https://svelte.dev/docs/svelte/each), [scoped styles](https://svelte.dev/docs/svelte/scoped-styles).

## 4. 最小实验 / Mini Experiment — Try

中文：在 [Playground](https://svelte.dev/playground) 自己写 `score`（初始 3）、派生值 `tripled`、加一按钮、可修改 score 的输入框及 Reset。先预测连续点击两次的结果，再运行。把 derived 改成普通初始化变量，观察差异并解释；不用 effect 同步。

English: In the Playground, write score (initially 3), derived tripled, an increment button, an input that changes score, and reset. Predict the result after two clicks, then run it. Replace the derived value with a plain initialized variable and explain the difference. Do not synchronize with an effect.

中文：实验用于隔离今天的新机制，不作为新的生产页面。预测→运行→解释后，回到下方真实功能。 / English: Isolate today's new mechanism without creating another production page. Predict, run, explain, then return to the real feature.

## 5. 实现任务 / Implementation Tasks — Build

先只做第一小步 / Do this first:

中文：打开页面顶部 `<script lang="ts">`，找到 TODO 01。只声明搜索和状态两个源变量；保存，运行 check。然后再做 TODO 02。不要一次完成十项。

English: In the page's script, find TODO 01. Declare only the search and status source variables, save, and run check. Then move to TODO 02; do not tackle all ten at once.

| TODO | 要写的内容 / Your task |
| --- | --- |
| 01 | 空搜索与 All 的响应式变量；status 类型包含 CampaignStatus 与 All / Reactive empty search and All; type status as CampaignStatus plus All |
| 02 | 按 name 搜索，trim + case insensitive，两个条件 AND / Derive results by name, trimming whitespace and ignoring case; combine with status using AND |
| 03 | 全量 Active 数量，与筛选无关 / Derive active count from all campaigns, independent of filters |
| 04 | Reset 只恢复源变量 / Reset only source variables |
| 05–06 | bind:value 与 onclick，删除 disabled / Wire bindings and click, remove disabled |
| 07 | 当前数量 / 总数与全量 Active 数 / Show result count, total count, and total active count |
| 08–09 | keyed each 用 ID，if 显示空状态，移除占位 / Render keyed rows using ID, show an if-based empty state, remove placeholders |
| 10 | 自己写 scoped CSS，保留可见 focus 和窄屏可用性 / Write scoped CSS with visible focus and narrow-screen usability |

中文：类型在 `src/lib/domain/campaign.ts`，数据在 `src/lib/data/campaigns.ts`；只读它们，不靠修改数据通过验收。

English: Read the supplied types and fixtures in those two files; do not change fixtures to make acceptance pass.

## 6. 验收标准 / Acceptance Criteria — Verify

| 操作 / Action | 预期 / Expected |
| --- | --- |
| 初次进入 / Initial visit | 空搜索、All、5 条 / Empty search, All, 5 rows |
| password / PASSWORD / `  password  ` | 只有 CMP-002 / Only CMP-002 |
| 只输入空格 / Whitespace only | 5 条 / 5 rows |
| Active | CMP-001、CMP-004，共 2 条 / 2 rows |
| Draft / Completed | 分别 1 / 2 条 / 1 / 2 rows respectively |
| email + Active | 只有 CMP-004 / Only CMP-004 |
| email + Completed / zzz-no-match | 0 条，No campaigns found / 0 rows with empty state |
| 任意过滤 / Any filters | 全量 Active 数始终 2 / Total active count remains 2 |
| Reset | 清空输入、恢复 All 与 5 条 / Restore empty input, All, and 5 rows |

- [ ] 用到所列 Runes、Binding、keyed each、if、onclick；不复制派生状态，无多余 effect。 / Use the listed concepts, without duplicate derived state or unnecessary effects.
- [ ] 键盘可操作、focus 可见；没有 disabled 或 TODO 占位残留。 / Keyboard operation and visible focus work; remove disabled controls and TODO placeholders.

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

中文：输入有变化但列表不动？先检查控件绑定、源状态声明，以及模板实际读取的变量。

English: If typing does not update rows, inspect the binding, source state declaration, and the value used by the template.

</details>

<details><summary>Level 2 — 原理与文档 / Principle and docs</summary>

中文：把筛选理解为纯计算；同时保留 search 和 status 两个输入，用 derived 读取它们。查上方 state、derived、bind 官方文档。

English: Treat filtering as a pure calculation reading both source inputs through derived state. Consult the state, derived, and binding docs above.

</details>

<details><summary>Level 3 — 伪代码 / Pseudocode</summary>

```text
规范化输入 / normalize query
逐条判断名称匹配和状态匹配 / evaluate name match and status match per item
两者都真才保留 / retain only when both are true
重置输入，让派生值自行更新 / reset inputs and let derived values update
```

</details>

中文：Level 4 仅在你明确要求时由 AI 展示独立参考示例；不会代改业务代码。本机 `answers/day01/` 与 `.learning-local/` 都被 Git 忽略，别提前打开。Day 2–7 的本地参考是思路与 Review 核对，不是已完成的可运行应用。

English: Level 4 independent reference examples are shown only on explicit request; AI does not edit core business code. Local answers and reflections are Git ignored. Days 2–7 references are reasoning/review guides, not a completed runnable application.

## 7. 独立变式 / Stretch Challenge

中文：独立加入 Hide completed campaigns Checkbox，与原有条件 AND；明确 Completed + Hide completed 和 Reset 的行为。

English: Independently add a Hide completed campaigns checkbox, combined with existing filters using AND. Define behavior for Completed plus the checkbox and for reset.

中文：变式没有答案；时间不足可暂缓，但 Day 7 的独立修改关必须实际验证。 / English: No stretch solution is supplied. It may be deferred, but Day 7's independent-modification gate requires actual evidence.

## 8. 面试与回忆 / Interview & Recall

**How does Svelte's reactivity differ from React's? / Svelte 的响应式与 React 有何区别？**

中文：关闭代码，先用自己的话说 30–60 秒；可以先中文梳理，再用英文说一次。 / English: Close the code and speak in your own words for 30–60 seconds. Organize your answer in Chinese first if needed, then repeat in English.

<details><summary>自己回答后展开 / Open after answering</summary>

编译器驱动 / compiler-driven updates；细粒度依赖 / fine-grained dependencies；state setter 与 render；纯派生值 / pure derived values；Svelte 仍有 runtime / Svelte still has a runtime；不声称总是更快 / no blanket performance claim。

中文：要用今天的实现举例，别只背术语。 / English: Support the answer with today's implementation instead of reciting terminology.

</details>

## 9. 提交与反思 / Commit & Reflection

- [ ] 自测完成，向 AI 请求只读 Review，自己修改发现的问题。 / Verify, request read-only review, and fix findings yourself.
- [ ] 填写 `.learning-local/reflections/day-01.md`，记录耗时、错误、提示级别及口头回答。 / Record time, mistakes, hint level, and recall in the local reflection.
- [ ] 查看 diff 和 staged diff；答案、runtime 数据和个人记录都不入 Git。 / Inspect diff and staged diff; exclude answers, runtime data, and personal records.
- [ ] 实际功能通过后由你提交至少一个真实语义 commit；不制造空提交、回填日期或自动 Push。 / Make at least one meaningful learner commit after verification; no empty commits, backdating, or automatic push.

建议 Commit Message / Suggested commit message: `feat: implement campaign search and status filtering`

```sh
git diff
git status --short
# 自己选择完成的文件再 stage / Stage only the files you actually completed
git diff --cached
```

中文：AI 本次只准备题目和模板，不替你完成上述验收、Commit 或申请。Day 8–14 仍只有路线图。 / English: AI prepared materials and templates, not your acceptance, commits, or application. Days 8–14 remain roadmap only.
