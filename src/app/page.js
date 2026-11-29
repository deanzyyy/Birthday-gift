"use client";

import { motion } from "framer-motion";
import { CalendarHeart } from "lucide-react";
import CountdownTimer from "@/components/CountdownTimer";
import BirthdayReveal from "@/components/BirthdayReveal";
import {
  LoveHeartIcon,
  RibbonBow,
  SakuraBlossom,
} from "@/components/CuteCharacters";
import { useBirthdayClock } from "@/lib/useBirthdayClock";
import { birthdayConfig } from "@/data/birthdayContent";

export default function HomePage() {
  const { mounted, age, countdown, unlocked } = useBirthdayClock();

  return (
    <main className="relative mx-auto flex min-h-screen w-full max-w-4xl flex-col items-center justify-center px-5 pt-16 pb-28 sm:px-8 sm:pt-20 sm:pb-32">
      {/* Hero section */}
      <motion.header
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="mb-8 flex flex-col items-center text-center sm:mb-10"
      >
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#F9A8D4]/55 bg-white/85 px-4 py-1.5 text-[11px] font-medium tracking-[0.22em] text-[#7D4E7D] uppercase shadow-sm backdrop-blur-sm">
          <SakuraBlossom className="h-4 w-4" />
          <span>A Cute Digital Keepsake</span>
          <LoveHeartIcon className="h-3.5 w-3.5" />
        </div>

        <div className="mb-1">
          <RibbonBow className="h-6 w-9 opacity-90" />
        </div>

        <h1 className="max-w-2xl font-serif text-4xl leading-[1.12] font-semibold tracking-tight text-[#302B45] sm:text-5xl md:text-6xl">
          {birthdayConfig.heroHeadline}
        </h1>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3 text-xs sm:gap-4 sm:text-sm">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#F9A8D4]/50 bg-white/85 px-4 py-1.5 font-medium tracking-[0.16em] text-[#302B45] shadow-sm">
            <CalendarHeart
              className="h-4 w-4 text-[#EC4899]"
              aria-hidden="true"
            />
            {birthdayConfig.birthDateLabel}
          </span>

          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F0ABFC]/50 bg-gradient-to-r from-[#FDF2F8] via-[#F5F0FF] to-[#EEF2FF] px-4 py-1.5 font-medium text-[#5A3E7A] shadow-sm">
            <LoveHeartIcon className="h-3.5 w-3.5" />
            <span>
              {mounted && age !== null
                ? unlocked
                  ? `Turning ${age} · Happy Birthday`
                  : `Age ${age} · Soon to be ${age + 1}`
                : "Age calculating..."}
            </span>
          </span>
        </div>
      </motion.header>

      {/* Countdown */}
      <CountdownTimer
        mounted={mounted}
        countdown={countdown}
        unlocked={unlocked}
      />

      {/* Conditional Birthday Surprise: strictly hidden until 2026-11-30 00:00 WIB */}
      {mounted && unlocked ? (
        <BirthdayReveal />
      ) : (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.45 }}
          className="mt-8 max-w-md text-center text-xs leading-relaxed tracking-wide text-[#6B6388] sm:text-sm"
        >
          Something quiet and special is waiting here for you when the clock
          strikes midnight on your birthday.
        </motion.p>
      )}
    </main>
  );
}
