import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { useTCO } from '../../hooks/useTCO';
import { useCarCostStore } from '../../store/useCarCostStore';
import { StatCard } from '../ui/StatCard';
import { CLASS_BENCHMARKS, HORIZON_BENCHMARK_SCALE } from './constants';
import type { TCOResult } from '../../data/types';

function buildCumulativeSparkline(result: TCOResult): number[] {
  return result.yearlyBreakdowns.map(y => y.cumulativeTotal);
}

function buildResaleSparkline(result: TCOResult): number[] {
  const initial = result.totalCost + result.resaleValue;
  const path = [];
  let current = initial;
  for (const y of result.yearlyBreakdowns) {
    current -= y.depreciation;
    path.push(current);
  }
  return path;
}

function buildCostPerMileSparkline(result: TCOResult, annualMiles: number): number[] {
  return result.yearlyBreakdowns.map((y, i) => y.cumulativeTotal / ((i + 1) * annualMiles));
}

function buildMonthlySparkline(result: TCOResult): number[] {
  return result.yearlyBreakdowns.map((y, i) => y.cumulativeTotal / ((i + 1) * 12));
}

function SkeletonCard() {
  return (
    <div className="animate-pulse rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)] p-6">
      <div className="mb-4 flex items-center gap-3">
        <div className="h-10 w-10 rounded-xl bg-[var(--color-surface-tertiary)]" />
        <div className="h-4 w-24 rounded bg-[var(--color-surface-tertiary)]" />
      </div>
      <div className="mb-2 h-8 w-32 rounded bg-[var(--color-surface-tertiary)]" />
      <div className="h-3 w-20 rounded bg-[var(--color-surface-tertiary)]" />
    </div>
  );
}

export default function HeroMetrics() {
  const { primaryResult, isReady } = useTCO();
  const { primaryConfig } = useCarCostStore();

  const annualMiles = primaryConfig.annualMileage;
  const horizon = primaryConfig.horizon;

  const vehicleBodyClass = primaryConfig.vehicle?.bodyClass ?? 'sedan';
  const benchmarkBase = CLASS_BENCHMARKS[vehicleBodyClass] ?? CLASS_BENCHMARKS['sedan'];
  const benchmarkScale = HORIZON_BENCHMARK_SCALE[horizon] ?? 1;
  const classBenchmark = benchmarkBase * benchmarkScale;

  const cards = useMemo(() => {
    if (!primaryResult || !isReady) return null;

    const tcoTotal = primaryResult.totalCost;
    const costPerMile = primaryResult.costPerMile;
    const monthlyCost = primaryResult.effectiveMonthlyCost;
    const resaleValue = primaryResult.resaleValue;
    const purchasePrice = primaryConfig.vehicle?.msrp[primaryConfig.selectedYear] ?? 0;
    const resalePercent = purchasePrice > 0 ? (resaleValue / purchasePrice) * 100 : 0;

    const tcoDelta = tcoTotal - classBenchmark;
    const tcoDeltaPercent = classBenchmark > 0 ? ((tcoDelta / classBenchmark) * 100) : 0;

    return [
      {
        label: 'Total Cost of Ownership',
        value: tcoTotal,
        prefix: '$',
        icon: <span>💰</span>,
        delta: -tcoDeltaPercent,
        sparklineData: buildCumulativeSparkline(primaryResult),
      },
      {
        label: 'Cost Per Mile',
        value: costPerMile,
        prefix: '$',
        decimals: 2,
        icon: <span>📏</span>,
        delta: undefined,
        sparklineData: buildCostPerMileSparkline(primaryResult, annualMiles),
      },
      {
        label: 'Effective Monthly Cost',
        value: monthlyCost,
        prefix: '$',
        icon: <span>📅</span>,
        delta: undefined,
        sparklineData: buildMonthlySparkline(primaryResult),
      },
      {
        label: 'Resale Value',
        value: resaleValue,
        prefix: '$',
        icon: <span>🏷️</span>,
        delta: resalePercent - 50, // rough metric
        sparklineData: buildResaleSparkline(primaryResult),
      },
    ];
  }, [primaryResult, isReady, classBenchmark, primaryConfig.vehicle, primaryConfig.selectedYear, annualMiles]);

  if (!cards) {
    return (
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <SkeletonCard key={i} />
        ))}
      </div>
    );
  }

  return (
    <motion.div
      className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
      initial="hidden"
      animate="visible"
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: 0.08 } },
      }}
    >
      {cards.map((card) => (
        <motion.div 
          key={card.label} 
          variants={{
            hidden: { opacity: 0, y: 24, scale: 0.96 },
            visible: { opacity: 1, y: 0, scale: 1, transition: { type: 'spring', stiffness: 260, damping: 24 } }
          }}
        >
          <StatCard
            label={card.label}
            value={card.value}
            prefix={card.prefix}
            decimals={card.decimals}
            icon={card.icon}
            delta={card.delta}
            sparklineData={card.sparklineData}
          />
        </motion.div>
      ))}
    </motion.div>
  );
}
