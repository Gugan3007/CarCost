import { useMemo } from 'react';
import { useCarCostStore } from '../store/useCarCostStore';
import { calculateTCO } from '../lib/tco';
import type { TCOResult } from '../data/types';

export function useTCO(): {
  primaryResult: TCOResult | null;
  comparisonResults: (TCOResult | null)[];
  isReady: boolean;
} {
  const config = useCarCostStore((state) => state.primaryConfig);
  const comparisonConfigs = useCarCostStore((state) => state.comparisonSlots);

  const primaryResult = useMemo(() => {
    if (!config.vehicle || !config.region) return null;
    return calculateTCO(config);
  }, [config]);

  const comparisonResults = useMemo(() => {
    return comparisonConfigs.map((c) => {
      if (!c.vehicle || !c.region) return null;
      return calculateTCO(c);
    });
  }, [comparisonConfigs]);

  return {
    primaryResult,
    comparisonResults,
    isReady: primaryResult !== null,
  };
}
