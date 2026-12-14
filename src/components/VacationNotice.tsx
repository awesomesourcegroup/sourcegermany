import type React from "react";
import Link from "next/link";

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

// A string of fairy lights: twisted wire, ridged sockets, glass bulbs with a
// soft glow. Festive colours are fixed, not brand tokens.
const BULBS = [
  { light: "#FF9A8A", mid: "#E5583F", dark: "#9E1F12" },
  { light: "#9BE3B5", mid: "#2E8B57", dark: "#16502F" },
  { light: "#A9D2FF", mid: "#3B82C4", dark: "#1C4A85" },
  { light: "#FFFFFF", mid: "#FFF3C4", dark: "#D9B85C" },
  { light: "#F7B0E0", mid: "#D6409F", dark: "#86205F" },
];

function LightSegment({ i }: { i: number }) {
  const c = BULBS[i % BULBS.length];
  const g = `fl-g-${i}`;
  const f = `fl-f-${i}`;
  const tilt = (i % 3) * 7 - 7;
  return (
    <svg viewBox="0 0 56 44" className="w-14 h-11 shrink-0 overflow-visible">
      <defs>
        <radialGradient id={g} cx="0.38" cy="0.35" r="0.75">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="0.25" stopColor={c.light} />
          <stop offset="0.7" stopColor={c.mid} />
          <stop offset="1" stopColor={c.dark} />
        </radialGradient>
        <filter id={f} x="-1" y="-1" width="3" height="3">
          <feGaussianBlur stdDeviation="4" />
        </filter>
      </defs>
      {/* twisted wire */}
      <path d="M0 3 Q28 19 56 3" fill="none" stroke="#1B2A22" strokeWidth="2" />
      <path d="M0 3 Q28 19 56 3" fill="none" stroke="#3E5A4A" strokeWidth="0.9" strokeDasharray="2.5 2.5" />
      <g transform={`rotate(${tilt} 28 11)`}>
        {/* glow */}
        <circle className="bulb-glow" style={{ animationDelay: `${(i * 0.37) % 2}s` }} cx="28" cy="27" r="9" fill={c.mid} filter={`url(#${f})`} />
        {/* socket */}
        <rect x="23.5" y="9" width="9" height="8" rx="1.8" fill="#1F3A2C" stroke="#17191C" strokeWidth="1" />
        <path d="M24 12h8M24 14.5h8" stroke="#4F7A63" strokeWidth="0.8" />
        {/* glass bulb */}
        <path
          className="bulb-glass"
          style={{ animationDelay: `${(i * 0.37) % 2}s` }}
          d="M28 16.5 C34 16.5 36.5 23 34.6 29 C33 34 30.3 37.5 28 38.5 C25.7 37.5 23 34 21.4 29 C19.5 23 22 16.5 28 16.5 Z"
          fill={`url(#${g})`} stroke="#17191C" strokeWidth="1"
        />
        {/* highlight and filament */}
        <ellipse cx="25.4" cy="23" rx="1.6" ry="3.4" fill="#FFFFFF" opacity="0.75" transform="rotate(18 25.4 23)" />
        <path d="M27 20 l1 3 l1 -3" fill="none" stroke="#FFFFFF" strokeWidth="0.7" opacity="0.6" />
      </g>
    </svg>
  );
}

function FairyLights() {
  return (
    <div className="absolute inset-x-0 top-0 flex justify-center overflow-hidden pointer-events-none" aria-hidden>
      {Array.from({ length: 26 }, (_, i) => (
        <LightSegment key={i} i={i} />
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

// A detailed Christmas tree: scalloped tiers with shading, tinsel, glass
// baubles, twinkling lights, a glowing star and presents. Festive colours.
function tierPath(top: number, bottom: number, half: number, scallops: number) {
  const step = (half * 2) / scallops;
  let d = `M60 ${top} L${60 + half} ${bottom}`;
  for (let k = 1; k <= scallops; k++) {
    const x = 60 + half - step * k;
    d += ` Q${x + step / 2} ${bottom + 5} ${x} ${bottom}`;
  }
  return d + " Z";
}

function starPath(cx: number, cy: number, R: number, r: number) {
  const pts: string[] = [];
  for (let k = 0; k < 10; k++) {
    const rad = k % 2 === 0 ? R : r;
    const a = (Math.PI / 5) * k - Math.PI / 2;
    pts.push(`${(cx + rad * Math.cos(a)).toFixed(2)} ${(cy + rad * Math.sin(a)).toFixed(2)}`);
  }
  return `M${pts.join(" L")} Z`;
}

const TIERS = [
  tierPath(66, 122, 52, 8),
  tierPath(48, 100, 42, 7),
  tierPath(32, 76, 32, 6),
  tierPath(18, 52, 22, 5),
];

const BAUBLES: [number, number, string][] = [
  [52, 46, "red"], [68, 40, "gold"],
  [44, 68, "blue"], [62, 62, "red"], [76, 71, "silver"],
  [36, 93, "gold"], [57, 89, "blue"], [82, 95, "red"],
  [26, 116, "silver"], [48, 113, "red"], [71, 118, "gold"], [94, 114, "blue"],
];

const BAUBLE_COLOURS: Record<string, [string, string, string]> = {
  red: ["#FFB3A6", "#E5583F", "#8F1D10"],
  gold: ["#FFF4B8", "#F2B632", "#9A6A06"],
  blue: ["#BFE0FF", "#3B82C4", "#173E73"],
  silver: ["#FFFFFF", "#D5DBE0", "#7D8890"],
};

const TREE_LIGHTS: [number, number, string][] = [
  [60, 30, "#FFF3C4"], [47, 56, "#FF9A8A"], [72, 52, "#FFF3C4"], [53, 74, "#A9D2FF"],
  [84, 82, "#FFF3C4"], [30, 104, "#FF9A8A"], [68, 104, "#FFF3C4"], [90, 104, "#9BE3B5"],
  [38, 122, "#FFF3C4"], [60, 124, "#F7B0E0"], [84, 122, "#FFF3C4"], [44, 84, "#FFF3C4"],
];

function ChristmasTree({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 -4 120 156" className={className} role="img" aria-label="A decorated Christmas tree">
      <defs>
        <linearGradient id="xt-green" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#3C9468" />
          <stop offset="0.55" stopColor="#24684A" />
          <stop offset="1" stopColor="#163F2D" />
        </linearGradient>
        <radialGradient id="xt-halo" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.95" />
          <stop offset="0.45" stopColor="#FFF3C4" stopOpacity="0.6" />
          <stop offset="1" stopColor="#FFF3C4" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="xt-star" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFF6C9" />
          <stop offset="0.5" stopColor="#FFD23F" />
          <stop offset="1" stopColor="#D99A0B" />
        </linearGradient>
        <linearGradient id="xt-wood" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#A0612E" />
          <stop offset="1" stopColor="#6B3B17" />
        </linearGradient>
        {Object.entries(BAUBLE_COLOURS).map(([name, [l, m, d]]) => (
          <radialGradient key={name} id={`xt-b-${name}`} cx="0.35" cy="0.3" r="0.8">
            <stop offset="0" stopColor="#FFFFFF" />
            <stop offset="0.2" stopColor={l} />
            <stop offset="0.65" stopColor={m} />
            <stop offset="1" stopColor={d} />
          </radialGradient>
        ))}
        <clipPath id="xt-clip">
          {TIERS.map((d, k) => <path key={k} d={d} />)}
        </clipPath>
        <filter id="xt-blur" x="-1" y="-1" width="3" height="3">
          <feGaussianBlur stdDeviation="2" />
        </filter>
      </defs>

      {/* trunk */}
      <rect x="52" y="118" width="16" height="16" rx="2" fill="url(#xt-wood)" stroke="#17191C" strokeWidth="2" />

      {/* tiers, bottom first */}
      <g stroke="#17191C" strokeWidth="2" strokeLinejoin="round">
        {TIERS.map((d, k) => <path key={k} d={d} fill="url(#xt-green)" />)}
      </g>

      {/* needle texture and tinsel, kept inside the tree */}
      <g clipPath="url(#xt-clip)" fill="none" strokeLinecap="round">
        <g stroke="#0F3324" strokeWidth="1" opacity="0.45">
          <path d="M60 24 l-6 8 M60 24 l6 8 M60 40 l-9 10 M60 40 l9 10 M60 58 l-12 12 M60 58 l12 12 M60 78 l-14 14 M60 78 l14 14 M60 96 l-16 14 M60 96 l16 14" />
        </g>
        <path d="M40 50 Q58 58 80 46" stroke="#FFF3C4" strokeWidth="2.2" strokeDasharray="1 3.2" />
        <path d="M30 74 Q56 86 92 70" stroke="#FFF3C4" strokeWidth="2.2" strokeDasharray="1 3.2" />
        <path d="M20 98 Q58 112 102 94" stroke="#FFF3C4" strokeWidth="2.2" strokeDasharray="1 3.2" />
        <path d="M12 120 Q60 132 110 116" stroke="#FFF3C4" strokeWidth="2.2" strokeDasharray="1 3.2" />
        <path d="M40 50 Q58 58 80 46 M30 74 Q56 86 92 70 M20 98 Q58 112 102 94 M12 120 Q60 132 110 116" stroke="#E5583F" strokeWidth="0.9" opacity="0.8" />
      </g>

      {/* little twinkling lights */}
      {TREE_LIGHTS.map(([x, y, c], k) => (
        <g key={k} className="twinkle" style={{ animationDelay: `${(k * 0.29) % 1.8}s` }}>
          <circle cx={x} cy={y} r="4" fill={c} filter="url(#xt-blur)" />
          <circle cx={x} cy={y} r="1.7" fill="#FFFFFF" />
        </g>
      ))}

      {/* glass baubles */}
      {BAUBLES.map(([x, y, name], k) => (
        <g key={k}>
          <rect x={x - 1.8} y={y - 6.6} width="3.6" height="2.6" rx="0.6" fill="#C9A227" stroke="#17191C" strokeWidth="0.8" />
          <circle cx={x} cy={y} r="4.6" fill={`url(#xt-b-${name})`} stroke="#17191C" strokeWidth="1.1" />
          <ellipse cx={x - 1.5} cy={y - 1.6} rx="1" ry="1.6" fill="#FFFFFF" opacity="0.85" transform={`rotate(30 ${x - 1.5} ${y - 1.6})`} />
        </g>
      ))}

      {/* star with halo and rays */}
      <circle className="star-halo" cx="60" cy="12" r="18" fill="url(#xt-halo)" />
      <g className="twinkle" stroke="#FFF3C4" strokeWidth="1.6" strokeLinecap="round">
        <path d="M44 12h-4 M76 12h4 M48 0l-3 -3 M72 0l3 -3" />
      </g>
      <path d={starPath(60, 12, 12, 5.2)} fill="url(#xt-star)" stroke="#17191C" strokeWidth="1.8" strokeLinejoin="round" />
      <path d={starPath(60, 12, 5, 2.2)} fill="#FFFFFF" opacity="0.7" />

      {/* presents */}
      <g stroke="#17191C" strokeWidth="1.8" strokeLinejoin="round">
        <rect x="18" y="126" width="26" height="20" rx="2" fill="#E5583F" />
        <path d="M31 126v20M18 136h26" stroke="#FFF3C4" strokeWidth="3.4" />
        <path d="M31 126 c-6 -8 -12 -4 -8 0 Z M31 126 c6 -8 12 -4 8 0 Z" fill="#FFF3C4" />
        <rect x="76" y="130" width="24" height="16" rx="2" fill="#3B82C4" />
        <path d="M88 130v16M76 138h24" stroke="#F2B632" strokeWidth="3.2" />
        <path d="M88 130 c-5 -7 -10 -3 -7 0 Z M88 130 c5 -7 10 -3 7 0 Z" fill="#F2B632" />
        <rect x="58" y="136" width="16" height="10" rx="1.6" fill="#2E8B57" />
        <path d="M66 136v10" stroke="#E5583F" strokeWidth="2.6" />
      </g>
    </svg>
  );
}

export function VacationBanner() {
  return (
    <div className="px-3 sm:px-4 pt-3 pb-1 overflow-hidden">
      <div
        className="hang-swing relative overflow-hidden max-w-6xl mx-auto rounded-2xl bg-sun text-ink px-4 sm:px-6 pt-12 pb-4 md:pt-12 md:pb-5 shadow-[0_6px_20px_rgba(23,25,28,0.12)]"
        role="status"
      >
        <Snowfall />
        <FairyLights />
        <div className="relative flex items-center justify-center gap-3 md:gap-5">
          <SleepingGermany className="w-12 h-14 sm:w-16 sm:h-20 md:w-24 md:h-28 shrink-0" />
          <div className="max-w-3xl">
            <p className="text-base sm:text-lg md:text-2xl font-bold leading-snug">
              I&apos;m on winter break until February 2027, but your links are still very welcome!
            </p>
            <Link href="/contact#winter-break" className="sm:hidden mt-1 inline-block text-sm font-semibold underline underline-offset-2">
              What happens with my link?
            </Link>
            <p className="hidden sm:block mt-1 text-sm md:text-lg leading-snug">
              Found something you like? Send it now. I check if your Kleinanzeigen item is available and let you know if it sells before February. Once I am back, I send you a quote, and after you confirm it I buy the item and ship it to you.
            </p>
            <p className="hidden sm:block mt-1 font-display text-base md:text-xl font-bold text-brand">
              Merry Christmas and a Happy New Year. Frohe Weihnachten!
            </p>
          </div>
          <ChristmasTree className="w-20 h-[104px] md:w-28 md:h-36 shrink-0 hidden sm:block" />
        </div>
      </div>
    </div>
  );
}

export function VacationNotice() {
  return (
    <div id="winter-break" className="scroll-mt-24 rounded-3xl bg-coral-soft border border-coral/20 p-7">
      <SleepingGermany className="w-28 h-32 md:w-56 md:h-60 mb-3 text-ink" />
      <p className="font-display font-bold text-lg inline-flex items-center gap-2">
        <IconCalendar />
        Winter break, links welcome
      </p>
      <ul className="mt-3 space-y-2 text-sm text-ink/75 leading-relaxed">
        <li>I&apos;m on winter break until February 2027. Please keep sending me your links, I note every one.</li>
        <li>Now: I check if your Kleinanzeigen item is available, keep an eye on it and email you if it is gone.</li>
        <li>In February: if it is still available, I contact the seller and send you a full quote.</li>
        <li>After you confirm the quote, I buy the item and ship it to you.</li>
        <li>I can&apos;t quote, buy or reserve items during the break, so feel free to send more than one link.</li>
      </ul>
      <p className="mt-3 text-sm text-ink/75">Sending a link is free and you are not committed to anything.</p>
    </div>
  );
}
