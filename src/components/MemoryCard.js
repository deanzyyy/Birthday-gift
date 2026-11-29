"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { Camera, Film } from "lucide-react";
import CuteCharacter, {
  CHARACTER_LIST,
  LoveHeartIcon,
  SakuraBlossom,
} from "@/components/CuteCharacters";

const ERA_BADGE_STYLES = {
  childhood:
    "border-[#F0ABFC]/45 bg-[#FDF4FF] text-[#86459E]",
  growing:
    "border-[#A5B4FC]/50 bg-[#EEF2FF] text-[#4B569D]",
  today:
    "border-[#A78BFA]/50 bg-[#F3EEFF] text-[#5B3FD1]",
};

const SIZE_CLASSES = {
  sm: "max-w-[260px] sm:max-w-[290px]",
  md: "max-w-[300px] sm:max-w-[340px]",
  lg: "max-w-[320px] sm:max-w-[380px]",
};

const VIDEO_EXT_PATTERN = /\.(mp4|webm|mov|m4v|ogg)(\?.*)?$/i;

function isVideoMedia(src, explicitType) {
  if (explicitType === "video") return true;
  if (explicitType === "image") return false;
  return typeof src === "string" && VIDEO_EXT_PATTERN.test(src);
}

/**
 * Polaroid frame supporting both photographs and video clips with graceful
 * fallback when a media file is missing or cannot be loaded.
 */
function PolaroidFrame({
  src,
  alt,
  note,
  year,
  poster,
  mediaType,
  rotation = 0,
  tapeOffset = "left-1/2 -translate-x-1/2",
  aspectClass = "aspect-[4/5]",
  className = "",
}) {
  const [hasError, setHasError] = useState(!src);
  const videoRef = useRef(null);
  const isVideo = isVideoMedia(src, mediaType);

  // Enforce muted looping playback for Polaroid videos so audio never clashes with backsound.mp3
  useEffect(() => {
    const video = videoRef.current;
    if (!isVideo || !video) return;

    video.defaultMuted = true;
    video.muted = true;
    video.loop = true;

    const tryPlay = () => {
      video.play().catch(() => {
        // Ignore browser autoplay rejection silently
      });
    };

    if (typeof IntersectionObserver === "undefined") {
      tryPlay();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry?.isIntersecting) {
          tryPlay();
        } else if (!video.paused) {
          video.pause();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, [isVideo, src]);

  return (
    <div
      style={{ transform: `rotate(${rotation}deg)` }}
      className={`polaroid-shadow relative rounded-sm bg-white p-3 pb-8 transition-transform duration-500 hover:rotate-0 sm:p-3.5 sm:pb-10 ${className}`}
    >
      {/* Subtle washi tape accent */}
      <div
        aria-hidden="true"
        className={`washi-tape pointer-events-none absolute -top-3 ${tapeOffset} h-6 w-20 -rotate-2 rounded-[2px]`}
      />

      <div
        className={`relative w-full overflow-hidden rounded-[2px] bg-[#F5F2FF] ${aspectClass}`}
      >
        {!hasError && src ? (
          isVideo ? (
            <video
              ref={videoRef}
              src={src}
              poster={poster}
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
              aria-label={alt}
              onError={() => setHasError(true)}
              className="h-full w-full object-cover"
            />
          ) : (
            <Image
              src={src}
              alt={alt}
              fill
              sizes="(max-width: 768px) 85vw, 380px"
              onError={() => setHasError(true)}
              className="object-cover transition-transform duration-700 hover:scale-[1.03]"
            />
          )
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#F5F0FF] via-[#EEF2FF] to-[#FDF2F8] p-6 text-center">
            {isVideo ? (
              <Film
                className="mb-3 h-7 w-7 text-[#A78BFA]/70"
                aria-hidden="true"
              />
            ) : (
              <Camera
                className="mb-3 h-7 w-7 text-[#A78BFA]/70"
                aria-hidden="true"
              />
            )}
            <span className="font-serif text-lg text-[#302B45]">
              {year || "Memory"}
            </span>
            <span className="mt-1 text-xs text-[#6B6388]">
              Add your photo or video in public/media
            </span>
          </div>
        )}
      </div>

      {/* Polaroid bottom caption strip */}
      <div className="mt-3 flex items-center justify-between px-1">
        <span className="inline-flex items-center gap-1.5 font-handwriting text-lg leading-none text-[#5D547A] sm:text-xl">
          <LoveHeartIcon className="h-3.5 w-3.5 shrink-0" />
          <span>{note || alt}</span>
        </span>
        {year && (
          <span className="text-[11px] font-medium tracking-[0.15em] text-[#8E86AA] uppercase">
            {year}
          </span>
        )}
      </div>
    </div>
  );
}

/**
 * Alternates Polaroid media frames (images, videos, and optional photobooth
 * collages) with emotional story captions on desktop, stacking cleanly on mobile.
 * Each memory card carries its own cute kawaii character sticker.
 */
export default function MemoryCard({ memory, index }) {
  const prefersReducedMotion = useReducedMotion();
  const isLeft = memory.side !== "right";
  const eraStyle = ERA_BADGE_STYLES[memory.era] || ERA_BADGE_STYLES.growing;
  const sizeClass = SIZE_CLASSES[memory.size] || SIZE_CLASSES.md;
  const baseRotation = memory.rotation ?? (isLeft ? -2 : 2);
  const characterType =
    memory.character || CHARACTER_LIST[index % CHARACTER_LIST.length];
  const mediaSrc = memory.video || memory.media || memory.image;
  const explicitType = memory.video ? "video" : memory.mediaType;
  const collageItems = Array.isArray(memory.collageImages)
    ? memory.collageImages
    : Array.isArray(memory.collageMedia)
      ? memory.collageMedia
      : [];
  const hasCollage = collageItems.length > 0;

  return (
    <article
      aria-labelledby={`memory-title-${memory.id}`}
      className="relative grid grid-cols-1 items-center gap-8 md:grid-cols-12 md:gap-12"
    >
      {/* Cute sakura/heart timeline node on desktop */}
      <div
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 z-10 hidden -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#F9A8D4]/60 bg-white/95 p-1 shadow-sm md:flex"
      >
        <LoveHeartIcon className="h-3 w-3" />
      </div>

      {/* Photograph / Video / Collage Column */}
      <motion.div
        initial={
          prefersReducedMotion
            ? { opacity: 0 }
            : { opacity: 0, x: isLeft ? -28 : 28, y: 18 }
        }
        whileInView={
          prefersReducedMotion
            ? { opacity: 1 }
            : { opacity: 1, x: 0, y: 0 }
        }
        viewport={{ once: true, amount: 0.2 }}
        transition={{
          duration: 0.75,
          delay: Math.min(index * 0.04, 0.16),
          ease: [0.22, 1, 0.36, 1],
        }}
        className={`flex flex-col items-center ${
          isLeft
            ? "md:col-span-6 md:order-1 md:items-end md:pr-6"
            : "md:col-span-6 md:order-2 md:items-start md:pl-6"
        }`}
      >
        <div className={`relative w-full ${sizeClass}`}>
          {/* Cute character sticker perched on each Polaroid corner */}
          <motion.div
            aria-hidden="true"
            animate={
              prefersReducedMotion
                ? undefined
                : { y: [0, -5, 0], rotate: [isLeft ? 5 : -5, isLeft ? -3 : 3, isLeft ? 5 : -5] }
            }
            transition={
              prefersReducedMotion
                ? undefined
                : { duration: 4.2, repeat: Infinity, ease: "easeInOut" }
            }
            className={`pointer-events-none absolute -top-8 z-20 ${
              isLeft ? "-right-3 sm:-right-6" : "-left-3 sm:-left-6"
            }`}
          >
            <CuteCharacter
              type={characterType}
              className="h-16 w-16 sm:h-[72px] sm:w-[72px]"
            />
          </motion.div>

          {/* Dainty sakura blossom sticker on the opposite corner */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute -bottom-3 z-20 ${
              isLeft ? "-left-3" : "-right-3"
            }`}
          >
            <SakuraBlossom className="h-7 w-7 opacity-90 drop-shadow-sm" />
          </div>

          <PolaroidFrame
            src={mediaSrc}
            alt={memory.title}
            note={memory.note}
            year={memory.year}
            poster={memory.poster}
            mediaType={explicitType}
            rotation={baseRotation}
            tapeOffset={
              isLeft ? "left-1/3 -translate-x-1/2" : "left-2/3 -translate-x-1/2"
            }
          />
        </div>

        {/* Optional photobooth mini-collage frames */}
        {hasCollage && (
          <div className="mt-5 grid w-full max-w-[340px] grid-cols-2 gap-4 px-2">
            {collageItems.slice(0, 2).map((extraSrc, cIdx) => (
              <PolaroidFrame
                key={cIdx}
                src={extraSrc}
                alt={`${memory.title} frame ${cIdx + 2}`}
                note={cIdx === 0 ? "frame ii" : "frame iii"}
                rotation={cIdx === 0 ? -3.5 : 3}
                aspectClass="aspect-square"
                tapeOffset="left-1/2 -translate-x-1/2"
                className="p-2 pb-6 sm:p-2.5 sm:pb-7"
              />
            ))}
          </div>
        )}
      </motion.div>

      {/* Story / Caption Column */}
      <motion.div
        initial={
          prefersReducedMotion
            ? { opacity: 0 }
            : { opacity: 0, y: 20 }
        }
        whileInView={
          prefersReducedMotion
            ? { opacity: 1 }
            : { opacity: 1, y: 0 }
        }
        viewport={{ once: true, amount: 0.25 }}
        transition={{
          duration: 0.7,
          delay: 0.14,
          ease: [0.22, 1, 0.36, 1],
        }}
        className={`flex flex-col ${
          isLeft
            ? "md:col-span-6 md:order-2 md:items-start md:pl-8 md:text-left"
            : "md:col-span-6 md:order-1 md:items-end md:pr-8 md:text-right"
        } items-center text-center`}
      >
        {memory.year && (
          <span
            className={`mb-3 inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1 text-xs font-medium tracking-[0.18em] uppercase ${eraStyle}`}
          >
            <LoveHeartIcon className="h-3.5 w-3.5" />
            <span>{memory.year}</span>
          </span>
        )}

        <h2
          id={`memory-title-${memory.id}`}
          className="font-serif text-2xl leading-snug font-semibold text-[#302B45] sm:text-3xl"
        >
          {memory.title}
        </h2>

        <p className="mt-3 max-w-md text-[15px] leading-[1.8] text-[#4E466B] sm:text-base">
          {memory.caption}
        </p>
      </motion.div>
    </article>
  );
}
