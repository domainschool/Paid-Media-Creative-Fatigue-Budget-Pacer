# Project Specifications: Paid Media Creative Fatigue & Budget Pacer

## 1. Overview
**Paid Media Creative Fatigue & Budget Pacer** is a Micro-SaaS decision-and-action platform for performance marketers and growth teams. It detects creative saturation (Frequency spikes, CTR decay, CPA inflation) across **Meta**, **Google Search**, and **LinkedIn**, highlights estimated wasted spend, and provides an interactive **Budget Pacer & Reallocation Simulator** to shift freed or under-performing budget into high-efficiency channels.

---

## 2. Inputs
- **Tier 1 (MVP 1 — Local Prototype):**
  - **Synthetic Multi-Channel Dataset (`src/data/mockAdData.ts`):** 30 days of daily ad-set performance records across 3 channels (`Meta`, `Google Search`, `LinkedIn`) and 12 ad sets (4 per channel), including: `date`, `channel`, `campaignName`, `adSetName`, `monthlyBudgetTarget`, `spend`, `impressions`, `reach`, `clicks`, `conversions`, `targetCpa`, and `status` (`"Active" | "Paused"`).
  - Engineered scenarios: 3 ad sets exhibiting realistic creative fatigue over the last 10 days (Frequency climbing 1.5 → 4.8+, CTR dropping >30%, CPA spiking >40% above `targetCpa`), 1 high-spend zero-conversion edge case, and 2 ad sets over-pacing or under-pacing their monthly budget.
  - **User Controls:** Channel filter pills (`All`, `Meta`, `Google Search`, `LinkedIn`), fatigue status filter (`All`, `CRITICAL FATIGUE`, `WARNING`, `HEALTHY`), **Pause / Resume Ad Set** toggles, **Mark Creative Refreshed** actions, and interactive **Budget Reallocation Sliders** (including a manual reallocation test pool up to \$10,000 + freed budget from paused ad sets) and **Reset Simulation**.
- **Tier 2 (MVP 2 — Async & LLM):**
  - Multi-channel CSV uploads (`POST /api/upload-csv`) with downloadable sample CSV template.
  - On-demand AI Morning Briefing generation (`POST /api/ai-briefing`).
- **Tier 3 (Enterprise):**
  - Authenticated user sessions, workspace selection, and persisted ad-set mutations / reallocation logs.

---

## 3. Workflows
1. **Creative Fatigue Triage Queue (Primary View):**
   - Marketer lands on the Triage Dashboard and immediately sees 4 Ink-Framed KPI Cards (MTD Spend vs. Budget, Blended CPA vs. Target, Active Fatigued Ad Sets, Estimated Wasted Spend at Risk).
   - The Action Queue table is sorted by default with `CRITICAL FATIGUE` ad sets at the top, followed by `WARNING`, then `HEALTHY`.
   - Clicking **Pause Ad Set** immediately updates local state, removes the ad set's wasted spend from the "At Risk" KPI, adds its remaining monthly budget to the **Freed Budget Pool**, and triggers a tactile Neo-Brutalist toast notification.
   - Clicking **Mark Creative Refreshed** resets the ad set's creative fatigue state (simulating fresh creative rotation) and updates KPIs immediately.
   - Clicking an ad set row opens a detail drawer/panel showing its 3-day vs. 7-day baseline breakdown and daily trend.
2. **Budget Pacer & Reallocation Simulator:**
   - Displays per-channel pacing bars (`Meta`, `Google Search`, `LinkedIn`) comparing **Actual MTD Spend %** against **Ideal Pacing %** (based on current day of the 30-day cycle), stamped as `OVER-PACING`, `ON TRACK`, or `UNDER-PACING`.
   - Displays the **Freed Budget Pool** (from paused ad sets) plus an optional manual shift pool.
   - Dragging channel reallocation sliders immediately recalculates **Current Projection** vs. **Simulated Projection** (Projected Monthly Conversions, Projected Blended CPA, and Net Additional Conversions / Spend Saved).
3. **AI Morning Briefing (Tier 2) & Audit Log / Recharts / Auth (Tier 3):**
   - Planned for subsequent tiers after MVP 1 validation.

---

## 4. Tools & Stack
- **Package Manager:** `pnpm` (strictly enforced — no `npm` or `yarn`)
- **Frontend Core:** Vite + React 19 + TypeScript (`strict: true`, zero `any`)
- **Styling:** Tailwind CSS v4 (custom Neo-Brutalist tokens from `design.md` — no default Shadcn or generic Tailwind gray styling)
- **Typography:** Google Fonts — `Space Grotesk` (Display, Headings, Body) and `JetBrains Mono` (Badges, Tables, Metadata)
- **Icons:** `lucide-react` (crisp high-contrast strokes)
- **Charts (Tier 1 lightweight / Tier 3 full):** Recharts (for creative decay & cumulative pacing visualizations)
- **Tier 2 Additions:** Server API routes (Express / Vite middleware or Next.js API), CSV parser (`papaparse`), Gemini API (`@google/genai`) via `.env.local`
- **Tier 3 Additions:** Supabase (PostgreSQL + Auth + RLS)

---

## 5. Domain Logic & Calculation Guardrails (`src/utils/fatigueEngine.ts`)
All calculations live in pure, unit-testable TypeScript functions:
- `CTR (%) = impressions > 0 ? (clicks / impressions) * 100 : 0`
- `Frequency = channel === 'Google Search' ? 1.0 : (reach > 0 ? impressions / reach : 0)`
- `CPA ($) = conversions > 0 ? spend / conversions : null` (UI renders `"No Conv."` when `null`, never `NaN` or `Infinity`; high-spend zero-conversion ad sets are still flagged as high-risk).
- **Fatigue Trifecta** (Last 3-Day Average vs. Prior 7-Day Rolling Baseline):
  1. **Frequency Spike:** `frequency > 3.0` (social channels only; Google Search defaults to `1.0`).
  2. **CTR Decay:** 3-day avg CTR dropped `> 20%` compared to 7-day rolling baseline CTR.
  3. **CPA Inflation:** 3-day avg CPA rose `> 25%` above `targetCpa` (or zero conversions with significant spend).
  - **CRITICAL FATIGUE:** All 3 conditions met (or for Google Search, severe CTR decay + CPA inflation).
  - **WARNING:** Any 2 of the 3 conditions met.
  - **HEALTHY:** Fewer than 2 conditions met.
- **Estimated Wasted Spend:** Spend incurred over the last 3 days on active `CRITICAL FATIGUE` ad sets above their `targetCpa` efficiency threshold (`max(0, last3dSpend - last3dConversions * targetCpa)`).

---

## 6. Design System Constraints (Strictly per `design.md`)
- **Style:** Neo-Brutalist ("Tactile Zine & Mechanical Poster")
- **Palette:**
  - Base Canvas: `#FFFDF0` | Sidebar: `#FFF4B8` | Cards: `#FFFFFF`
  - Primary Action: `#FF2E93` (Hot Pink) | Secondary Highlight: `#C4F82A` (Acid Lime) | Tertiary: `#8B5CF6` (Bright Violet)
  - Semantic: Success `#C4F82A` (`#0A0A0A` ink), Warning `#FFD60A` (`#0A0A0A` ink), Destructive `#FF3B30` (`#FFFFFF` ink), Info `#38BDF8` (`#0A0A0A` ink)
  - Ink / Borders: `#0A0A0A`
- **Geometry & Shadows:**
  - Strictly `0px` border-radius (`rounded-none`) everywhere.
  - Solid `2px` to `4px` `#0A0A0A` borders.
  - Hard zero-blur offset shadows (`4px 4px 0 #0A0A0A` for cards, `3px 3px 0 #0A0A0A` for buttons) with mechanical hover-lift and active press-collapse (`0px` shadow).
- **Layout Shell:** Fixed-width `#FFF4B8` sidebar separated by `2.5px solid #0A0A0A` from the `#FFFDF0` main workspace.

---

## 7. Expected Outputs
- **Top KPI Row (4 Ink-Framed Cards):** Total MTD Spend vs. Monthly Budget, Blended CPA (with variance vs. target), Active Fatigued Ad Sets count, Estimated Wasted Spend at Risk.
- **Creative Fatigue Action Queue:** Triage-sorted table with channel badges, Frequency, 3-Day CTR (% vs. 7-day baseline), 3-Day CPA (vs. Target or `"No Conv."`), Stamped Status Pills, Estimated Wasted Spend, and immediate Pause/Refresh controls.
- **Budget Pacer & Reallocation Simulator:** Per-channel pacing bars + interactive slider panel outputting Current vs. Simulated Monthly Conversions, Blended CPA, and Net Conversions Gained.
- **Tier 2/3 Outputs:** Slack-ready AI Morning Briefing markdown, CSV validation reports, and persisted audit logs.

---

## 8. Data Storage
- **Tier 1 (MVP 1):** Local TypeScript mock dataset (`src/data/mockAdData.ts`) + React client state.
- **Tier 2 (MVP 2):** Server-side in-memory / CSV ingestion API endpoints.
- **Tier 3 (Enterprise):** Persistent Supabase PostgreSQL (`workspaces`, `ad_sets`, `daily_metrics`, `reallocation_logs`, `ai_briefings`) with Row Level Security (RLS).

---

## 9. Deployment Target
- **MVP 1 (Frontend):** GitHub Pages via `gh-pages` (`pnpm run deploy`) with `base` configured in `vite.config.ts`.
- **Tier 2/3 (Full-Stack):** Vercel / Node server + Supabase Cloud.
- **Confirmation Protocol:** No `git push` or `pnpm run deploy` will ever be executed without explicit user confirmation.

---

## 10. Definition of "Done" (MVP 1 — Tier 1)
- [ ] `pnpm run build` and `tsc --noEmit` pass with zero errors and zero `any` types.
- [ ] All 12 synthetic ad sets (Meta, Google Search, LinkedIn) load cleanly with 30 days of realistic data, including 3 fatigued ad sets and 2 pacing anomalies.
- [ ] `fatigueEngine.ts` accurately computes CTR, Frequency (1.0 for Google Search), CPA (`null` -> `"No Conv."` on divide-by-zero), 7-day baseline vs. 3-day avg, Fatigue Status, and Estimated Wasted Spend.
- [ ] Action Queue sorts `CRITICAL FATIGUE` to the top; Pause and Mark Creative Refreshed immediately update KPIs, Freed Budget Pool, and show a toast notification.
- [ ] Budget Pacer & Reallocation Simulator displays accurate channel pacing bars and live-updates Current vs. Simulated projections as sliders move, with a working Reset button.
- [ ] 100% adherence to `design.md` Neo-Brutalist tokens (zero border-radius, `#FFFDF0` canvas, `#FFF4B8` sidebar, `#0A0A0A` borders, hard offset shadows, `Space Grotesk` + `JetBrains Mono`).
- [ ] App runs locally via `pnpm run dev` for user testing before any Tier 2 work or deployment.

