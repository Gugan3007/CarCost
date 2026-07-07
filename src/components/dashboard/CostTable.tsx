import { useMemo } from 'react';
import { Table } from '../ui/Table';
import { formatCurrency } from '../../lib/format';
import { PILLAR_COLORS, PILLAR_LABELS, type PillarKey } from './constants';
import type { YearlyCostBreakdown } from '../../data/types';

/* ------------------------------------------------------------------ */
/*  Props                                                              */
/* ------------------------------------------------------------------ */

interface CostTableProps {
  data: YearlyCostBreakdown[];
  showFinancing?: boolean;
}

/* ------------------------------------------------------------------ */
/*  Column definition helpers                                          */
/* ------------------------------------------------------------------ */

interface ColumnDef {
  key: string;
  label: string;
  color?: string;
  align: 'left' | 'right';
}

function buildColumns(showFinancing: boolean): ColumnDef[] {
  const basePillars: { key: PillarKey; label: string; color: string }[] = [
    { key: 'depreciation', label: PILLAR_LABELS.depreciation, color: PILLAR_COLORS.depreciation },
    { key: 'fuel', label: PILLAR_LABELS.fuel, color: PILLAR_COLORS.fuel },
    { key: 'insurance', label: PILLAR_LABELS.insurance, color: PILLAR_COLORS.insurance },
    { key: 'maintenance', label: PILLAR_LABELS.maintenance, color: PILLAR_COLORS.maintenance },
    { key: 'fees', label: PILLAR_LABELS.fees, color: PILLAR_COLORS.fees },
  ];

  if (showFinancing) {
    basePillars.push({
      key: 'financing',
      label: PILLAR_LABELS.financing,
      color: PILLAR_COLORS.financing,
    });
  }

  return [
    { key: 'year', label: 'Year', align: 'left' as const },
    ...basePillars.map((p) => ({
      key: p.key,
      label: p.label,
      color: p.color,
      align: 'right' as const,
    })),
    { key: 'annualTotal', label: 'Annual Total', align: 'right' as const },
    { key: 'cumulativeTotal', label: 'Cumulative', align: 'right' as const },
  ];
}

/* ------------------------------------------------------------------ */
/*  Row data                                                           */
/* ------------------------------------------------------------------ */

interface RowData {
  year: string;
  depreciation: number;
  fuel: number;
  insurance: number;
  maintenance: number;
  fees: number;
  financing: number;
  annualTotal: number;
  cumulativeTotal: number;
}

function buildRows(data: YearlyCostBreakdown[]): RowData[] {
  let cumulative = 0;

  return data.map((y, i) => {
    const annual =
      y.depreciation +
      y.fuel +
      y.insurance +
      y.maintenance +
      y.fees +
      (y.financing ?? 0);
    cumulative += annual;

    return {
      year: `Year ${i + 1}`,
      depreciation: y.depreciation,
      fuel: y.fuel,
      insurance: y.insurance,
      maintenance: y.maintenance,
      fees: y.fees,
      financing: y.financing ?? 0,
      annualTotal: annual,
      cumulativeTotal: cumulative,
    };
  });
}

function buildFooter(
  rows: RowData[],
  showFinancing: boolean,
): Record<string, string> {
  const totals = rows.reduce(
    (acc, r) => ({
      depreciation: acc.depreciation + r.depreciation,
      fuel: acc.fuel + r.fuel,
      insurance: acc.insurance + r.insurance,
      maintenance: acc.maintenance + r.maintenance,
      fees: acc.fees + r.fees,
      financing: acc.financing + r.financing,
      annualTotal: acc.annualTotal + r.annualTotal,
    }),
    {
      depreciation: 0,
      fuel: 0,
      insurance: 0,
      maintenance: 0,
      fees: 0,
      financing: 0,
      annualTotal: 0,
    },
  );

  const footer: Record<string, string> = {
    year: 'Total',
    depreciation: formatCurrency(totals.depreciation),
    fuel: formatCurrency(totals.fuel),
    insurance: formatCurrency(totals.insurance),
    maintenance: formatCurrency(totals.maintenance),
    fees: formatCurrency(totals.fees),
    annualTotal: formatCurrency(totals.annualTotal),
    cumulativeTotal: formatCurrency(totals.annualTotal),
  };

  if (showFinancing) {
    footer['financing'] = formatCurrency(totals.financing);
  }

  return footer;
}

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */

export function CostTable({ data, showFinancing = false }: CostTableProps) {
  const columns = useMemo(() => buildColumns(showFinancing), [showFinancing]);
  const rows = useMemo(() => buildRows(data), [data]);
  const footerData = useMemo(
    () => buildFooter(rows, showFinancing),
    [rows, showFinancing],
  );

  if (data.length === 0) {
    return (
      <div className="flex h-64 items-center justify-center text-sm text-gray-400 dark:text-gray-600">
        No data to display
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-xl" role="region" aria-label="Annual cost breakdown table">
      <Table 
        columns={columns as any} 
        data={rows as any} 
        footerRow={footerData as any} 
      />
    </div>
  );
}
