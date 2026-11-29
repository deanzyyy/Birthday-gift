/**
 * Date, timezone, age, and birthday unlock utilities.
 * All date comparisons strictly use WIB (Asia/Jakarta, UTC+07:00).
 */

export const BIRTH_DATE = {
  year: 2005,
  month: 11,
  day: 30,
  display: "30 NOVEMBER 2005",
};

export const WIB_TIMEZONE = "Asia/Jakarta";
export const UNLOCK_TIMESTAMP_ISO = "2026-11-30T00:00:00+07:00";
export const UNLOCK_TIMESTAMP_MS = Date.parse(UNLOCK_TIMESTAMP_ISO);

/**
 * Extracts calendar date components in WIB (Asia/Jakarta).
 * @param {Date} [date]
 * @returns {{ year: number, month: number, day: number, hour: number, minute: number, second: number }}
 */
export function getWibDateParts(date = new Date()) {
  const formatter = new Intl.DateTimeFormat("en-US", {
    timeZone: WIB_TIMEZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23",
  });

  const parts = formatter.formatToParts(date);
  const map = {};
  for (const part of parts) {
    if (part.type !== "literal") {
      map[part.type] = Number(part.value);
    }
  }

  return {
    year: map.year,
    month: map.month,
    day: map.day,
    hour: map.hour === 24 ? 0 : map.hour,
    minute: map.minute,
    second: map.second,
  };
}

/**
 * Calculates Sovi's current age dynamically in WIB (Asia/Jakarta).
 * Returns 20 before November 30, 2026 00:00 WIB, and 21 on/after.
 * @param {Date} [now]
 * @returns {number}
 */
export function calculateAgeWib(now = new Date()) {
  const { year, month, day } = getWibDateParts(now);
  let age = year - BIRTH_DATE.year;

  const hasReachedBirthdayThisYear =
    month > BIRTH_DATE.month ||
    (month === BIRTH_DATE.month && day >= BIRTH_DATE.day);

  if (!hasReachedBirthdayThisYear) {
    age -= 1;
  }

  return Math.max(0, age);
}

/**
 * Checks whether the birthday surprise is unlocked based on actual current time.
 * Remains permanently unlocked once 2026-11-30T00:00:00+07:00 is reached.
 * @param {Date} [now]
 * @returns {boolean}
 */
export function isBirthdayUnlocked(now = new Date()) {
  return now.getTime() >= UNLOCK_TIMESTAMP_MS;
}

/**
 * Computes remaining days, hours, minutes, and seconds until unlock.
 * Clamps all units to 0 once unlocked.
 * @param {Date} [now]
 * @returns {{ days: number, hours: number, minutes: number, seconds: number, unlocked: boolean }}
 */
export function getCountdownParts(now = new Date()) {
  const diffMs = Math.max(0, UNLOCK_TIMESTAMP_MS - now.getTime());
  const unlocked = diffMs === 0;

  const totalSeconds = Math.floor(diffMs / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return {
    days,
    hours,
    minutes,
    seconds,
    unlocked,
  };
}

/**
 * Pads a number to at least 2 digits for countdown display.
 * @param {number} value
 * @returns {string}
 */
export function padTwo(value) {
  return String(value).padStart(2, "0");
}
