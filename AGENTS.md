# AGENTS.md

> **Stack Notice:** Vite + React + TypeScript + Material UI + Redux Toolkit + Firebase Auth. No custom backend; keep the 3 routes (`/login`, `/workspace`, `/admin`).

## Token & Tool Economy (CRITICAL)

- **Never** read entire files over 150 lines. Use `grep` first, then `read` with `offset` and `limit`.
- **On-Demand Skills:** Load skill files only when a task explicitly matches their domain. Do not preload, scan, or read unrelated skills.
- **Never** read lockfiles (`package-lock.json`, `pnpm-lock.yaml`, `yarn.lock`), `node_modules/`, `dist/`, `build/`, or generated/binary files.
- No speculative exploration. If the user names a file, edit only that file and its direct imports.
- Batch independent edits and tool calls. Think once, execute cleanly.
- Keep shell outputs quiet: prefer `git diff --stat` and targeted file checks over full logs.

## Structure & Architecture

- **FSD 2.1 Layers:** `app`, `pages`, `features`, `entities`, `shared` (no `widgets` layer). Respect layer boundaries and use direct imports (no barrel `index.ts`).
- **Before Arch Changes:** Read `DESIGN.md`.
- **TypeScript:** Strict static typing. Avoid `any` and forced `as` assertions—use interfaces, generics, or narrowing.
- **Data & UI Rules:** Hydrate shipments from DummyJSON only when the Redux store is empty; keep all mutations in Redux Toolkit (synced to `localStorage`); use idiomatic MUI components and theme tokens.
- **MUI Primitives First:** Use `@mui/material` and `@mui/icons-material` primitives directly; do not create custom or hand-rolled replacements for buttons, inputs, selects, modals, tables, or layout boxes unless strictly required.

## Scope & Style

- **Response Style:** Concise and direct (max 3 sentences of prose). Prioritize diffs, trade-offs, and next steps—no filler or restating the prompt.
- **Scope:** Change only what the task requires. No unrelated refactors, unused helpers, or unrequested dependencies.
- **Ambiguity:** Ask only when genuinely blocked before acting.
- **Errors:** Fix root causes. Never swallow errors or leave placeholder `TODO`s.
- **Planning:** When asked for a plan, override the 3-sentence limit and output an execution-ready blueprint (exact file paths, line ranges, interfaces/signatures, and numbered edit steps) with zero filler.

## Workflow & Verification

1. Locate exact lines (`grep` / targeted `read`).
2. Make minimal edits.
3. Run targeted checks first; run full verification only when the task is complete:

```bash
npm run typecheck
npm run lint
npm run build
```
