import type { Equipment } from '../types/equipment';
import { isDateString } from '../utils/date';

export function parseEquipment(input: unknown): Equipment {
  if (
    typeof input !== 'object' ||
    input === null ||
    !('id' in input) ||
    !('name' in input) ||
    !('category' in input) ||
    !('maintenanceIntervalDays' in input) ||
    !('maintenanceHistory' in input)
  ) {
    throw new Error('Invalid Equipment data');
  }

  const { id, name, category, maintenanceIntervalDays, maintenanceHistory } =
    input;

  if (
    typeof id !== 'string' ||
    typeof name !== 'string' ||
    typeof category !== 'string' ||
    typeof maintenanceIntervalDays !== 'number' ||
    maintenanceIntervalDays <= 0 ||
    !Number.isInteger(maintenanceIntervalDays) ||
    !Array.isArray(maintenanceHistory) ||
    !maintenanceHistory.every(isDateString)
  ) {
    throw new Error('Invalid Equipment data');
  }

  return {
    id,
    name,
    category,
    maintenanceIntervalDays,
    maintenanceHistory,
  };
}

export function parseEquipmentResponse(input: unknown): Equipment[] {
  if (!Array.isArray(input)) {
    throw new Error('Invalid Equipment response data');
  }

  return input.map(parseEquipment);
}
