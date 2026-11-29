"use client";

import { motion, useReducedMotion } from "framer-motion";
import { padTwo } from "@/lib/dateUtils";
import { birthdayConfig } from "@/data/birthdayContent";
import CuteCharacter, { LoveHeartIcon } from "@/components/CuteCharacters";

const UNITS = [
  { key: "days", label: "Days" },
  { key: "hours", label: "Hours" },
  { key: "minutes", label: "Minutes" },
  { key: "seconds", label: "Seconds" },
];

/**
 * Live 4-unit countdown timer targeting 2026-11-30T00:00:00+07:00 (WIB).
 * Accented with cute peeking Snoopy & Capybara stickers and pastel love icons.
 */
export default function CountdownTimer({ mounted, countdown, unlocked }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.section
      aria-label="Birthday countdown"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.2 }}
      className="relative mx-auto w-full max-w-2xl pt-5"
    >
      {/* Cute Snoopy & Capybara peeking from the top corners */}
      <motion.div
        aria-hidden="true"
        animate={prefersReducedMotion ? undefined : { y: [0, -4, 0] }}
        transition={
          prefersReducedMotion
            ? undefined
            : { duration: 3.8, repeat: Infinity, ease: "easeInOut" }
        }
        className="pointer-events-none absolute -top-2 left-3 z-20 sm:left-6"
      >
        <CuteCharacter type="snoopy" className="h-14 w-14 sm:h-16 sm:w-16" />
      </motion.div>

      <motion.div
        aria-hidden="true"
        animate={prefersReducedMotion ? undefined : { y: [0, -4, 0] }}
        transition={
          prefersReducedMotion
            ? undefined
            : { duration: 4.3, delay: 0.6, repeat: Infinity, ease: "easeInOut" }
        }
        className="pointer-events-none absolute -top-2 right-3 z-20 sm:right-6"
      >
        <CuteCharacter type="capybara" className="h-14 w-14 sm:h-16 sm:w-16" />
      </motion.div>

      <div className="relative rounded-3xl border border-[#F9A8D4]/45 bg-gradient-to-b from-white/85 to-[#FFF5FA]/80 p-5 pt-7 shadow-xl shadow-[#302B45]/[0.06] backdrop-blur-md sm:p-8 sm:pt-9">
        <p className="mb-5 flex items-center justify-center gap-2 text-center text-[11px] font-medium tracking-[0.22em] text-[#6B6388] uppercase sm:text-xs">
          <LoveHeartIcon className="h-3.5 w-3.5 shrink-0" />
          <span>
            {mounted && unlocked
              ? "The moment has arrived"
              : `Counting down to ${birthdayConfig.targetDateLabel}`}
          </span>
          <LoveHeartIcon className="h-3.5 w-3.5 shrink-0" />
        </p>

        <div className="grid grid-cols-4 gap-2.5 sm:gap-4">
          {UNITS.map(({ key, label }) => {
            const rawValue = countdown?.[key] ?? 0;
            const displayValue = mounted ? padTwo(rawValue) : "--";

            return (
              <div
                key={key}
                className="flex flex-col items-center justify-center rounded-2xl border border-[#FBCFE8]/70 bg-gradient-to-b from-white/95 via-[#FFF9FC] to-[#F5F0FF]/90 px-2 py-3.5 shadow-sm sm:px-4 sm:py-5"
              >
                <span className="font-serif text-3xl font-semibold tracking-tight text-[#302B45] tabular-nums sm:text-5xl">
                  {displayValue}
                </span>
                <span className="mt-1.5 text-[10px] font-medium tracking-[0.18em] text-[#6B6388] uppercase sm:text-xs">
                  {label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </motion.section>
  );
}
