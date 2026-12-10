import { useCallback, useRef, useState } from 'react';

export function useLocalStorageState<T>(
  key: string,
  parse: (input: unknown) => T,
) {
  const [state, setState] = useState<{ value: T | null; error: Error | null }>(() => {
    try {
      const storedValue = localStorage.getItem(key);
      return {
        value: storedValue === null ? null : parse(JSON.parse(storedValue)),
        error: null,
      };
    } catch (error: unknown) {
      return {
        value: null,
        error: new Error('Failed to load saved equipment from local storage.', {
          cause: error,
        }),
      };
    }
  });
  const valueRef = useRef(state.value);

  const setCurrentValue = useCallback((nextValue: T) => {
    valueRef.current = nextValue;
    setState((current) => ({ ...current, value: nextValue }));
  }, []);

  function saveValue(nextValue: T) {
    localStorage.setItem(key, JSON.stringify(nextValue));
    setCurrentValue(nextValue);
  }

  function getCurrentValue() {
    return valueRef.current;
  }

  return {
    value: state.value,
    error: state.error,
    setValue: setCurrentValue,
    saveValue,
    getCurrentValue,
  };
}
