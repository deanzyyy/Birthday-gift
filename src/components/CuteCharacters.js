"use client";

/**
 * Hand-crafted kawaii pastel SVG characters & girly decorative stickers:
 * - snoopy: Cute floppy-eared white puppy with a pastel pink collar & heart
 * - capybara: Cozy capybara with a sakura/yuzu blossom on its head
 * - bunny: Sweet pastel-cheeked bunny with a ribbon bow
 * - kitty: Cute white kitty with a pink ear bow
 * - bear: Soft cream-lavender teddy bear hugging a tiny pink heart
 * - duckling: Round pastel chick holding a tiny flower
 */

export const CHARACTER_LIST = [
  "snoopy",
  "capybara",
  "bunny",
  "kitty",
  "bear",
  "duckling",
];

export function LoveHeartIcon({ className = "h-4 w-4" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M12 20.5C12 20.5 3.5 14.8 3.5 8.8C3.5 5.9 5.8 3.8 8.5 3.8C10.2 3.8 11.4 4.7 12 5.9C12.6 4.7 13.8 3.8 15.5 3.8C18.2 3.8 20.5 5.9 20.5 8.8C20.5 14.8 12 20.5 12 20.5Z"
        fill="#F472B6"
        fillOpacity="0.88"
        stroke="#EC4899"
        strokeWidth="1.2"
      />
      <circle cx="8.2" cy="7.6" r="1.1" fill="#FFFDFB" fillOpacity="0.7" />
    </svg>
  );
}

export function SakuraBlossom({ className = "h-6 w-6" }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <g>
        <path
          d="M16 4C18.5 6.8 18.8 11 16 13.5C13.2 11 13.5 6.8 16 4Z"
          fill="#FBCFE8"
          stroke="#F472B6"
          strokeWidth="0.9"
        />
        <path
          d="M27.4 12.3C25.5 15.6 21.5 17.2 18.3 15.3C19.8 12 23.8 10.4 27.4 12.3Z"
          fill="#FBCFE8"
          stroke="#F472B6"
          strokeWidth="0.9"
        />
        <path
          d="M23 25.7C19.3 25 16.5 21.7 17.3 18.1C20.9 18.5 23.7 21.9 23 25.7Z"
          fill="#FBCFE8"
          stroke="#F472B6"
          strokeWidth="0.9"
        />
        <path
          d="M9 25.7C8.3 21.9 11.1 18.5 14.7 18.1C15.5 21.7 12.7 25 9 25.7Z"
          fill="#FBCFE8"
          stroke="#F472B6"
          strokeWidth="0.9"
        />
        <path
          d="M4.6 12.3C8.2 10.4 12.2 12 13.7 15.3C10.5 17.2 6.5 15.6 4.6 12.3Z"
          fill="#FBCFE8"
          stroke="#F472B6"
          strokeWidth="0.9"
        />
        <circle cx="16" cy="16" r="2.6" fill="#FDE68A" stroke="#F472B6" strokeWidth="0.8" />
      </g>
    </svg>
  );
}

export function RibbonBow({ className = "h-6 w-8" }) {
  return (
    <svg
      viewBox="0 0 40 28"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M19 14C14 8 6 5.5 4.5 10.5C3 15.5 9 19 19 14Z"
        fill="#F9A8D4"
        stroke="#DB2777"
        strokeWidth="1.2"
      />
      <path
        d="M21 14C26 8 34 5.5 35.5 10.5C37 15.5 31 19 21 14Z"
        fill="#F9A8D4"
        stroke="#DB2777"
        strokeWidth="1.2"
      />
      <path d="M18 15L12 24.5L16.5 23L19.5 16" fill="#F472B6" />
      <path d="M22 15L28 24.5L23.5 23L20.5 16" fill="#F472B6" />
      <circle cx="20" cy="14" r="3.2" fill="#FBCFE8" stroke="#DB2777" strokeWidth="1.2" />
    </svg>
  );
}

function SnoopySvg() {
  return (
    <svg viewBox="0 0 80 80" fill="none" aria-hidden="true" className="h-full w-full">
      {/* Tiny floating pink heart */}
      <path
        d="M61 18C61 18 55 14 55 10.3C55 8.4 56.5 7 58.2 7C59.4 7 60.4 7.7 61 8.6C61.6 7.7 62.6 7 63.8 7C65.5 7 67 8.4 67 10.3C67 14 61 18 61 18Z"
        fill="#F472B6"
      />
      {/* Body */}
      <ellipse cx="40" cy="59" rx="14" ry="13" fill="#FFFFFF" stroke="#302B45" strokeWidth="2.2" />
      {/* Cute pink collar */}
      <path d="M29 49.5C35 52.5 45 52.5 51 49.5" stroke="#F472B6" strokeWidth="4" strokeLinecap="round" />
      {/* Little paws */}
      <ellipse cx="32" cy="70" rx="5" ry="3.4" fill="#FFFFFF" stroke="#302B45" strokeWidth="2" />
      <ellipse cx="48" cy="70" rx="5" ry="3.4" fill="#FFFFFF" stroke="#302B45" strokeWidth="2" />
      {/* Head */}
      <path
        d="M22 33C22 21 31 15 41 16C50 17 58 23 58 32C58 41 50 48 39 48C28 48 22 42 22 33Z"
        fill="#FFFFFF"
        stroke="#302B45"
        strokeWidth="2.2"
      />
      {/* Snout & cute round nose */}
      <ellipse cx="53" cy="31" rx="8.5" ry="6.5" fill="#FFFFFF" stroke="#302B45" strokeWidth="2.2" />
      <circle cx="60.5" cy="29.5" r="3.4" fill="#302B45" />
      {/* Floppy black ear */}
      <path
        d="M31 28C26 28 22 34 23 41C24 46 29 48 32 45C35 42 35 31 31 28Z"
        fill="#302B45"
      />
      {/* Eye & blush */}
      <circle cx="43.5" cy="29" r="2.1" fill="#302B45" />
      <ellipse cx="41.5" cy="34.5" rx="3.2" ry="1.8" fill="#F9A8D4" fillOpacity="0.7" />
      <path d="M48 35.5C50 37 52.5 36.8 54 35.2" stroke="#302B45" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}

function CapybaraSvg() {
  return (
    <svg viewBox="0 0 80 80" fill="none" aria-hidden="true" className="h-full w-full">
      {/* Yuzu orange + little leaf on head */}
      <circle cx="41" cy="17" r="6" fill="#FDBA74" stroke="#302B45" strokeWidth="1.8" />
      <path d="M41 11C42.5 8 46 7.5 47 9.5C45 11.5 42.5 11.8 41 11Z" fill="#86EFAC" stroke="#302B45" strokeWidth="1.3" />
      {/* Ears */}
      <ellipse cx="26" cy="28" rx="4.5" ry="5.5" fill="#B08968" stroke="#302B45" strokeWidth="2" />
      <ellipse cx="54" cy="28" rx="4.5" ry="5.5" fill="#B08968" stroke="#302B45" strokeWidth="2" />
      {/* Chubby body */}
      <ellipse cx="40" cy="57" rx="18" ry="15" fill="#C89F7B" stroke="#302B45" strokeWidth="2.2" />
      <ellipse cx="40" cy="60" rx="11" ry="9" fill="#E6CCB2" />
      {/* Cozy head */}
      <rect x="20" y="22" width="40" height="29" rx="14.5" fill="#C89F7B" stroke="#302B45" strokeWidth="2.2" />
      {/* Snout patch */}
      <ellipse cx="40" cy="40.5" rx="11" ry="7.5" fill="#9C7354" fillOpacity="0.55" />
      {/* Relaxed happy eyes */}
      <path d="M27.5 33.5C29 31.5 32 31.5 33.5 33.5" stroke="#302B45" strokeWidth="2" strokeLinecap="round" />
      <path d="M46.5 33.5C48 31.5 51 31.5 52.5 33.5" stroke="#302B45" strokeWidth="2" strokeLinecap="round" />
      {/* Blush */}
      <ellipse cx="26" cy="39" rx="3.4" ry="2" fill="#F9A8D4" fillOpacity="0.8" />
      <ellipse cx="54" cy="39" rx="3.4" ry="2" fill="#F9A8D4" fillOpacity="0.8" />
      {/* Nose & tiny 'w' mouth */}
      <ellipse cx="40" cy="38" rx="2.6" ry="1.8" fill="#302B45" />
      <path d="M36.5 42C37.8 43.5 39.2 43.5 40 41.8C40.8 43.5 42.2 43.5 43.5 42" stroke="#302B45" strokeWidth="1.7" strokeLinecap="round" />
      {/* Paws */}
      <ellipse cx="30" cy="69" rx="4.6" ry="3.2" fill="#B08968" stroke="#302B45" strokeWidth="1.8" />
      <ellipse cx="50" cy="69" rx="4.6" ry="3.2" fill="#B08968" stroke="#302B45" strokeWidth="1.8" />
    </svg>
  );
}

function BunnySvg() {
  return (
    <svg viewBox="0 0 80 80" fill="none" aria-hidden="true" className="h-full w-full">
      {/* Tall bunny ears */}
      <ellipse cx="31" cy="20" rx="6" ry="15" transform="rotate(-8 31 20)" fill="#FFFFFF" stroke="#302B45" strokeWidth="2.2" />
      <ellipse cx="31" cy="21" rx="3" ry="9.5" transform="rotate(-8 31 21)" fill="#FBCFE8" />
      <ellipse cx="49" cy="20" rx="6" ry="15" transform="rotate(8 49 20)" fill="#FFFFFF" stroke="#302B45" strokeWidth="2.2" />
      <ellipse cx="49" cy="21" rx="3" ry="9.5" transform="rotate(8 49 21)" fill="#FBCFE8" />
      {/* Body */}
      <ellipse cx="40" cy="61" rx="13" ry="11" fill="#FFFFFF" stroke="#302B45" strokeWidth="2.2" />
      {/* Head */}
      <ellipse cx="40" cy="41" rx="18" ry="15" fill="#FFFFFF" stroke="#302B45" strokeWidth="2.2" />
      {/* Pink ribbon bow on ear */}
      <circle cx="52" cy="28" r="3" fill="#F472B6" stroke="#302B45" strokeWidth="1.5" />
      <path d="M52 28L58 24V32L52 28Z" fill="#F9A8D4" stroke="#302B45" strokeWidth="1.4" />
      <path d="M52 28L46 24V32L52 28Z" fill="#F9A8D4" stroke="#302B45" strokeWidth="1.4" />
      {/* Eyes, blush & tiny x-mouth */}
      <circle cx="33" cy="40" r="2.2" fill="#302B45" />
      <circle cx="47" cy="40" r="2.2" fill="#302B45" />
      <ellipse cx="28" cy="44" rx="3.4" ry="2" fill="#F9A8D4" fillOpacity="0.75" />
      <ellipse cx="52" cy="44" rx="3.4" ry="2" fill="#F9A8D4" fillOpacity="0.75" />
      <path d="M38.5 43.5L41.5 46.5M41.5 43.5L38.5 46.5" stroke="#302B45" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}

function KittySvg() {
  return (
    <svg viewBox="0 0 80 80" fill="none" aria-hidden="true" className="h-full w-full">
      {/* Body */}
      <ellipse cx="40" cy="60" rx="13.5" ry="11.5" fill="#FCE7F3" stroke="#302B45" strokeWidth="2.2" />
      {/* Ears & Head */}
      <path
        d="M23 30L25 16L35 24C38 23.2 42 23.2 45 24L55 16L57 30C60 34 60 43 54 48C48 52 32 52 26 48C20 43 20 34 23 30Z"
        fill="#FFFFFF"
        stroke="#302B45"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      {/* Cute pink bow */}
      <path d="M49 23L56 18.5V27.5L49 23Z" fill="#F472B6" stroke="#302B45" strokeWidth="1.4" />
      <path d="M49 23L42 18.5V27.5L49 23Z" fill="#F472B6" stroke="#302B45" strokeWidth="1.4" />
      <circle cx="49" cy="23" r="2.6" fill="#FBCFE8" stroke="#302B45" strokeWidth="1.4" />
      {/* Eyes & nose */}
      <circle cx="32.5" cy="36.5" r="2.1" fill="#302B45" />
      <circle cx="47.5" cy="36.5" r="2.1" fill="#302B45" />
      <ellipse cx="40" cy="39.5" rx="2.4" ry="1.6" fill="#FDE047" stroke="#302B45" strokeWidth="1.2" />
      {/* Whiskers */}
      <path d="M18 36H24M17 40.5H24M56 36H62M56 40.5H63" stroke="#302B45" strokeWidth="1.6" strokeLinecap="round" />
      {/* Blush */}
      <ellipse cx="28" cy="41.5" rx="3" ry="1.8" fill="#F9A8D4" fillOpacity="0.75" />
      <ellipse cx="52" cy="41.5" rx="3" ry="1.8" fill="#F9A8D4" fillOpacity="0.75" />
    </svg>
  );
}

function BearSvg() {
  return (
    <svg viewBox="0 0 80 80" fill="none" aria-hidden="true" className="h-full w-full">
      {/* Ears */}
      <circle cx="24" cy="24" r="7.5" fill="#F3E8FF" stroke="#302B45" strokeWidth="2.2" />
      <circle cx="24" cy="24" r="3.8" fill="#FBCFE8" />
      <circle cx="56" cy="24" r="7.5" fill="#F3E8FF" stroke="#302B45" strokeWidth="2.2" />
      <circle cx="56" cy="24" r="3.8" fill="#FBCFE8" />
      {/* Body */}
      <ellipse cx="40" cy="60" rx="14.5" ry="12" fill="#F3E8FF" stroke="#302B45" strokeWidth="2.2" />
      {/* Head */}
      <ellipse cx="40" cy="37" rx="19" ry="16" fill="#F3E8FF" stroke="#302B45" strokeWidth="2.2" />
      <ellipse cx="40" cy="41" rx="7.5" ry="5.5" fill="#FFFDFB" />
      {/* Eyes, blush & smile */}
      <circle cx="32.5" cy="34.5" r="2.1" fill="#302B45" />
      <circle cx="47.5" cy="34.5" r="2.1" fill="#302B45" />
      <ellipse cx="27" cy="39" rx="3.2" ry="1.8" fill="#F9A8D4" fillOpacity="0.75" />
      <ellipse cx="53" cy="39" rx="3.2" ry="1.8" fill="#F9A8D4" fillOpacity="0.75" />
      <circle cx="40" cy="39.5" r="2.1" fill="#302B45" />
      <path d="M37 42.5C38.5 44 41.5 44 43 42.5" stroke="#302B45" strokeWidth="1.6" strokeLinecap="round" />
      {/* Holding tiny pink heart */}
      <path
        d="M40 65C40 65 32 59.8 32 55.2C32 52.8 33.8 51 36 51C37.5 51 39 51.9 40 53.2C41 51.9 42.5 51 44 51C46.2 51 48 52.8 48 55.2C48 59.8 40 65 40 65Z"
        fill="#F472B6"
        stroke="#302B45"
        strokeWidth="1.5"
      />
    </svg>
  );
}

function DucklingSvg() {
  return (
    <svg viewBox="0 0 80 80" fill="none" aria-hidden="true" className="h-full w-full">
      {/* Tiny crest */}
      <path d="M39 18C37 13 41 11 43 15C45 12 48 14 45 18" stroke="#302B45" strokeWidth="2" strokeLinecap="round" />
      {/* Round chubby chick body */}
      <ellipse cx="40" cy="46" rx="20" ry="22" fill="#FEF3C7" stroke="#302B45" strokeWidth="2.2" />
      {/* Wings */}
      <ellipse cx="21" cy="49" rx="4.5" ry="7" transform="rotate(14 21 49)" fill="#FDE68A" stroke="#302B45" strokeWidth="2" />
      <ellipse cx="59" cy="49" rx="4.5" ry="7" transform="rotate(-14 59 49)" fill="#FDE68A" stroke="#302B45" strokeWidth="2" />
      {/* Eyes, blush & beak */}
      <circle cx="33" cy="38" r="2.2" fill="#302B45" />
      <circle cx="47" cy="38" r="2.2" fill="#302B45" />
      <ellipse cx="27.5" cy="42.5" rx="3.3" ry="1.9" fill="#F9A8D4" fillOpacity="0.8" />
      <ellipse cx="52.5" cy="42.5" rx="3.3" ry="1.9" fill="#F9A8D4" fillOpacity="0.8" />
      <ellipse cx="40" cy="42" rx="4.2" ry="2.6" fill="#FB923C" stroke="#302B45" strokeWidth="1.5" />
      {/* Tiny sakura blossom in wing */}
      <circle cx="59" cy="39" r="4.5" fill="#FBCFE8" stroke="#EC4899" strokeWidth="1.2" />
      <circle cx="59" cy="39" r="1.5" fill="#FDE047" />
    </svg>
  );
}

const CHARACTER_MAP = {
  snoopy: SnoopySvg,
  capybara: CapybaraSvg,
  bunny: BunnySvg,
  kitty: KittySvg,
  bear: BearSvg,
  duckling: DucklingSvg,
};

const CHARACTER_LABELS = {
  snoopy: "Snoopy",
  capybara: "Capybara",
  bunny: "Bunny",
  kitty: "Kitty",
  bear: "Lavender Bear",
  duckling: "Little Chick",
};

/**
 * Renders one of the cute kawaii characters cleanly at any size.
 */
export default function CuteCharacter({
  type = "snoopy",
  className = "h-14 w-14",
  showLabel = false,
}) {
  const Component = CHARACTER_MAP[type] || SnoopySvg;
  const label = CHARACTER_LABELS[type] || "Cute Friend";

  return (
    <div className="inline-flex flex-col items-center">
      <div className={`select-none drop-shadow-sm ${className}`}>
        <Component />
      </div>
      {showLabel && (
        <span className="mt-0.5 rounded-full bg-white/85 px-2 py-0.5 text-[10px] font-medium tracking-wide text-[#6B6388] shadow-sm">
          {label}
        </span>
      )}
    </div>
  );
}
