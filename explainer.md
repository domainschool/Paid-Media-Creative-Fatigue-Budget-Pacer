# Paid Media Creative Fatigue & Budget Pacer — Architecture & Explainer

## Current Maturity Tier
**Tier 1 (MVP 1 — Zero-Config Prototype & Core Logic)**

## Architecture & Folder Structure
```text
src/
├── types/adMedia.ts              # Strict TypeScript interfaces (zero `any`)
├── data/mockAdData.ts            # Deterministic 30-day dataset (12 ad sets, 3 channels)
├── utils/fatigueEngine.ts        # Pure math engine (CTR, Freq, CPA, Trifecta, Pacing, Simulator)
├── hooks/usePaidMediaState.ts    # Client-side state for filters, pause/refresh, and sliders
├── components/
│   ├── ErrorBoundary.tsx         # Neo-Brutalist React Error Boundary
│   ├── HardOffsetButton.tsx      # Tactile zero-radius button with mechanical press physics
│   ├── InkFramedCard.tsx         # High-contrast KPI card
│   ├── StampedStatusPill.tsx     # Monospace semantic status badge
│   ├── ToastBanner.tsx           # Immediate action feedback toast
│   ├── KpiSummaryRow.tsx         # 4 top-fold KPI cards
│   ├── FatigueActionQueue.tsx    # Triage-first table with Pause / Refresh / Inspect
│   ├── AdSetDetailDrawer.tsx     # Slide-over 3-day vs 7-day trifecta & 10-day ledger
│   └── BudgetPacerSimulator.tsx  # Channel pacing bars + interactive reallocation simulator
├── App.tsx                       # Partitioned Neo-Brutalist shell
├── index.css                     # Neo-Brutalist design tokens & custom slider styles
└── main.tsx                      # Entry point wrapped in ErrorBoundary
```

## Domain Formulas (`src/utils/fatigueEngine.ts`)
- **CTR (%)**: `(clicks / impressions) * 100`
- **Frequency**: `impressions / reach` (fixed at `1.0` for `Google Search`, which is intent-driven)
- **CPA (\$)**: `conversions > 0 ? spend / conversions : null` (UI displays `"No Conv."`, never `NaN`/`Infinity`)
- **Fatigue Trifecta (Last 3-Day Avg vs. Prior 7-Day Baseline)**:
  1. Frequency > `3.0` (social channels)
  2. CTR drop > `20%` vs. 7-day baseline
  3. CPA spike > `25%` vs. `targetCpa` (or high spend with 0 conversions)
  - **CRITICAL FATIGUE**: All 3 conditions met (or Google Search zero-conversion bleed + CTR drop)
  - **WARNING**: Any 2 of 3 conditions met
  - **HEALTHY**: Fewer than 2 conditions met
- **Estimated Wasted Spend**: `max(0, last3dSpend - last3dConversions * targetCpa)` on active `CRITICAL FATIGUE` ad sets.

## Running Locally
```bash
pnpm install
pnpm run dev
```
To verify strict TypeScript and production bundling:
```bash
pnpm run typecheck && pnpm run build
```

