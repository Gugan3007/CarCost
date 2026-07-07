import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import { useCarCostStore } from '../../store/useCarCostStore';
import { formatCurrency } from '../../lib/format';
import { findAlternatives } from '../../lib/suggestions';
import { BASE_PILLAR_KEYS, PILLAR_LABELS } from '../dashboard/constants';
import VehicleSlot from './VehicleSlot';
import RadarChart from './RadarChart';
import SuggestionCard from './SuggestionCard';
import type { PillarCosts } from '../../data/types';
import { calculateTCO } from '../../lib/tco';

const VEHICLE_COLORS = ['indigo', 'emerald', 'amber'] as const;

const BAR_FILLS: Record<string, string> = {
  depreciation: '#818cf8',
  insurance: '#34d399',
  maintenance: '#fbbf24',
  fuel: '#f87171',
  fees: '#a78bfa',
};

interface ChartDataPoint {
  name: string;
  depreciation: number;
  insurance: number;
  maintenance: number;
  fuel: number;
  fees: number;
}

export default function ComparisonMatrix() {
  const comparisonSlots = useCarCostStore((s) => s.comparisonSlots);
  const primaryConfig = useCarCostStore((s) => s.primaryConfig);
  const horizon = primaryConfig.horizon;
  const [dismissedSuggestions, setDismissSuggestions] = useState<Set<string>>(
    new Set()
  );

  const configuredVehicles = useMemo(
    () =>
      comparisonSlots
        .map((v, i) => (v && v.vehicle?.make && v.vehicle?.model && v.selectedYear ? { ...v, index: i } : null))
        .filter(
          (v): v is NonNullable<typeof v> & { index: number } => v !== null
        ),
    [comparisonSlots]
  );

  // We need to calculate TCO for each comparison vehicle to get pillarCosts
  const evaluatedVehicles = useMemo(() => {
    return configuredVehicles.map(v => {
      try {
        const result = calculateTCO(v);
        // build pillar costs from cumulative total at the end of horizon
        const lastYear = result.yearlyBreakdowns[result.yearlyBreakdowns.length - 1];
        if (!lastYear) return null;

        // we have to sum up the pillars across years
        const pillarCosts: PillarCosts = {
          depreciation: result.yearlyBreakdowns.reduce((acc, y) => acc + y.depreciation, 0),
          fuel: result.yearlyBreakdowns.reduce((acc, y) => acc + y.fuel, 0),
          insurance: result.yearlyBreakdowns.reduce((acc, y) => acc + y.insurance, 0),
          maintenance: result.yearlyBreakdowns.reduce((acc, y) => acc + y.maintenance, 0),
          fees: result.yearlyBreakdowns.reduce((acc, y) => acc + y.fees, 0),
        };

        return {
          ...v,
          pillarCosts,
          tcoResult: result
        };
      } catch (e) {
        return null;
      }
    }).filter((v): v is NonNullable<typeof v> => v !== null);
  }, [configuredVehicles]);

  // Chart data
  const chartData = useMemo<ChartDataPoint[]>(() => {
    return evaluatedVehicles
      .map((v) => ({
        name: `${v.selectedYear} ${v.vehicle!.make} ${v.vehicle!.model}`,
        depreciation: v.pillarCosts.depreciation,
        insurance: v.pillarCosts.insurance,
        maintenance: v.pillarCosts.maintenance,
        fuel: v.pillarCosts.fuel,
        fees: v.pillarCosts.fees,
      }));
  }, [evaluatedVehicles]);

  // Radar data
  const radarVehicles = useMemo(() => {
    return evaluatedVehicles
      .map((v, i) => ({
        name: `${v.selectedYear} ${v.vehicle!.make} ${v.vehicle!.model}`,
        pillarCosts: v.pillarCosts,
        color: VEHICLE_COLORS[i] ?? 'indigo',
      }));
  }, [evaluatedVehicles]);

  // Difference table
  const differences = useMemo(() => {
    if (evaluatedVehicles.length < 2) return null;
    const v0 = evaluatedVehicles[0];
    const v1 = evaluatedVehicles[1];

    const pillarDiffs = BASE_PILLAR_KEYS.map((key) => {
      const diff = v1.pillarCosts[key] - v0.pillarCosts[key];
      return { label: PILLAR_LABELS[key], diff };
    });

    const totalDiff =
      Object.values(v1.pillarCosts).reduce((a, b) => a + b, 0) -
      Object.values(v0.pillarCosts).reduce((a, b) => a + b, 0);

    return { pillarDiffs, totalDiff };
  }, [evaluatedVehicles]);

  // Headline insight
  const headline = useMemo(() => {
    if (evaluatedVehicles.length < 2) return null;
    const v0 = evaluatedVehicles[0];
    const v1 = evaluatedVehicles[1];

    const total0 = Object.values(v0.pillarCosts).reduce((a, b) => a + b, 0);
    const total1 = Object.values(v1.pillarCosts).reduce((a, b) => a + b, 0);

    if (Math.abs(total0 - total1) < 500) {
      return `Both vehicles have nearly identical ${horizon}-year costs.`;
    }

    const cheaper = total0 < total1 ? v0 : v1;
    const expensive = total0 < total1 ? v1 : v0;
    const diff = Math.abs(total0 - total1);

    const cheaperName = `${cheaper.selectedYear} ${cheaper.vehicle!.make} ${cheaper.vehicle!.model}`;
    const expensiveName = `${expensive.selectedYear} ${expensive.vehicle!.make} ${expensive.vehicle!.model}`;

    const cheaperMsrp = cheaper.vehicle!.msrp[cheaper.selectedYear] ?? 0;
    const expensiveMsrp = expensive.vehicle!.msrp[expensive.selectedYear] ?? 0;

    if (expensiveMsrp < cheaperMsrp) {
      return `The ${expensiveName} costs ${formatCurrency(diff)} more over ${horizon} years despite a lower purchase price.`;
    }

    return `The ${cheaperName} saves you ${formatCurrency(diff)} over ${horizon} years compared to the ${expensiveName}.`;
  }, [evaluatedVehicles, horizon]);

  // Suggestions
  const suggestions = useMemo(() => {
    if (!primaryConfig.vehicle || !primaryConfig.region) return [];
    
    // Evaluate if we can find alternatives for the first comparison vehicle
    // or just primary vehicle if we don't have comparison vehicles
    const targetVehicle = evaluatedVehicles[0] ?? null;
    if (!targetVehicle) return [];

    const alternatives = findAlternatives(
      targetVehicle.vehicle!,
      targetVehicle.tcoResult.totalCost,
      horizon,
      primaryConfig.region,
      primaryConfig
    );
    
    return alternatives.filter(s => !dismissedSuggestions.has(`${s.vehicle.make} ${s.vehicle.model}`));
  }, [evaluatedVehicles, primaryConfig, horizon, dismissedSuggestions]);

  const handleDismissSuggestion = (model: string) => {
    setDismissSuggestions((prev) => new Set(prev).add(model));
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className="space-y-6"
      aria-label="Vehicle comparison"
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-white">Compare Vehicles</h2>
        <span className="text-sm text-slate-400">
          {horizon}-year ownership cost
        </span>
      </div>

      {/* Vehicle Slots */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {[0, 1, 2].map((i) => (
          <VehicleSlot
            key={i}
            index={i}
            vehicleConfig={comparisonSlots[i] ?? null}
            accentColor={VEHICLE_COLORS[i]}
          />
        ))}
      </div>

      {/* Content requires at least 1 configured vehicle */}
      {configuredVehicles.length === 0 && (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-slate-700/50 bg-slate-800/40 p-12">
          <svg
            className="h-12 w-12 text-slate-600 mb-3"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1}
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4"
            />
          </svg>
          <p className="text-slate-400 text-sm">
            Select vehicles above to begin comparing
          </p>
        </div>
      )}

      {configuredVehicles.length === 1 && (
        <div className="rounded-xl border border-indigo-500/20 bg-indigo-500/5 p-4 text-center">
          <p className="text-sm text-indigo-300">
            Add another vehicle to see side-by-side comparison
          </p>
        </div>
      )}

      <AnimatePresence>
        {evaluatedVehicles.length >= 2 && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35 }}
            className="space-y-6"
          >
            {/* Headline Insight */}
            {headline && (
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                className="rounded-xl border border-indigo-500/30 bg-indigo-500/10 p-4"
              >
                <p className="text-sm font-medium text-indigo-200 text-center leading-relaxed">
                  💡 {headline}
                </p>
              </motion.div>
            )}

            {/* Stacked Bar Chart */}
            {chartData.length >= 2 && (
              <div className="rounded-2xl border border-slate-700/50 bg-slate-800/40 p-4">
                <h4 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4">
                  Cost Breakdown by Pillar
                </h4>
                <div className="h-[280px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={chartData}
                      margin={{ top: 10, right: 10, left: 10, bottom: 10 }}
                    >
                      <XAxis
                         dataKey="name"
                         tick={{ fill: '#94a3b8', fontSize: 11 }}
                         axisLine={{ stroke: '#334155' }}
                         tickLine={false}
                       />
                       <YAxis
                         tick={{ fill: '#94a3b8', fontSize: 11 }}
                         axisLine={false}
                         tickLine={false}
                         tickFormatter={(val: number) =>
                           `$${(val / 1000).toFixed(0)}k`
                         }
                       />
                       <Tooltip
                         contentStyle={{
                           backgroundColor: '#1e293b',
                           border: '1px solid #334155',
                           borderRadius: '12px',
                           color: '#f1f5f9',
                           fontSize: '12px',
                         }}
                         formatter={((value: number, name: string) => [
                           formatCurrency(value),
                           name.charAt(0).toUpperCase() + name.slice(1),
                         ]) as any}
                       />
                       <Legend
                         formatter={(value: string) =>
                           value.charAt(0).toUpperCase() + value.slice(1)
                         }
                         wrapperStyle={{ fontSize: '11px', color: '#94a3b8' }}
                       />
                       {BASE_PILLAR_KEYS.map((key) => (
                         <Bar
                           key={key}
                           dataKey={key}
                           stackId="costs"
                           fill={BAR_FILLS[key] ?? '#818cf8'}
                           radius={[0, 0, 0, 0]}
                         />
                       ))}
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            )}

            {/* Radar Chart */}
            {radarVehicles.length >= 2 && (
              <div className="rounded-2xl border border-slate-700/50 bg-slate-800/40 p-4">
                <RadarChart vehicles={radarVehicles} />
              </div>
            )}

            {/* Difference Table */}
            {differences && (
              <div className="rounded-2xl border border-slate-700/50 bg-slate-800/40 p-4">
                <h4 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-3">
                  Cost Difference
                </h4>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm" aria-label="Cost differences between vehicles">
                    <thead>
                      <tr className="border-b border-slate-700">
                        <th className="text-left py-2 text-slate-400 font-medium">
                          Category
                        </th>
                        <th className="text-right py-2 text-slate-400 font-medium">
                          Difference
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {differences.pillarDiffs.map((row) => (
                        <tr
                          key={row.label}
                          className="border-b border-slate-800"
                        >
                          <td className="py-2 text-slate-300">{row.label}</td>
                          <td
                            className={`py-2 text-right font-mono font-medium ${
                              row.diff > 0
                                ? 'text-red-400'
                                : row.diff < 0
                                  ? 'text-emerald-400'
                                  : 'text-slate-400'
                            }`}
                          >
                            {row.diff > 0 ? '+' : ''}
                            {formatCurrency(row.diff)}
                          </td>
                        </tr>
                      ))}
                      <tr className="font-semibold">
                        <td className="py-2 text-white">Total</td>
                        <td
                          className={`py-2 text-right font-mono ${
                            differences.totalDiff > 0
                              ? 'text-red-400'
                              : differences.totalDiff < 0
                                ? 'text-emerald-400'
                                : 'text-slate-400'
                          }`}
                        >
                          {differences.totalDiff > 0 ? '+' : ''}
                          {formatCurrency(differences.totalDiff)}
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Suggestions */}
      {suggestions.length > 0 && (
        <div className="space-y-3">
          {suggestions.map((suggestion) => (
            <SuggestionCard
              key={`${suggestion.vehicle.make}-${suggestion.vehicle.model}`}
              alternativeModel={`${suggestion.vehicle.make} ${suggestion.vehicle.model}`}
              savingsPercent={suggestion.savings / (suggestion.tco + suggestion.savings)}
              onDismiss={() =>
                handleDismissSuggestion(`${suggestion.vehicle.make} ${suggestion.vehicle.model}`)
              }
            />
          ))}
        </div>
      )}
    </motion.section>
  );
}
