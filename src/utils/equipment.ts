import type { Equipment } from '../types/equipment';
import { addDays, isDateDue } from './date';

export function getMaintenanceStatus(equipment: Equipment) {
  const history = [...equipment.maintenanceHistory].sort().reverse();
  const lastServiced = history[0];
  const nextDue = lastServiced
    ? addDays(lastServiced, equipment.maintenanceIntervalDays)
    : null;

  return {
    history,
    lastServiced,
    nextDue,
    isDue: nextDue !== null && isDateDue(nextDue),
  };
}
