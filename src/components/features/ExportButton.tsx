import { useState } from 'react';
import { useCarCostStore } from '../../store/useCarCostStore';
import { Button } from '../ui/Button';

export default function ExportButton() {
  const [isExporting, setIsExporting] = useState(false);
  const { primaryConfig } = useCarCostStore();

  const handleExport = () => {
    setIsExporting(true);
    setTimeout(() => {
      alert(`Exported data for ${primaryConfig.selectedYear} ${primaryConfig.vehicle?.make} ${primaryConfig.vehicle?.model}`);
      setIsExporting(false);
    }, 1000);
  };

  return (
    <Button 
      variant="outline"
      onClick={handleExport}
      disabled={isExporting || !primaryConfig.vehicle}
      className="text-xs px-3 py-1.5 h-auto"
    >
      {isExporting ? 'Exporting...' : 'Export PDF'}
    </Button>
  );
}
