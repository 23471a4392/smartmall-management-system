import { useEffect, useRef, useState } from 'react';

/**
 * Pauseable interval polling hook for live SCADA and telemetry dashboards.
 */
export function useIntervalTelemetry(callback, intervalMs = 5000, initiallyActive = true) {
  const [isLive, setIsLive] = useState(initiallyActive);
  const [tickCount, setTickCount] = useState(0);
  const callbackRef = useRef(callback);

  useEffect(() => {
    callbackRef.current = callback;
  }, [callback]);

  useEffect(() => {
    if (!isLive || !intervalMs || intervalMs <= 0) return undefined;

    const id = setInterval(() => {
      callbackRef.current?.();
      setTickCount((c) => c + 1);
    }, intervalMs);

    return () => clearInterval(id);
  }, [isLive, intervalMs]);

  return {
    isLive,
    tickCount,
    pause: () => setIsLive(false),
    resume: () => setIsLive(true),
    toggle: () => setIsLive((prev) => !prev)
  };
}
