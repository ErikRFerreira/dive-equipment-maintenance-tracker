import { useEffect, useState } from 'react';

import type { Equipment } from '../types/equipment';
import { addDays, isDateDue, toLocalDateString } from '../utils/date';
import { parseEquipmentResponse } from '../validation/equipment';
import { useLocalStorageState } from './useLocalStorage';

const STORAGE_KEY = 'equipment';

export function useGetEquipment() {
  const {
    value: data,
    error: storageError,
    setValue,
    saveValue,
    getCurrentValue,
  } = useLocalStorageState<Equipment[]>(STORAGE_KEY, parseEquipmentResponse);
  const [error, setError] = useState<Error | null>(storageError);

  useEffect(() => {
    if (data !== null || error) return;

    const controller = new AbortController();
    async function fetchData() {
      try {
        const response = await fetch(
          `${import.meta.env.BASE_URL}data/equipment.json`,
          { signal: controller.signal },
        );

        if (!response.ok) throw new Error('Failed to load equipment data');

        const validData = parseEquipmentResponse(await response.json());
        if (!controller.signal.aborted) setValue(validData);
      } catch (error: unknown) {
        if (!controller.signal.aborted) {
          setError(error instanceof Error ? error : new Error(String(error)));
        }
      }
    }
    fetchData();
    return () => controller.abort();
  }, [data, error, setValue]);

  function completeMaintenance(id: string) {
    const currentData = getCurrentValue();
    const equipment = currentData?.find((item) => item.id === id);
    if (!currentData || !equipment) {
      setError(new Error('Could not find the equipment to update.'));
      return;
    }

    const lastServiced = [...equipment.maintenanceHistory].sort().at(-1);
    const nextDue = lastServiced
      ? addDays(lastServiced, equipment.maintenanceIntervalDays)
      : null;
    if (!nextDue || !isDateDue(nextDue)) return;

    const today = toLocalDateString(new Date());
    const updated = currentData.map((item) =>
      item.id === id
        ? { ...item, maintenanceHistory: [...item.maintenanceHistory, today] }
        : item,
    );
    try {
      saveValue(updated);
      setError(null);
    } catch (error: unknown) {
      setError(
        new Error('Failed to save maintenance to local storage.', {
          cause: error,
        }),
      );
    }
  }

  return {
    isLoading: data === null && !error,
    error,
    data,
    completeMaintenance,
  };
}
