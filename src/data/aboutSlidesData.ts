export interface VibePromptItem {
  id: string;
  tier: 'Tier 1: MVP 1' | 'Tier 2: MVP 2' | 'Tier 3: Enterprise';
  title: string;
  prompt: string;
}

export const VIBE_CODING_PROMPTS: VibePromptItem[] = [
  {
    id: '1.1',
    tier: 'Tier 1: MVP 1',
    title: 'Prompt 1.1: Project Scaffold, Synthetic Data Array & Fatigue Engine',
    prompt: `Build a clean, modern React + Tailwind CSS web application called "Paid Media Creative Fatigue & Budget Pacer" with zero backend dependencies.

1. Local Mock Data Array (src/data/mockAdData.ts):
Create a realistic 30-day daily performance dataset covering 3 channels ("Meta", "Google Search", "LinkedIn") and 12 ad sets (4 per channel). Each daily record must include:
- date (YYYY-MM-DD), channel, campaignName, adSetName, monthlyBudgetTarget, spend, impressions, reach, clicks, conversions, targetCpa, and status ("Active" | "Paused").
Intentionally engineer 3 specific ad sets to show realistic "Creative Fatigue" over the last 10 days (Frequency climbing from 1.5 to 4.8+, CTR dropping by >30%, CPA spiking >40% above targetCpa), and 2 ad sets that are under-pacing or over-pacing their monthly budget.

2. Domain Math Utility (src/utils/fatigueEngine.ts):
Write pure TypeScript functions to compute for each ad set:
- CTR = (clicks / impressions) * 100
- Frequency = impressions / reach (set to 1.0 for Google Search where frequency is not a primary fatigue driver)
- CPA = spend / conversions (handle divide-by-zero gracefully by returning null and displaying "No Conv." in the UI)
- 7-Day Rolling Baseline vs Last 3-Day Average for CTR and CPA
- Fatigue Status: Flag as "CRITICAL FATIGUE" if (Frequency > 3.0 AND CTR dropped > 20% vs baseline AND CPA rose > 25% vs target), "WARNING" if 2 of 3 conditions are met, otherwise "HEALTHY".
- Estimated Wasted Spend: Calculate spend incurred over the last 3 days on CRITICAL FATIGUE ad sets above their target CPA.

Render a simple verification view listing all 12 ad sets with their calculated metrics and fatigue badges so I can verify the math works.`,
  },
  {
    id: '1.2',
    tier: 'Tier 1: MVP 1',
    title: 'Prompt 1.2: Action Queue & Creative Triage Dashboard',
    prompt: `Upgrade the UI into an executive-ready "Triage First" dashboard. Keep all state local in React so changes happen instantaneously.

1. Top KPI Summary Row (4 Cards):
- Total MTD Spend vs. Total Monthly Budget
- Blended CPA (with color-coded variance against overall target CPA)
- Active Fatigued Ad Sets (count of CRITICAL + WARNING)
- Estimated Wasted Spend at Risk (highlighted in red/amber)

2. Creative Fatigue Action Queue (Main Table):
- Sort by default so "CRITICAL FATIGUE" ad sets appear at the top.
- Include channel filter pills (All, Meta, Google Search, LinkedIn) and a status filter.
- Columns: Ad Set Name & Channel Badge, Frequency, 3-Day CTR (with % change vs 7-day baseline), 3-Day CPA (vs Target), Fatigue Status Badge, and Action Buttons.
- Immediate State Actions: Add a "Pause Ad Set" toggle button and a "Mark Creative Refreshed" button on each row. Clicking "Pause Ad Set" must immediately update the ad set's status in local state, remove it from the "At Risk" wasted spend KPI, and show a subtle toast notification.`,
  },
  {
    id: '1.3',
    tier: 'Tier 1: MVP 1',
    title: 'Prompt 1.3: Interactive Budget Pacer & Reallocation Simulator',
    prompt: `Add a second tab or split-panel section called "Budget Pacer & Reallocation Simulator".

1. Channel Pacing Overview:
- For each channel (Meta, Google Search, LinkedIn), display a progress bar comparing Actual MTD Spend % against Ideal Pacing % (e.g., if we are on Day 20 of 30, ideal pacing is 66.7%).
- Label each channel as "Over-Pacing", "On Track", or "Under-Pacing".

2. Interactive Reallocation Simulator:
- Show a "Freed Budget Pool" displaying the remaining monthly budget from any ad sets the user paused in the Action Queue (plus a manual slider to test shifting up to $10,000 across channels).
- Provide interactive range sliders for Meta, Google Search, and LinkedIn to redistribute the budget.
- As the user drags the sliders, immediately recalculate and display side-by-side "Current Projection" vs. "Simulated Projection" for:
  - Projected Monthly Conversions (using each channel's current healthy CPA)
  - Projected Blended CPA
  - Net Additional Conversions Gained (or Saved Spend)
- Add a "Reset Simulation" button.`,
  },
  {
    id: '2.1',
    tier: 'Tier 2: MVP 2',
    title: 'Prompt 2.1: Server-Side API Routes, CSV Upload & Async Data Streams',
    prompt: `Refactor the application to use a live server-side environment (Next.js App Router API routes or Express backend) so data is fetched asynchronously rather than imported from a static local file.

1. Server-Side Endpoints:
- GET /api/campaigns: Serves normalized campaign and ad-set metrics, simulating an asynchronous third-party ad-platform data stream (include a realistic 600ms-1000ms latency toggle or async fetch).
- POST /api/upload-csv: Accepts a multi-channel ad-spend CSV upload (supporting columns: date, channel, campaignName, adSetName, spend, impressions, reach, clicks, conversions, monthlyBudgetTarget, targetCpa), parses and validates the rows on the server, runs the fatigueEngine, and returns the processed JSON.
- Include a "Download Sample CSV" button in the UI so users can test the upload flow immediately.

2. Async UX & Loading Skeletons:
- Replace blank screens during data fetching with clean, animated Tailwind CSS loading skeletons for the 4 KPI cards, the Action Queue table rows, and the Budget Pacer bars.
- Add graceful error handling banners if an uploaded CSV is missing required columns or if the API request fails.`,
  },
  {
    id: '2.2',
    tier: 'Tier 2: MVP 2',
    title: 'Prompt 2.2: LLM-Powered Executive Briefings (Secure .env Integration)',
    prompt: `Integrate an LLM (support Gemini API via @google/genai or OpenAI via openai) on the server side to act as an AI Performance Marketing Strategist.

1. Environment Setup:
- Read the API key strictly from server-side environment variables (GEMINI_API_KEY or OPENAI_API_KEY in .env.local). Never expose API keys to the client bundle.

2. Server Endpoint (POST /api/ai-briefing):
- Accept the current structured JSON summary of flagged fatigued ad sets, channel pacing variances, and current simulation numbers.
- Prompt the LLM to return a structured JSON response containing:
  - executiveSummary: A 2-sentence Slack-ready morning briefing.
  - topPriorityActions: Top 3 concrete actions (e.g., "Pause LinkedIn Video Ad #2 to stop $420/day bleed and shift $1,500 to Google Search Brand").
  - attributionWarning: A brief note reminding the marketer if any flagged ad set has high spend but < 3 days of data (potential attribution lag vs. true fatigue).

3. Frontend Integration:
- Add an "AI Morning Briefing" panel at the top of the dashboard with a "Generate Strategy Brief" button, a shimmering loading skeleton while the LLM responds, and a "Copy for Slack" button that copies the formatted markdown summary to the clipboard.`,
  },
  {
    id: '3.1',
    tier: 'Tier 3: Enterprise',
    title: 'Prompt 3.1: Persistent Database Layer (Supabase / Postgres)',
    prompt: `Replace all in-memory/mock server storage with a persistent Supabase (PostgreSQL) database layer.

1. Database Schema (supabase/schema.sql):
Write the SQL migration to create:
- workspaces (id, name, created_at)
- ad_sets (id, workspace_id, channel, campaign_name, ad_set_name, monthly_budget_target, target_cpa, status)
- daily_metrics (id, ad_set_id, date, spend, impressions, reach, clicks, conversions)
- reallocation_logs (id, workspace_id, user_id, previous_allocation_json, new_allocation_json, projected_cpa_delta, created_at)
- ai_briefings (id, workspace_id, summary_json, created_at)

2. Persistence Wiring:
- Update POST /api/upload-csv to upsert parsed records into ad_sets and daily_metrics.
- Update the "Pause Ad Set" and "Apply Budget Reallocation" actions so they persist to Postgres and record an audit trail in reallocation_logs.
- Add a "History / Audit Log" drawer in the UI showing past budget reallocations and saved AI briefings.`,
  },
  {
    id: '3.2',
    tier: 'Tier 3: Enterprise',
    title: 'Prompt 3.2: Authentication & Secure Middleware Route Guards',
    prompt: `Implement enterprise-grade authentication and route protection using Supabase Auth (or Clerk).

1. Middleware Route Guards (middleware.ts):
- Protect all /dashboard/* pages and /api/* endpoints. Unauthenticated users attempting to access /dashboard must be redirected to /login.
- Unauthenticated API calls to /api/campaigns, /api/upload-csv, or /api/ai-briefing must return HTTP 401 Unauthorized.

2. Workspace Isolation & RBAC:
- Enable Row Level Security (RLS) policies in supabase/schema.sql so users can only read/write ad data belonging to their own workspace_id.
- Build clean /login and /signup pages, plus a user profile dropdown in the top navigation bar with a "Sign Out" button and workspace switcher badge.`,
  },
  {
    id: '3.3',
    tier: 'Tier 3: Enterprise',
    title: 'Prompt 3.3: Enterprise Data Visualizations (Recharts) & Unified Dark Mode',
    prompt: `Elevate the application to an enterprise-grade analytics experience using Recharts and a unified Dark Mode system.

1. Interactive Recharts Visualizations:
- Creative Decay Chart (Dual-Axis Line Chart): Clicking any ad set in the Action Queue opens a slide-over detail drawer displaying a responsive Recharts ComposedChart over the last 30 days: Frequency (Bar/Area on Left Y-Axis) vs. CTR % (Line on Right Y-Axis), with a vertical reference line marking the exact day fatigue began.
- Channel Spend Pacing Chart (Stacked Area Chart): On the Budget Pacer tab, add a responsive Recharts AreaChart comparing cumulative actual spend across Meta, Google Search, and LinkedIn against a dashed diagonal "Ideal Monthly Budget Pacing" reference line.
- Ensure all tooltips are cleanly styled and formatted with currency ($) and percentage (%) helpers.

2. Unified Dark Mode Toggle:
- Implement a global Light/Dark theme provider using Tailwind CSS class strategy (dark:), persisting the user's choice in localStorage and respecting system preference on first load.
- Add a sleek Sun/Moon toggle button in the top header.
- Audit all components so they adapt seamlessly with high contrast in both Light and Dark modes.`,
  },
];

export const RESUME_BULLETS: string[] = [
  'Architected "Paid Media Creative Fatigue & Budget Pacer," a React + strict TypeScript decision engine that detects cross-channel ad saturation (Meta, Google Search, LinkedIn) using a 3-day vs. 7-day rolling Fatigue Trifecta algorithm.',
  'Engineered a real-time Budget Reallocation Simulator modeling channel-level healthy CPA elasticity, enabling marketers to shift freed spend from fatigued ad sets and recover 15-30% of wasted monthly acquisition budget.',
  'Built a Neo-Brutalist, WCAG AAA-compliant triage workspace with divide-by-zero-safe unit economics math, instant state mutations, and a modular 3-tier architecture ready for CSV ingestion, LLM briefings, and Supabase RLS.',
];

