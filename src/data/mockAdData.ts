import type { Channel, DailyAdRecord } from '../types/adMedia';

interface AdSetSeed {
  adSetId: string;
  channel: Channel;
  campaignName: string;
  adSetName: string;
  monthlyBudgetTarget: number;
  targetCpa: number;
  baseDailySpend: number;
  baseCtr: number; // percentage e.g. 2.1
  baseCvr: number; // click-to-conversion rate e.g. 0.08
  baseCpc: number;
  baseFrequency: number;
  pattern: 'healthy' | 'critical_fatigue' | 'warning_fatigue' | 'over_pacing' | 'under_pacing' | 'zero_conv_bleed';
}

const AD_SET_SEEDS: AdSetSeed[] = [
  // META (4 Ad Sets)
  {
    adSetId: 'meta-1',
    channel: 'Meta',
    campaignName: 'Q4 Demand Gen — Retargeting',
    adSetName: 'IG Reels — UGC Founder Story v2',
    monthlyBudgetTarget: 12000,
    targetCpa: 85,
    baseDailySpend: 420,
    baseCtr: 2.25,
    baseCvr: 0.068,
    baseCpc: 4.8,
    baseFrequency: 1.7,
    pattern: 'critical_fatigue', // Frequency 1.7 -> 4.9, CTR drops >35%, CPA spikes >55%
  },
  {
    adSetId: 'meta-2',
    channel: 'Meta',
    campaignName: 'Q4 Demand Gen — Prospecting',
    adSetName: 'FB Feed — ROI Calculator Carousel',
    monthlyBudgetTarget: 11000,
    targetCpa: 95,
    baseDailySpend: 510,
    baseCtr: 1.85,
    baseCvr: 0.062,
    baseCpc: 5.2,
    baseFrequency: 1.6,
    pattern: 'over_pacing', // Spending ~139% of ideal daily pace
  },
  {
    adSetId: 'meta-3',
    channel: 'Meta',
    campaignName: 'Q4 Demand Gen — Lookalikes',
    adSetName: 'IG Stories — 15s Product Teaser',
    monthlyBudgetTarget: 7500,
    targetCpa: 90,
    baseDailySpend: 255,
    baseCtr: 1.95,
    baseCvr: 0.064,
    baseCpc: 5.1,
    baseFrequency: 1.8,
    pattern: 'warning_fatigue', // 2 of 3 conditions tripped
  },
  {
    adSetId: 'meta-4',
    channel: 'Meta',
    campaignName: 'Q4 Demand Gen — Prospecting',
    adSetName: 'FB Static — Customer Proof Grid',
    monthlyBudgetTarget: 8500,
    targetCpa: 88,
    baseDailySpend: 280,
    baseCtr: 2.1,
    baseCvr: 0.072,
    baseCpc: 5.4,
    baseFrequency: 1.5,
    pattern: 'healthy',
  },

  // GOOGLE SEARCH (4 Ad Sets)
  {
    adSetId: 'gsearch-1',
    channel: 'Google Search',
    campaignName: 'Search — High-Intent Non-Brand',
    adSetName: 'Exact — Paid Media Analytics Software',
    monthlyBudgetTarget: 16000,
    targetCpa: 78,
    baseDailySpend: 530,
    baseCtr: 6.4,
    baseCvr: 0.115,
    baseCpc: 7.9,
    baseFrequency: 1.0,
    pattern: 'healthy',
  },
  {
    adSetId: 'gsearch-2',
    channel: 'Google Search',
    campaignName: 'Search — Brand Defense',
    adSetName: 'Exact — Brand Core Terms',
    monthlyBudgetTarget: 11000,
    targetCpa: 52,
    baseDailySpend: 365,
    baseCtr: 14.2,
    baseCvr: 0.19,
    baseCpc: 8.6,
    baseFrequency: 1.0,
    pattern: 'healthy',
  },
  {
    adSetId: 'gsearch-3',
    channel: 'Google Search',
    campaignName: 'Search — Competitor Conquesting',
    adSetName: 'Phrase — Competitor Alternatives',
    monthlyBudgetTarget: 9500,
    targetCpa: 105,
    baseDailySpend: 195,
    baseCtr: 4.8,
    baseCvr: 0.088,
    baseCpc: 8.1,
    baseFrequency: 1.0,
    pattern: 'under_pacing', // Spending ~61% of ideal daily pace
  },
  {
    adSetId: 'gsearch-4',
    channel: 'Google Search',
    campaignName: 'Search — Broad Match Expansion',
    adSetName: 'Broad — Marketing Automation Tools',
    monthlyBudgetTarget: 8500,
    targetCpa: 95,
    baseDailySpend: 290,
    baseCtr: 3.6,
    baseCvr: 0.075,
    baseCpc: 7.5,
    baseFrequency: 1.0,
    pattern: 'zero_conv_bleed', // Zero conversions last 3 days with high spend
  },

  // LINKEDIN (4 Ad Sets)
  {
    adSetId: 'li-1',
    channel: 'LinkedIn',
    campaignName: 'ABM — VP of Sales North America',
    adSetName: 'Video Ad #2 — Pipeline Velocity Demo',
    monthlyBudgetTarget: 9000,
    targetCpa: 135,
    baseDailySpend: 325,
    baseCtr: 1.45,
    baseCvr: 0.095,
    baseCpc: 11.2,
    baseFrequency: 1.6,
    pattern: 'critical_fatigue', // Frequency 1.6 -> 5.3, CTR drops >45%, CPA spikes >70%
  },
  {
    adSetId: 'li-2',
    channel: 'LinkedIn',
    campaignName: 'ABM — Demand Gen Leaders',
    adSetName: 'Document Ad — 2026 CAC Benchmark',
    monthlyBudgetTarget: 7500,
    targetCpa: 125,
    baseDailySpend: 265,
    baseCtr: 1.62,
    baseCvr: 0.102,
    baseCpc: 11.8,
    baseFrequency: 1.5,
    pattern: 'critical_fatigue', // Frequency 1.5 -> 4.6, CTR drops >35%, CPA spikes >50%
  },
  {
    adSetId: 'li-3',
    channel: 'LinkedIn',
    campaignName: 'ABM — RevOps & Growth',
    adSetName: 'Single Image — Attribution Playbook',
    monthlyBudgetTarget: 6500,
    targetCpa: 130,
    baseDailySpend: 215,
    baseCtr: 1.38,
    baseCvr: 0.098,
    baseCpc: 11.6,
    baseFrequency: 1.7,
    pattern: 'healthy',
  },
  {
    adSetId: 'li-4',
    channel: 'LinkedIn',
    campaignName: 'ABM — Enterprise Retargeting',
    adSetName: 'Thought Leader Ad — CEO Breakdown',
    monthlyBudgetTarget: 5500,
    targetCpa: 120,
    baseDailySpend: 180,
    baseCtr: 1.75,
    baseCvr: 0.108,
    baseCpc: 11.4,
    baseFrequency: 1.8,
    pattern: 'healthy',
  },
];

/**
 * Deterministic pseudo-random wave so the dataset is reproducible across reloads
 * without Math.random() drift.
 */
function deterministicNoise(seedIndex: number, dayIndex: number): number {
  const x = Math.sin((seedIndex + 1) * 19.37 + (dayIndex + 1) * 7.13) * 10000;
  return (x - Math.floor(x)) * 2 - 1; // [-1, 1]
}

function formatDateOffset(daysAgo: number): string {
  // Fixed 30-day cycle anchored to Day 22 of a 30-day month (2026-12-22)
  const anchor = new Date(Date.UTC(2026, 11, 22));
  anchor.setUTCDate(anchor.getUTCDate() - daysAgo);
  return anchor.toISOString().slice(0, 10);
}

export const CURRENT_CYCLE_DAY = 22;
export const TOTAL_CYCLE_DAYS = 30;

export function generateMockAdData(): DailyAdRecord[] {
  const records: DailyAdRecord[] = [];
  const totalDays = 30;

  AD_SET_SEEDS.forEach((seed, seedIdx) => {
    for (let dayIdx = 0; dayIdx < totalDays; dayIdx++) {
      // dayIdx 0 is oldest (29 days ago), dayIdx 29 is most recent (today)
      const daysAgo = totalDays - 1 - dayIdx;
      const date = formatDateOffset(daysAgo);
      const noise = deterministicNoise(seedIdx, dayIdx);

      let spend = seed.baseDailySpend * (1 + noise * 0.08);
      let ctr = seed.baseCtr * (1 + noise * 0.05);
      let cvr = seed.baseCvr * (1 + noise * 0.06);
      let frequency = seed.channel === 'Google Search' ? 1.0 : seed.baseFrequency * (1 + noise * 0.05);

      // Apply engineered patterns over the last 10 days (dayIdx 20..29)
      if (seed.pattern === 'critical_fatigue' && dayIdx >= 20) {
        const progress = (dayIdx - 19) / 10; // 0.1 -> 1.0
        frequency = seed.baseFrequency + progress * 3.5; // climbs to ~5.0+
        ctr = seed.baseCtr * (1 - progress * 0.48); // drops >40%
        cvr = seed.baseCvr * (1 - progress * 0.32);
        spend = seed.baseDailySpend * (1 + progress * 0.14);
      } else if (seed.pattern === 'warning_fatigue' && dayIdx >= 22) {
        const progress = (dayIdx - 21) / 8;
        frequency = seed.baseFrequency + progress * 1.9; // climbs above 3.2
        ctr = seed.baseCtr * (1 - progress * 0.28); // drops >22%
        // CPA stays near target so only 2 of 3 conditions trip
        cvr = seed.baseCvr * (1 + progress * 0.12);
      } else if (seed.pattern === 'zero_conv_bleed' && dayIdx >= 27) {
        // Last 3 days: high spend, CTR drops, 0 conversions
        ctr = seed.baseCtr * 0.65;
        cvr = 0;
        spend = seed.baseDailySpend * 1.15;
      }

      const cpc = seed.baseCpc * (seed.pattern === 'critical_fatigue' && dayIdx >= 20 ? 1.25 : 1 + noise * 0.04);
      const clicks = Math.max(1, Math.round(spend / cpc));
      const impressions = Math.max(clicks, Math.round(clicks / (ctr / 100)));
      const reach =
        seed.channel === 'Google Search'
          ? impressions
          : Math.max(1, Math.round(impressions / Math.max(1, frequency)));
      const conversions = cvr === 0 ? 0 : Math.max(1, Math.round(clicks * cvr));

      records.push({
        date,
        channel: seed.channel,
        campaignName: seed.campaignName,
        adSetId: seed.adSetId,
        adSetName: seed.adSetName,
        monthlyBudgetTarget: seed.monthlyBudgetTarget,
        spend: Number(spend.toFixed(2)),
        impressions,
        reach,
        clicks,
        conversions,
        targetCpa: seed.targetCpa,
        status: 'Active',
      });
    }
  });

  return records;
}

export const INITIAL_MOCK_AD_DATA: DailyAdRecord[] = generateMockAdData();

