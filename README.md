# DrillWatch

A security awareness management dashboard learning project built with Svelte 5, SvelteKit and TypeScript. All campaign and report data is synthetic.

## Start here / 从这里开始

**[Open the learning guide / 打开学习入口](exercises/START_HERE.md)**

For Day 1, read [exercises/day01.md](exercises/day01.md) and write in [src/routes/campaigns/+page.svelte](src/routes/campaigns/+page.svelte). One daily exercise contains all knowledge, tasks, progressive hints, acceptance and recall, so there is no need to search across several documents.

第一天只看题目、写指定页面。第一周题目、提示、验收和 TODO 中英双语；习惯后再逐渐减少中文。 / Week 1 exercises, hints, acceptance and TODOs are bilingual; reduce Chinese gradually when the learner feels ready.

## Current status

Week 1 learning materials (Days 1–7) and incremental starter templates are prepared. The active app is still the runnable Day 1 scaffold. Search, filtering, rendering, reset and styling remain learner TODOs. Later-day templates are outside active src and do not implement those features in the running app.

Materials ready does **not** mean exercises passed or an MVP completed. No automated tests, monitoring, database, authentication or production deployment have been implemented. Days 8–14 remain roadmap only.

The existing minimal SvelteKit configuration, npm dependencies and lockfile are reused. The repository stays named `Svelte_Project`; imports use the existing `#lib` convention with `.js` specifiers for TypeScript modules.

## Run locally

```sh
npm ci
npm run dev
npm run check
npm run build
```

Visit the Vite address plus `/campaigns`. Initially it shows disabled filters and a TODO row. Reuse an already-running dev server instead of launching another instance. Production deployment requires choosing a suitable adapter later.

## Learning method

Feature-driven learning + Framework Transfer + Active Recall: See → Map → Try → Build → Verify → Recall. The learner owns business code. AI provides scaffolding, progressive hints and read-only review.

Each day should produce a verified real feature, an explanation, and a meaningful learner commit. AI does not automatically commit, push, backdate history, publish or apply for jobs.

## 14-day roadmap

Days 1–7 build a demonstrable MVP; Days 8–14 add engineering quality. Day 6 and Day 7 may need two sessions each. Progress depends on acceptance, not calendar dates.

| Day | Feature / 功能 | Focus / 知识 | Status / 状态 |
| --- | --- | --- | --- |
| 01 | [Campaign Explorer / 活动筛选列表](exercises/day01.md) | Runes, binding, keyed lists | Bilingual materials ready; implementation pending / 双语材料已备，待实现 |
| 02 | [App Shell & Reusable Components / 布局与复用组件](exercises/day02.md) | Props, callbacks, scoped CSS | Bilingual materials ready; implementation pending / 双语材料已备，待实现 |
| 03 | [SvelteKit Server Data Loading / 服务端数据加载](exercises/day03.md) | Server load, data flow, SSR | Bilingual materials ready; implementation pending / 双语材料已备，待实现 |
| 04 | [Security Dashboard & Metrics / 安全指标看板](exercises/day04.md) | Pure metrics, department filters | Bilingual materials ready; implementation pending / 双语材料已备，待实现 |
| 05 | [Campaign Details & State Transitions / 活动详情与状态流转](exercises/day05.md) | Dynamic routing, state rules | Bilingual materials ready; implementation pending / 双语材料已备，待实现 |
| 06 | [Form Actions & Persistence / 表单处理与持久化](exercises/day06.md) | Validation, POST actions, local JSON | Bilingual materials ready; implementation pending / 双语材料已备，待实现 |
| 07 | [Report Triage & MVP Review / 报告处理与 MVP 验收](exercises/day07.md) | Report workflow, three learning gates | Bilingual materials ready; implementation pending / 双语材料已备，待实现 |
| 08 | Vitest & Business Logic / 业务单元测试 | Unit tests and boundaries | Roadmap only / 仅路线图 |
| 09 | Playwright E2E / 端到端测试 | User journeys and isolation | Roadmap only / 仅路线图 |
| 10 | Storybook & Accessibility / 组件与无障碍 | Component states and accessibility | Roadmap only / 仅路线图 |
| 11 | Chromatic Visual Regression / 视觉回归 | Baselines and review | Roadmap only / 仅路线图 |
| 12 | Sentry & Web Security / 监控与安全 | Monitoring, privacy, security | Roadmap only / 仅路线图 |
| 13 | Independent Feature Challenge / 独立功能挑战 | Independent implementation and debugging | Roadmap only / 仅路线图 |
| 14 | CI, Engineering Review & Interview / CI、工程 Review 与面试 | Quality checks, trade-offs, oral explanation | Roadmap only / 仅路线图 |

Day 7 is a conditional application readiness checkpoint: demonstrate the MVP, independently explain core code, and implement a basic variation without AI writing it. Registration remains a separate user decision. These are project learning gates, not employer requirements. Days 15–28 will be planned from actual progress.

## Layout and reference boundaries

- `exercises/START_HERE.md`: where to read and where to write.
- `exercises/day01.md`–`day07.md`: complete bilingual daily exercises.
- `exercises/starters/day02/`–`day07/`: incremental templates, **not installed into the app**. Copy new files only and manually merge existing files.
- `src/lib/domain/`, `src/lib/data/`: supplied Campaign types and fixtures.
- `src/routes/campaigns/+page.svelte`: active Day 1 starter and eventual feature.
- `answers/dayNN/`: ignored local references. Day 1 has its original reference implementation; Days 2–7 have design/review guides, not completed applications.
- `.learning-local/`: ignored answer entry and learner reflections.
- `.drillwatch-local/`: ignored synthetic runtime data, introduced by the learner in Day 6.

References and reflections are not distributed through Git or public branches. A fresh clone will not contain them. Do not force-add them. Stretch tasks have no solutions.

## Demo limits

No real email sending, credentials, customer information or work code. No UI framework, chart library or database is introduced. Day 6 teaches fixed-path JSON persistence using Node built-ins for a local single-user, single-process demo; it does not claim concurrent-write, serverless or multi-instance support. New campaigns have no fabricated metrics; the dashboard must disclose its sample coverage.

Storybook, Chromatic, Sentry, automated tests and CI remain later roadmap items. Repository visibility, HENNGE registration and applications are untouched.

## Original scaffold documentation

The original CLI documentation is preserved below for provenance. Its optional add-on examples are not instructions for this bootstrap.

---

# sv

Everything you need to build a Svelte project, powered by [`sv`](https://github.com/sveltejs/cli).

## Creating a project

If you're seeing this, you've probably already done this step. Congrats!

```sh
# create a new project
npx sv create my-app
```

To recreate this project with the same configuration:

```sh
# recreate this project
npx sv@1.7.1 create --template minimal --types ts --install npm svelte-demo
```

## Adding features

Add features to your project with `sv add`:

```sh
npx sv add
```

For example, to add Tailwind CSS:

```sh
npx sv add tailwindcss
```

## Developing

Once you've created a project and installed dependencies with `npm install` (or `pnpm install` or `yarn`), start a development server:

```sh
npm run dev

# or start the server and open the app in a new browser tab
npm run dev -- --open
```

## Building

To create a production version of your app:

```sh
npm run build
```

You can preview the production build with `npm run preview`.

> To deploy your app, you may need to install an [adapter](https://svelte.dev/docs/kit/adapters) for your target environment.
