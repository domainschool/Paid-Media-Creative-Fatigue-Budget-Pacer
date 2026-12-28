# Build & Prompt Log — Paid Media Creative Fatigue & Budget Pacer

## Milestone 0: Project Specification (Approved)
- Created `project_specs.md` defining Inputs, Workflows, Tools & Stack, Domain Guardrails, Neo-Brutalist Design System constraints (`design.md`), Data Storage, Deployment Target, and MVP 1 Definition of Done.

## Milestone 1: Tier 1 (MVP 1) — Zero-Config Prototype & Core Logic
- **Scaffold:** Vite + React 19 + Strict TypeScript (`strict: true`, zero `any`) + Tailwind CSS v4 via `pnpm`.
- **Design System:** Strictly implemented `design.md` Neo-Brutalist tokens (`#FFFDF0` canvas, `#FFF4B8` sidebar, `#FFFFFF` cards, `#0A0A0A` 2px–4px borders, `0px` border-radius, hard zero-blur offset shadows, `Space Grotesk` + `JetBrains Mono`).
- **Synthetic Data (`src/data/mockAdData.ts`):** 30-day deterministic dataset across Meta, Google Search, and LinkedIn (12 ad sets) with 3 critical fatigue ad sets, 1 warning ad set, 1 zero-conversion bleed edge case, and over/under-pacing channels.
- **Domain Engine (`src/utils/fatigueEngine.ts`):** Pure functions for CTR, Frequency, divide-by-zero-safe CPA (`null` → `"No Conv."`), Fatigue Trifecta, Estimated Wasted Spend, Channel Pacing, and Budget Reallocation Simulation.
- **UI Workflows:** Triage-first Action Queue with instant Pause/Resume & Mark Creative Refreshed, slide-over Ad Set Diagnostic Drawer, and Budget Pacer & Reallocation Simulator.

