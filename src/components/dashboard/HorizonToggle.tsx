import { useCarCostStore } from '../../store/useCarCostStore';
import { SegmentedControl } from '../ui/SegmentedControl';

const HORIZON_OPTIONS = [
  { value: '3', label: '3 Years' },
  { value: '5', label: '5 Years' },
  { value: '10', label: '10 Years' },
];

export default function HorizonToggle() {
  const { primaryConfig, setHorizon } = useCarCostStore();

  return (
    <div className="flex items-center gap-3 w-full">
      <SegmentedControl
        options={HORIZON_OPTIONS}
        value={String(primaryConfig.horizon)}
        onChange={(v) => setHorizon(Number(v) as 3 | 5 | 10)}
        size="md"
      />
    </div>
  );
}
