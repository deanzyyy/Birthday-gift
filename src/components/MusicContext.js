"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { musicConfig } from "@/data/birthdayContent";

const MusicContext = createContext(null);

/**
 * Provides persistent background audio state across Next.js route changes.
 * Never forces autoplay on page load; audio starts only on explicit user action.
 * Checks /api/audio-status so missing /audio/background.mp3 never triggers 404 console errors.
 */
export function MusicProvider({ children }) {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolumeState] = useState(0.55);
  const [audioAvailable, setAudioAvailable] = useState(false);

  useEffect(() => {
    let active = true;
    fetch("/api/audio-status")
      .then((res) => (res.ok ? res.json() : { available: false }))
      .then((data) => {
        if (active) {
          setAudioAvailable(Boolean(data?.available));
        }
      })
      .catch(() => {
        if (active) setAudioAvailable(false);
      });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = volume;
    audio.muted = isMuted;
  }, [volume, isMuted, audioAvailable]);

  const togglePlay = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio || !audioAvailable) return;

    if (!audio.paused) {
      audio.pause();
      setIsPlaying(false);
      return;
    }

    try {
      await audio.play();
      setIsPlaying(true);
    } catch {
      setIsPlaying(false);
    }
  }, [audioAvailable]);

  const toggleMute = useCallback(() => {
    const audio = audioRef.current;
    setIsMuted((prev) => {
      const next = !prev;
      if (audio) audio.muted = next;
      return next;
    });
  }, []);

  const setVolume = useCallback((nextVolume) => {
    const clamped = Math.min(1, Math.max(0, Number(nextVolume)));
    setVolumeState(clamped);
    if (audioRef.current) {
      audioRef.current.volume = clamped;
      if (clamped > 0 && audioRef.current.muted) {
        audioRef.current.muted = false;
        setIsMuted(false);
      }
    }
  }, []);

  const handleEnded = useCallback(() => {
    setIsPlaying(false);
  }, []);

  const handleError = useCallback(() => {
    setAudioAvailable(false);
    setIsPlaying(false);
  }, []);

  return (
    <MusicContext.Provider
      value={{
        isPlaying,
        isMuted,
        volume,
        audioError: !audioAvailable,
        togglePlay,
        toggleMute,
        setVolume,
      }}
    >
      <audio
        ref={audioRef}
        src={audioAvailable ? musicConfig.audioSrc : undefined}
        loop
        preload="metadata"
        onEnded={handleEnded}
        onError={handleError}
      />
      {children}
    </MusicContext.Provider>
  );
}

export function useMusic() {
  const ctx = useContext(MusicContext);
  if (!ctx) {
    throw new Error("useMusic must be used inside a MusicProvider");
  }
  return ctx;
}
