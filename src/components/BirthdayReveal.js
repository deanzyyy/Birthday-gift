"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MailOpen } from "lucide-react";
import { LoveHeartIcon } from "@/components/CuteCharacters";
import { birthdayConfig } from "@/data/birthdayContent";
import InteractiveJourneyPopup from "@/components/InteractiveJourneyPopup";

/**
 * Post-unlock surprise section. Rendered ONLY when the current WIB time is
 * on or after November 30, 2026 00:00:00 WIB.
 *
 * "Open it, my love" now launches the interactive question journey instead of
 * directly showing the birthday letter.
 */
export default function BirthdayReveal() {
  const [popupOpen, setPopupOpen] = useState(false);

  return (
    <div className="mt-8 flex w-full flex-col items-center sm:mt-10">
      {/* CTA button */}
      <AnimatePresence mode="wait">
        {!popupOpen && (
          <motion.div
            key="reveal-cta"
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.96 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center"
          >
            <motion.button
              type="button"
              onClick={() => setPopupOpen(true)}
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-gradient-to-r from-[#F472B6] via-[#A78BFA] to-[#A5B4FC] px-8 py-4 text-base font-medium tracking-wide text-white shadow-xl shadow-[#F472B6]/30 transition-shadow hover:shadow-2xl hover:shadow-[#A78BFA]/45 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F472B6] sm:px-10 sm:py-[18px] sm:text-lg"
            >
              <MailOpen
                className="h-5 w-5 transition-transform duration-300 group-hover:-rotate-6"
                aria-hidden="true"
              />
              <span>{birthdayConfig.revealButtonText}</span>
              <LoveHeartIcon className="h-4 w-4 brightness-125" />
            </motion.button>
            <p className="mt-3 text-xs tracking-wide text-[#6B6388]">
              Tap to begin your birthday journey ♡
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Interactive popup journey */}
      <InteractiveJourneyPopup
        isOpen={popupOpen}
        onClose={() => setPopupOpen(false)}
      />
    </div>
  );
}
