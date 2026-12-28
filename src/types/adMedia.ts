export type Channel = 'Meta' | 'Google Search' | 'LinkedIn';

export type AdSetStatus = 'Active' | 'Paused';

export type FatigueStatus = 'CRITICAL FATIGUE' | 'WARNING' | 'HEALTHY';

export type PacingLabel = 'OVER-PACING' | 'ON TRACK' | 'UNDER-PACING';

export interface DailyAdRecord {
  date: string; // YYYY-MM-DD
  channel: Channel;
  campaignName: string;
  adSetId: string;
  adSetName: string;
  monthlyBudgetTarget: number;
  spend: number;
  impressions: number;
  reach: number;
  clicks: number;
  conversions: number;
  targetCpa: number;
  status: AdSetStatus;
}

export interface AdSetComputedMetrics {
  adSetId: string;
  adSetName: string;
  campaignName: string;
  channel: Channel;
  status: AdSetStatus;
  creativeRefreshed: boolean;
  monthlyBudgetTarget: number;
  targetCpa: number;
  mtdSpend: number;
  mtdConversions: number;
  remainingMonthlyBudget: number;
  // Last 3-Day Averages
  last3dFrequency: number;
  last3dCtr: number; // percentage e.g. 1.85
  last3dCpa: number | null; // null when conversions === 0
  last3dSpend: number;
  last3dConversions: number;
  // 7-Day Rolling Baseline (prior 7 days before the last 3 days)
  baseline7dFrequency: number;
  baseline7dCtr: number;
  baseline7dCpa: number | null;
  // Deltas
  ctrDropPct: number; // positive number means CTR dropped by X%
  cpaSpikePct: number | null; // positive number means CPA rose X% above targetCpa
  // Flags & Risk
  isFrequencyTripped: boolean;
  isCtrTripped: boolean;
  isCpaTripped: boolean;
  isZeroConversionHighSpend: boolean;
  fatigueStatus: FatigueStatus;
  estimatedWastedSpend: number;
  // Daily history for detail drawer
  dailyHistory: DailyAdRecord[];
}

export interface ChannelPacingSummary {
  channel: Channel;
  monthlyBudget: number;
  mtdSpend: number;
  actualPacingPct: number;
  idealPacingPct: number;
  pacingVariancePct: number;
  pacingLabel: PacingLabel;
  healthyCpa: number;
  mtdConversions: number;
  activeAdSets: number;
}

export interface ReallocationAllocation {
  Meta: number;
  'Google Search': number;
  LinkedIn: number;
}

export interface ReallocationSimulationResult {
  currentProjectedConversions: number;
  simulatedProjectedConversions: number;
  netAdditionalConversions: number;
  currentBlendedCpa: number | null;
  simulatedBlendedCpa: number | null;
  cpaDelta: number | null;
  totalReallocatedPool: number;
}

export interface DashboardKpis {
  totalMtdSpend: number;
  totalMonthlyBudget: number;
  mtdSpendPct: number;
  blendedCpa: number | null;
  overallTargetCpa: number;
  activeFatiguedCount: number;
  criticalCount: number;
  warningCount: number;
  estimatedWastedSpendAtRisk: number;
  freedBudgetPool: number;
}

