import { X } from 'lucide-react';
import type { AdSetComputedMetrics } from '../types/adMedia';
import { computeCpa, computeCtr, computeFrequency, formatCurrency } from '../utils/fatigueEngine';
import { StampedStatusPill } from './StampedStatusPill';

interface AdSetDetailDrawerProps {
  adSet: AdSetComputedMetrics | null;
  onClose: () => void;
}

export function AdSetDetailDrawer({ adSet, onClose }: AdSetDetailDrawerProps) {
  if (!adSet) return null;

  const recent10Days = adSet.dailyHistory.slice(-10).reverse();

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#0A0A0A]/75"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`Ad Set Diagnostics: ${adSet.adSetName}`}
    >
      <div
        className="w-full max-w-2xl bg-[#FFFDF0] border-l-[3px] border-[#0A0A0A] h-full overflow-y-auto flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Bar */}
        <div className="bg-[#FFF4B8] border-b-[2.5px] border-[#0A0A0A] p-5 flex items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <StampedStatusPill tone="inverted">{adSet.channel}</StampedStatusPill>
              <StampedStatusPill
                tone={
                  adSet.fatigueStatus === 'CRITICAL FATIGUE'
                    ? 'destructive'
                    : adSet.fatigueStatus === 'WARNING'
                      ? 'warning'
                      : 'success'
                }
              >
                {adSet.fatigueStatus}
              </StampedStatusPill>
            </div>
            <h2 className="text-[20px] font-bold tracking-[-0.02em] text-[#0A0A0A]">
              {adSet.adSetName}
            </h2>
            <p className="font-mono text-[11px] text-[#525252] mt-0.5">{adSet.campaignName}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close inspector"
            className="neo-btn bg-white p-2 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Trifecta Diagnostic Breakdown */}
        <div className="p-5 flex flex-col gap-5">
          <div>
            <div className="font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-[#525252] mb-2">
              FATIGUE TRIFECTA CHECK (3-DAY AVG VS 7-DAY BASELINE)
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="neo-card p-3.5 bg-white">
                <div className="font-mono text-[10px] font-bold uppercase text-[#525252]">
                  1. FREQUENCY
                </div>
                <div className="text-[20px] font-bold mt-1">
                  {adSet.last3dFrequency.toFixed(2)}x
                </div>
                <div className="mt-1.5">
                  <StampedStatusPill tone={adSet.isFrequencyTripped ? 'destructive' : 'success'}>
                    {adSet.isFrequencyTripped ? 'TRIPPED (>3.0)' : 'WITHIN LIMIT'}
                  </StampedStatusPill>
                </div>
              </div>

              <div className="neo-card p-3.5 bg-white">
                <div className="font-mono text-[10px] font-bold uppercase text-[#525252]">
                  2. CTR DECAY
                </div>
                <div className="text-[20px] font-bold mt-1">
                  {adSet.ctrDropPct > 0
                    ? `-${adSet.ctrDropPct.toFixed(1)}%`
                    : `+${Math.abs(adSet.ctrDropPct).toFixed(1)}%`}
                </div>
                <div className="mt-1.5">
                  <StampedStatusPill tone={adSet.isCtrTripped ? 'destructive' : 'success'}>
                    {adSet.isCtrTripped ? 'TRIPPED (>20%)' : 'STABLE'}
                  </StampedStatusPill>
                </div>
              </div>

              <div className="neo-card p-3.5 bg-white">
                <div className="font-mono text-[10px] font-bold uppercase text-[#525252]">
                  3. CPA INFLATION
                </div>
                <div className="text-[20px] font-bold mt-1">
                  {adSet.last3dCpa !== null ? formatCurrency(adSet.last3dCpa, 2) : 'No Conv.'}
                </div>
                <div className="mt-1.5">
                  <StampedStatusPill tone={adSet.isCpaTripped ? 'destructive' : 'success'}>
                    {adSet.isCpaTripped ? 'TRIPPED (>25%)' : 'ON TARGET'}
                  </StampedStatusPill>
                </div>
              </div>
            </div>
          </div>

          {/* 10-Day Daily Ledger */}
          <div>
            <div className="font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-[#525252] mb-2">
              LAST 10 DAYS DAILY LEDGER
            </div>
            <div className="neo-card bg-white overflow-x-auto">
              <table className="w-full border-collapse text-left font-mono text-[11px]">
                <thead>
                  <tr className="bg-[#FFF4B8] border-b-2 border-[#0A0A0A] uppercase">
                    <th className="py-2 px-3 border-r border-[#0A0A0A]">Date</th>
                    <th className="py-2 px-3 border-r border-[#0A0A0A]">Spend</th>
                    <th className="py-2 px-3 border-r border-[#0A0A0A]">Freq</th>
                    <th className="py-2 px-3 border-r border-[#0A0A0A]">CTR</th>
                    <th className="py-2 px-3 border-r border-[#0A0A0A]">Conv.</th>
                    <th className="py-2 px-3">CPA</th>
                  </tr>
                </thead>
                <tbody>
                  {recent10Days.map((row) => {
                    const ctr = computeCtr(row.clicks, row.impressions);
                    const freq = computeFrequency(row.impressions, row.reach, row.channel);
                    const cpa = computeCpa(row.spend, row.conversions);
                    return (
                      <tr key={row.date} className="border-b border-[#0A0A0A]">
                        <td className="py-2 px-3 border-r border-[#0A0A0A] font-bold">{row.date}</td>
                        <td className="py-2 px-3 border-r border-[#0A0A0A]">
                          {formatCurrency(row.spend, 2)}
                        </td>
                        <td className="py-2 px-3 border-r border-[#0A0A0A]">{freq.toFixed(2)}x</td>
                        <td className="py-2 px-3 border-r border-[#0A0A0A]">{ctr.toFixed(2)}%</td>
                        <td className="py-2 px-3 border-r border-[#0A0A0A]">{row.conversions}</td>
                        <td className="py-2 px-3 font-bold">
                          {cpa !== null ? formatCurrency(cpa, 2) : 'No Conv.'}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

