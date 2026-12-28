import { useState, type ReactNode } from 'react';
import {
  Compass,
  Award,
  Database,
  Users,
  DollarSign,
  Briefcase,
  Code2,
  Sparkles,
  Copy,
  Check,
  ChevronDown,
  ChevronUp,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { RESUME_BULLETS, VIBE_CODING_PROMPTS } from '../data/aboutSlidesData';
import { StampedStatusPill } from './StampedStatusPill';
import { HardOffsetButton } from './HardOffsetButton';

type SlideId =
  | 'problem'
  | 'domain'
  | 'architecture'
  | 'stakeholders'
  | 'valuations'
  | 'resume'
  | 'prompts'
  | 'enhancements';

interface SlideMeta {
  id: SlideId;
  number: string;
  label: string;
  icon: ReactNode;
}

const SLIDES: SlideMeta[] = [
  { id: 'problem', number: '1', label: 'Problem & Core Concept', icon: <Compass className="w-4 h-4" /> },
  { id: 'domain', number: '2', label: 'Required Domain Knowledge', icon: <Award className="w-4 h-4" /> },
  { id: 'architecture', number: '3', label: 'Data Flow & Architecture', icon: <Database className="w-4 h-4" /> },
  { id: 'stakeholders', number: '4', label: 'Stakeholders & Personas', icon: <Users className="w-4 h-4" /> },
  { id: 'valuations', number: '5', label: 'Commercial Valuations', icon: <DollarSign className="w-4 h-4" /> },
  { id: 'resume', number: '6', label: 'College & Resume Strategy', icon: <Briefcase className="w-4 h-4" /> },
  { id: 'prompts', number: '7', label: 'AI Vibe-Coding Prompts', icon: <Code2 className="w-4 h-4" /> },
  { id: 'enhancements', number: '8', label: 'Further Enhancements', icon: <Sparkles className="w-4 h-4" /> },
];

export function AboutPage() {
  const [activeSlideId, setActiveSlideId] = useState<SlideId>('problem');
  const [expandedPromptId, setExpandedPromptId] = useState<string>('1.1');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const activeIndex = SLIDES.findIndex((s) => s.id === activeSlideId);

  const handleCopy = (key: string, text: string) => {
    void navigator.clipboard.writeText(text);
    setCopiedKey(key);
    window.setTimeout(() => {
      setCopiedKey((prev) => (prev === key ? null : prev));
    }, 1800);
  };

  const goPrev = () => {
    if (activeIndex > 0) {
      const prev = SLIDES[activeIndex - 1];
      if (prev) setActiveSlideId(prev.id);
    }
  };

  const goNext = () => {
    if (activeIndex < SLIDES.length - 1) {
      const next = SLIDES[activeIndex + 1];
      if (next) setActiveSlideId(next.id);
    }
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
      {/* Left Slide Rail */}
      <aside
        aria-label="Educational Slides Navigation"
        className="xl:col-span-4 2xl:col-span-3 flex flex-col gap-2.5"
      >
        <div className="neo-card p-3 bg-[#FFF4B8] mb-1">
          <div className="font-mono text-[10px] font-bold uppercase tracking-[0.08em] text-[#525252]">
            INTERACTIVE PLAYBOOK · 8 SLIDES
          </div>
          <div className="font-bold text-[15px] text-[#0A0A0A] mt-0.5">
            Learn, Architect &amp; Build This App
          </div>
        </div>

        {SLIDES.map((slide) => {
          const isActive = slide.id === activeSlideId;
          return (
            <button
              key={slide.id}
              type="button"
              onClick={() => setActiveSlideId(slide.id)}
              className={`neo-btn w-full text-left px-3.5 py-3 flex items-center gap-3 cursor-pointer ${
                isActive
                  ? 'bg-[#0A0A0A] text-[#C4F82A]'
                  : 'bg-white text-[#0A0A0A] hover:bg-[#FFF4B8]'
              }`}
            >
              <span
                className={`p-1 border-2 border-[#0A0A0A] shrink-0 ${
                  isActive ? 'bg-[#C4F82A] text-[#0A0A0A]' : 'bg-[#FFFDF0] text-[#0A0A0A]'
                }`}
              >
                {slide.icon}
              </span>
              <span className="font-bold text-[13px] leading-tight">
                {slide.number}. {slide.label}
              </span>
            </button>
          );
        })}
      </aside>

      {/* Right Slide Content Canvas */}
      <section className="xl:col-span-8 2xl:col-span-9 neo-card-lg bg-white flex flex-col">
        {/* Slide Header */}
        <div className="px-6 py-4 border-b-[2.5px] border-[#0A0A0A] bg-[#FFF4B8] flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <StampedStatusPill tone="inverted">
              SLIDE {activeIndex + 1} / {SLIDES.length}
            </StampedStatusPill>
            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.06em] text-[#525252]">
              PAID MEDIA CREATIVE FATIGUE &amp; BUDGET PACER
            </span>
          </div>
          <div className="flex items-center gap-2">
            <HardOffsetButton size="sm" variant="neutral" disabled={activeIndex === 0} onClick={goPrev}>
              <ChevronLeft className="w-3.5 h-3.5" /> Prev
            </HardOffsetButton>
            <HardOffsetButton
              size="sm"
              variant="secondary"
              disabled={activeIndex === SLIDES.length - 1}
              onClick={goNext}
            >
              Next <ChevronRight className="w-3.5 h-3.5" />
            </HardOffsetButton>
          </div>
        </div>

        {/* Slide Body */}
        <div className="p-6 flex flex-col gap-6">
          {activeSlideId === 'problem' && (
            <>
              <div>
                <h3 className="text-[24px] font-bold tracking-[-0.02em] flex items-center gap-2.5">
                  <Compass className="w-6 h-6" />
                  The Business Problem: Stopping Silent Paid Media Bleed
                </h3>
                <p className="text-[14px] text-[#262626] mt-2 leading-relaxed">
                  Performance marketing teams and growth agencies managing multi-channel paid
                  acquisition (Meta, Google Search, LinkedIn) suffer from a costly operational blind
                  spot: <strong>the reporting lag between creative saturation and budget intervention.</strong>{' '}
                  Because no one manually audits 50+ ad sets across three platforms every morning,{' '}
                  <strong>15% to 30% of monthly ad spend</strong> is routinely burned on fatigued
                  creatives before anyone notices at a Monday standup.
                </p>
              </div>

              {/* Problem Flow Box */}
              <div className="border-[2.5px] border-[#0A0A0A] bg-[#FFFDF0] p-5">
                <div className="font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-[#525252] mb-3">
                  THE PROBLEM FLOW
                </div>
                <div className="grid grid-cols-1 md:grid-cols-5 items-center gap-3">
                  <div className="md:col-span-1 border-2 border-[#0A0A0A] bg-[#FFD60A] p-3 text-center font-bold text-[13px]">
                    Finite Audience Sees Ad 4x+
                  </div>
                  <div className="hidden md:flex justify-center">
                    <ArrowRight className="w-5 h-5" />
                  </div>
                  <div className="md:col-span-1 border-2 border-[#0A0A0A] bg-[#FF2E93] text-[#0A0A0A] p-3 text-center font-bold text-[13px]">
                    CTR Decays &amp; Algo Penalizes
                  </div>
                  <div className="hidden md:flex justify-center">
                    <ArrowRight className="w-5 h-5" />
                  </div>
                  <div className="md:col-span-1 border-2 border-[#0A0A0A] bg-[#FF3B30] text-white p-3 text-center font-bold text-[13px]">
                    CPA Spikes &amp; Budget Bleeds
                  </div>
                </div>
              </div>

              {/* Two Core Engines */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="neo-card p-4 bg-white">
                  <StampedStatusPill tone="destructive">ENGINE 1 · DIAGNOSTIC BRAIN</StampedStatusPill>
                  <h4 className="font-bold text-[16px] mt-2">Creative Fatigue Detector</h4>
                  <p className="text-[13px] text-[#262626] mt-1">
                    Compares each ad set&apos;s <strong>Last 3-Day Average</strong> against its own{' '}
                    <strong>7-Day Rolling Baseline</strong>. Flags <code>CRITICAL FATIGUE</code> only
                    when Frequency, CTR decay, and CPA inflation trip together—and quantifies exact
                    wasted spend.
                  </p>
                </div>
                <div className="neo-card p-4 bg-[#C4F82A]">
                  <StampedStatusPill tone="inverted">ENGINE 2 · PRESCRIPTIVE BRAIN</StampedStatusPill>
                  <h4 className="font-bold text-[16px] mt-2">Budget Pacer &amp; Reallocation Sim</h4>
                  <p className="text-[13px] text-[#0A0A0A] mt-1">
                    Pausing a dead ad creates unspent budget. The Pacer tracks monthly spend velocity
                    and lets marketers drag sliders to shift freed dollars into high-efficiency
                    channels, previewing projected conversions and blended CPA instantly.
                  </p>
                </div>
              </div>
            </>
          )}

          {activeSlideId === 'domain' && (
            <>
              <div>
                <h3 className="text-[24px] font-bold tracking-[-0.02em] flex items-center gap-2.5">
                  <Award className="w-6 h-6" />
                  Required Domain Knowledge &amp; Paid Media Unit Economics
                </h3>
                <p className="text-[14px] text-[#262626] mt-2">
                  Writing code is a commodity—knowing <em>why</em> a 0.8% CTR is great on LinkedIn
                  but a disaster on Branded Google Search is your real moat. Master these concepts
                  before building or pitching this product:
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  {
                    term: 'CTR (Click-Through Rate)',
                    formula: '(Clicks / Impressions) × 100',
                    desc: 'Measures creative resonance. Relative decay (>20% drop vs. 7-day baseline) matters far more than an absolute threshold.',
                    tone: 'info' as const,
                  },
                  {
                    term: 'Frequency & Channel Nuance',
                    formula: 'Impressions / Reach',
                    desc: 'Average times a unique user sees an ad. Above 3.0 on Meta/LinkedIn signals saturation. Google Search is intent-driven, so Frequency defaults to 1.0.',
                    tone: 'violet' as const,
                  },
                  {
                    term: 'CPA (Cost Per Acquisition)',
                    formula: 'Spend / Conversions',
                    desc: 'Primary efficiency metric. Guard against divide-by-zero: if Conversions = 0, return null ("No Conv.") while still flagging high-spend bleeders.',
                    tone: 'destructive' as const,
                  },
                  {
                    term: 'Fatigue Trifecta Logic',
                    formula: 'Freq > 3.0 AND CTR -20% AND CPA +25%',
                    desc: '3/3 tripped = CRITICAL FATIGUE. 2/3 tripped = WARNING. Prevents false alarms from normal day-of-week seasonality.',
                    tone: 'warning' as const,
                  },
                  {
                    term: 'Budget Pacing Velocity',
                    formula: 'MTD Spend % vs. (Day / Total Days)',
                    desc: 'Under-spending misses monthly lead targets; over-spending burns cash early. Ideal pacing on Day 22 of 30 is 73.3%.',
                    tone: 'success' as const,
                  },
                  {
                    term: 'Attribution Lag vs. True Fatigue',
                    formula: '7-Day Click / 1-Day View Windows',
                    desc: 'Post-iOS ATT privacy delays conversion reporting. Never pause a brand-new ad set with <3 days of data—check for lag first.',
                    tone: 'neutral' as const,
                  },
                ].map((item) => (
                  <div key={item.term} className="border-2 border-[#0A0A0A] p-4 bg-[#FFFDF0]">
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="font-bold text-[15px]">{item.term}</span>
                      <StampedStatusPill tone={item.tone}>CORE CONCEPT</StampedStatusPill>
                    </div>
                    <div className="font-mono text-[11px] bg-[#0A0A0A] text-[#C4F82A] px-2.5 py-1.5 my-2">
                      {item.formula}
                    </div>
                    <p className="text-[13px] text-[#262626]">{item.desc}</p>
                  </div>
                ))}
              </div>
            </>
          )}

          {activeSlideId === 'architecture' && (
            <>
              <div>
                <h3 className="text-[24px] font-bold tracking-[-0.02em] flex items-center gap-2.5">
                  <Database className="w-6 h-6" />
                  High-Level Data Flow &amp; 3-Tier Architecture
                </h3>
                <p className="text-[14px] text-[#262626] mt-2">
                  The application is architected to scale cleanly from a zero-backend local prototype
                  to a multi-tenant enterprise SaaS without rewriting the core domain math.
                </p>
              </div>

              {/* Pipeline Flow */}
              <div className="border-[2.5px] border-[#0A0A0A] bg-[#FFFDF0] p-5">
                <div className="font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-[#525252] mb-3">
                  END-TO-END DATA PIPELINE
                </div>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-3 font-mono text-[12px]">
                  <div className="border-2 border-[#0A0A0A] bg-white p-3">
                    <div className="font-bold text-[#FF2E93]">1. INGESTION</div>
                    <div className="mt-1 text-[11px] text-[#262626]">
                      Mock Data (T1) → CSV Upload (T2) → Meta / Google / LinkedIn APIs via Fivetran (T3)
                    </div>
                  </div>
                  <div className="border-2 border-[#0A0A0A] bg-white p-3">
                    <div className="font-bold text-[#8B5CF6]">2. NORMALIZATION</div>
                    <div className="mt-1 text-[11px] text-[#262626]">
                      Unified schema: date, channel, spend, impressions, reach, clicks, conversions, targetCpa
                    </div>
                  </div>
                  <div className="border-2 border-[#0A0A0A] bg-[#C4F82A] p-3">
                    <div className="font-bold text-[#0A0A0A]">3. FATIGUE ENGINE</div>
                    <div className="mt-1 text-[11px] text-[#0A0A0A]">
                      Pure TypeScript rolling windows, Trifecta flags, wasted spend &amp; CPA elasticity
                    </div>
                  </div>
                  <div className="border-2 border-[#0A0A0A] bg-[#0A0A0A] text-[#FFFDF0] p-3">
                    <div className="font-bold text-[#C4F82A]">4. ACTION &amp; AI</div>
                    <div className="mt-1 text-[11px]">
                      Triage Queue, Budget Simulator, Slack AI Morning Briefings &amp; Audit Logs
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="neo-card p-4 bg-white">
                  <StampedStatusPill tone="success">TIER 1 (CURRENT)</StampedStatusPill>
                  <h4 className="font-bold text-[15px] mt-2">Zero-Config Frontend</h4>
                  <p className="text-[12px] text-[#262626] mt-1">
                    Vite + React 19 + Strict TS + Tailwind v4. Deterministic 30-day dataset and
                    instant local state mutations. Deployable to GitHub Pages.
                  </p>
                </div>
                <div className="neo-card p-4 bg-white">
                  <StampedStatusPill tone="warning">TIER 2 (NEXT)</StampedStatusPill>
                  <h4 className="font-bold text-[15px] mt-2">Async API &amp; LLM Layer</h4>
                  <p className="text-[12px] text-[#262626] mt-1">
                    Server endpoints (<code>/api/campaigns</code>, <code>/api/upload-csv</code>,{' '}
                    <code>/api/ai-briefing</code>) with loading skeletons and Gemini/OpenAI strategy
                    summaries.
                  </p>
                </div>
                <div className="neo-card p-4 bg-white">
                  <StampedStatusPill tone="violet">TIER 3 (ENTERPRISE)</StampedStatusPill>
                  <h4 className="font-bold text-[15px] mt-2">Supabase &amp; RLS Auth</h4>
                  <p className="text-[12px] text-[#262626] mt-1">
                    PostgreSQL persistence (<code>workspaces</code>, <code>ad_sets</code>,{' '}
                    <code>daily_metrics</code>, <code>reallocation_logs</code>), route guards, and
                    Recharts decay curves.
                  </p>
                </div>
              </div>
            </>
          )}

          {activeSlideId === 'stakeholders' && (
            <>
              <div>
                <h3 className="text-[24px] font-bold tracking-[-0.02em] flex items-center gap-2.5">
                  <Users className="w-6 h-6" />
                  Stakeholders, Personas &amp; Daily Workflows
                </h3>
                <p className="text-[14px] text-[#262626] mt-2">
                  Built for the real people accountable for Customer Acquisition Cost (CAC) and
                  monthly pipeline targets:
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  {
                    role: 'Head of Growth / VP of Marketing',
                    pain: 'Discovers blown monthly CAC targets too late in weekly agency recaps.',
                    usage: 'Checks the 4 KPI cards every morning in 60 seconds and approves budget shifts from fatigued social to high-intent Search.',
                    badge: 'EXECUTIVE BUYER',
                  },
                  {
                    role: 'Performance Marketing Manager',
                    pain: 'Spends 4+ hours/week exporting CSVs from Meta, Google, and LinkedIn into spreadsheets.',
                    usage: 'Lives in the Triage Queue: pauses CRITICAL FATIGUE ad sets, triggers creative refresh tickets, and simulates reallocations.',
                    badge: 'DAILY POWER USER',
                  },
                  {
                    role: 'Growth Agency Account Lead',
                    pain: 'Manages 10+ client ad accounts and needs to prove proactive spend protection.',
                    usage: 'Uses the diagnostic drawer and Slack-ready briefings to show clients exact dollars saved from creative bleed.',
                    badge: 'MULTI-CLIENT USER',
                  },
                  {
                    role: 'Finance / FP&A Partner',
                    pain: 'Hates end-of-month budget surprises (either 20% overspend or missed lead volume).',
                    usage: 'Monitors the Channel Pacing Overview bars to confirm spend velocity tracks cleanly against the monthly budget curve.',
                    badge: 'BUDGET STAKEHOLDER',
                  },
                ].map((p) => (
                  <div key={p.role} className="neo-card p-4 bg-[#FFFDF0]">
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <h4 className="font-bold text-[15px]">{p.role}</h4>
                      <StampedStatusPill tone="inverted">{p.badge}</StampedStatusPill>
                    </div>
                    <p className="text-[13px] text-[#262626]">
                      <strong>Pain:</strong> {p.pain}
                    </p>
                    <p className="text-[13px] text-[#0A0A0A] mt-1.5">
                      <strong>How they use it:</strong> {p.usage}
                    </p>
                  </div>
                ))}
              </div>
            </>
          )}

          {activeSlideId === 'valuations' && (
            <>
              <div>
                <h3 className="text-[24px] font-bold tracking-[-0.02em] flex items-center gap-2.5">
                  <DollarSign className="w-6 h-6" />
                  Commercial Valuations: External Agency Build Cost
                </h3>
                <p className="text-[14px] text-[#262626] mt-2">
                  What would a US/EU product design &amp; engineering consultancy charge to design,
                  build, and deploy this platform from scratch?
                </p>
              </div>

              <div className="overflow-x-auto border-[2.5px] border-[#0A0A0A]">
                <table className="w-full border-collapse text-left font-mono text-[12px]">
                  <thead>
                    <tr className="bg-[#FFF4B8] border-b-2 border-[#0A0A0A] uppercase">
                      <th className="py-3 px-4 border-r-2 border-[#0A0A0A]">Scope / Phase</th>
                      <th className="py-3 px-4 border-r-2 border-[#0A0A0A]">Timeline</th>
                      <th className="py-3 px-4 border-r-2 border-[#0A0A0A]">Team Required</th>
                      <th className="py-3 px-4">Agency Estimate</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b-2 border-[#0A0A0A] bg-white">
                      <td className="py-3 px-4 border-r-2 border-[#0A0A0A] font-bold">
                        1. Product Discovery &amp; Custom Design System
                      </td>
                      <td className="py-3 px-4 border-r-2 border-[#0A0A0A]">2–3 Weeks</td>
                      <td className="py-3 px-4 border-r-2 border-[#0A0A0A]">1 PM + 1 Principal Designer</td>
                      <td className="py-3 px-4 font-bold">$15,000 – $25,000</td>
                    </tr>
                    <tr className="border-b-2 border-[#0A0A0A] bg-[#FFFDF0]">
                      <td className="py-3 px-4 border-r-2 border-[#0A0A0A] font-bold">
                        2. Interactive Frontend MVP + Domain Engine
                      </td>
                      <td className="py-3 px-4 border-r-2 border-[#0A0A0A]">4–5 Weeks</td>
                      <td className="py-3 px-4 border-r-2 border-[#0A0A0A]">1–2 Senior Frontend Eng</td>
                      <td className="py-3 px-4 font-bold">$30,000 – $45,000</td>
                    </tr>
                    <tr className="border-b-2 border-[#0A0A0A] bg-white">
                      <td className="py-3 px-4 border-r-2 border-[#0A0A0A] font-bold">
                        3. Backend, OAuth Ad APIs, LLM &amp; Postgres RLS
                      </td>
                      <td className="py-3 px-4 border-r-2 border-[#0A0A0A]">6–8 Weeks</td>
                      <td className="py-3 px-4 border-r-2 border-[#0A0A0A]">2 Full-Stack + 1 Data Eng</td>
                      <td className="py-3 px-4 font-bold">$55,000 – $85,000</td>
                    </tr>
                    <tr className="bg-[#C4F82A] font-bold">
                      <td className="py-3 px-4 border-r-2 border-[#0A0A0A]">
                        TOTAL PRODUCTION SAAS BUILD
                      </td>
                      <td className="py-3 px-4 border-r-2 border-[#0A0A0A]">12–16 Weeks</td>
                      <td className="py-3 px-4 border-r-2 border-[#0A0A0A]">Cross-Functional Squad</td>
                      <td className="py-3 px-4 text-[15px]">$100,000 – $155,000</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="border-2 border-[#0A0A0A] bg-[#FFF4B8] p-4 font-mono text-[12px]">
                <strong>ROI Payback Math:</strong> For a mid-market company spending $100K/mo on paid
                media, stopping just 10% of creative fatigue bleed saves <strong>$10,000/month</strong>{' '}
                — easily supporting a <strong>$499–$1,500/mo B2B SaaS</strong> price point.
              </div>
            </>
          )}

          {activeSlideId === 'resume' && (
            <>
              <div>
                <h3 className="text-[24px] font-bold tracking-[-0.02em] flex items-center gap-2.5">
                  <Briefcase className="w-6 h-6" />
                  College Application &amp; Resume Differentiation Strategy
                </h3>
                <p className="text-[14px] text-[#262626] mt-2">
                  Admissions officers and hiring managers see thousands of to-do apps and generic
                  weather dashboards. This project stands out because it demonstrates{' '}
                  <strong>commercial domain mastery + systems engineering</strong>.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="border-2 border-[#0A0A0A] bg-[#FFFDF0] p-4">
                  <StampedStatusPill tone="info">FOR COLLEGE APPS</StampedStatusPill>
                  <p className="text-[13px] mt-2">
                    Shows interdisciplinary initiative: combining statistics (rolling baselines),
                    behavioral economics (ad fatigue), and software design to solve a real $100K+
                    business problem.
                  </p>
                </div>
                <div className="border-2 border-[#0A0A0A] bg-[#FFFDF0] p-4">
                  <StampedStatusPill tone="violet">FOR SWE / PM INTERVIEWS</StampedStatusPill>
                  <p className="text-[13px] mt-2">
                    Lets you walk interviewers through edge-case handling (divide-by-zero CPA,
                    Search vs. Social frequency nuance) and why you designed a Triage Queue instead
                    of vanity charts.
                  </p>
                </div>
                <div className="border-2 border-[#0A0A0A] bg-[#C4F82A] p-4">
                  <StampedStatusPill tone="inverted">PORTFOLIO MOAT</StampedStatusPill>
                  <p className="text-[13px] mt-2">
                    You can live-demo pausing a fatigued LinkedIn ad and watching the Freed Budget
                    Pool immediately simulate +25 incremental conversions.
                  </p>
                </div>
              </div>

              <div className="border-[2.5px] border-[#0A0A0A] bg-white p-5">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="font-mono text-[11px] font-bold uppercase tracking-[0.08em]">
                    READY-TO-USE RESUME BULLET POINTS
                  </span>
                  <HardOffsetButton
                    size="sm"
                    variant="secondary"
                    onClick={() => handleCopy('resume-all', RESUME_BULLETS.map((b) => `• ${b}`).join('\n'))}
                  >
                    {copiedKey === 'resume-all' ? (
                      <>
                        <Check className="w-3.5 h-3.5" /> Copied
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" /> Copy All
                      </>
                    )}
                  </HardOffsetButton>
                </div>
                <ul className="space-y-2.5 text-[13px] text-[#0A0A0A]">
                  {RESUME_BULLETS.map((bullet, idx) => (
                    <li
                      key={idx}
                      className="p-3 border-2 border-[#0A0A0A] bg-[#FFFDF0] flex items-start gap-2.5"
                    >
                      <span className="font-mono font-bold text-[#FF2E93]">0{idx + 1}.</span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </>
          )}

          {activeSlideId === 'prompts' && (
            <>
              <div>
                <h3 className="text-[24px] font-bold tracking-[-0.02em] flex items-center gap-2.5">
                  <Code2 className="w-6 h-6" />
                  AI Vibe-Coding Prompt Runway
                </h3>
                <p className="text-[14px] text-[#262626] mt-2">
                  Click any prompt block below to inspect or copy the exact sequential prompts from{' '}
                  <code>prompts.md</code> used to build this application across all 3 tiers:
                </p>
              </div>

              <div className="flex flex-col gap-3">
                {VIBE_CODING_PROMPTS.map((item) => {
                  const isOpen = expandedPromptId === item.id;
                  const isCopied = copiedKey === item.id;
                  return (
                    <div key={item.id} className="border-[2.5px] border-[#0A0A0A] bg-white">
                      <div className="px-4 py-3 bg-[#FFFDF0] flex items-center justify-between gap-3">
                        <button
                          type="button"
                          onClick={() => setExpandedPromptId(isOpen ? '' : item.id)}
                          className="flex items-center gap-2.5 text-left flex-1 cursor-pointer"
                        >
                          <StampedStatusPill
                            tone={
                              item.tier.startsWith('Tier 1')
                                ? 'success'
                                : item.tier.startsWith('Tier 2')
                                  ? 'warning'
                                  : 'violet'
                            }
                          >
                            {item.id}
                          </StampedStatusPill>
                          <span className="font-bold text-[14px] text-[#0A0A0A]">{item.title}</span>
                        </button>

                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={() => handleCopy(item.id, item.prompt)}
                            aria-label={`Copy ${item.title}`}
                            className={`px-2.5 py-1 border-2 border-[#0A0A0A] font-mono text-[10px] font-bold uppercase flex items-center gap-1 cursor-pointer ${
                              isCopied
                                ? 'bg-[#C4F82A] text-[#0A0A0A]'
                                : 'bg-white text-[#0A0A0A] hover:bg-[#FFF4B8]'
                            }`}
                          >
                            {isCopied ? (
                              <>
                                <Check className="w-3 h-3" /> Copied
                              </>
                            ) : (
                              <>
                                <Copy className="w-3 h-3" /> Copy
                              </>
                            )}
                          </button>
                          <button
                            type="button"
                            onClick={() => setExpandedPromptId(isOpen ? '' : item.id)}
                            aria-label={isOpen ? 'Collapse prompt' : 'Expand prompt'}
                            className="p-1 border-2 border-[#0A0A0A] bg-white hover:bg-[#FFF4B8] cursor-pointer"
                          >
                            {isOpen ? (
                              <ChevronUp className="w-4 h-4" />
                            ) : (
                              <ChevronDown className="w-4 h-4" />
                            )}
                          </button>
                        </div>
                      </div>

                      {isOpen && (
                        <div className="border-t-2 border-[#0A0A0A] bg-[#0A0A0A] text-[#FFFDF0] p-4 overflow-x-auto">
                          <pre className="font-mono text-[12px] leading-relaxed whitespace-pre-wrap">
                            {item.prompt}
                          </pre>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </>
          )}

          {activeSlideId === 'enhancements' && (
            <>
              <div>
                <h3 className="text-[24px] font-bold tracking-[-0.02em] flex items-center gap-2.5">
                  <Sparkles className="w-6 h-6" />
                  Further Enhancements &amp; Enterprise Roadmap
                </h3>
                <p className="text-[14px] text-[#262626] mt-2">
                  Once MVP 1 is validated, here are the highest-leverage upgrades to turn this
                  prototype into a category-leading Growth OS:
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  {
                    title: 'Live OAuth Ad-Platform Connectors',
                    tag: 'DATA',
                    desc: 'Replace CSV uploads with scheduled hourly syncs from Meta Marketing API, Google Ads GAQL, and LinkedIn Marketing API.',
                  },
                  {
                    title: 'Automated Slack Morning Briefings',
                    tag: 'AI AGENT',
                    desc: 'Deliver a 7:30 AM Slack digest summarizing newly fatigued ad sets, wasted spend, and one-click budget shift recommendations.',
                  },
                  {
                    title: 'Multimodal Creative Vision Tagging',
                    tag: 'VISION AI',
                    desc: 'Use Gemini Vision to tag hooks, colors, and formats across creatives—identifying which visual styles fatigue slowest.',
                  },
                  {
                    title: 'Diminishing Returns Elasticity Curves',
                    tag: 'MODELING',
                    desc: 'Upgrade linear CPA simulation to logarithmic saturation curves so doubling a channel budget realistically models marginal CPA rise.',
                  },
                  {
                    title: 'Auto-Pause Guardrail Rules',
                    tag: 'AUTOMATION',
                    desc: 'Allow marketers to set hard safety rules (e.g., auto-pause any ad set spending >3x target CPA with 0 conversions over 48 hours).',
                  },
                  {
                    title: 'Multi-Workspace Agency Mode',
                    tag: 'ENTERPRISE',
                    desc: 'Add Supabase Auth + Row Level Security (RLS), role-based access, and white-labeled client PDF/Slack reports.',
                  },
                ].map((enh) => (
                  <div key={enh.title} className="neo-card p-4 bg-[#FFFDF0]">
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <h4 className="font-bold text-[15px]">{enh.title}</h4>
                      <StampedStatusPill tone="violet">{enh.tag}</StampedStatusPill>
                    </div>
                    <p className="text-[13px] text-[#262626]">{enh.desc}</p>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </section>
    </div>
  );
}

