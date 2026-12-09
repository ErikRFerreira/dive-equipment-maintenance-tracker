import { useEffect, useState } from 'react';
import type { Equipment } from '../types/equipment';
import { parseEquipmentResponse } from '../validation/equipment';

export function useGetEquipment() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);
  const [data, setData] = useState<Equipment[]>([]);

  useEffect(() => {
    async function fetchData() {
      try {
        setIsLoading(true);
        setError(null);

        const response = await fetch(
          `${import.meta.env.BASE_URL}data/equipment.json`,
        );

        if (!response.ok) throw new Error('Failed to load equipment data');

        const responseData = await response.json();

        const validData = parseEquipmentResponse(responseData);
        setData(validData);
      } catch (error: unknown) {
        setError(error instanceof Error ? error : new Error(String(error)));
      } finally {
        setIsLoading(false);
      }
    }
    fetchData();
  }, []);

  return {
    isLoading,
    error,
    data,
  };
}
