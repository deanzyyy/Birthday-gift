"use client";

import { motion } from "framer-motion";
import FormattedText from "@/components/FormattedText";
import CuteCharacter, {
  LoveHeartIcon,
  RibbonBow,
  SakuraBlossom,
} from "@/components/CuteCharacters";
import { birthdayConfig, birthdayMessage } from "@/data/birthdayContent";

/**
 * Editorial love-letter card revealing the customizable `birthdayMessage`.
 */
export default function BirthdayLetter() {
  return (
    <motion.article
      aria-label="Birthday letter for Sovi"
      initial={{ opacity: 0, y: 28, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
      className="letter-shadow relative mx-auto w-full max-w-2xl overflow-hidden rounded-[2rem] border border-[#F9A8D4]/45 bg-[#FFFDFB]/95 px-6 py-9 sm:px-12 sm:py-14"
    >
      {/* Subtle decorative corner tint */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-56 w-56 rounded-full bg-gradient-to-br from-[#F9A8D4]/25 via-[#A78BFA]/15 to-transparent blur-2xl"
      />

      {/* Romantic wax-seal & cute bow emblem */}
      <div className="mb-8 flex flex-col items-center text-center">
        <div className="mb-2 flex items-center gap-3">
          <SakuraBlossom className="h-5 w-5 opacity-85" />
          <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#F9A8D4]/55 bg-gradient-to-br from-[#FDF2F8] to-[#F5F0FF] shadow-sm">
            <LoveHeartIcon className="h-5 w-5" />
          </div>
          <SakuraBlossom className="h-5 w-5 opacity-85" />
        </div>
        <RibbonBow className="-mt-1 mb-2 h-5 w-8" />
        <span className="text-[11px] font-medium tracking-[0.25em] text-[#6B6388] uppercase">
          {birthdayConfig.letterDateLabel}
        </span>
        <div className="mt-3 h-px w-16 bg-gradient-to-r from-transparent via-[#F472B6]/55 to-transparent" />
      </div>

      {/* Salutation */}
      <h2 className="mb-6 font-serif text-2xl font-medium italic text-[#302B45] sm:text-3xl">
        {birthdayConfig.letterSalutation}
      </h2>

      {/* Letter body */}
      <div className="space-y-5 text-[15px] leading-[1.85] text-[#3F3958] sm:text-base sm:leading-[1.9]">
        <FormattedText text={birthdayMessage} />
      </div>

      {/* Closing with cute peeking bunny */}
      <div className="mt-10 flex items-end justify-between border-t border-[#F9A8D4]/25 pt-6">
        <CuteCharacter type="bunny" className="h-12 w-12 opacity-90 sm:h-14 sm:w-14" />
        <p className="inline-flex items-center gap-2 text-right font-handwriting text-2xl text-[#6D4CEB] sm:text-3xl">
          <span>{birthdayConfig.letterClosing}</span>
          <LoveHeartIcon className="h-4 w-4" />
        </p>
      </div>
    </motion.article>
  );
}
