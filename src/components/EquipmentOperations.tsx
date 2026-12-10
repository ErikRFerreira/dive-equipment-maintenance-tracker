import { Button } from './ui/button';

type EquipmentOperationsProps = {
  isDueFilter: boolean;
  onFilterChange: (enabled: boolean) => void;
};

function EquipmentOperations({
  isDueFilter,
  onFilterChange,
}: EquipmentOperationsProps) {
  return (
    <div className="flex space-x-2">
      <Button
        variant={isDueFilter ? 'outline' : 'default'}
        aria-pressed={!isDueFilter}
        onClick={() => onFilterChange(false)}
      >
        All
      </Button>
      <Button
        variant={isDueFilter ? 'default' : 'outline'}
        aria-pressed={isDueFilter}
        onClick={() => onFilterChange(!isDueFilter)}
      >
        Due
      </Button>
    </div>
  );
}

export default EquipmentOperations;
