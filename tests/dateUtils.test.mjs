import test from "node:test";
import assert from "node:assert/strict";
import {
  calculateAgeWib,
  getCountdownParts,
  getWibDateParts,
  isBirthdayUnlocked,
  padTwo,
} from "../src/lib/dateUtils.js";

test("calculateAgeWib returns 20 on November 26, 2026 WIB", () => {
  const now = new Date("2026-11-26T20:44:00+07:00");
  assert.equal(calculateAgeWib(now), 20);
});

test("calculateAgeWib turns 21 right at November 30, 2026 00:00:00 WIB", () => {
  const justBefore = new Date("2026-11-29T23:59:59+07:00");
  const atMidnight = new Date("2026-11-30T00:00:00+07:00");
  const nextYear = new Date("2027-05-15T12:00:00+07:00");

  assert.equal(calculateAgeWib(justBefore), 20);
  assert.equal(calculateAgeWib(atMidnight), 21);
  assert.equal(calculateAgeWib(nextYear), 21);
});

test("isBirthdayUnlocked strictly enforces 2026-11-30T00:00:00+07:00 and stays unlocked", () => {
  assert.equal(
    isBirthdayUnlocked(new Date("2026-11-29T23:59:59+07:00")),
    false
  );
  // 2026-11-29 17:00:00 UTC == 2026-11-30 00:00:00+07:00 WIB
  assert.equal(isBirthdayUnlocked(new Date("2026-11-29T17:00:00Z")), true);
  assert.equal(
    isBirthdayUnlocked(new Date("2027-11-29T10:00:00+07:00")),
    true
  );
});

test("getCountdownParts computes remaining D/H/M/S before unlock and clamps at zero after", () => {
  const oneDayAndChangeBefore = new Date("2026-11-28T22:58:55+07:00");
  const before = getCountdownParts(oneDayAndChangeBefore);
  assert.deepEqual(before, {
    days: 1,
    hours: 1,
    minutes: 1,
    seconds: 5,
    unlocked: false,
  });

  const after = getCountdownParts(new Date("2026-12-05T10:00:00+07:00"));
  assert.deepEqual(after, {
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    unlocked: true,
  });
});

test("getWibDateParts and padTwo format correctly", () => {
  const parts = getWibDateParts(new Date("2026-11-29T17:05:09Z"));
  assert.equal(parts.year, 2026);
  assert.equal(parts.month, 11);
  assert.equal(parts.day, 30);
  assert.equal(parts.hour, 0);
  assert.equal(parts.minute, 5);
  assert.equal(parts.second, 9);
  assert.equal(padTwo(5), "05");
  assert.equal(padTwo(12), "12");
});
