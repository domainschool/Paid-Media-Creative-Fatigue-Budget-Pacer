import { AlertTriangle, BookOpen, SlidersHorizontal, Zap } from 'lucide-react';
import { usePaidMediaState } from './hooks/usePaidMediaState';
import { KpiSummaryRow } from './components/KpiSummaryRow';
import { FatigueActionQueue } from './components/FatigueActionQueue';
import { BudgetPacerSimulator } from './components/BudgetPacerSimulator';
import { AboutPage } from './components/AboutPage';
import { AdSetDetailDrawer } from './components/AdSetDetailDrawer';
import { ToastBanner } from './components/ToastBanner';
import { StampedStatusPill } from './components/StampedStatusPill';
import { HardOffsetButton } from './components/HardOffsetButton';
import { formatCurrency } from './utils/fatigueEngine';

export function App() {
  const {
    activeTab,
    setActiveTab,
    channelFilter,
    setChannelFilter,
    fatigueFilter,
    setFatigueFilter,
    filteredAdSets,
    kpis,
    channelPacing,
    manualShiftPool,
    setManualShiftPool,
    allocationWeights,
    allocationDollars,
    updateChannelWeight,
    simulation,
    resetSimulation,
    togglePauseAdSet,
    markCreativeRefreshed,
    selectedAdSet,
    setSelectedAdSetId,
    toast,
    dismissToast,
  } = usePaidMediaState();

  return (
    <div className="min-h-screen bg-[#FFFDF0] text-[#0A0A0A] flex flex-col lg:flex-row">
      {/* Fixed Neo-Brutalist Sidebar (#FFF4B8 with 2.5px solid #0A0A0A divider) */}
      <aside className="lg:w-72 shrink-0 bg-[#FFF4B8] border-b-[2.5px] lg:border-b-0 lg:border-r-[2.5px] border-[#0A0A0A] flex flex-col justify-between">
        <div>
          {/* Brand Stamp */}
          <div className="p-5 border-b-[2.5px] border-[#0A0A0A] bg-[#0A0A0A] text-[#FFFDF0]">
            <div className="flex items-center gap-2 mb-2">
              <span className="bg-[#C4F82A] text-[#0A0A0A] p-1 border-2 border-[#0A0A0A]">
                <Zap className="w-4 h-4" />
              </span>
              <span className="font-mono text-[10px] font-bold uppercase tracking-[0.08em] text-[#C4F82A]">
                MVP 1 · LOCAL ENGINE
              </span>
            </div>
            <h1 className="text-[20px] leading-[1.15] font-bold tracking-[-0.02em]">
              Paid Media Creative Fatigue &amp; Budget Pacer
            </h1>
          </div>

          {/* Navigation */}
          <nav className="p-4 flex flex-col gap-3" aria-label="Primary Navigation">
            <button
              type="button"
              onClick={() => setActiveTab('triage')}
              className={`neo-btn w-full text-left px-4 py-3 flex items-center justify-between cursor-pointer ${
                activeTab === 'triage'
                  ? 'bg-[#FF2E93] text-[#0A0A0A]'
                  : 'bg-white text-[#0A0A0A] hover:bg-[#FFFDF0]'
              }`}
            >
              <span className="flex items-center gap-2.5 font-bold text-[14px]">
                <AlertTriangle className="w-4 h-4" />
                Fatigue Triage Queue
              </span>
              {kpis.criticalCount > 0 && (
                <span className="bg-[#0A0A0A] text-[#C4F82A] font-mono text-[10px] font-bold px-1.5 py-0.5">
                  {kpis.criticalCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('pacer')}
              className={`neo-btn w-full text-left px-4 py-3 flex items-center justify-between cursor-pointer ${
                activeTab === 'pacer'
                  ? 'bg-[#C4F82A] text-[#0A0A0A]'
                  : 'bg-white text-[#0A0A0A] hover:bg-[#FFFDF0]'
              }`}
            >
              <span className="flex items-center gap-2.5 font-bold text-[14px]">
                <SlidersHorizontal className="w-4 h-4" />
                Budget Pacer &amp; Sim
              </span>
              {kpis.freedBudgetPool > 0 && (
                <span className="bg-[#0A0A0A] text-[#C4F82A] font-mono text-[10px] font-bold px-1.5 py-0.5">
                  {formatCurrency(kpis.freedBudgetPool)}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('about')}
              className={`neo-btn w-full text-left px-4 py-3 flex items-center justify-between cursor-pointer ${
                activeTab === 'about'
                  ? 'bg-[#8B5CF6] text-[#FFFFFF]'
                  : 'bg-white text-[#0A0A0A] hover:bg-[#FFFDF0]'
              }`}
            >
              <span className="flex items-center gap-2.5 font-bold text-[14px]">
                <BookOpen className="w-4 h-4" />
                About &amp; Learn
              </span>
              <span className="bg-[#0A0A0A] text-[#C4F82A] font-mono text-[10px] font-bold px-1.5 py-0.5">
                8 SLIDES
              </span>
            </button>
          </nav>
        </div>

        {/* Sidebar Domain Guardrail Summary */}
        <div className="p-4 border-t-[2.5px] border-[#0A0A0A] bg-[#FFF4B8]">
          <div className="neo-card p-3.5 bg-white">
            <div className="font-mono text-[10px] font-bold uppercase tracking-[0.08em] text-[#525252] mb-1.5">
              TRIFECTA THRESHOLDS
            </div>
            <ul className="font-mono text-[11px] space-y-1 text-[#0A0A0A]">
              <li>• FREQ &gt; 3.0x (SOCIAL)</li>
              <li>• CTR DROP &gt; 20% VS 7D</li>
              <li>• CPA SPIKE &gt; 25% VS TARGET</li>
            </ul>
          </div>
        </div>
      </aside>

      {/* Main Workspace Canvas (#FFFDF0) */}
      <main className="flex-1 flex flex-col min-w-0">
        {/* Top Action Bar */}
        <header className="px-6 py-4 border-b-[2.5px] border-[#0A0A0A] bg-[#FFFDF0] flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <StampedStatusPill tone="inverted">Q4 PERFORMANCE CYCLE</StampedStatusPill>
              <StampedStatusPill tone="info">12 AD SETS · 3 CHANNELS</StampedStatusPill>
            </div>
            <h2 className="text-[28px] leading-[1.15] font-bold tracking-[-0.03em]">
              {activeTab === 'triage'
                ? 'Creative Fatigue Triage'
                : activeTab === 'pacer'
                  ? 'Budget Pacer & Reallocation Simulator'
                  : 'About & Interactive Learning Guide'}
            </h2>
          </div>

          <div className="flex items-center gap-3">
            {activeTab === 'triage' ? (
              <HardOffsetButton variant="secondary" onClick={() => setActiveTab('pacer')}>
                Open Budget Simulator
              </HardOffsetButton>
            ) : (
              <HardOffsetButton variant="primary" onClick={() => setActiveTab('triage')}>
                Back to Triage Queue
              </HardOffsetButton>
            )}
          </div>
        </header>

        {/* Workspace Content */}
        <div className="p-6 flex flex-col gap-6">
          {activeTab !== 'about' && <KpiSummaryRow kpis={kpis} />}

          {activeTab === 'triage' ? (
            <FatigueActionQueue
              adSets={filteredAdSets}
              channelFilter={channelFilter}
              onChannelFilterChange={setChannelFilter}
              fatigueFilter={fatigueFilter}
              onFatigueFilterChange={setFatigueFilter}
              onTogglePause={togglePauseAdSet}
              onMarkRefreshed={markCreativeRefreshed}
              onInspectAdSet={setSelectedAdSetId}
            />
          ) : activeTab === 'pacer' ? (
            <BudgetPacerSimulator
              channelPacing={channelPacing}
              freedBudgetPool={kpis.freedBudgetPool}
              manualShiftPool={manualShiftPool}
              onManualShiftPoolChange={setManualShiftPool}
              allocationWeights={allocationWeights}
              allocationDollars={allocationDollars}
              onUpdateChannelWeight={updateChannelWeight}
              simulation={simulation}
              onResetSimulation={resetSimulation}
            />
          ) : (
            <AboutPage />
          )}
        </div>
      </main>

      {/* Slide-over Ad Set Diagnostic Drawer */}
      <AdSetDetailDrawer adSet={selectedAdSet} onClose={() => setSelectedAdSetId(null)} />

      {/* Tactile Toast Notification */}
      <ToastBanner toast={toast} onDismiss={dismissToast} />
    </div>
  );
}

