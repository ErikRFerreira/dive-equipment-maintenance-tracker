import { act, renderHook, waitFor } from '@testing-library/react';
import { expect, test } from 'vitest';
import { useEquipmentFilter } from './useEquipmentFilter';

test('keeps the filter in sync with the URL and browser history', async () => {
  window.history.replaceState(null, '', '?filter=due&category=regulator');
  const { result } = renderHook(() => useEquipmentFilter());

  expect(result.current.isDueFilter).toBe(true);

  act(() => result.current.setDueFilter(false));
  expect(result.current.isDueFilter).toBe(false);
  expect(window.location.search).toBe('?category=regulator');

  window.history.back();
  await waitFor(() => {
    expect(result.current.isDueFilter).toBe(true);
  });
  expect(window.location.search).toBe('?filter=due&category=regulator');
});