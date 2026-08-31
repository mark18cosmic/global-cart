'use client';

import { SparkleIcon } from '@/components/icons';

const CLAIMS = [
  "Free delivery in Male' & Hulhumale'",
  'Cash on delivery',
  'Every order confirmed by phone',
  'Local warranty support',
  'Same-day dispatch on stocked items',
  'Gift wrapping on request',
];

/**
 * Thin scrolling strip under the hero. The list is rendered twice so the
 * translate can loop seamlessly at -50%.
 */
export function ValueMarquee() {
  return (
    <div className="border-y border-line bg-white">
      <div className="pause-on-hover flex overflow-hidden py-3">
        <ul
          aria-hidden
          className="flex min-w-full shrink-0 animate-marquee items-center gap-8 pr-8"
        >
          {[...CLAIMS, ...CLAIMS].map((claim, i) => (
            <li
              key={`${claim}-${i}`}
              className="flex shrink-0 items-center gap-2.5 whitespace-nowrap text-[13px] font-medium text-muted"
            >
              <SparkleIcon className="h-3.5 w-3.5 shrink-0 text-brand/60" />
              {claim}
            </li>
          ))}
        </ul>
      </div>

      {/* Screen readers get the claims once, statically, rather than twice. */}
      <ul className="sr-only">
        {CLAIMS.map((claim) => (
          <li key={claim}>{claim}</li>
        ))}
      </ul>
    </div>
  );
}
