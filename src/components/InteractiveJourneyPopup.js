"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useSpring, useMotionValue } from "framer-motion";
import { X } from "lucide-react";
import { LoveHeartIcon, SakuraBlossom } from "@/components/CuteCharacters";
import VideoPopup from "@/components/VideoPopup";

// ─── Helpers ────────────────────────────────────────────────────────────────

function safePositions(popupW = 460, popupH = 320) {
  const vw = typeof window !== "undefined" ? window.innerWidth : 1200;
  const vh = typeof window !== "undefined" ? window.innerHeight : 800;
  const pad = 24;
  const maxX = Math.max(0, vw - popupW - pad);
  const maxY = Math.max(0, vh - popupH - pad);

  const positions = [
    { x: pad, y: pad },
    { x: maxX, y: pad },
    { x: pad, y: maxY },
    { x: maxX, y: maxY },
    { x: Math.floor(vw / 2 - popupW / 2), y: pad },
    { x: Math.floor(vw / 2 - popupW / 2), y: maxY },
    { x: pad, y: Math.floor(vh / 2 - popupH / 2) },
    { x: maxX, y: Math.floor(vh / 2 - popupH / 2) },
  ];
  return positions;
}

function getRandomPosition(currentX, currentY, popupW = 460, popupH = 320) {
  const positions = safePositions(popupW, popupH);
  // Filter out positions too close to current
  const far = positions.filter(
    (p) => Math.abs(p.x - currentX) > 60 || Math.abs(p.y - currentY) > 60
  );
  const pool = far.length > 0 ? far : positions;
  return pool[Math.floor(Math.random() * pool.length)];
}

// ─── Question Data ───────────────────────────────────────────────────────────

const QUESTIONS = [
  {
    id: 1,
    emoji: "🎂",
    question: "Is today your birthday?",
    options: [
      { label: "YES ✨", value: "yes", trap: false },
      { label: "NO 🙈", value: "no", trap: false },
    ],
    note: null,
  },
  {
    id: 2,
    emoji: "💕",
    question: "Do you love your boyfriend?",
    options: [
      { label: "YES 💖", value: "yes", trap: false },
      { label: "NO 😢", value: "no", trap: false },
    ],
    note: null,
  },
  {
    id: 3,
    emoji: "🤔",
    question: "Are you ever going to be mean to me?",
    options: [
      { label: "YES 🫣", value: "yes", trap: false },
      { label: "NO 🥰", value: "no", trap: true },
    ],
    note: null,
  },
  {
    id: 4,
    emoji: "🌸",
    question:
      "Do you promise to stay with your handsome, cute, and adorable boyfriend forever?",
    options: [
      { label: "YES 💍", value: "yes", trap: false },
      { label: "NO 😭", value: "no", trap: false },
    ],
    note: null,
  },
];

// ─── Single Question Card ─────────────────────────────────────────────────────

function QuestionCard({ question, onAnswer, popupX, popupY, onEscape }) {
  const [runawayBtn, setRunawayBtn] = useState(false);
  const escapeCount = useRef(0);

  const handleOptionClick = (option) => {
    if (option.trap) {
      // trigger popup escape instead
      onEscape();
      escapeCount.current += 1;
      setRunawayBtn(true);
      setTimeout(() => setRunawayBtn(false), 600);
      return;
    }
    onAnswer(option.value);
  };

  const handleTrapHover = (option) => {
    if (option.trap) {
      onEscape();
    }
  };

  return (
    <div className="flex flex-col items-center gap-6 px-2 py-2">
      {/* Emoji */}
      <motion.div
        initial={{ scale: 0, rotate: -20 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", stiffness: 260, damping: 20 }}
        className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-[#FDE7F3] to-[#EDE9FE] text-4xl shadow-md"
      >
        {question.emoji}
      </motion.div>

      {/* Question text */}
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="max-w-sm text-center font-serif text-xl leading-snug font-semibold text-[#302B45] sm:text-2xl"
      >
        {question.question}
      </motion.p>

      {question.note && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-xs tracking-wide text-[#A78BFA] italic"
        >
          {question.note}
        </motion.p>
      )}

      {/* Options */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="flex w-full flex-col gap-3 sm:flex-row sm:justify-center"
      >
        {question.options.map((opt) => (
          <button
            key={opt.value}
            type="button"
            onClick={() => handleOptionClick(opt)}
            onMouseEnter={() => handleTrapHover(opt)}
            onTouchStart={() => opt.trap && onEscape()}
            className="min-w-[120px] rounded-full bg-gradient-to-r from-[#F472B6] via-[#A78BFA] to-[#A5B4FC] px-7 py-3 text-sm font-semibold tracking-wide text-white shadow-lg shadow-[#F472B6]/30 transition-all hover:-translate-y-0.5 hover:shadow-xl active:scale-95"
          >
            {opt.label}
          </button>
        ))}
      </motion.div>

      {/* Step dots */}
      <div className="mt-1 flex gap-2">
        {QUESTIONS.map((q) => (
          <div
            key={q.id}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              q.id === question.id
                ? "w-5 bg-[#A78BFA]"
                : q.id < question.id
                  ? "w-1.5 bg-[#F472B6]/60"
                  : "w-1.5 bg-[#302B45]/15"
            }`}
          />
        ))}
      </div>
    </div>
  );
}

// ─── Main Component ──────────────────────────────────────────────────────────

export default function InteractiveJourneyPopup({ isOpen, onClose }) {
  const [step, setStep] = useState(0); // 0 = questions, 1 = video
  const [currentQ, setCurrentQ] = useState(0);

  // Popup draggable position (for escape mechanic)
  const popupRef = useRef(null);
  const [popupPos, setPopupPos] = useState(null); // null = centered (default)

  // Reset state when opened
  useEffect(() => {
    if (isOpen) {
      setStep(0);
      setCurrentQ(0);
      setPopupPos(null);
    }
  }, [isOpen]);

  // Compute popup dimensions
  const POPUP_W = 460;
  const POPUP_H = 340;

  const handleEscape = useCallback(() => {
    const curX =
      popupPos !== null
        ? popupPos.x
        : typeof window !== "undefined"
          ? Math.floor(window.innerWidth / 2 - POPUP_W / 2)
          : 300;
    const curY =
      popupPos !== null
        ? popupPos.y
        : typeof window !== "undefined"
          ? Math.floor(window.innerHeight / 2 - POPUP_H / 2)
          : 200;
    const next = getRandomPosition(curX, curY, POPUP_W, POPUP_H);
    setPopupPos(next);
  }, [popupPos]);

  const handleAnswer = useCallback(() => {
    if (currentQ < QUESTIONS.length - 1) {
      setCurrentQ((q) => q + 1);
      setPopupPos(null); // re-center for each new question
    } else {
      // All questions answered → show video
      setStep(1);
    }
  }, [currentQ]);

  const handleVideoComplete = useCallback(() => {
    // VideoPopup handles navigation internally
  }, []);

  // ── Render ──────────────────────────────────────────────────────────────

  if (!isOpen) return null;

  // ── Video popup replaces question popup ──
  if (step === 1) {
    return <VideoPopup onClose={onClose} />;
  }

  // ── Determine position style ──
  let positionStyle = {};
  let positionClass = "fixed inset-0 flex items-center justify-center";

  if (popupPos !== null) {
    positionStyle = { left: popupPos.x, top: popupPos.y };
    positionClass = "fixed";
  }

  const question = QUESTIONS[currentQ];

  return (
    <>
      {/* Backdrop — only when centered (no escape happening) */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-[#302B45]/40 backdrop-blur-sm"
            onClick={onClose}
          />
        )}
      </AnimatePresence>

      {/* Popup */}
      <AnimatePresence mode="wait">
        <motion.div
          key="popup-shell"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className={`${positionClass} z-50`}
          style={popupPos ? positionStyle : {}}
        >
          <motion.div
            key={`pos-${popupPos?.x}-${popupPos?.y}`}
            initial={false}
            animate={
              popupPos
                ? { x: 0, y: 0, scale: 1, opacity: 1 }
                : { scale: 1, opacity: 1 }
            }
            transition={{ type: "spring", stiffness: 320, damping: 28 }}
            ref={popupRef}
            className="relative w-[90vw] max-w-[460px] overflow-hidden rounded-3xl border border-[#F9A8D4]/40 bg-white/95 p-7 shadow-2xl shadow-[#A78BFA]/20 backdrop-blur-md sm:p-9"
          >
            {/* Decorative top gradient bar */}
            <div className="absolute inset-x-0 top-0 h-1 rounded-t-3xl bg-gradient-to-r from-[#F472B6] via-[#A78BFA] to-[#A5B4FC]" />

            {/* Close button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-[#F3F0FF] text-[#6B6388] transition-all hover:bg-[#EDE9FE] hover:text-[#302B45]"
            >
              <X size={16} />
            </button>

            {/* Decorative hearts */}
            <div className="pointer-events-none absolute left-4 top-6 opacity-25">
              <LoveHeartIcon className="h-5 w-5" />
            </div>
            <div className="pointer-events-none absolute right-10 top-5 opacity-20">
              <SakuraBlossom className="h-4 w-4" />
            </div>

            {/* Question content — animates between questions */}
            <AnimatePresence mode="wait">
              <motion.div
                key={`q-${currentQ}`}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              >
                <QuestionCard
                  question={question}
                  onAnswer={handleAnswer}
                  popupX={popupPos?.x ?? 0}
                  popupY={popupPos?.y ?? 0}
                  onEscape={handleEscape}
                />
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </motion.div>
      </AnimatePresence>
    </>
  );
}
