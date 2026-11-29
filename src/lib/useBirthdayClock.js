"use client";

import { useEffect, useState } from "react";
import {
  calculateAgeWib,
  getCountdownParts,
  isBirthdayUnlocked,
} from "@/lib/dateUtils";

// TEMPORARY DEBUG OVERRIDE: set to false (or remove) to restore strict Nov 30, 2026 WIB lock.
const DEBUG_FORCE_UNLOCK = false;

/**
 * Live clock hook synchronized every second against the real system time
 * evaluated in WIB (Asia/Jakarta). Guards against SSR hydration mismatches.
 */
export function useBirthdayClock() {
  const [state, setState] = useState({
    mounted: false,
    age: null,
    unlocked: false,
    countdown: {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      unlocked: false,
    },
  });

  useEffect(() => {
    const sync = () => {
      const now = new Date();
      setState({
        mounted: true,
        age: calculateAgeWib(now),
        unlocked: DEBUG_FORCE_UNLOCK || isBirthdayUnlocked(now),
        countdown: getCountdownParts(now),
      });
    };

    sync();
    const timer = setInterval(sync, 1000);
    return () => clearInterval(timer);
  }, []);

  return state;
}
