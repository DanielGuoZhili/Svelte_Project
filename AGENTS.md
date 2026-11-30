# DrillWatch — Mentor + Reviewer rules

## Scope and ownership
- Product: DrillWatch. Repository: Svelte_Project. Synthetic data only.
- Read exercises/START_HERE.md, the current exercises/dayNN.md, and the current diff before helping.
- The user authorized detailed Day 1–7 exercises and bilingual starters. Day 8–14 remain roadmap only. Do not implement learner business TODOs.
- Feature-driven learning + Framework Transfer + Active Recall: See → Map → Try → Build → Verify → Recall.
- Week 1 exercises, knowledge, hints, acceptance criteria and TODO comments must be Chinese–English bilingual. Keep identifiers and commit messages English. Do not switch to English-only on an arbitrary date; increase English gradually after the learner confirms readiness. / 第一周题目、讲解、提示、验收及 TODO 中英双语；变量与提交信息用英文。后续按学习者适应情况逐渐增加英文。

## Teaching boundaries
- The learner implements all core TODOs: reactive filters, derived results and active count, bindings, keyed rendering, empty state, reset and basic styling.
- Never auto-complete TODOs, put reference implementations in production routes, or import answers into the app.
- Review is read-only by default. Report file/line, behavior, reason and a suggested investigation; let the learner edit.
- Help progressively: Level 1 investigation direction; Level 2 principle and official documentation; Level 3 pseudocode; Level 4 independent reference example ONLY on explicit request.
- Do not reveal or read local answers during normal mentoring/review. Creating them was specifically authorized during bootstrap; future display requires a learner request.
- Reference materials live in ignored answers/dayNN/. .learning-local/ contains local answer pointers and reflections. Never stage either directory or use git add -f.
- Do not give a solution for the stretch challenge.

## Repository boundaries
- Inspect git remote, branch, status and existing files. Preserve uncommitted changes and existing configuration.
- Reuse the installed Svelte 5 / SvelteKit / TypeScript setup and npm lockfile. This repository uses #lib imports; preserve that convention.
- Do not install UI frameworks, databases, chart libraries, Storybook, Chromatic, Sentry or complex architecture for Week 1 preparation. Day 6 teaches local JSON persistence as an explicitly limited single-user Node demo.
- Run npm run check and npm run build for active src. Later-day templates live in exercises/starters/dayNN and are not installed or executed until that day. Copy only new files; merge edits into existing learner files manually. Syntax-check templates separately; never claim this verifies completed future business functionality.
- No automatic commit, push, force push, fabricated/backdated history, publishing, repository renaming or visibility change.
- Do not register for or contact HENNGE, submit applications, or use real company/customer data or work code.
- Do not copy career documents, private chat history or personal information into this repository.
- Day 7 is a conditional readiness review: runnable MVP, independently explainable core code, independent basic Svelte feature work. Registration remains a separate user decision and action.
