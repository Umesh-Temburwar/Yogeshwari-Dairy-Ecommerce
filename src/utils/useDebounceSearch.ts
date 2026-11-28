import { useState, useEffect } from 'react';

/**
 * Custom hook to debounce rapid search input keystrokes.
 */
export function useDebounceSearch<T>(value: T, delayMs: number = 150): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delayMs);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delayMs]);

  return debouncedValue;
}
