"use client";

import { useState } from "react";
import { Music, Pause, Play, Volume2, VolumeX } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useMusic } from "@/components/MusicContext";
import { musicConfig } from "@/data/birthdayContent";

/**
 * Minimal, floating persistent music player pill.
 * Gracefully degrades if /audio/background.mp3 is not yet provided.
 */
export default function MusicPlayer() {
  const {
    isPlaying,
    isMuted,
    volume,
    audioError,
    togglePlay,
    toggleMute,
    setVolume,
  } = useMusic();
  const [showVolume, setShowVolume] = useState(false);

  return (
    <aside
      aria-label="Background music player"
      className="fixed right-4 bottom-4 z-40 sm:right-6 sm:bottom-6"
    >
      <div className="flex items-center gap-2.5 rounded-full border border-[#A78BFA]/30 bg-white/85 px-3 py-2 shadow-lg shadow-[#302B45]/10 backdrop-blur-md transition-colors hover:border-[#A78BFA]/55">
        <button
          type="button"
          onClick={togglePlay}
          disabled={audioError}
          aria-label={
            audioError
              ? "Background music file unavailable"
              : isPlaying
                ? "Pause background music"
                : "Play background music"
          }
          title={
            audioError
              ? "Add /public/media/backsound.mp3 to enable music"
              : isPlaying
                ? "Pause music"
                : "Play music"
          }
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#A78BFA] to-[#A5B4FC] text-white shadow-sm transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A78BFA] disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isPlaying ? (
            <Pause className="h-4 w-4 fill-current" />
          ) : (
            <Play className="ml-0.5 h-4 w-4 fill-current" />
          )}
        </button>

        <div className="flex min-w-0 flex-col pr-1">
          <div className="flex items-center gap-2">
            <span className="truncate text-xs font-medium tracking-wide text-[#302B45]">
              {musicConfig.trackTitle}
            </span>
            {isPlaying ? (
              <span
                aria-hidden="true"
                className="flex h-3 items-end gap-0.5"
              >
                <span className="animate-eq-1 h-full w-0.5 origin-bottom rounded-full bg-[#A78BFA]" />
                <span className="animate-eq-2 h-full w-0.5 origin-bottom rounded-full bg-[#A5B4FC]" />
                <span className="animate-eq-3 h-full w-0.5 origin-bottom rounded-full bg-[#F0ABFC]" />
              </span>
            ) : (
              <Music className="h-3 w-3 text-[#A78BFA]" aria-hidden="true" />
            )}
          </div>
          <span className="truncate text-[11px] text-[#6B6388]">
            {audioError
              ? "Audio ready once added"
              : isPlaying
                ? "Mi Amor - Demxntia"
                : musicConfig.trackSubtitle}
          </span>
        </div>

        <div className="flex items-center gap-1 border-l border-[#A78BFA]/20 pl-2">
          <AnimatePresence>
            {showVolume && !audioError && (
              <motion.div
                initial={{ width: 0, opacity: 0 }}
                animate={{ width: 68, opacity: 1 }}
                exit={{ width: 0, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="overflow-hidden pr-1"
              >
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={isMuted ? 0 : volume}
                  onChange={(e) => setVolume(parseFloat(e.target.value))}
                  aria-label="Music volume"
                  className="h-1.5 w-16 cursor-pointer accent-[#A78BFA]"
                />
              </motion.div>
            )}
          </AnimatePresence>

          <button
            type="button"
            onClick={() => {
              if (!showVolume) {
                setShowVolume(true);
              } else {
                toggleMute();
              }
            }}
            onDoubleClick={toggleMute}
            disabled={audioError}
            aria-label={isMuted ? "Unmute music" : "Mute or adjust volume"}
            title={showVolume ? (isMuted ? "Unmute" : "Mute") : "Volume"}
            className="flex h-8 w-8 items-center justify-center rounded-full text-[#6B6388] transition-colors hover:bg-[#A78BFA]/12 hover:text-[#302B45] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A78BFA] disabled:opacity-40"
          >
            {isMuted || volume === 0 ? (
              <VolumeX className="h-4 w-4" />
            ) : (
              <Volume2 className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>
    </aside>
  );
}
