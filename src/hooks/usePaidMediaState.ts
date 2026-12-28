import { useCallback, useMemo, useState } from 'react';
import { INITIAL_MOCK_AD_DATA } from '../data/mockAdData';
import type {
  AdSetStatus,
  Channel,
  FatigueStatus,
  ReallocationAllocation,
} from '../types/adMedia';
import {
  computeAdSetMetrics,
  computeChannelPacing,
  computeDashboardKpis,
  formatCurrency,
  simulateBudgetReallocation,
} from '../utils/fatigueEngine';
import type { ToastMessage } from '../components/ToastBanner';

export type ActiveTab = 'triage' | 'pacer' | 'about';

export function usePaidMediaState() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('triage');
  const [channelFilter, setChannelFilter] = useState<Channel | 'All'>('All');
  const [fatigueFilter, setFatigueFilter] = useState<FatigueStatus | 'All'>('All');
  const [selectedAdSetId, setSelectedAdSetId] = useState<string | null>(null);

  const [statusOverrides, setStatusOverrides] = useState<Record<string, AdSetStatus>>({});
  const [refreshedOverrides, setRefreshedOverrides] = useState<Record<string, boolean>>({});
  const [manualShiftPool, setManualShiftPool] = useState<number>(3000);
  const [allocationWeights, setAllocationWeights] = useState<ReallocationAllocation>({
    Meta: 25,
    'Google Search': 60,
    LinkedIn: 15,
  });

  const [toast, setToast] = useState<ToastMessage | null>(null);

  const showToast = useCallback((title: string, detail: string, tone: ToastMessage['tone']) => {
    setToast({ id: Date.now(), title, detail, tone });
  }, []);

  const dismissToast = useCallback(() => {
    setToast(null);
  }, []);

  const adSets = useMemo(
    () => computeAdSetMetrics(INITIAL_MOCK_AD_DATA, statusOverrides, refreshedOverrides),
    [statusOverrides, refreshedOverrides]
  );

  const filteredAdSets = useMemo(() => {
    return adSets.filter((item) => {
      if (channelFilter !== 'All' && item.channel !== channelFilter) return false;
      if (fatigueFilter !== 'All' && item.fatigueStatus !== fatigueFilter) return false;
      return true;
    });
  }, [adSets, channelFilter, fatigueFilter]);

  const kpis = useMemo(() => computeDashboardKpis(adSets), [adSets]);
  const channelPacing = useMemo(() => computeChannelPacing(adSets), [adSets]);

  const totalReallocatablePool = kpis.freedBudgetPool + manualShiftPool;

  const allocationDollars: ReallocationAllocation = useMemo(() => {
    const sum =
      allocationWeights.Meta +
      allocationWeights['Google Search'] +
      allocationWeights.LinkedIn;
    if (sum <= 0) {
      return { Meta: 0, 'Google Search': 0, LinkedIn: 0 };
    }
    return {
      Meta: Math.round((allocationWeights.Meta / sum) * totalReallocatablePool),
      'Google Search': Math.round(
        (allocationWeights['Google Search'] / sum) * totalReallocatablePool
      ),
      LinkedIn: Math.round((allocationWeights.LinkedIn / sum) * totalReallocatablePool),
    };
  }, [allocationWeights, totalReallocatablePool]);

  const simulation = useMemo(
    () =>
      simulateBudgetReallocation(
        adSets,
        channelPacing,
        allocationDollars,
        kpis.freedBudgetPool,
        manualShiftPool
      ),
    [adSets, channelPacing, allocationDollars, kpis.freedBudgetPool, manualShiftPool]
  );

  const togglePauseAdSet = useCallback(
    (adSetId: string) => {
      const target = adSets.find((a) => a.adSetId === adSetId);
      if (!target) return;

      const nextStatus: AdSetStatus = target.status === 'Active' ? 'Paused' : 'Active';
      setStatusOverrides((prev) => ({ ...prev, [adSetId]: nextStatus }));

      if (nextStatus === 'Paused') {
        showToast(
          `Paused "${target.adSetName}"`,
          `${formatCurrency(target.remainingMonthlyBudget)} added to Freed Budget Pool; removed from At-Risk spend.`,
          'success'
        );
      } else {
        showToast(
          `Resumed "${target.adSetName}"`,
          'Ad set is back in active delivery and fatigue monitoring.',
          'info'
        );
      }
    },
    [adSets, showToast]
  );

  const markCreativeRefreshed = useCallback(
    (adSetId: string) => {
      const target = adSets.find((a) => a.adSetId === adSetId);
      if (!target) return;

      setRefreshedOverrides((prev) => ({ ...prev, [adSetId]: true }));
      setStatusOverrides((prev) => ({ ...prev, [adSetId]: 'Active' }));

      showToast(
        `Creative Refreshed: "${target.adSetName}"`,
        'Frequency reset to fresh baseline. Fatigue alert cleared.',
        'success'
      );
    },
    [adSets, showToast]
  );

  const updateChannelWeight = useCallback((channel: Channel, value: number) => {
    setAllocationWeights((prev) => ({ ...prev, [channel]: value }));
  }, []);

  const resetSimulation = useCallback(() => {
    setManualShiftPool(3000);
    setAllocationWeights({
      Meta: 25,
      'Google Search': 60,
      LinkedIn: 15,
    });
    showToast('Simulation Reset', 'Restored default reallocation weights and $3,000 test pool.', 'info');
  }, [showToast]);

  const selectedAdSet = useMemo(
    () => adSets.find((a) => a.adSetId === selectedAdSetId) ?? null,
    [adSets, selectedAdSetId]
  );

  return {
    activeTab,
    setActiveTab,
    channelFilter,
    setChannelFilter,
    fatigueFilter,
    setFatigueFilter,
    adSets,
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
  };
}

