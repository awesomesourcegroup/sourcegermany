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
    <svg viewBox="-4 -24 140 158" className={className} role="img" aria-label="A sleeping Germany">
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

export function VacationBanner() {
  return (
    <div className="bg-sun text-ink px-4 py-4 md:py-5 text-center text-base md:text-lg font-semibold leading-snug" role="status">
      <span className="inline-flex items-center gap-3 md:gap-4 max-w-5xl text-left">
        <SleepingGermany className="w-20 h-24 md:w-28 md:h-32 shrink-0" />
        <span>
          Winter break from 14 December 2026 until February 2027. New orders are paused, orders already in progress will be completed and shipped before the break.
        </span>
      </span>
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
