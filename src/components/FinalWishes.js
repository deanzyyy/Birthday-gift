"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowUp } from "lucide-react";
import FormattedText from "@/components/FormattedText";
import CuteCharacter, {
  LoveHeartIcon,
  SakuraBlossom,
} from "@/components/CuteCharacters";
import { birthdayConfig, birthdayWishes } from "@/data/birthdayContent";

/**
 * Act 4: Calm, intimate closing prayer and wishes section at the end of /journey.
 */
export default function FinalWishes() {
  const prefersReducedMotion = useReducedMotion();

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };

  return (
    <section
      id="final-wishes"
      aria-labelledby="final-wishes-heading"
      className="relative isolate overflow-hidden bg-gradient-to-b from-[#FAF8FF] via-[#EDE9FE]/85 to-[#E0E7FF] px-5 py-24 sm:px-8 sm:py-32"
    >
      {/* Soft ambient glowing orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-12 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-[#A78BFA]/20 blur-3xl sm:h-96 sm:w-96"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-8 bottom-16 h-64 w-64 rounded-full bg-[#A5B4FC]/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-20 left-8 h-56 w-56 rounded-full bg-[#F0ABFC]/20 blur-3xl"
      />

      <motion.div
        initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 26 }}
        whileInView={
          prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }
        }
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="relative mx-auto max-w-2xl rounded-[2rem] border border-white/80 bg-white/75 px-6 py-12 text-center shadow-2xl shadow-[#302B45]/10 backdrop-blur-md sm:px-14 sm:py-16"
      >
        <motion.div
          animate={
            prefersReducedMotion
              ? undefined
              : { y: [0, -5, 0] }
          }
          transition={
            prefersReducedMotion
              ? undefined
              : { duration: 4.5, repeat: Infinity, ease: "easeInOut" }
          }
          className="mx-auto mb-5 flex items-center justify-center gap-3"
        >
          <SakuraBlossom className="h-6 w-6 opacity-85" />
          <CuteCharacter type="bear" className="h-16 w-16" />
          <SakuraBlossom className="h-6 w-6 opacity-85" />
        </motion.div>

        <p className="inline-flex items-center justify-center gap-1.5 text-[11px] font-medium tracking-[0.25em] text-[#6B6388] uppercase sm:text-xs">
          <LoveHeartIcon className="h-3.5 w-3.5" />
          <span>{birthdayConfig.wishesEyebrow}</span>
          <LoveHeartIcon className="h-3.5 w-3.5" />
        </p>

        <h2
          id="final-wishes-heading"
          className="mt-3 font-serif text-3xl font-semibold text-[#302B45] sm:text-4xl"
        >
          {birthdayConfig.wishesTitle}
        </h2>

        <div className="mx-auto my-7 h-px w-20 bg-gradient-to-r from-transparent via-[#A78BFA]/55 to-transparent" />

        <div className="space-y-5 text-left text-[15px] leading-[1.9] text-[#3F3958] sm:text-center sm:text-base sm:leading-[1.95]">
          <FormattedText text={birthdayWishes} />
        </div>

        <p className="mt-10 font-handwriting text-3xl text-[#6D4CEB] sm:text-4xl">
          {birthdayConfig.closingSignature}
        </p>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-4 border-t border-[#A78BFA]/15 pt-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-[#A78BFA]/35 bg-white/85 px-5 py-2.5 text-xs font-medium tracking-wide text-[#302B45] shadow-sm transition-all hover:border-[#A78BFA] hover:bg-white sm:text-sm"
          >
            <ArrowLeft className="h-4 w-4 text-[#7C5DFA]" aria-hidden="true" />
            <span>Back to Letter</span>
          </Link>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 rounded-full border border-[#A5B4FC]/40 bg-[#F5F2FF]/80 px-5 py-2.5 text-xs font-medium tracking-wide text-[#4D3B82] transition-all hover:bg-[#EDE9FE] sm:text-sm"
          >
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
            <span>Replay Journey</span>
          </button>
        </div>
      </motion.div>
    </section>
  );
}
