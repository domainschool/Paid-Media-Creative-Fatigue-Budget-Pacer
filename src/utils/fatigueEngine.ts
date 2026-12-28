import type {
  AdSetComputedMetrics,
  AdSetStatus,
  Channel,
  ChannelPacingSummary,
  DailyAdRecord,
  DashboardKpis,
  FatigueStatus,
  PacingLabel,
  ReallocationAllocation,
  ReallocationSimulationResult,
} from '../types/adMedia';
import { CURRENT_CYCLE_DAY, TOTAL_CYCLE_DAYS } from '../data/mockAdData';

export const CHANNELS: Channel[] = ['Meta', 'Google Search', 'LinkedIn'];

export function computeCtr(clicks: number, impressions: number): number {
  if (impressions <= 0) return 0;
  return (clicks / impressions) * 100;
}

export function computeFrequency(impressions: number, reach: number, channel: Channel): number {
  if (channel === 'Google Search') return 1.0;
  if (reach <= 0) return 0;
  return impressions / reach;
}

export function computeCpa(spend: number, conversions: number): number | null {
  if (conversions <= 0) return null;
  return spend / conversions;
}

function summarizeWindow(records: DailyAdRecord[], channel: Channel) {
  const spend = records.reduce((acc, r) => acc + r.spend, 0);
  const impressions = records.reduce((acc, r) => acc + r.impressions, 0);
  const reach = records.reduce((acc, r) => acc + r.reach, 0);
  const clicks = records.reduce((acc, r) => acc + r.clicks, 0);
  const conversions = records.reduce((acc, r) => acc + r.conversions, 0);

  return {
    spend,
    conversions,
    ctr: computeCtr(clicks, impressions),
    frequency: computeFrequency(impressions, reach, channel),
    cpa: computeCpa(spend, conversions),
  };
}

export function computeAdSetMetrics(
  allRecords: DailyAdRecord[],
  statusOverrides: Record<string, AdSetStatus>,
  refreshedOverrides: Record<string, boolean>
): AdSetComputedMetrics[] {
  const grouped = new Map<string, DailyAdRecord[]>();

  for (const record of allRecords) {
    const existing = grouped.get(record.adSetId);
    if (existing) {
      existing.push(record);
    } else {
      grouped.set(record.adSetId, [record]);
    }
  }

  const results: AdSetComputedMetrics[] = [];

  for (const [adSetId, records] of grouped.entries()) {
    const sorted = [...records].sort((a, b) => a.date.localeCompare(b.date));
    const latest = sorted[sorted.length - 1];
    if (!latest) continue;

    const status: AdSetStatus = statusOverrides[adSetId] ?? latest.status;
    const creativeRefreshed = refreshedOverrides[adSetId] ?? false;

    // MTD slice: last CURRENT_CYCLE_DAY days
    const mtdSlice = sorted.slice(-CURRENT_CYCLE_DAY);
    const mtdSpend = mtdSlice.reduce((sum, r) => sum + r.spend, 0);
    const mtdConversions = mtdSlice.reduce((sum, r) => sum + r.conversions, 0);
    const remainingMonthlyBudget = Math.max(0, latest.monthlyBudgetTarget - mtdSpend);

    // Last 3 days vs Prior 7-day rolling baseline
    const last3dSlice = sorted.slice(-3);
    const baseline7dSlice = sorted.slice(-10, -3);

    const last3d = summarizeWindow(last3dSlice, latest.channel);
    const baseline7d = summarizeWindow(baseline7dSlice, latest.channel);

    // If user marked creative refreshed, simulate fresh creative metrics immediately
    const effective3dFreq = creativeRefreshed
      ? latest.channel === 'Google Search'
        ? 1.0
        : 1.4
      : last3d.frequency;
    const effective3dCtr = creativeRefreshed ? baseline7d.ctr * 1.06 : last3d.ctr;
    const effective3dCpa = creativeRefreshed ? latest.targetCpa * 0.94 : last3d.cpa;

    const ctrDropPct =
      baseline7d.ctr > 0 ? ((baseline7d.ctr - effective3dCtr) / baseline7d.ctr) * 100 : 0;

    const cpaSpikePct =
      effective3dCpa !== null && latest.targetCpa > 0
        ? ((effective3dCpa - latest.targetCpa) / latest.targetCpa) * 100
        : null;

    const isZeroConversionHighSpend =
      !creativeRefreshed && last3d.conversions === 0 && last3d.spend >= latest.targetCpa * 2;

    // Fatigue Trifecta Logic
    const isFrequencyTripped =
      latest.channel !== 'Google Search' && effective3dFreq > 3.0;
    const isCtrTripped = ctrDropPct > 20;
    const isCpaTripped =
      isZeroConversionHighSpend || (cpaSpikePct !== null && cpaSpikePct > 25);

    const trippedCount =
      (isFrequencyTripped ? 1 : 0) +
      (isCtrTripped ? 1 : 0) +
      (isCpaTripped ? 1 : 0);

    let fatigueStatus: FatigueStatus = 'HEALTHY';
    if (trippedCount === 3 || (latest.channel === 'Google Search' && isZeroConversionHighSpend && isCtrTripped)) {
      fatigueStatus = 'CRITICAL FATIGUE';
    } else if (trippedCount === 2) {
      fatigueStatus = 'WARNING';
    }

    // Estimated Wasted Spend: last 3 days spend above targetCpa efficiency on CRITICAL FATIGUE
    const efficientSpendCap = last3d.conversions * latest.targetCpa;
    const estimatedWastedSpend =
      fatigueStatus === 'CRITICAL FATIGUE' && !creativeRefreshed
        ? Math.max(0, last3d.spend - efficientSpendCap)
        : 0;

    results.push({
      adSetId,
      adSetName: latest.adSetName,
      campaignName: latest.campaignName,
      channel: latest.channel,
      status,
      creativeRefreshed,
      monthlyBudgetTarget: latest.monthlyBudgetTarget,
      targetCpa: latest.targetCpa,
      mtdSpend,
      mtdConversions,
      remainingMonthlyBudget,
      last3dFrequency: effective3dFreq,
      last3dCtr: effective3dCtr,
      last3dCpa: effective3dCpa,
      last3dSpend: last3d.spend,
      last3dConversions: last3d.conversions,
      baseline7dFrequency: baseline7d.frequency,
      baseline7dCtr: baseline7d.ctr,
      baseline7dCpa: baseline7d.cpa,
      ctrDropPct,
      cpaSpikePct,
      isFrequencyTripped,
      isCtrTripped,
      isCpaTripped,
      isZeroConversionHighSpend,
      fatigueStatus,
      estimatedWastedSpend,
      dailyHistory: sorted,
    });
  }

  // Triage-First UX: CRITICAL FATIGUE -> WARNING -> HEALTHY, then highest wasted spend
  const severityRank: Record<FatigueStatus, number> = {
    'CRITICAL FATIGUE': 0,
    WARNING: 1,
    HEALTHY: 2,
  };

  return results.sort((a, b) => {
    // Active fatigued items before paused items of same severity
    const sevDiff = severityRank[a.fatigueStatus] - severityRank[b.fatigueStatus];
    if (sevDiff !== 0) return sevDiff;
    if (a.status !== b.status) return a.status === 'Active' ? -1 : 1;
    return b.estimatedWastedSpend - a.estimatedWastedSpend;
  });
}

export function computeDashboardKpis(adSets: AdSetComputedMetrics[]): DashboardKpis {
  const totalMtdSpend = adSets.reduce((sum, a) => sum + a.mtdSpend, 0);
  const totalMonthlyBudget = adSets.reduce((sum, a) => sum + a.monthlyBudgetTarget, 0);
  const totalMtdConversions = adSets.reduce((sum, a) => sum + a.mtdConversions, 0);

  const weightedTargetCpaSum = adSets.reduce(
    (sum, a) => sum + a.targetCpa * a.monthlyBudgetTarget,
    0
  );
  const overallTargetCpa =
    totalMonthlyBudget > 0 ? weightedTargetCpaSum / totalMonthlyBudget : 0;

  const activeAdSets = adSets.filter((a) => a.status === 'Active');
  const criticalCount = activeAdSets.filter((a) => a.fatigueStatus === 'CRITICAL FATIGUE').length;
  const warningCount = activeAdSets.filter((a) => a.fatigueStatus === 'WARNING').length;

  const estimatedWastedSpendAtRisk = activeAdSets.reduce(
    (sum, a) => sum + a.estimatedWastedSpend,
    0
  );

  const freedBudgetPool = adSets
    .filter((a) => a.status === 'Paused')
    .reduce((sum, a) => sum + a.remainingMonthlyBudget, 0);

  return {
    totalMtdSpend,
    totalMonthlyBudget,
    mtdSpendPct: totalMonthlyBudget > 0 ? (totalMtdSpend / totalMonthlyBudget) * 100 : 0,
    blendedCpa: computeCpa(totalMtdSpend, totalMtdConversions),
    overallTargetCpa,
    activeFatiguedCount: criticalCount + warningCount,
    criticalCount,
    warningCount,
    estimatedWastedSpendAtRisk,
    freedBudgetPool,
  };
}

export function computeChannelPacing(adSets: AdSetComputedMetrics[]): ChannelPacingSummary[] {
  const idealPacingPct = (CURRENT_CYCLE_DAY / TOTAL_CYCLE_DAYS) * 100;

  return CHANNELS.map((channel) => {
    const channelSets = adSets.filter((a) => a.channel === channel);
    const monthlyBudget = channelSets.reduce((sum, a) => sum + a.monthlyBudgetTarget, 0);
    const mtdSpend = channelSets.reduce((sum, a) => sum + a.mtdSpend, 0);
    const mtdConversions = channelSets.reduce((sum, a) => sum + a.mtdConversions, 0);
    const activeAdSets = channelSets.filter((a) => a.status === 'Active').length;

    const actualPacingPct = monthlyBudget > 0 ? (mtdSpend / monthlyBudget) * 100 : 0;
    const pacingVariancePct = actualPacingPct - idealPacingPct;

    let pacingLabel: PacingLabel = 'ON TRACK';
    if (pacingVariancePct > 7) {
      pacingLabel = 'OVER-PACING';
    } else if (pacingVariancePct < -7) {
      pacingLabel = 'UNDER-PACING';
    }

    // Healthy CPA: use healthy ad sets in channel, fallback to channel blended CPA
    const healthySets = channelSets.filter((a) => a.fatigueStatus === 'HEALTHY');
    const healthySpend = healthySets.reduce((sum, a) => sum + a.mtdSpend, 0);
    const healthyConv = healthySets.reduce((sum, a) => sum + a.mtdConversions, 0);
    const healthyCpa =
      computeCpa(healthySpend, healthyConv) ??
      computeCpa(mtdSpend, mtdConversions) ??
      100;

    return {
      channel,
      monthlyBudget,
      mtdSpend,
      actualPacingPct,
      idealPacingPct,
      pacingVariancePct,
      pacingLabel,
      healthyCpa,
      mtdConversions,
      activeAdSets,
    };
  });
}

export function simulateBudgetReallocation(
  adSets: AdSetComputedMetrics[],
  channelPacing: ChannelPacingSummary[],
  allocation: ReallocationAllocation,
  freedBudgetPool: number,
  manualShiftPool: number
): ReallocationSimulationResult {
  const totalReallocatedPool = freedBudgetPool + manualShiftPool;
  const remainingDaysRatio = (TOTAL_CYCLE_DAYS - CURRENT_CYCLE_DAY) / CURRENT_CYCLE_DAY;

  // Current trajectory (without reallocating freed/manual pool)
  let currentTotalSpend = 0;
  let currentTotalConv = 0;

  for (const adSet of adSets) {
    const projectedRemainingSpend =
      adSet.status === 'Active'
        ? Math.min(adSet.remainingMonthlyBudget, adSet.mtdSpend * remainingDaysRatio)
        : 0;
    const currentCpa =
      adSet.last3dCpa ?? computeCpa(adSet.mtdSpend, adSet.mtdConversions) ?? adSet.targetCpa * 1.4;
    const projectedRemainingConv = currentCpa > 0 ? projectedRemainingSpend / currentCpa : 0;

    currentTotalSpend += adSet.mtdSpend + projectedRemainingSpend;
    currentTotalConv += adSet.mtdConversions + projectedRemainingConv;
  }

  // Simulated trajectory: add reallocated dollars to each channel at that channel's healthy CPA
  let addedSimulatedConv = 0;
  let addedSimulatedSpend = 0;

  for (const summary of channelPacing) {
    const addedDollars = allocation[summary.channel];
    if (addedDollars > 0 && summary.healthyCpa > 0) {
      addedSimulatedSpend += addedDollars;
      addedSimulatedConv += addedDollars / summary.healthyCpa;
    }
  }

  const simulatedTotalSpend = currentTotalSpend + addedSimulatedSpend;
  const simulatedTotalConv = currentTotalConv + addedSimulatedConv;

  const currentBlendedCpa = computeCpa(currentTotalSpend, currentTotalConv);
  const simulatedBlendedCpa = computeCpa(simulatedTotalSpend, simulatedTotalConv);
  const cpaDelta =
    currentBlendedCpa !== null && simulatedBlendedCpa !== null
      ? simulatedBlendedCpa - currentBlendedCpa
      : null;

  return {
    currentProjectedConversions: Math.round(currentTotalConv),
    simulatedProjectedConversions: Math.round(simulatedTotalConv),
    netAdditionalConversions: Math.round(simulatedTotalConv - currentTotalConv),
    currentBlendedCpa,
    simulatedBlendedCpa,
    cpaDelta,
    totalReallocatedPool,
  };
}

export function formatCurrency(value: number, decimals = 0): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value);
}

