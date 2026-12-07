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

export function VacationBanner() {
  return (
    <div className="bg-sun text-ink px-4 py-2.5 text-center text-sm font-medium" role="status">
      <span className="inline-flex items-center gap-2">
        <IconCalendar />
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
