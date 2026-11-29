"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowLeft, Lock } from "lucide-react";
import MemoryGallery from "@/components/MemoryGallery";
import FinalWishes from "@/components/FinalWishes";
import CuteCharacter, {
  LoveHeartIcon,
  SakuraBlossom,
} from "@/components/CuteCharacters";
import { useBirthdayClock } from "@/lib/useBirthdayClock";
import { birthdayConfig } from "@/data/birthdayContent";





export default function JourneyPage() {
  const { mounted, unlocked } = useBirthdayClock();
  const prefersReducedMotion = useReducedMotion();

  const jumpToWishes = () => {
    const target = document.getElementById("final-wishes");
    target?.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
      block: "start",
    });
  };

  if (!mounted) {
    return (

      <main className="flex min-h-screen items-center justify-center px-5">
        <p className="text-xs tracking-[0.2em] text-[#6B6388] uppercase">
          Opening scrapbook...
        </p>
      </main>
    );
  }

  // Prevent premature access to the surprise scrapbook before Nov 30, 2026 WIB
  if (!unlocked) {
    return (
      <main className="mx-auto flex min-h-screen max-w-xl flex-col items-center justify-center px-5 text-center">
        <div className="rounded-3xl border border-[#A78BFA]/25 bg-white/80 p-8 shadow-xl shadow-[#302B45]/10 backdrop-blur-md sm:p-12">
          <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-[#F5F0FF] text-[#7C5DFA]">
            <Lock className="h-5 w-5" aria-hidden="true" />
          </div>
          <h1 className="font-serif text-3xl font-semibold text-[#302B45]">
            A Little Too Early
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#5D547A] sm:text-base">
            This scrapbook is waiting patiently for{" "}
            <span className="font-medium text-[#302B45]">
              {birthdayConfig.targetDateLabel}
            </span>
            . Come back when the countdown reaches zero.
          </p>
          <Link
            href="/"
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#9370F8] to-[#A5B4FC] px-6 py-3 text-sm font-medium text-white shadow-md shadow-[#A78BFA]/30 transition-transform hover:scale-[1.02]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Countdown</span>
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen pb-10">
      {/* Top Bar */}
      <nav
        aria-label="Journey navigation"
        className="mx-auto flex w-full max-w-5xl items-center justify-between px-5 pt-6 pb-4 sm:px-8 sm:pt-8"
      >
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full border border-[#A78BFA]/25 bg-white/75 px-4 py-2 text-xs font-medium text-[#302B45] shadow-sm backdrop-blur-sm transition-colors hover:border-[#A78BFA] hover:bg-white sm:text-sm"
        >
          <ArrowLeft className="h-3.5 w-3.5 text-[#7C5DFA]" aria-hidden="true" />
          <span>Back to Letter</span>
        </Link>

        <button
          type="button"
          onClick={jumpToWishes}
          className="inline-flex items-center gap-1.5 rounded-full border border-[#A5B4FC]/35 bg-white/75 px-4 py-2 text-xs font-medium text-[#4D3B82] shadow-sm backdrop-blur-sm transition-colors hover:border-[#A78BFA] hover:bg-white sm:text-sm"
        >
          <span>Skip to Wishes</span>
          <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </nav>

      {/* Editorial Scrapbook Header */}
      <motion.header
        initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
        animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
        transition={{ duration: 0.75 }}
        className="mx-auto max-w-2xl px-5 pt-8 pb-12 text-center sm:pt-12 sm:pb-16"
      >
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#F9A8D4]/55 bg-white/85 px-4 py-1.5 text-[11px] font-medium tracking-[0.22em] text-[#7D4E7D] uppercase shadow-sm">
          <SakuraBlossom className="h-4 w-4" />
          <span>Chapter by Chapter</span>
          <LoveHeartIcon className="h-3.5 w-3.5" />
        </div>

        <h1 className="font-serif text-4xl font-semibold tracking-tight text-[#302B45] sm:text-5xl">
          Our Journey &amp; Flashback
        </h1>

        <p className="mt-4 text-sm leading-relaxed text-[#5D547A] sm:text-base">
          I know that out of your 21 years of life, I'm only a very small part of your story.

          You've lived for 21 years, and we've only known each other for 4 months. That's just 1.59% of your entire life.

          And all I have are the little moments from those 4 months, the memories I've been lucky enough to be a part of.

          So here they are, a small collection of memories from the little chapter of your life that I got to share with you.

          Enjoy every little memory, my love. ❤️
        </p>

        {/* Cute character friends greeting at top of scrapbook */}
        <div
          aria-hidden="true"
          className="mt-6 flex items-center justify-center gap-3 sm:gap-5"
        >
          <CuteCharacter type="snoopy" className="h-12 w-12 sm:h-14 sm:w-14" />
          <LoveHeartIcon className="h-4 w-4 opacity-80" />
          <CuteCharacter type="capybara" className="h-12 w-12 sm:h-14 sm:w-14" />
          <LoveHeartIcon className="h-4 w-4 opacity-80" />
          <CuteCharacter type="kitty" className="h-12 w-12 sm:h-14 sm:w-14" />
        </div>
      </motion.header>

      {/* Act 3: Polaroid Scrapbook Gallery */}
      <MemoryGallery onJumpToWishes={jumpToWishes} />

      {/* Act 4: Prayer & Final Wishes */}
      <FinalWishes />
    </main>
  );
}
