const BADGES = [
  { icon: '🚚', title: 'Free delivery', note: "Male' & Hulhumale' apartments" },
  { icon: '💵', title: 'Pay on delivery', note: 'Cash or bank transfer' },
  { icon: '📞', title: 'Confirmed by call', note: 'Before every dispatch' },
  { icon: '🛡️', title: 'Warranty support', note: 'Local after-sales help' },
];

/** Reusable icon + label row, kept flat and monochrome. */
export function TrustStrip() {
  return (
    <section className="container-shop pt-6">
      <ul className="grid grid-cols-2 gap-x-6 gap-y-4 border-y border-line py-5 lg:grid-cols-4">
        {BADGES.map((badge) => (
          <li key={badge.title} className="flex items-start gap-2.5">
            <span className="text-base leading-6" aria-hidden>
              {badge.icon}
            </span>
            <div className="min-w-0">
              <p className="text-[13px] font-semibold leading-tight">{badge.title}</p>
              <p className="mt-0.5 truncate text-xs text-muted">{badge.note}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
