import { RotateCcw, TrendingUp, ArrowRight } from 'lucide-react';
import type {
  Channel,
  ChannelPacingSummary,
  PacingLabel,
  ReallocationAllocation,
  ReallocationSimulationResult,
} from '../types/adMedia';
import { CHANNELS, formatCurrency } from '../utils/fatigueEngine';
import { CURRENT_CYCLE_DAY, TOTAL_CYCLE_DAYS } from '../data/mockAdData';
import { HardOffsetButton } from './HardOffsetButton';
import { StampedStatusPill, type PillTone } from './StampedStatusPill';

interface BudgetPacerSimulatorProps {
  channelPacing: ChannelPacingSummary[];
  freedBudgetPool: number;
  manualShiftPool: number;
  onManualShiftPoolChange: (value: number) => void;
  allocationWeights: ReallocationAllocation;
  allocationDollars: ReallocationAllocation;
  onUpdateChannelWeight: (channel: Channel, value: number) => void;
  simulation: ReallocationSimulationResult;
  onResetSimulation: () => void;
}

function getPacingTone(label: PacingLabel): PillTone {
  switch (label) {
    case 'OVER-PACING':
      return 'destructive';
    case 'UNDER-PACING':
      return 'warning';
    case 'ON TRACK':
      return 'success';
  }
}

export function BudgetPacerSimulator({
  channelPacing,
  freedBudgetPool,
  manualShiftPool,
  onManualShiftPoolChange,
  allocationWeights,
  allocationDollars,
  onUpdateChannelWeight,
  simulation,
  onResetSimulation,
}: BudgetPacerSimulatorProps) {
  const idealPct = (CURRENT_CYCLE_DAY / TOTAL_CYCLE_DAYS) * 100;

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
      {/* Left Column: Channel Pacing Overview */}
      <section className="xl:col-span-5 neo-card-lg bg-white flex flex-col">
        <div className="p-5 border-b-[2.5px] border-[#0A0A0A] bg-[#FFF4B8]">
          <div className="font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-[#525252]">
            DAY {CURRENT_CYCLE_DAY} OF {TOTAL_CYCLE_DAYS} · IDEAL PACE: {idealPct.toFixed(1)}%
          </div>
          <h2 className="text-[20px] font-bold tracking-[-0.02em] text-[#0A0A0A]">
            Channel Pacing Overview
          </h2>
        </div>

        <div className="p-5 flex flex-col gap-5">
          {channelPacing.map((ch) => {
            const barWidth = Math.min(100, Math.max(0, ch.actualPacingPct));
            return (
              <div
                key={ch.channel}
                className="border-2 border-[#0A0A0A] p-4 bg-[#FFFDF0] flex flex-col gap-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <div className="font-bold text-[16px] text-[#0A0A0A]">{ch.channel}</div>
                    <div className="font-mono text-[11px] text-[#525252]">
                      HEALTHY CPA: {formatCurrency(ch.healthyCpa, 2)} · {ch.activeAdSets} ACTIVE SETS
                    </div>
                  </div>
                  <StampedStatusPill tone={getPacingTone(ch.pacingLabel)}>
                    {ch.pacingLabel}
                  </StampedStatusPill>
                </div>

                {/* Progress Bar with Ideal Pace Marker */}
                <div className="relative h-6 bg-white border-2 border-[#0A0A0A]">
                  <div
                    className={`h-full border-r-2 border-[#0A0A0A] transition-all duration-150 ${
                      ch.pacingLabel === 'OVER-PACING'
                        ? 'bg-[#FF3B30]'
                        : ch.pacingLabel === 'UNDER-PACING'
                          ? 'bg-[#FFD60A]'
                          : 'bg-[#C4F82A]'
                    }`}
                    style={{ width: `${barWidth}%` }}
                  />
                  {/* Ideal Pacing Vertical Marker */}
                  <div
                    className="absolute top-0 bottom-0 w-[3px] bg-[#0A0A0A]"
                    style={{ left: `${idealPct}%` }}
                    title={`Ideal Pacing: ${idealPct.toFixed(1)}%`}
                  />
                </div>

                <div className="flex items-center justify-between font-mono text-[11px] font-bold">
                  <span>
                    MTD: {formatCurrency(ch.mtdSpend)} / {formatCurrency(ch.monthlyBudget)}
                  </span>
                  <span>
                    ACTUAL: {ch.actualPacingPct.toFixed(1)}% (
                    {ch.pacingVariancePct >= 0
                      ? `+${ch.pacingVariancePct.toFixed(1)}%`
                      : `${ch.pacingVariancePct.toFixed(1)}%`}
                    )
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Right Column: Interactive Reallocation Simulator */}
      <section className="xl:col-span-7 neo-card-lg bg-white flex flex-col">
        <div className="p-5 border-b-[2.5px] border-[#0A0A0A] flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-[#525252]">
              WHAT-IF ELASTICITY MODEL
            </div>
            <h2 className="text-[20px] font-bold tracking-[-0.02em] text-[#0A0A0A]">
              Interactive Budget Reallocation Simulator
            </h2>
          </div>
          <HardOffsetButton size="sm" variant="neutral" onClick={onResetSimulation}>
            <RotateCcw className="w-3.5 h-3.5" /> Reset Simulation
          </HardOffsetButton>
        </div>

        <div className="p-5 flex flex-col gap-6">
          {/* Pool Summary Banner */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="border-2 border-[#0A0A0A] bg-[#C4F82A] p-4">
              <div className="font-mono text-[10px] font-bold uppercase tracking-[0.06em]">
                FREED FROM PAUSED AD SETS
              </div>
              <div className="text-[26px] font-bold tracking-[-0.03em]">
                {formatCurrency(freedBudgetPool)}
              </div>
              <div className="font-mono text-[11px] mt-0.5">
                {freedBudgetPool > 0
                  ? 'READY TO REDEPLOY'
                  : 'PAUSE FATIGUED SETS IN TRIAGE TAB TO FREE BUDGET'}
              </div>
            </div>

            <div className="border-2 border-[#0A0A0A] bg-[#FFF4B8] p-4">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.06em]">
                  MANUAL TEST SHIFT POOL
                </span>
                <span className="font-mono text-[13px] font-bold">
                  {formatCurrency(manualShiftPool)}
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={10000}
                step={250}
                value={manualShiftPool}
                onChange={(e) => onManualShiftPoolChange(Number(e.target.value))}
                className="neo-slider mt-3"
                aria-label="Manual test shift budget pool"
              />
              <div className="flex justify-between font-mono text-[10px] text-[#525252] mt-1">
                <span>$0</span>
                <span>TOTAL POOL: {formatCurrency(simulation.totalReallocatedPool)}</span>
                <span>$10,000</span>
              </div>
            </div>
          </div>

          {/* Channel Redistribution Sliders */}
          <div className="border-2 border-[#0A0A0A] p-4 bg-[#FFFDF0] flex flex-col gap-4">
            <div className="font-mono text-[11px] font-bold uppercase tracking-[0.08em]">
              REDISTRIBUTE {formatCurrency(simulation.totalReallocatedPool)} ACROSS CHANNELS
            </div>

            {CHANNELS.map((channel) => {
              const summary = channelPacing.find((c) => c.channel === channel);
              const dollars = allocationDollars[channel];
              const weight = allocationWeights[channel];
              return (
                <div key={channel} className="flex flex-col gap-1.5">
                  <div className="flex items-center justify-between font-mono text-[12px] font-bold">
                    <span>
                      {channel}{' '}
                      <span className="text-[#525252] font-normal">
                        (Healthy CPA: {formatCurrency(summary?.healthyCpa ?? 100, 2)})
                      </span>
                    </span>
                    <span className="bg-[#0A0A0A] text-[#C4F82A] px-2 py-0.5">
                      +{formatCurrency(dollars)}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    step={5}
                    value={weight}
                    onChange={(e) => onUpdateChannelWeight(channel, Number(e.target.value))}
                    className="neo-slider"
                    aria-label={`${channel} reallocation share`}
                  />
                </div>
              );
            })}
          </div>

          {/* Side-by-Side Projection Comparison */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="border-2 border-[#0A0A0A] p-4 bg-white">
              <div className="font-mono text-[10px] font-bold uppercase tracking-[0.08em] text-[#525252]">
                CURRENT PROJECTION (END OF MONTH)
              </div>
              <div className="mt-3 flex flex-col gap-2">
                <div className="flex justify-between items-baseline border-b border-[#0A0A0A] pb-1.5">
                  <span className="font-mono text-[11px]">PROJECTED CONV.</span>
                  <span className="text-[22px] font-bold">
                    {simulation.currentProjectedConversions}
                  </span>
                </div>
                <div className="flex justify-between items-baseline">
                  <span className="font-mono text-[11px]">BLENDED CPA</span>
                  <span className="text-[20px] font-bold">
                    {simulation.currentBlendedCpa !== null
                      ? formatCurrency(simulation.currentBlendedCpa, 2)
                      : 'No Conv.'}
                  </span>
                </div>
              </div>
            </div>

            <div className="border-[2.5px] border-[#0A0A0A] p-4 bg-[#C4F82A] shadow-[4px_4px_0px_0px_#0A0A0A]">
              <div className="font-mono text-[10px] font-bold uppercase tracking-[0.08em] text-[#0A0A0A] flex items-center gap-1">
                <TrendingUp className="w-3.5 h-3.5" /> SIMULATED PROJECTION
              </div>
              <div className="mt-3 flex flex-col gap-2">
                <div className="flex justify-between items-baseline border-b-2 border-[#0A0A0A] pb-1.5">
                  <span className="font-mono text-[11px] font-bold">PROJECTED CONV.</span>
                  <span className="text-[22px] font-bold flex items-center gap-1.5">
                    {simulation.simulatedProjectedConversions}
                    <span className="font-mono text-[11px] bg-[#0A0A0A] text-[#C4F82A] px-1.5 py-0.5">
                      +{simulation.netAdditionalConversions}
                    </span>
                  </span>
                </div>
                <div className="flex justify-between items-baseline">
                  <span className="font-mono text-[11px] font-bold">BLENDED CPA</span>
                  <span className="text-[20px] font-bold flex items-center gap-1.5">
                    {simulation.simulatedBlendedCpa !== null
                      ? formatCurrency(simulation.simulatedBlendedCpa, 2)
                      : 'No Conv.'}
                    {simulation.cpaDelta !== null && (
                      <span className="font-mono text-[11px] bg-white border border-[#0A0A0A] px-1.5 py-0.5">
                        {simulation.cpaDelta <= 0
                          ? `${formatCurrency(simulation.cpaDelta, 2)}`
                          : `+${formatCurrency(simulation.cpaDelta, 2)}`}
                      </span>
                    )}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="font-mono text-[11px] text-[#262626] bg-[#FFF4B8] border-2 border-[#0A0A0A] p-3 flex items-center gap-2">
            <ArrowRight className="w-4 h-4 shrink-0" />
            <span>
              Shifting <strong>{formatCurrency(simulation.totalReallocatedPool)}</strong> into
              healthy channels projects{' '}
              <strong>+{simulation.netAdditionalConversions} net additional conversions</strong>{' '}
              this month.
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}

