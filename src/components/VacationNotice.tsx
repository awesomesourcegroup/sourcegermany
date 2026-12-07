import type React from "react";

// Seasonal notice shown while SourceGermany is on its winter break.
// To remove it after the break, delete <VacationBanner /> from layout.tsx
// and <VacationNotice /> from contact/page.tsx.

const IconCalendar = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"
    strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 shrink-0" aria-hidden>
    <rect x="3" y="5" width="18" height="16" rx="2" />
    <path d="M16 3v4M8 3v4M3 10h18" />
  </svg>
);

// Germany outline in flag colours, sleeping. Flag colours are fixed by the
// German flag, so they are set here instead of as brand tokens.
const GERMANY =
  "M29.7 3.3 L38.5 5 L45 9 L55 11.6 L57 18 L64 14 L70 13 L82.5 8.3 L86 14 L91 20 L93.5 30 L95.7 41.5 L97 58 L100 66 L92 68 L78 76 L68 80 L73 91 L82.5 103 L87 108 L78 123 L69 123 L55 126 L47 130 L40.7 126 L29.7 124.5 L18.7 124.5 L18.7 116 L25 103 L5.5 98 L2 93 L5.5 80 L1 71.4 L2 64.7 L0 55 L10 51.5 L12 41.5 L14.3 31.5 L12 25 L23 25 L29.7 20 L33 13.3 Z";

export function SleepingGermany({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="-4 -24 140 158" className={className} role="img" aria-label="A sleeping Germany wearing a Santa hat">
      <defs>
        <linearGradient id="de-flag" x1="0" y1="3" x2="0" y2="130" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#000000" />
          <stop offset="0.333" stopColor="#000000" />
          <stop offset="0.333" stopColor="#DD0000" />
          <stop offset="0.666" stopColor="#DD0000" />
          <stop offset="0.666" stopColor="#FFCE00" />
          <stop offset="1" stopColor="#FFCE00" />
        </linearGradient>
      </defs>
      <path d={GERMANY} fill="url(#de-flag)" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      {/* Santa hat on the north coast */}
      <path
        d="M72 8 C70 -8 60 -19 46 -18 C34 -17 22 -11 15 -5 C24 -7 30 -4 31 2 C29 6 26 9 24 12 Z"
        fill="#E5583F" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"
      />
      <rect x="18" y="5" width="58" height="11" rx="5.5" fill="#FFFFFF" stroke="currentColor" strokeWidth="2" transform="rotate(-4 47 10)" />
      <circle cx="15" cy="-6" r="6.5" fill="#FFFFFF" stroke="currentColor" strokeWidth="2" />
      {/* closed eyes */}
      <path d="M30 60 q7 6 14 0 M56 60 q7 6 14 0" fill="none" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" />
      {/* small sleepy mouth */}
      <ellipse cx="50" cy="74" rx="4" ry="3" fill="#FFFFFF" />
      {/* Zzz */}
      <g fill="currentColor" fontFamily="var(--font-bricolage), sans-serif" fontWeight="800">
        <text x="98" y="12" fontSize="20">Z</text>
        <text x="112" y="-2" fontSize="15">z</text>
        <text x="123" y="-13" fontSize="11">z</text>
      </g>
    </svg>
  );
}

// A sleeping Bavarian pretzel (Brezel). Colours are bread tones, not brand tokens.
export function SleepingPretzel({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="-4 -26 136 128" className={className} role="img" aria-label="A sleeping pretzel">
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        {/* dark crust outline, then golden dough on top */}
        <path
          d="M24 70 C34 92 70 92 80 70 M24 70 C2 46 14 10 38 14 C58 18 58 44 52 50 C46 56 38 66 34 80 M80 70 C102 46 90 10 66 14 C46 18 46 44 52 50 C58 56 66 66 70 80"
          stroke="currentColor" strokeWidth="17"
        />
        <path
          d="M24 70 C34 92 70 92 80 70 M24 70 C2 46 14 10 38 14 C58 18 58 44 52 50 C46 56 38 66 34 80 M80 70 C102 46 90 10 66 14 C46 18 46 44 52 50 C58 56 66 66 70 80"
          stroke="#B8682A" strokeWidth="12"
        />
      </g>
      {/* coarse salt */}
      <g fill="#FFFFFF">
        <rect x="20" y="30" width="3.5" height="3.5" rx="1" />
        <rect x="31" y="20" width="3.5" height="3.5" rx="1" />
        <rect x="72" y="22" width="3.5" height="3.5" rx="1" />
        <rect x="84" y="36" width="3.5" height="3.5" rx="1" />
        <rect x="46" y="81" width="3.5" height="3.5" rx="1" />
        <rect x="60" y="80" width="3.5" height="3.5" rx="1" />
      </g>
      {/* sleepy face on the left loop */}
      <path d="M17 44 q4 4 8 0 M29 44 q4 4 8 0" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      <ellipse cx="27" cy="53" rx="2.6" ry="2" fill="currentColor" />
      {/* Zzz */}
      <g fill="currentColor" fontFamily="var(--font-bricolage), sans-serif" fontWeight="800">
        <text x="94" y="6" fontSize="20">Z</text>
        <text x="108" y="-8" fontSize="15">z</text>
        <text x="119" y="-19" fontSize="11">z</text>
      </g>
    </svg>
  );
}

// One scallop of a string of fairy lights. Colours rotate via the bulb index.
const BULB_COLOURS = ["#E5583F", "#1F4D3A", "#FFFFFF", "#E5583F", "#FFFFFF", "#1F4D3A"];

function FairyLights() {
  return (
    <div className="absolute inset-x-0 top-0 flex justify-center overflow-hidden pointer-events-none" aria-hidden>
      {Array.from({ length: 30 }, (_, i) => (
        <svg key={i} viewBox="0 0 48 30" className="w-12 h-[30px] shrink-0">
          <path d="M0 2 Q24 16 48 2" fill="none" stroke="#17191C" strokeWidth="1.5" />
          <rect x="21" y="7" width="6" height="5" rx="1" fill="#17191C" />
          <ellipse
            className="twinkle"
            style={{ animationDelay: `${(i % 4) * 0.45}s` }}
            cx="24" cy="18" rx="5" ry="7"
            fill={BULB_COLOURS[i % BULB_COLOURS.length]}
            stroke="#17191C" strokeWidth="1.2"
          />
        </svg>
      ))}
    </div>
  );
}

const Snowflake = ({ className = "", style }: { className?: string; style?: React.CSSProperties }) => (
  <svg viewBox="0 0 20 20" className={className} style={style} aria-hidden>
    <g stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round">
      <path d="M10 1v18M2.2 5.5l15.6 9M2.2 14.5l15.6-9" />
      <path d="M7.5 2.5 10 5l2.5-2.5M7.5 17.5 10 15l2.5 2.5" />
    </g>
  </svg>
);

// left %, size class, duration s, delay s
const FLAKES: [number, string, number, number][] = [
  [4, "w-3 h-3", 7, 0], [13, "w-4 h-4", 9, 2.5], [22, "w-2.5 h-2.5", 6.5, 4], [31, "w-3.5 h-3.5", 8, 1],
  [42, "w-3 h-3", 10, 3.2], [53, "w-4 h-4", 7.5, 0.6], [62, "w-2.5 h-2.5", 9, 5], [71, "w-3.5 h-3.5", 6.8, 2],
  [80, "w-3 h-3", 8.6, 3.8], [89, "w-4 h-4", 7.2, 1.4], [96, "w-2.5 h-2.5", 9.4, 4.4],
];

function Snowfall() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden>
      {FLAKES.map(([left, size, dur, delay], i) => (
        <Snowflake
          key={i}
          className={`snowfall absolute -top-5 ${size}`}
          style={{ left: `${left}%`, animationDuration: `${dur}s`, animationDelay: `${delay}s` }}
        />
      ))}
    </div>
  );
}

// A small Christmas tree. Colours are fixed festive tones plus brand green.
function ChristmasTree({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 100" className={className} role="img" aria-label="A Christmas tree">
      <g stroke="#17191C" strokeWidth="2.5" strokeLinejoin="round">
        <rect x="33" y="80" width="14" height="14" rx="2" fill="#8A4B22" />
        <path d="M40 34 L72 82 H8 Z" fill="#1F4D3A" />
        <path d="M40 22 L64 60 H16 Z" fill="#2E6B50" />
        <path d="M40 10 L58 40 H22 Z" fill="#1F4D3A" />
        <path d="M40 1 l3.2 6.6 7.2 1-5.2 5 1.3 7.2L40 17.4l-6.5 3.4 1.3-7.2-5.2-5 7.2-1Z" fill="#FFFFFF" />
      </g>
      <g stroke="#17191C" strokeWidth="1.5">
        <circle className="twinkle" cx="34" cy="34" r="3.5" fill="#E5583F" />
        <circle className="twinkle" style={{ animationDelay: "0.6s" }} cx="48" cy="50" r="3.5" fill="#FFFFFF" />
        <circle className="twinkle" style={{ animationDelay: "1.2s" }} cx="28" cy="58" r="3.5" fill="#E5583F" />
        <circle className="twinkle" style={{ animationDelay: "0.3s" }} cx="54" cy="72" r="3.5" fill="#E5583F" />
        <circle className="twinkle" style={{ animationDelay: "0.9s" }} cx="22" cy="74" r="3.5" fill="#FFFFFF" />
        <circle className="twinkle" style={{ animationDelay: "1.5s" }} cx="40" cy="66" r="3.5" fill="#FFFFFF" />
      </g>
    </svg>
  );
}

export function VacationBanner() {
  return (
    <div className="px-3 sm:px-4 pt-3 pb-1 overflow-hidden">
      <div
        className="hang-swing relative overflow-hidden max-w-6xl mx-auto rounded-2xl bg-sun text-ink px-4 sm:px-6 pt-10 pb-4 md:pt-11 md:pb-5 shadow-[0_6px_20px_rgba(23,25,28,0.12)]"
        role="status"
      >
        <Snowfall />
        <FairyLights />
        <div className="relative flex items-center justify-center gap-3 md:gap-5">
          <SleepingPretzel className="w-16 h-16 md:w-24 md:h-24 shrink-0 hidden sm:block" />
          <SleepingGermany className="w-16 h-20 md:w-24 md:h-28 shrink-0" />
          <div className="max-w-3xl">
            <p className="text-lg md:text-2xl font-bold leading-snug">
              Winter break from 14 December 2026 until February 2027. New orders are paused, orders already in progress will be completed and shipped before the break.
            </p>
            <p className="mt-1 font-display text-base md:text-xl font-bold text-brand">
              Merry Christmas and a Happy New Year. Frohe Weihnachten!
            </p>
          </div>
          <ChristmasTree className="w-14 h-[70px] md:w-20 md:h-24 shrink-0 hidden md:block" />
        </div>
      </div>
    </div>
  );
}

export function VacationNotice() {
  return (
    <div className="rounded-3xl bg-coral-soft border border-coral/20 p-7">
      <SleepingGermany className="w-56 h-60 mb-3 text-ink" />
      <p className="font-display font-bold text-lg inline-flex items-center gap-2">
        <IconCalendar />
        Winter break
      </p>
      <ul className="mt-3 space-y-2 text-sm text-ink/75 leading-relaxed">
        <li>From 14 December 2026 until February 2027, we are not taking on new orders.</li>
        <li>Orders that are already in progress will be completed and shipped before the break.</li>
        <li>You are welcome to send us your links in the meantime. We will reply when we are back in February.</li>
      </ul>
      <p className="mt-3 text-sm text-ink/75">Thank you for your understanding.</p>
    </div>
  );
}
