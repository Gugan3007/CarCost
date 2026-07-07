import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import type { PillarCosts } from '../../data/types';

interface RadarVehicle {
  name: string;
  pillarCosts: PillarCosts;
  color: string;
}

interface RadarChartProps {
  vehicles: RadarVehicle[];
}

const PILLAR_LABELS = [
  'Depreciation',
  'Insurance',
  'Maintenance',
  'Fuel',
  'Fees & Taxes',
] as const;

const PILLAR_KEYS: (keyof PillarCosts)[] = [
  'depreciation',
  'insurance',
  'maintenance',
  'fuel',
  'fees',
];

const ACCENT_COLORS: Record<string, { fill: string; stroke: string }> = {
  indigo: { fill: 'rgba(99, 102, 241, 0.15)', stroke: 'rgba(99, 102, 241, 0.8)' },
  emerald: { fill: 'rgba(52, 211, 153, 0.15)', stroke: 'rgba(52, 211, 153, 0.8)' },
  amber: { fill: 'rgba(251, 191, 36, 0.15)', stroke: 'rgba(251, 191, 36, 0.8)' },
};

const SVG_SIZE = 300;
const CENTER = SVG_SIZE / 2;
const RADIUS = 110;
const RINGS = 4;

function polarToCartesian(angle: number, radius: number): { x: number; y: number } {
  // Start from top (-90 degrees)
  const radian = ((angle - 90) * Math.PI) / 180;
  return {
    x: CENTER + radius * Math.cos(radian),
    y: CENTER + radius * Math.sin(radian),
  };
}

export default function RadarChart({ vehicles }: RadarChartProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const axisCount = PILLAR_LABELS.length;
  const angleStep = 360 / axisCount;

  // Compute max values for normalization
  const maxValues = useMemo(() => {
    const maxes: Record<string, number> = {};
    for (const key of PILLAR_KEYS) {
      let max = 0;
      for (const v of vehicles) {
        if (v.pillarCosts[key] > max) max = v.pillarCosts[key];
      }
      maxes[key] = max || 1; // avoid divide by zero
    }
    return maxes;
  }, [vehicles]);

  // Build polygon points for each vehicle
  const polygons = useMemo(() => {
    return vehicles.map((vehicle) => {
      const points = PILLAR_KEYS.map((key, i) => {
        const normalized = vehicle.pillarCosts[key] / maxValues[key];
        const r = normalized * RADIUS;
        return polarToCartesian(i * angleStep, r);
      });
      const pathData =
        points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ') + ' Z';
      return { ...vehicle, points, pathData };
    });
  }, [vehicles, maxValues, angleStep]);

  // Axis lines and labels
  const axes = useMemo(() => {
    return PILLAR_LABELS.map((label, i) => {
      const angle = i * angleStep;
      const end = polarToCartesian(angle, RADIUS + 8);
      const labelPos = polarToCartesian(angle, RADIUS + 28);
      return { label, end, labelPos, angle };
    });
  }, [angleStep]);

  // Concentric rings
  const rings = useMemo(() => {
    return Array.from({ length: RINGS }, (_, i) => {
      const r = ((i + 1) / RINGS) * RADIUS;
      const points = Array.from({ length: axisCount }, (_, j) =>
        polarToCartesian(j * angleStep, r)
      );
      return (
        points.map((p, j) => `${j === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ') + ' Z'
      );
    });
  }, [axisCount, angleStep]);

  if (vehicles.length === 0) {
    return (
      <div className="flex items-center justify-center rounded-2xl border border-slate-700/50 bg-slate-800/40 p-8 h-[300px]">
        <p className="text-sm text-slate-500">Add vehicles to see radar comparison</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <h4 className="text-sm font-semibold text-slate-400 uppercase tracking-wider">
        Cost Profile Comparison
      </h4>
      <div className="flex flex-col items-center lg:flex-row lg:items-start lg:gap-6">
        {/* SVG Chart */}
        <svg
          viewBox={`0 0 ${SVG_SIZE} ${SVG_SIZE}`}
          className="w-full max-w-[320px] aspect-square"
          role="img"
          aria-label="Radar chart comparing vehicle costs across five pillars"
        >
          {/* Concentric rings */}
          {rings.map((pathData, i) => (
            <path
              key={`ring-${i}`}
              d={pathData}
              fill="none"
              stroke="rgba(148, 163, 184, 0.15)"
              strokeWidth={1}
            />
          ))}

          {/* Axis lines */}
          {axes.map((axis, i) => (
            <line
              key={`axis-${i}`}
              x1={CENTER}
              y1={CENTER}
              x2={axis.end.x}
              y2={axis.end.y}
              stroke="rgba(148, 163, 184, 0.2)"
              strokeWidth={1}
            />
          ))}

          {/* Axis labels */}
          {axes.map((axis, i) => (
            <text
              key={`label-${i}`}
              x={axis.labelPos.x}
              y={axis.labelPos.y}
              textAnchor="middle"
              dominantBaseline="middle"
              className="fill-slate-400 text-[10px] font-medium"
            >
              {axis.label}
            </text>
          ))}

          {/* Vehicle polygons */}
          {polygons.map((polygon, i) => {
            const colors =
              ACCENT_COLORS[polygon.color] ?? ACCENT_COLORS.indigo;
            const isHovered = hoveredIndex === i;
            const fillOpacity = isHovered ? 0.3 : 0.15;
            return (
              <motion.path
                key={`polygon-${i}`}
                d={polygon.pathData}
                fill={colors.fill.replace('0.15', String(fillOpacity))}
                stroke={colors.stroke}
                strokeWidth={isHovered ? 2.5 : 1.5}
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.8, delay: i * 0.2, ease: 'easeOut' }}
                onMouseEnter={() => setHoveredIndex(i)}
                onMouseLeave={() => setHoveredIndex(null)}
                className="cursor-pointer transition-all duration-200"
                style={{ transformOrigin: `${CENTER}px ${CENTER}px` }}
              />
            );
          })}

          {/* Data points */}
          {polygons.map((polygon, i) => {
            const colors =
              ACCENT_COLORS[polygon.color] ?? ACCENT_COLORS.indigo;
            return polygon.points.map((point, j) => (
              <circle
                key={`point-${i}-${j}`}
                cx={point.x}
                cy={point.y}
                r={hoveredIndex === i ? 4 : 3}
                fill={colors.stroke}
                className="transition-all duration-200"
              />
            ));
          })}
        </svg>

        {/* Legend */}
        <div className="flex flex-wrap justify-center gap-4 lg:flex-col lg:justify-start lg:pt-4">
          {vehicles.map((vehicle, i) => {
            const colors =
              ACCENT_COLORS[vehicle.color] ?? ACCENT_COLORS.indigo;
            return (
              <button
                key={i}
                type="button"
                onMouseEnter={() => setHoveredIndex(i)}
                onMouseLeave={() => setHoveredIndex(null)}
                onFocus={() => setHoveredIndex(i)}
                onBlur={() => setHoveredIndex(null)}
                className={`flex items-center gap-2 rounded-lg px-3 py-1.5 text-sm transition-colors
                  ${
                    hoveredIndex === i
                      ? 'bg-slate-700/50 text-white'
                      : 'text-slate-300'
                  }
                  focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500
                `}
                aria-label={`Highlight ${vehicle.name} on chart`}
              >
                <span
                  className="inline-block h-3 w-3 rounded-full"
                  style={{ backgroundColor: colors.stroke }}
                  aria-hidden="true"
                />
                <span className="font-medium">{vehicle.name}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
