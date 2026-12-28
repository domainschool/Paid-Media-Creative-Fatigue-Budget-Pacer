import type { DashboardKpis } from '../types/adMedia';
import { formatCurrency } from '../utils/fatigueEngine';
import { InkFramedCard } from './InkFramedCard';
import { StampedStatusPill } from './StampedStatusPill';

interface KpiSummaryRowProps {
  kpis: DashboardKpis;
}

export function KpiSummaryRow({ kpis }: KpiSummaryRowProps) {
  const cpaVariancePct =
    kpis.blendedCpa !== null && kpis.overallTargetCpa > 0
      ? ((kpis.blendedCpa - kpis.overallTargetCpa) / kpis.overallTargetCpa) * 100
      : null;

  const isCpaOverTarget = cpaVariancePct !== null && cpaVariancePct > 5;

  return (
    <section
      aria-label="Key Performance Indicators"
      className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5"
    >
      <InkFramedCard
        eyebrow="MTD SPEND VS BUDGET"
        metric={formatCurrency(kpis.totalMtdSpend)}
        sublabel={`OF ${formatCurrency(kpis.totalMonthlyBudget)} TARGET (${kpis.mtdSpendPct.toFixed(1)}%)`}
        badge={
          <StampedStatusPill tone="info">
            {kpis.mtdSpendPct.toFixed(0)}% PACED
          </StampedStatusPill>
        }
      />

      <InkFramedCard
        eyebrow="BLENDED CPA"
        metric={kpis.blendedCpa !== null ? formatCurrency(kpis.blendedCpa, 2) : 'No Conv.'}
        sublabel={`TARGET: ${formatCurrency(kpis.overallTargetCpa, 2)}`}
        badge={
          cpaVariancePct !== null ? (
            <StampedStatusPill tone={isCpaOverTarget ? 'destructive' : 'success'}>
              {cpaVariancePct > 0 ? `+${cpaVariancePct.toFixed(1)}%` : `${cpaVariancePct.toFixed(1)}%`}
            </StampedStatusPill>
          ) : (
            <StampedStatusPill tone="warning">NO DATA</StampedStatusPill>
          )
        }
      />

      <InkFramedCard
        eyebrow="ACTIVE FATIGUED AD SETS"
        metric={`${kpis.activeFatiguedCount}`}
        sublabel={`${kpis.criticalCount} CRITICAL · ${kpis.warningCount} WARNING`}
        accentHeader={kpis.criticalCount > 0 ? 'yellow' : 'lime'}
        badge={
          <span className="font-mono text-[10px] font-bold">
            {kpis.criticalCount > 0 ? 'TRIAGE NOW' : 'ALL CLEAR'}
          </span>
        }
      />

      <InkFramedCard
        eyebrow="WASTED SPEND AT RISK (3D)"
        metric={formatCurrency(kpis.estimatedWastedSpendAtRisk)}
        sublabel={
          kpis.freedBudgetPool > 0
            ? `${formatCurrency(kpis.freedBudgetPool)} FREED TO REALLOCATE`
            : 'PAUSE CRITICAL SETS TO STOP BLEED'
        }
        accentHeader={kpis.estimatedWastedSpendAtRisk > 0 ? 'red' : 'lime'}
        badge={
          <span className="font-mono text-[10px] font-bold">
            {kpis.estimatedWastedSpendAtRisk > 0 ? 'BLEEDING' : 'PROTECTED'}
          </span>
        }
      />
    </section>
  );
}

