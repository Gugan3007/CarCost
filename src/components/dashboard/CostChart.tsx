import { useMemo, useCallback } from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import type { TooltipProps } from 'recharts';
import type { YearlyCostBreakdown } from '../../data/types';
import {
  PILLAR_COLORS,
  PILLAR_LABELS,
  BASE_PILLAR_KEYS,
  type PillarKey,
} from './constants';
import { formatCurrency } from '../../lib/format';

/* ------------------------------------------------------------------ */
/*  Props                                                              */
/* ------------------------------------------------------------------ */

interface CostChartProps {
  data: YearlyCostBreakdown[];
  animate?: boolean;
}

/* ------------------------------------------------------------------ */
/*  Build cumulative stacked data                                      */
/* ------------------------------------------------------------------ */

interface CumulativeDataPoint {
  year: string;
  depreciation: number;
  fuel: number;
  insurance: number;
  maintenance: number;
  fees: number;
  financing: number;
  total: number;
}

function buildCumulativeData(
  data: YearlyCostBreakdown[],
): CumulativeDataPoint[] {
  const cumulative = {
    depreciation: 0,
    fuel: 0,
    insurance: 0,
    maintenance: 0,
    fees: 0,
    financing: 0,
  };

  return data.map((year, i) => {
    cumulative.depreciation += year.depreciation;
    cumulative.fuel += year.fuel;
    cumulative.insurance += year.insurance;
    cumulative.maintenance += year.maintenance;
    cumulative.fees += year.fees;
    cumulative.financing += year.financing ?? 0;

    return {
      year: `Year ${i + 1}`,
      depreciation: cumulative.depreciation,
      fuel: cumulative.fuel,
      insurance: cumulative.insurance,
      maintenance: cumulative.maintenance,
      fees: cumulative.fees,
      financing: cumulative.financing,
      total:
        cumulative.depreciation +
        cumulative.fuel +
        cumulative.insurance +
        cumulative.maintenance +
        cumulative.fees +
        cumulative.financing,
    };
  });
}

/* ------------------------------------------------------------------ */
/*  Custom Tooltip                                                     */
/* ------------------------------------------------------------------ */

type ChartTooltipPayloadItem = {
  dataKey: string;
  value: number;
  color: string;
  name: string;
};

function ChartTooltip({
  active,
  payload,
  label,
}: any) {
  if (!active || !payload || payload.length === 0) return null;

  const typedPayload = payload as unknown as ChartTooltipPayloadItem[];

  const total = typedPayload.reduce((sum, entry) => sum + (entry.value ?? 0), 0);

  return (
    <div
      className="min-w-[200px] rounded-xl border border-gray-200 bg-white/95 p-4 shadow-xl backdrop-blur-sm dark:border-gray-700 dark:bg-gray-800/95"
      role="tooltip"
    >
      <p className="mb-3 text-sm font-semibold text-gray-900 dark:text-white">
        {label}
      </p>
      <div className="space-y-1.5">
        {typedPayload
          .filter((entry) => entry.value > 0)
          .sort((a, b) => b.value - a.value)
          .map((entry) => (
            <div
              key={entry.dataKey}
              className="flex items-center justify-between gap-4"
            >
              <div className="flex items-center gap-2">
                <span
                  className="inline-block h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: entry.color }}
                  aria-hidden="true"
                />
                <span className="text-xs text-gray-600 dark:text-gray-400">
                  {entry.name}
                </span>
              </div>
              <span className="text-xs font-medium tabular-nums text-gray-900 dark:text-white">
                {formatCurrency(entry.value)}
              </span>
            </div>
          ))}
      </div>
      <div className="mt-3 flex items-center justify-between border-t border-gray-200 pt-2 dark:border-gray-700">
        <span className="text-xs font-semibold text-gray-600 dark:text-gray-400">
          Cumulative Total
        </span>
        <span className="text-sm font-bold tabular-nums text-gray-900 dark:text-white">
          {formatCurrency(total)}
        </span>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Y-axis formatter                                                   */
/* ------------------------------------------------------------------ */

function formatYAxis(value: number): string {
  if (value === 0) return '$0';
  if (value >= 1_000_000) return `$${(value / 1_000_000).toFixed(1)}M`;
  if (value >= 1_000) return `$${Math.round(value / 1_000)}K`;
  return `$${value}`;
}

/* ------------------------------------------------------------------ */
/*  Custom Legend                                                      */
/* ------------------------------------------------------------------ */

interface LegendEntry {
  value: string;
  color: string;
}

function renderLegend(props: { payload?: LegendEntry[] }) {
  const entries = props.payload ?? [];
  return (
    <div
      className="mt-4 flex flex-wrap items-center justify-center gap-x-5 gap-y-2"
      role="list"
      aria-label="Chart legend"
    >
      {entries.map((entry) => (
        <div key={entry.value} className="flex items-center gap-1.5" role="listitem">
          <span
            className="inline-block h-2.5 w-2.5 rounded-full"
            style={{ backgroundColor: entry.color }}
            aria-hidden="true"
          />
          <span className="text-xs font-medium text-gray-600 dark:text-gray-400">
            {entry.value}
          </span>
        </div>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */

export function CostChart({ data, animate = true }: CostChartProps) {
  const showFinancing = useMemo(
    () => data.some((y) => (y.financing ?? 0) > 0),
    [data],
  );

  const chartData = useMemo(() => buildCumulativeData(data), [data]);

  const pillars: PillarKey[] = useMemo(
    () =>
      showFinancing
        ? [...BASE_PILLAR_KEYS, 'financing']
        : [...BASE_PILLAR_KEYS],
    [showFinancing],
  );

  const memoizedTooltip = useCallback(
    (props: TooltipProps<number, string>) => <ChartTooltip {...props} />,
    [],
  );

  if (data.length === 0) {
    return (
      <div className="flex h-80 items-center justify-center text-sm text-gray-400 dark:text-gray-600">
        No data to display
      </div>
    );
  }

  return (
    <div
      className="h-[400px] w-full"
      role="img"
      aria-label="Cumulative cost of ownership area chart showing breakdown by category over time"
    >
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart
          data={chartData}
          margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
        >
          <defs>
            {pillars.map((key) => (
              <linearGradient
                key={key}
                id={`gradient-${key}`}
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop
                  offset="0%"
                  stopColor={PILLAR_COLORS[key]}
                  stopOpacity={0.6}
                />
                <stop
                  offset="100%"
                  stopColor={PILLAR_COLORS[key]}
                  stopOpacity={0.05}
                />
              </linearGradient>
            ))}
          </defs>

          <CartesianGrid
            strokeDasharray="4 4"
            stroke="currentColor"
            className="text-gray-200 dark:text-gray-700"
            vertical={false}
          />

          <XAxis
            dataKey="year"
            tick={{
              fontSize: 12,
              fill: 'currentColor',
            }}
            className="text-gray-500 dark:text-gray-400"
            tickLine={false}
            axisLine={false}
          />

          <YAxis
            tickFormatter={formatYAxis}
            tick={{
              fontSize: 12,
              fill: 'currentColor',
            }}
            className="text-gray-500 dark:text-gray-400"
            tickLine={false}
            axisLine={false}
            width={60}
          />

          <Tooltip
            content={memoizedTooltip as any}
            cursor={{
              stroke: 'currentColor',
              strokeDasharray: '4 4',
              className: 'text-gray-300 dark:text-gray-600',
            }}
          />

          <Legend content={renderLegend as any} />

          {pillars.map((key) => (
            <Area
              key={key}
              type="monotone"
              dataKey={key}
              name={PILLAR_LABELS[key]}
              stackId="cost"
              stroke={PILLAR_COLORS[key]}
              strokeWidth={2}
              fill={`url(#gradient-${key})`}
              animationDuration={animate ? 800 : 0}
              animationEasing="ease-out"
            />
          ))}
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
