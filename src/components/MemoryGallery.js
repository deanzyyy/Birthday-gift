"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import MemoryCard from "@/components/MemoryCard";
import { memories } from "@/data/memories";

/**
 * Renders the chronological Polaroid scrapbook gallery and watches the end
 * sentinel with IntersectionObserver to smoothly transition into #final-wishes.
 */
export default function MemoryGallery({ onJumpToWishes }) {
  const endSentinelRef = useRef(null);
  const hasAutoTransitionedRef = useRef(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const sentinel = endSentinelRef.current;
    if (!sentinel) return;

    let timerId = null;

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry?.isIntersecting && !hasAutoTransitionedRef.current) {
          hasAutoTransitionedRef.current = true;
          timerId = setTimeout(() => {
            const wishesEl = document.getElementById("final-wishes");
            wishesEl?.scrollIntoView({
              behavior: prefersReducedMotion ? "auto" : "smooth",
              block: "start",
            });
          }, 380);
        }
      },
      {
        threshold: 0.4,
      }
    );

    observer.observe(sentinel);
    return () => {
      observer.disconnect();
      if (timerId) clearTimeout(timerId);
    };
  }, [prefersReducedMotion]);

  return (
    <section
      aria-label="Scrapbook memories"
      className="relative mx-auto w-full max-w-5xl px-5 pt-6 pb-20 sm:px-8 sm:pb-24"
    >
      {/* Subtle vertical scrapbook thread on desktop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-10 bottom-36 left-1/2 hidden w-px -translate-x-1/2 bg-gradient-to-b from-[#F0ABFC]/40 via-[#A78BFA]/35 to-[#A5B4FC]/40 md:block"
      />

      <div className="space-y-20 sm:space-y-28">
        {memories.map((memory, index) => (
          <MemoryCard key={memory.id} memory={memory} index={index} />
        ))}
      </div>

      {/* End-of-gallery sentinel & manual transition control */}
      <div
        ref={endSentinelRef}
        className="mt-20 flex flex-col items-center text-center sm:mt-28"
      >
        <div className="mb-5 h-10 w-px bg-gradient-to-b from-[#A78BFA]/45 to-transparent" />
        <button
          type="button"
          onClick={() => {
            hasAutoTransitionedRef.current = true;
            onJumpToWishes?.();
          }}
          className="group inline-flex items-center gap-2 rounded-full border border-[#A78BFA]/35 bg-white/80 px-6 py-3 text-xs font-medium tracking-[0.14em] text-[#4D3B82] uppercase shadow-sm backdrop-blur-sm transition-all hover:-translate-y-0.5 hover:border-[#A78BFA] hover:bg-white sm:text-sm"
        >
          <span>Continue to Final Wishes</span>
          <ArrowDown
            className="h-4 w-4 text-[#7C5DFA] transition-transform group-hover:translate-y-0.5"
            aria-hidden="true"
          />
        </button>
      </div>
    </section>
  );
}
