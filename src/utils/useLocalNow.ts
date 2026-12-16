import { useEffect, useState } from 'react';

/**
 * A lightweight local-time clock so day-dependent UI (the Sunday–Saturday
 * "This week" strip and shield counters) rolls over at midnight without a
 * manual refresh.
 */
export function useLocalNow(refreshMs: number = 60_000): Date {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const refresh = () => setNow(new Date());
    const timer = window.setInterval(refresh, refreshMs);
    const onFocus = () => refresh();
    const onVisibility = () => {
      if (document.visibilityState === 'visible') refresh();
    };
    window.addEventListener('focus', onFocus);
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener('focus', onFocus);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [refreshMs]);

  return now;
}
