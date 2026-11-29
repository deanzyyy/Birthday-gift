"use client";

/**
 * Soft ambient lavender, periwinkle, and orchid radial glows with subtle paper grain.
 */
export default function AmbientBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      <div
        className="absolute -top-36 left-1/2 h-[32rem] w-[32rem] -translate-x-1/2 rounded-full opacity-50 blur-3xl sm:h-[42rem] sm:w-[42rem]"
        style={{
          background:
            "radial-gradient(circle, rgba(167,139,250,0.28) 0%, rgba(165,180,252,0.14) 48%, rgba(250,248,255,0) 75%)",
        }}
      />
      <div
        className="absolute top-1/3 -left-28 h-[24rem] w-[24rem] rounded-full opacity-45 blur-3xl sm:h-[34rem] sm:w-[34rem]"
        style={{
          background:
            "radial-gradient(circle, rgba(165,180,252,0.28) 0%, rgba(250,248,255,0) 72%)",
        }}
      />
      <div
        className="absolute -right-24 bottom-0 h-[26rem] w-[26rem] rounded-full opacity-40 blur-3xl sm:h-[34rem] sm:w-[34rem]"
        style={{
          background:
            "radial-gradient(circle, rgba(240,171,252,0.22) 0%, rgba(167,139,250,0.12) 45%, rgba(250,248,255,0) 75%)",
        }}
      />
      <div className="bg-grain absolute inset-0" />
    </div>
  );
}
