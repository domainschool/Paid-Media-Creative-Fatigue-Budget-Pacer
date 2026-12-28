import { Pause, Play, RefreshCw, Eye } from 'lucide-react';
import type { AdSetComputedMetrics, Channel, FatigueStatus } from '../types/adMedia';
import { CHANNELS, formatCurrency } from '../utils/fatigueEngine';
import { HardOffsetButton } from './HardOffsetButton';
import { StampedStatusPill, type PillTone } from './StampedStatusPill';

interface FatigueActionQueueProps {
  adSets: AdSetComputedMetrics[];
  channelFilter: Channel | 'All';
  onChannelFilterChange: (channel: Channel | 'All') => void;
  fatigueFilter: FatigueStatus | 'All';
  onFatigueFilterChange: (status: FatigueStatus | 'All') => void;
  onTogglePause: (adSetId: string) => void;
  onMarkRefreshed: (adSetId: string) => void;
  onInspectAdSet: (adSetId: string) => void;
}

const FATIGUE_OPTIONS: Array<FatigueStatus | 'All'> = [
  'All',
  'CRITICAL FATIGUE',
  'WARNING',
  'HEALTHY',
];

function getChannelTone(channel: Channel): PillTone {
  switch (channel) {
    case 'Meta':
      return 'violet';
    case 'Google Search':
      return 'info';
    case 'LinkedIn':
      return 'neutral';
  }
}

function getFatigueTone(status: FatigueStatus): PillTone {
  switch (status) {
    case 'CRITICAL FATIGUE':
      return 'destructive';
    case 'WARNING':
      return 'warning';
    case 'HEALTHY':
      return 'success';
  }
}

export function FatigueActionQueue({
  adSets,
  channelFilter,
  onChannelFilterChange,
  fatigueFilter,
  onFatigueFilterChange,
  onTogglePause,
  onMarkRefreshed,
  onInspectAdSet,
}: FatigueActionQueueProps) {
  return (
    <section aria-label="Creative Fatigue Action Queue" className="neo-card-lg bg-white">
      {/* Header & Filter Toolbar */}
      <div className="p-5 border-b-[2.5px] border-[#0A0A0A] flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-[#525252]">
              TRIAGE-FIRST QUEUE · SORTED BY SEVERITY
            </div>
            <h2 className="text-[20px] font-bold tracking-[-0.02em] text-[#0A0A0A]">
              Creative Fatigue Action Queue ({adSets.length})
            </h2>
          </div>
          <div className="font-mono text-[11px] bg-[#FFF4B8] border-2 border-[#0A0A0A] px-3 py-1.5 font-semibold">
            WINDOW: LAST 3 DAYS VS. 7-DAY BASELINE
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          {/* Channel Filter Pills */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.06em] text-[#525252] mr-1">
              CHANNEL:
            </span>
            {(['All', ...CHANNELS] as const).map((ch) => {
              const active = channelFilter === ch;
              return (
                <button
                  key={ch}
                  type="button"
                  onClick={() => onChannelFilterChange(ch)}
                  className={`px-2.5 py-1 border-2 border-[#0A0A0A] font-mono text-[11px] font-bold uppercase tracking-[0.05em] cursor-pointer transition-colors ${
                    active
                      ? 'bg-[#0A0A0A] text-[#C4F82A]'
                      : 'bg-[#FFFDF0] text-[#0A0A0A] hover:bg-[#FFF4B8]'
                  }`}
                >
                  {ch}
                </button>
              );
            })}
          </div>

          {/* Fatigue Status Filter Pills */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.06em] text-[#525252] mr-1">
              STATUS:
            </span>
            {FATIGUE_OPTIONS.map((st) => {
              const active = fatigueFilter === st;
              return (
                <button
                  key={st}
                  type="button"
                  onClick={() => onFatigueFilterChange(st)}
                  className={`px-2.5 py-1 border-2 border-[#0A0A0A] font-mono text-[11px] font-bold uppercase tracking-[0.05em] cursor-pointer transition-colors ${
                    active
                      ? 'bg-[#0A0A0A] text-[#C4F82A]'
                      : 'bg-white text-[#0A0A0A] hover:bg-[#FFF4B8]'
                  }`}
                >
                  {st}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="bg-[#FFF4B8] border-b-[2.5px] border-[#0A0A0A] font-mono text-[11px] font-bold uppercase tracking-[0.06em] text-[#0A0A0A]">
              <th className="py-3 px-4 border-r-2 border-[#0A0A0A]">Ad Set &amp; Channel</th>
              <th className="py-3 px-3 border-r-2 border-[#0A0A0A]">Freq (3D)</th>
              <th className="py-3 px-3 border-r-2 border-[#0A0A0A]">3D CTR vs 7D</th>
              <th className="py-3 px-3 border-r-2 border-[#0A0A0A]">3D CPA vs Target</th>
              <th className="py-3 px-3 border-r-2 border-[#0A0A0A]">Fatigue Status</th>
              <th className="py-3 px-3 border-r-2 border-[#0A0A0A]">Wasted (3D)</th>
              <th className="py-3 px-4">Actions</th>
            </tr>
          </thead>
          <tbody>
            {adSets.length === 0 ? (
              <tr>
                <td colSpan={7} className="p-8 text-center font-mono text-[12px] text-[#525252]">
                  NO AD SETS MATCH THE CURRENT FILTERS.
                </td>
              </tr>
            ) : (
              adSets.map((item) => {
                const isPaused = item.status === 'Paused';
                return (
                  <tr
                    key={item.adSetId}
                    className={`border-b-2 border-[#0A0A0A] transition-colors ${
                      isPaused
                        ? 'bg-[#F5F5F0] opacity-75'
                        : item.fatigueStatus === 'CRITICAL FATIGUE'
                          ? 'bg-[#FFF5F5] hover:bg-[#FFE8E8]'
                          : 'bg-white hover:bg-[#FFFDF0]'
                    }`}
                  >
                    {/* Ad Set & Channel */}
                    <td className="py-3.5 px-4 border-r-2 border-[#0A0A0A] align-top">
                      <div className="flex items-center gap-2 mb-1 flex-wrap">
                        <StampedStatusPill tone={getChannelTone(item.channel)}>
                          {item.channel}
                        </StampedStatusPill>
                        {isPaused && <StampedStatusPill tone="inverted">PAUSED</StampedStatusPill>}
                        {item.creativeRefreshed && (
                          <StampedStatusPill tone="success">REFRESHED</StampedStatusPill>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => onInspectAdSet(item.adSetId)}
                        className="text-left font-bold text-[14px] text-[#0A0A0A] hover:underline cursor-pointer block"
                      >
                        {item.adSetName}
                      </button>
                      <div className="font-mono text-[11px] text-[#525252] mt-0.5">
                        {item.campaignName}
                      </div>
                    </td>

                    {/* Frequency */}
                    <td className="py-3.5 px-3 border-r-2 border-[#0A0A0A] font-mono align-top">
                      <div
                        className={`text-[14px] font-bold ${
                          item.isFrequencyTripped ? 'text-[#FF3B30]' : 'text-[#0A0A0A]'
                        }`}
                      >
                        {item.last3dFrequency.toFixed(2)}x
                      </div>
                      <div className="text-[10px] text-[#525252]">
                        {item.channel === 'Google Search'
                          ? 'INTENT (FIXED 1.0)'
                          : `7D: ${item.baseline7dFrequency.toFixed(2)}x`}
                      </div>
                    </td>

                    {/* 3D CTR */}
                    <td className="py-3.5 px-3 border-r-2 border-[#0A0A0A] font-mono align-top">
                      <div className="text-[14px] font-bold text-[#0A0A0A]">
                        {item.last3dCtr.toFixed(2)}%
                      </div>
                      <div
                        className={`text-[11px] font-bold ${
                          item.isCtrTripped
                            ? 'text-[#FF3B30]'
                            : item.ctrDropPct < 0
                              ? 'text-[#0A0A0A]'
                              : 'text-[#525252]'
                        }`}
                      >
                        {item.ctrDropPct > 0
                          ? `-${item.ctrDropPct.toFixed(1)}% vs 7D`
                          : `+${Math.abs(item.ctrDropPct).toFixed(1)}% vs 7D`}
                      </div>
                    </td>

                    {/* 3D CPA */}
                    <td className="py-3.5 px-3 border-r-2 border-[#0A0A0A] font-mono align-top">
                      <div
                        className={`text-[14px] font-bold ${
                          item.isCpaTripped ? 'text-[#FF3B30]' : 'text-[#0A0A0A]'
                        }`}
                      >
                        {item.last3dCpa !== null ? formatCurrency(item.last3dCpa, 2) : 'No Conv.'}
                      </div>
                      <div className="text-[10px] text-[#525252]">
                        TARGET: {formatCurrency(item.targetCpa, 0)}
                        {item.cpaSpikePct !== null && (
                          <span className={item.isCpaTripped ? ' text-[#FF3B30] font-bold' : ''}>
                            {' '}
                            ({item.cpaSpikePct > 0 ? `+${item.cpaSpikePct.toFixed(0)}%` : `${item.cpaSpikePct.toFixed(0)}%`})
                          </span>
                        )}
                      </div>
                    </td>

                    {/* Fatigue Status */}
                    <td className="py-3.5 px-3 border-r-2 border-[#0A0A0A] align-top">
                      <StampedStatusPill tone={getFatigueTone(item.fatigueStatus)}>
                        {item.fatigueStatus}
                      </StampedStatusPill>
                      {item.isZeroConversionHighSpend && (
                        <div className="font-mono text-[10px] font-bold text-[#FF3B30] mt-1">
                          0 CONV. HIGH SPEND
                        </div>
                      )}
                    </td>

                    {/* Wasted Spend */}
                    <td className="py-3.5 px-3 border-r-2 border-[#0A0A0A] font-mono align-top">
                      <div
                        className={`text-[14px] font-bold ${
                          item.estimatedWastedSpend > 0 && !isPaused
                            ? 'text-[#FF3B30]'
                            : 'text-[#525252]'
                        }`}
                      >
                        {item.estimatedWastedSpend > 0
                          ? formatCurrency(item.estimatedWastedSpend)
                          : '$0'}
                      </div>
                      {isPaused && item.estimatedWastedSpend > 0 && (
                        <div className="text-[10px] text-[#0A0A0A] font-bold">BLEED STOPPED</div>
                      )}
                    </td>

                    {/* Actions */}
                    <td className="py-3.5 px-4 align-top">
                      <div className="flex flex-wrap items-center gap-2">
                        <HardOffsetButton
                          size="sm"
                          variant={isPaused ? 'secondary' : 'primary'}
                          onClick={() => onTogglePause(item.adSetId)}
                        >
                          {isPaused ? (
                            <>
                              <Play className="w-3.5 h-3.5" /> Resume
                            </>
                          ) : (
                            <>
                              <Pause className="w-3.5 h-3.5" /> Pause
                            </>
                          )}
                        </HardOffsetButton>

                        <HardOffsetButton
                          size="sm"
                          variant="neutral"
                          disabled={item.creativeRefreshed}
                          onClick={() => onMarkRefreshed(item.adSetId)}
                          title="Mark creative as rotated/refreshed"
                        >
                          <RefreshCw className="w-3.5 h-3.5" />
                          {item.creativeRefreshed ? 'Refreshed' : 'Refresh'}
                        </HardOffsetButton>

                        <button
                          type="button"
                          onClick={() => onInspectAdSet(item.adSetId)}
                          aria-label={`Inspect ${item.adSetName}`}
                          className="p-1.5 border-2 border-[#0A0A0A] bg-[#FFFDF0] hover:bg-[#C4F82A] cursor-pointer"
                        >
                          <Eye className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}

