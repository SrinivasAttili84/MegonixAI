import { useCallback, useEffect, useState } from 'react';

/**
 * Runs an async function on mount and tracks loading / error / data state.
 * @template T
 * @param {() => Promise<T>} asyncFn  Must be stable (defined outside the component or memoised).
 * @returns {{ data: T | null, error: Error | null, isLoading: boolean, reload: () => void }}
 */
export function useAsync(asyncFn) {
  const [state, setState] = useState({ data: null, error: null, isLoading: true });
  const [version, setVersion] = useState(0);

  useEffect(() => {
    let active = true;
    setState((prev) => ({ ...prev, isLoading: true, error: null }));

    asyncFn()
      .then((data) => active && setState({ data, error: null, isLoading: false }))
      .catch((error) => active && setState({ data: null, error, isLoading: false }));

    return () => {
      active = false;
    };
  }, [asyncFn, version]);

  const reload = useCallback(() => setVersion((v) => v + 1), []);

  return { ...state, reload };
}
