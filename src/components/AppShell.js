"use client";

import { MotionConfig } from "framer-motion";
import AmbientBackdrop from "@/components/AmbientBackdrop";
import SakuraPetals from "@/components/SakuraPetals";
import { MusicProvider } from "@/components/MusicContext";
import MusicPlayer from "@/components/MusicPlayer";

/**
 * Client shell rendered inside RootLayout so persistent audio playback,
 * falling sakura petals, and reduced-motion settings persist across / and /journey.
 */
export default function AppShell({ children }) {
  return (
    <MotionConfig reducedMotion="user">
      <MusicProvider>
        <AmbientBackdrop />
        <SakuraPetals />
        <div className="relative z-20 min-h-screen">{children}</div>
        <MusicPlayer />
      </MusicProvider>
    </MotionConfig>
  );
}
