import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * Manages loading, error, and double-submit guard state for async UI actions.
 */
export function useAsyncAction(asyncFn) {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const isMountedRef = useRef(true);
  const inFlightRef = useRef(false);

  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
    };
  }, []);

  const execute = useCallback(
    async (...args) => {
      if (inFlightRef.current) return undefined;
      inFlightRef.current = true;
      if (isMountedRef.current) {
        setIsLoading(true);
        setError(null);
      }

      try {
        const result = await asyncFn(...args);
        return result;
      } catch (err) {
        if (isMountedRef.current) {
          setError(err instanceof Error ? err.message : String(err));
        }
        throw err;
      } finally {
        inFlightRef.current = false;
        if (isMountedRef.current) {
          setIsLoading(false);
        }
      }
    },
    [asyncFn]
  );

  return { execute, isLoading, error, clearError: () => setError(null) };
}
