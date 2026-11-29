"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, Play, Pause, RotateCcw, Maximize2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { LoveHeartIcon, SakuraBlossom } from "@/components/CuteCharacters";

export default function VideoPopup({ onClose }) {
  const videoRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [finished, setFinished] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const router = useRouter();

  // Auto-play on mount
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    v.play().catch(() => { });
  }, []);

  const handlePlayPause = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play();
      setPlaying(true);
    } else {
      v.pause();
      setPlaying(false);
    }
  };

  const handleTimeUpdate = () => {
    const v = videoRef.current;
    if (!v || !v.duration) return;
    setProgress((v.currentTime / v.duration) * 100);
  };

  const handleLoadedMetadata = () => {
    const v = videoRef.current;
    if (v) setDuration(v.duration);
  };

  const handleEnded = () => {
    setPlaying(false);
    setFinished(true);
  };

  const handlePlay = () => setPlaying(true);
  const handlePause = () => setPlaying(false);

  const handleReplay = () => {
    const v = videoRef.current;
    if (!v) return;
    v.currentTime = 0;
    setFinished(false);
    setProgress(0);
    v.play();
  };

  const handleSeek = (e) => {
    const v = videoRef.current;
    if (!v || !v.duration) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const ratio = clickX / rect.width;
    const newTime = ratio * v.duration;
    // Allow rewind but NOT forward-skip to end
    if (newTime < v.currentTime || newTime < v.duration * 0.95) {
      v.currentTime = newTime;
    } else if (newTime >= v.currentTime) {
      // Allow seeking forward only if video already ended
      if (finished) {
        v.currentTime = newTime;
      }
    }
  };

  const handleFullscreen = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.requestFullscreen) v.requestFullscreen();
    else if (v.webkitRequestFullscreen) v.webkitRequestFullscreen();
  };

  const handleDiscover = () => {
    router.push("/birthday-facts");
    // close after a brief delay so navigation fires first
    setTimeout(() => onClose?.(), 150);
  };

  const formatTime = (secs) => {
    if (!secs || isNaN(secs)) return "0:00";
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60)
      .toString()
      .padStart(2, "0");
    return `${m}:${s}`;
  };

  return (
    <>
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-40 bg-[#1a1025]/75 backdrop-blur-md"
        onClick={!finished ? undefined : onClose}
      />

      {/* Video Popup */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 10 }}
        transition={{ type: "spring", stiffness: 260, damping: 26 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      >
        <div className="relative w-full max-w-2xl overflow-hidden rounded-3xl border border-[#F9A8D4]/30 bg-[#1a1025] shadow-2xl shadow-black/50">
          {/* Top gradient bar */}
          <div className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-[#F472B6] via-[#A78BFA] to-[#A5B4FC]" />

          {/* Header */}
          <div className="flex items-center justify-between px-5 py-4">
            <div className="flex items-center gap-2">
              <LoveHeartIcon className="h-4 w-4" />
              <span className="font-serif text-sm font-medium tracking-wide text-white/80">
                A Message From Ray ♡
              </span>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white/60 transition hover:bg-white/20 hover:text-white"
            >
              <X size={15} />
            </button>
          </div>

          {/* Video */}
          <div className="relative bg-black aspect-video w-full">
            <video
              ref={videoRef}
              src="/media/video1.mp4"
              className="h-full w-full object-contain"
              playsInline
              onTimeUpdate={handleTimeUpdate}
              onLoadedMetadata={handleLoadedMetadata}
              onEnded={handleEnded}
              onPlay={handlePlay}
              onPause={handlePause}
              controlsList="nodownload noplaybackrate"
              disablePictureInPicture
            />

            {/* Play/Pause overlay */}
            <AnimatePresence>
              {!playing && !finished && (
                <motion.button
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  onClick={handlePlayPause}
                  className="absolute inset-0 flex items-center justify-center bg-black/30"
                  aria-label="Play"
                >
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm border border-white/30 shadow-lg">
                    <Play className="h-7 w-7 text-white ml-1" fill="white" />
                  </div>
                </motion.button>
              )}
            </AnimatePresence>
          </div>

          {/* Controls */}
          <div className="px-5 pb-2 pt-3">
            {/* Progress bar */}
            <div
              className="relative h-1.5 w-full cursor-pointer rounded-full bg-white/15 overflow-hidden"
              onClick={handleSeek}
              role="slider"
              aria-label="Video progress"
              aria-valuenow={Math.round(progress)}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <motion.div
                className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-[#F472B6] to-[#A78BFA]"
                style={{ width: `${progress}%` }}
              />
            </div>

            {/* Controls row */}
            <div className="mt-3 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={handlePlayPause}
                  aria-label={playing ? "Pause" : "Play"}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
                >
                  {playing ? (
                    <Pause size={16} />
                  ) : (
                    <Play size={16} className="ml-0.5" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={handleReplay}
                  aria-label="Rewind to start"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
                >
                  <RotateCcw size={15} />
                </button>
                <span className="text-xs text-white/50 tabular-nums">
                  {formatTime(videoRef.current?.currentTime)}{" "}
                  <span className="text-white/25">/</span>{" "}
                  {formatTime(duration)}
                </span>
              </div>

              <button
                type="button"
                onClick={handleFullscreen}
                aria-label="Fullscreen"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
              >
                <Maximize2 size={15} />
              </button>
            </div>
          </div>

          {/* Discover button — only after video ends */}
          <div className="px-5 pb-6 pt-2">
            <AnimatePresence>
              {finished && (
                <motion.div
                  initial={{ opacity: 0, y: 14, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{
                    duration: 0.55,
                    ease: [0.22, 1, 0.36, 1],
                    delay: 0.2,
                  }}
                  className="flex flex-col items-center gap-2"
                >
                  <div className="flex items-center gap-1.5 text-xs text-white/40 italic">
                    <SakuraBlossom className="h-3 w-3" />
                    <span>The video has finished ✨</span>
                  </div>
                  <motion.button
                    onClick={handleDiscover}
                    whileHover={{ scale: 1.03, y: -1 }}
                    whileTap={{ scale: 0.97 }}
                    className="mt-1 inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#F472B6] via-[#A78BFA] to-[#A5B4FC] px-8 py-3.5 text-sm font-semibold tracking-wide text-white shadow-xl shadow-[#F472B6]/35 transition-shadow hover:shadow-2xl"
                  >
                    <span>Discover the Birthday Facts</span>
                    <LoveHeartIcon className="h-4 w-4 brightness-125" />
                  </motion.button>
                </motion.div>
              )}
            </AnimatePresence>

            {!finished && (
              <p className="mt-1 text-center text-xs text-white/35 italic">
                Watch the video until the end to continue ♡
              </p>
            )}
          </div>
        </div>
      </motion.div>
    </>
  );
}
