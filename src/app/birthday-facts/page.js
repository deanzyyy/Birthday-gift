"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  LoveHeartIcon,
  SakuraBlossom,
  RibbonBow,
} from "@/components/CuteCharacters";
import BirthdayLetter from "@/components/BirthdayLetter";

// ─── Count-up hook ──────────────────────────────────────────────────────────

function useCountUp(target, duration = 2000, started = false) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!started) return;
    let startTime = null;
    const start = 0;
    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // ease out expo
      const eased = 1 - Math.pow(1 - progress, 4);
      setValue(Math.floor(start + (target - start) * eased));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target, duration, started]);
  return value;
}

// ─── Stat Card ───────────────────────────────────────────────────────────────

function StatCard({ label, value, unit, delay = 0, accent = "#A78BFA", emoji }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const counted = useCountUp(value, 2200, inView);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      className="relative overflow-hidden rounded-2xl border border-white/70 bg-white/80 p-6 shadow-md shadow-[#A78BFA]/10 backdrop-blur-sm"
    >
      {/* Glow accent */}
      <div
        className="pointer-events-none absolute -right-6 -top-6 h-20 w-20 rounded-full opacity-15 blur-2xl"
        style={{ background: accent }}
      />

      {emoji && <div className="mb-3 text-2xl">{emoji}</div>}

      <p className="mb-1 text-xs font-medium uppercase tracking-[0.18em] text-[#6B6388]">
        {label}
      </p>
      <div className="flex items-end gap-1.5">
        <span
          className="font-serif text-3xl font-bold leading-none sm:text-4xl"
          style={{ color: accent }}
        >
          {counted.toLocaleString()}
        </span>
        {unit && (
          <span className="mb-0.5 text-sm font-medium text-[#302B45]/60">
            {unit}
          </span>
        )}
      </div>
    </motion.div>
  );
}

// ─── Timeline Event ───────────────────────────────────────────────────────────

function TimelineEvent({ year, title, description, emoji, index }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{
        duration: 0.55,
        delay: index * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="relative flex gap-5"
    >
      {/* Timeline dot */}
      <div className="flex flex-col items-center">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#F472B6] to-[#A78BFA] text-lg shadow-md shadow-[#F472B6]/30">
          {emoji}
        </div>
        {index < 5 && (
          <div className="mt-2 w-px flex-1 bg-gradient-to-b from-[#A78BFA]/40 to-transparent" />
        )}
      </div>

      {/* Content */}
      <div className="pb-8">
        <span className="mb-1 inline-block rounded-full border border-[#F9A8D4]/50 bg-[#FDF2F8] px-3 py-0.5 text-[11px] font-semibold tracking-widest text-[#DB2777] uppercase">
          {year}
        </span>
        <h3 className="mt-1.5 font-serif text-lg font-semibold text-[#302B45]">
          {title}
        </h3>
        <p className="mt-1 text-sm leading-relaxed text-[#6B6388]">
          {description}
        </p>
      </div>
    </motion.div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

const STATS = [
  { label: "Age", value: 21, unit: "Years", accent: "#F472B6", emoji: "🎂" },
  {
    label: "Years Passed",
    value: 21,
    unit: "Years",
    accent: "#A78BFA",
    emoji: "✨",
  },
  {
    label: "Year Transitions",
    value: 21,
    unit: "Times",
    accent: "#A5B4FC",
    emoji: "🌙",
  },
  {
    label: "Months Passed",
    value: 252,
    unit: "Months",
    accent: "#F0ABFC",
    emoji: "📅",
  },
  {
    label: "Days Lived",
    value: 7670,
    unit: "Days",
    accent: "#F472B6",
    emoji: "☀️",
  },
  {
    label: "Hours Lived",
    value: 184080,
    unit: "Hours",
    accent: "#A78BFA",
    emoji: "⏰",
  },
  {
    label: "Minutes Lived",
    value: 11044800,
    unit: "Minutes",
    accent: "#A5B4FC",
    emoji: "⌚",
  },
  {
    label: "Seconds Lived",
    value: 662688000,
    unit: "Seconds",
    accent: "#F0ABFC",
    emoji: "💫",
  },
  {
    label: "Estimated Heartbeats",
    value: 773136000,
    unit: "Beats",
    accent: "#F472B6",
    emoji: "💓",
  },
];

const DETAILS = [
  { label: "Birthday", value: "Wednesday, November 30, 2005", emoji: "🎉" },
  { label: "Zodiac Sign", value: "Sagittarius ♐", emoji: "🏹" },
  { label: "Chinese Zodiac", value: "Wood Rooster 🐓", emoji: "🌿" },
  { label: "Generation", value: "Generation Z", emoji: "📱" },
  { label: "Day of the Year", value: "334th day of 2005", emoji: "🗓️" },
  { label: "Birth Year", value: "2005", emoji: "📆" },
];

const TIMELINE = [
  {
    year: "Feb 2005",
    emoji: "▶️",
    title: "YouTube Was Founded",
    description:
      "Three former PayPal employees founded YouTube in February 2005. The video platform that would change the internet forever was born the same year as you.",
  },
  {
    year: "2005",
    emoji: "👥",
    title: "Facebook in Early Days",
    description:
      "Facebook was still in its early stages in 2005, expanding from college campuses to high schools. It had fewer than 6 million users — a far cry from today.",
  },
  {
    year: "2005",
    emoji: "📱",
    title: "Nokia & Sony Ericsson Ruled Phones",
    description:
      "Nokia and Sony Ericsson were the dominant mobile phone brands. The smartphone revolution was still two years away — the iPhone wouldn't arrive until 2007.",
  },
  {
    year: "2005",
    emoji: "💻",
    title: "Windows XP Dominated",
    description:
      "Windows XP was the world's most popular desktop operating system in 2005, years before Windows Vista and Windows 7 would eventually replace it.",
  },
  {
    year: "Nov 2005",
    emoji: "🏥",
    title: "First Partial Face Transplant",
    description:
      "The world's first partial face transplant was performed in France in November 2005 — the same month you came into the world. A historic moment for medicine.",
  },
  {
    year: "Aug 2005",
    emoji: "🌊",
    title: "Hurricane Katrina",
    description:
      "Hurricane Katrina made landfall in the United States in August 2005, devastating New Orleans and parts of the Gulf Coast. It became one of the deadliest hurricanes in U.S. history.",
  },
];

export default function BirthdayFactsPage() {
  const heroRef = useRef(null);

  return (
    <main className="relative mx-auto w-full max-w-4xl px-5 pb-32 pt-16 sm:px-8 sm:pt-20">
      {/* ── Hero ──────────────────────────────────────────────────────────── */}
      <motion.header
        ref={heroRef}
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="mb-16 flex flex-col items-center text-center sm:mb-20"
      >
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#F9A8D4]/55 bg-white/85 px-4 py-1.5 text-[11px] font-medium tracking-[0.22em] text-[#7D4E7D] uppercase shadow-sm backdrop-blur-sm">
          <SakuraBlossom className="h-4 w-4" />
          <span>Birthday Statistics</span>
          <LoveHeartIcon className="h-3.5 w-3.5" />
        </div>

        <div className="mb-3">
          <RibbonBow className="h-7 w-10 opacity-90" />
        </div>

        <h1 className="max-w-2xl font-serif text-4xl font-bold leading-tight tracking-tight text-[#302B45] sm:text-5xl md:text-6xl">
          21 Years of Existence
        </h1>

        <p className="mt-4 text-sm font-medium tracking-widest text-[#A78BFA] uppercase">
          November 30, 2005 — November 30, 2026
        </p>

        <p className="mt-6 max-w-xl text-center text-sm leading-relaxed text-[#6B6388] sm:text-base">
          On this very day, 21 years ago, the world welcomed someone who would
          eventually become one of the most special people in my life.
        </p>

        {/* Decorative divider */}
        <div className="mt-10 flex items-center gap-4">
          <div className="h-px w-16 bg-gradient-to-r from-transparent to-[#F9A8D4]/60" />
          <LoveHeartIcon className="h-5 w-5" />
          <div className="h-px w-16 bg-gradient-to-l from-transparent to-[#F9A8D4]/60" />
        </div>
      </motion.header>

      {/* ── Life Statistics ───────────────────────────────────────────────── */}
      <section className="mb-20">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-8 text-center"
        >
          <h2 className="font-serif text-2xl font-semibold text-[#302B45] sm:text-3xl">
            Life in Numbers
          </h2>
          <p className="mt-2 text-sm text-[#6B6388]">
            Every second of your 21 years, beautifully counted.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
          {STATS.map((stat, i) => (
            <StatCard
              key={stat.label}
              label={stat.label}
              value={stat.value}
              unit={stat.unit}
              accent={stat.accent}
              emoji={stat.emoji}
              delay={i * 0.06}
            />
          ))}
        </div>

        {/* Calculation note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-6 text-center text-xs italic text-[#6B6388]/70"
        >
          Calculated from Nov 30, 2005 to Nov 30, 2026 · Heartbeats estimated at
          70 BPM average
        </motion.p>
      </section>

      {/* Divider */}
      <div className="mb-20 flex items-center gap-4">
        <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#F9A8D4]/50 to-transparent" />
        <SakuraBlossom className="h-5 w-5" />
        <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#F9A8D4]/50 to-transparent" />
      </div>

      {/* ── Little Details ────────────────────────────────────────────────── */}
      <section className="mb-20">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-8 text-center"
        >
          <h2 className="font-serif text-2xl font-semibold text-[#302B45] sm:text-3xl">
            Little Details About Your Birthday
          </h2>
          <p className="mt-2 text-sm text-[#6B6388]">
            The day the universe decided to send someone extra special.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {DETAILS.map((detail, i) => (
            <motion.div
              key={detail.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07, duration: 0.5 }}
              className="flex items-center gap-4 rounded-2xl border border-white/70 bg-white/80 px-5 py-4 shadow-sm shadow-[#A78BFA]/10 backdrop-blur-sm"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#FDE7F3] to-[#EDE9FE] text-xl shadow-sm">
                {detail.emoji}
              </div>
              <div>
                <p className="text-xs font-medium uppercase tracking-widest text-[#6B6388]">
                  {detail.label}
                </p>
                <p className="mt-0.5 font-serif text-base font-semibold text-[#302B45]">
                  {detail.value}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Divider */}
      <div className="mb-20 flex items-center gap-4">
        <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#A78BFA]/40 to-transparent" />
        <LoveHeartIcon className="h-5 w-5" />
        <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#A78BFA]/40 to-transparent" />
      </div>

      {/* ── World Events Timeline ─────────────────────────────────────────── */}
      <section className="mb-20">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-10 text-center"
        >
          <h2 className="font-serif text-2xl font-semibold text-[#302B45] sm:text-3xl">
            The World When You Were Born
          </h2>
          <p className="mt-2 text-sm text-[#6B6388]">
            What was happening on Earth in 2005 — the year you arrived.
          </p>
        </motion.div>

        <div className="ml-2">
          {TIMELINE.map((event, i) => (
            <TimelineEvent key={event.title} {...event} index={i} />
          ))}
        </div>
      </section>

      {/* Divider */}
      <div className="mb-16 flex items-center gap-4">
        <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#F9A8D4]/50 to-transparent" />
        <RibbonBow className="h-6 w-9" />
        <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#F9A8D4]/50 to-transparent" />
      </div>

      {/* ── Love Letter Section (Di Atas Tombol Open It, Babe) ────────────── */}
      <section className="mb-20">
        <BirthdayLetter />
      </section>

      {/* Divider */}
      <div className="mb-16 flex items-center gap-4">
        <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#A78BFA]/40 to-transparent" />
        <LoveHeartIcon className="h-5 w-5" />
        <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#A78BFA]/40 to-transparent" />
      </div>

      {/* ── Final CTA ─────────────────────────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-col items-center text-center"
      >
        <p className="mb-2 text-xs font-medium uppercase tracking-[0.22em] text-[#A78BFA]">
          The Final Surprise Awaits
        </p>
        <h3 className="mb-6 font-serif text-2xl font-semibold text-[#302B45] sm:text-3xl">
          Ready to See All the Memories?
        </h3>
        <p className="mb-8 max-w-sm text-sm leading-relaxed text-[#6B6388]">
          Every photo, every moment, every memory we&apos;ve made together — all
          gathered in one place, just for you.
        </p>

        <motion.div
          whileHover={{ scale: 1.03, y: -2 }}
          whileTap={{ scale: 0.97 }}
        >
          <Link
            href="/journey"
            className="group inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-[#F472B6] via-[#A78BFA] to-[#A5B4FC] px-10 py-4 text-base font-semibold tracking-wide text-white shadow-xl shadow-[#F472B6]/30 transition-shadow hover:shadow-2xl hover:shadow-[#A78BFA]/45 sm:px-12 sm:py-5 sm:text-lg"
          >
            <LoveHeartIcon className="h-5 w-5 brightness-125" />
            <span>Open It, Babe</span>
            <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </motion.div>

        <p className="mt-4 text-xs tracking-wide text-[#6B6388]">
          This is the birthday journey made just for you ♡
        </p>
      </motion.div>
    </main>
  );
}