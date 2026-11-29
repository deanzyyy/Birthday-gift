"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

// Deterministic falling sakura petals
const PETALS = [
  { left: "4%", delay: "0s", duration: "13s", size: 17, sway: "drift-a", color: "#F9A8D4", foreground: false },
  { left: "10%", delay: "-4s", duration: "15s", size: 15, sway: "drift-b", color: "#F472B6", foreground: true },
  { left: "17%", delay: "-8s", duration: "12s", size: 20, sway: "drift-a", color: "#FBCFE8", foreground: true },
  { left: "24%", delay: "-2s", duration: "16s", size: 15, sway: "drift-b", color: "#F9A8D4", foreground: false },
  { left: "32%", delay: "-10s", duration: "14s", size: 18, sway: "drift-a", color: "#F472B6", foreground: true },
  { left: "40%", delay: "-5s", duration: "12.5s", size: 14, sway: "drift-b", color: "#F0ABFC", foreground: false },
  { left: "48%", delay: "-1s", duration: "15.5s", size: 19, sway: "drift-a", color: "#FBCFE8", foreground: true },
  { left: "56%", delay: "-7s", duration: "13.5s", size: 15, sway: "drift-b", color: "#F9A8D4", foreground: false },
  { left: "64%", delay: "-3s", duration: "17s", size: 21, sway: "drift-a", color: "#F5D0FE", foreground: true },
  { left: "72%", delay: "-11s", duration: "13s", size: 14, sway: "drift-b", color: "#F9A8D4", foreground: false },
  { left: "80%", delay: "-6s", duration: "14.5s", size: 18, sway: "drift-a", color: "#F472B6", foreground: true },
  { left: "88%", delay: "-9s", duration: "15s", size: 16, sway: "drift-b", color: "#F0ABFC", foreground: false },
  { left: "94%", delay: "-2.5s", duration: "12.8s", size: 15, sway: "drift-a", color: "#FBCFE8", foreground: true },
  { left: "21%", delay: "-6.5s", duration: "14.2s", size: 16, sway: "drift-b", color: "#FBCFE8", foreground: true },
  { left: "77%", delay: "-1.8s", duration: "13.8s", size: 17, sway: "drift-a", color: "#F9A8D4", foreground: true },
];

// Soft shimmering dust particles ("butiran-butiran")
const SPARKLES = [
  { left: "7%", top: "16%", delay: "0s", duration: "5.2s", size: 6, color: "#F472B6" },
  { left: "15%", top: "68%", delay: "-1.5s", duration: "6s", size: 5, color: "#A78BFA" },
  { left: "23%", top: "36%", delay: "-3s", duration: "4.8s", size: 7, color: "#F0ABFC" },
  { left: "31%", top: "82%", delay: "-2.2s", duration: "5.5s", size: 5, color: "#A5B4FC" },
  { left: "40%", top: "22%", delay: "-0.8s", duration: "6.4s", size: 6, color: "#F9A8D4" },
  { left: "48%", top: "54%", delay: "-4.1s", duration: "5.1s", size: 5, color: "#A78BFA" },
  { left: "56%", top: "14%", delay: "-2.7s", duration: "5.8s", size: 7, color: "#F472B6" },
  { left: "64%", top: "73%", delay: "-1.1s", duration: "4.9s", size: 5, color: "#F0ABFC" },
  { left: "72%", top: "41%", delay: "-3.6s", duration: "6.2s", size: 6, color: "#A5B4FC" },
  { left: "80%", top: "86%", delay: "-0.5s", duration: "5.4s", size: 5, color: "#F9A8D4" },
  { left: "88%", top: "28%", delay: "-2.4s", duration: "5.7s", size: 7, color: "#F472B6" },
  { left: "94%", top: "62%", delay: "-4.5s", duration: "4.7s", size: 5, color: "#A78BFA" },
  { left: "28%", top: "10%", delay: "-1.9s", duration: "6.1s", size: 4, color: "#F472B6" },
  { left: "68%", top: "90%", delay: "-3.2s", duration: "5.3s", size: 4, color: "#C084FC" },
];

function PetalSvg({ color }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-full w-full">
      <path
        d="M12 2C16.2 5.2 19 10.2 17.5 15.8C16.3 20.1 13.7 21.8 12 22C10.3 21.8 7.7 20.1 6.5 15.8C5 10.2 7.8 5.2 12 2Z"
        fill={color}
        fillOpacity="0.88"
        stroke="#EC4899"
        strokeOpacity="0.28"
        strokeWidth="0.7"
      />
      <path
        d="M12 2C11 4.2 11.4 5.8 12 6.8C12.6 5.8 13 4.2 12 2Z"
        fill="#FFFFFF"
        fillOpacity="0.75"
      />
    </svg>
  );
}

/**
 * Ambient falling sakura petals & soft shimmering pastel dust particles.
 * Renders only after client mount to avoid SSR/client hydration mismatches,
 * and layers petals as a gentle foreground overlay on the landing page (/).
 */
export default function SakuraPetals() {
  const pathname = usePathname();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
  }

  const isLandingOverlay = pathname === "/";

  return (
    <>
      {/* Background sparkles & deeper petals */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-10 overflow-hidden"
      >
        {PETALS.filter((p) => !isLandingOverlay || !p.foreground).map(
          (petal, idx) => (
            <span
              key={`bg-petal-${idx}`}
              style={{
                left: petal.left,
                width: `${petal.size}px`,
                height: `${petal.size}px`,
                animationDelay: petal.delay,
                animationDuration: petal.duration,
              }}
              className={`sakura-petal ${petal.sway === "drift-a" ? "sakura-fall-a" : "sakura-fall-b"
                }`}
            >
              <PetalSvg color={petal.color} />
            </span>
          )
        )}

        {SPARKLES.map((dot, idx) => (
          <span
            key={`dot-${idx}`}
            style={{
              left: dot.left,
              top: dot.top,
              width: `${dot.size}px`,
              height: `${dot.size}px`,
              backgroundColor: dot.color,
              boxShadow: `0 0 10px ${dot.color}`,
              animationDelay: dot.delay,
              animationDuration: dot.duration,
            }}
            className="sparkle-mote"
          />
        ))}
      </div>

      {/* Intimate foreground sakura overlay on landing page (/) */}
      {isLandingOverlay && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-30 overflow-hidden"
        >
          {PETALS.filter((p) => p.foreground).map((petal, idx) => (
            <span
              key={`fg-petal-${idx}`}
              style={{
                left: petal.left,
                width: `${petal.size + 2}px`,
                height: `${petal.size + 2}px`,
                animationDelay: petal.delay,
                animationDuration: petal.duration,
              }}
              className={`sakura-petal ${petal.sway === "drift-a" ? "sakura-fall-a" : "sakura-fall-b"
                }`}
            >
              <PetalSvg color={petal.color} />
            </span>
          ))}
        </div>
      )}
    </>
  );
}
