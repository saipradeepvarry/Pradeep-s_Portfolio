import { useEffect, useState } from 'react';

/**
 * Returns the current local Date and schedules an automatic refresh at the
 * next local midnight so age and experience durations stay current even if
 * the portfolio tab remains open across a birthday or month boundary.
 */
export function useCurrentDate(): Date {
  const [now, setNow] = useState<Date>(() => new Date());

  useEffect(() => {
    let timeoutId: ReturnType<typeof setTimeout> | undefined;

    const scheduleNextMidnightUpdate = () => {
      const current = new Date();
      const nextMidnight = new Date(
        current.getFullYear(),
        current.getMonth(),
        current.getDate() + 1,
        0,
        0,
        1
      );
      const msUntilMidnight = Math.max(1000, nextMidnight.getTime() - current.getTime());

      // setTimeout caps at 2^31-1 ms (~24.8 days), which safely covers 24 hours.
      timeoutId = setTimeout(() => {
        setNow(new Date());
        scheduleNextMidnightUpdate();
      }, msUntilMidnight);
    };

    scheduleNextMidnightUpdate();

    return () => {
      if (timeoutId !== undefined) {
        clearTimeout(timeoutId);
      }
    };
  }, []);

  return now;
}
