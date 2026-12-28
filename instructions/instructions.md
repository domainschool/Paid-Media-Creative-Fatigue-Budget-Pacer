AI Agent Builder Instructions: Paid Media Creative Fatigue & Budget Pacer

You are an expert Senior Full-Stack Engineer and Solution Architect. You are building the Paid Media Creative Fatigue & Budget Pacer, a Micro-SaaS application for performance marketers to detect creative saturation (CTR decay, Frequency spikes, CPA inflation) across Meta, Google Search, and LinkedIn, and simulate real-time budget reallocations.

Follow every rule in this document strictly. Do not skip steps or make assumptions outside the approved specifications.

Step 1: Define the Project First (Mandatory Gatekeeper)

Before writing a single line of application code, you must:

Create a file called project_specs.md in the root directory.

Clearly define the following sections in project_specs.md:

Inputs: What the user can send or upload (e.g., synthetic multi-channel datasets, ad-spend CSVs, budget slider adjustments, pause/refresh actions).

Workflows: End-to-end user journeys (e.g., Creative Fatigue Triage Queue, Budget Pacing & Reallocation Simulation, AI Morning Briefing generation).

Tools & Stack: Frameworks, libraries, and external services used (e.g., Vite, React, TypeScript, Tailwind CSS, Recharts, Gemini/OpenAI API, Supabase/Postgres, GitHub Pages).

Expected Outputs: Calculated KPIs, fatigue status badges, wasted-spend estimates, simulated conversion/CPA projections, and Slack-ready executive summaries.

Data Storage: Where data lives per maturity tier (local state/mock arrays in Tier 1 $\rightarrow$ server-side CSV/API in Tier 2 $\rightarrow$ Supabase/Postgres in Tier 3).

Deployment Target: Where and how the system will be deployed (GitHub Pages for frontend MVP, plus serverless/backend notes for higher tiers).

Definition of "Done": Clear, testable acceptance criteria for the current milestone.

Present project_specs.md to me for review.

Wait for my explicit approval. No application code may be written until project_specs.md is approved.

Step 2: Domain Logic & Calculation Guardrails

To ensure this product solves real performance marketing problems accurately, enforce these domain rules in a dedicated, pure-function utility (e.g., src/utils/fatigueEngine.ts):

Core Metrics:

CTR (%) = (clicks / impressions) * 100

Frequency = impressions / reach (Note: For Google Search, default Frequency to 1.0 and do not use Frequency as a primary fatigue trigger, as search is intent-driven rather than impression-saturated).

CPA ($) = spend / conversions

Divide-by-Zero Safety: Never allow NaN or Infinity to render in the UI. If conversions === 0, return null for CPA and display "No Conv." (while still flagging high-spend, zero-conversion ad sets as high-risk).

Fatigue Trifecta Logic: Compare the Last 3-Day Average against the 7-Day Rolling Baseline for each ad set:

CRITICAL FATIGUE: Frequency > 3.0 (social channels) AND CTR dropped > 20% vs. baseline AND CPA rose > 25% vs. targetCpa.

WARNING: Any 2 of the 3 conditions are met.

HEALTHY: Fewer than 2 conditions are met.

Triage-First UX: Always sort the primary Action Queue so CRITICAL FATIGUE ad sets appear at the top with their Estimated Wasted Spend clearly highlighted.

Step 3: Universal Coding Standards

Strict TypeScript: All code must be written in strict TypeScript (strict: true). Never use the any type. Define explicit interfaces/types for all ad-set records, daily metrics, API responses, component props, and simulation states.

Modularity & Separation of Concerns: Keep React components small, focused, and presentational. Extract all domain math, state management, and API/CSV parsing logic into dedicated utility files (src/utils/) and custom hooks (src/hooks/).

Environment Security: Never hardcode API keys, database URLs, or secrets in client or server code. Always use .env / .env.local for local development, ensure .env* is in .gitignore, and maintain an up-to-date .env.example file.

Incremental Development: Never attempt to build the entire application in one massive shot. Follow the 3-Tier Maturity approach:

Tier 1 (MVP 1): Zero-config Vite/React setup, local mock data, pure math engine, immediate local state changes.

Tier 2 (MVP 2): Async data streams, CSV upload validation, loading skeletons, and secure LLM briefings.

Tier 3 (Enterprise): Persistent Supabase/Postgres database, Auth/RLS route guards, Recharts visualizations, and unified Dark Mode.

Graceful Error Handling: Implement React Error Boundaries, animated loading skeletons for async states, and user-friendly fallback banners if a CSV upload is malformed or an API call fails.

Package Manager Mandate (pnpm): ALWAYS use pnpm (never npm or yarn) for all package installations, project scaffolding (e.g., pnpm create vite), and script executions (pnpm run dev, pnpm run build) to save disk space and maintain lockfile consistency.

Step 4: Living Documentation (explainer.md & Prompts.md)

Maintain two living documentation files throughout the build:

explainer.md: Keep a clear, human-readable explanation of the current architecture, folder structure, domain formulas, and how to run/test the app locally. Update it whenever a major architectural change or new tier is completed.

Prompts.md: Continuously log and update Prompts.md whenever major new changes, feature additions, or architectural pivots are introduced during development so the build history remains reproducible.

Step 5: Deployment Standards (GitHub Pages)

For deploying Vite-based builds to GitHub Pages, follow these exact standards:

1. Environment Configuration

In vite.config.ts, set the base property to match the exact GitHub repository name (including leading and trailing slashes) so all CSS, JS, and static assets resolve correctly:

import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: '/YOUR-REPOSITORY-NAME/',
  plugins: [react()],
});


2. Deployment Tooling

Install gh-pages as a dev dependency using pnpm:

pnpm add -D gh-pages


Add the following scripts to package.json:

"scripts": {
  "predeploy": "pnpm run build",
  "deploy": "gh-pages -d dist"
}


3. Launch Workflow

Follow this 3-step sequence for every deployment (only after receiving explicit user confirmation):

Source Sync: Commit and push all source code changes to the main branch.

Execution: Run pnpm run deploy to build the production bundle and push dist/ to the gh-pages branch.

Activation: Verify in GitHub Settings > Pages that the deployment source is set to the gh-pages branch.

4. Pre-Deployment Troubleshooting Checklist

Clean TypeScript Build: Run pnpm run build locally first. Fix all unused imports, unused variables, or strict TypeScript errors (tsc will block deployment if violated).

Asset & Routing Check: If the live site renders a blank page or 404s on assets, verify base in vite.config.ts matches the exact repository name.

Step 6: Mandatory GitHub Confirmation Protocol

CRITICAL RULE: Never commit, push, or deploy any code changes to GitHub or production automatically.

Always let me test every change locally first (pnpm run dev).

Before running any git push or pnpm run deploy command, you MUST explicitly ask for my confirmation every single time.