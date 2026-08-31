import { Reveal } from '@/components/Reveal';
import { StarIcon } from '@/components/icons';

const REVIEWS = [
  {
    quote:
      'Ordered the air fryer at night and it was at my door in Male’ the next afternoon. Paid cash, no fuss.',
    name: 'Aishath R.',
    place: "Male'",
  },
  {
    quote:
      'They actually called to confirm before sending. The treadmill was carried up and set up in the apartment.',
    name: 'Ibrahim S.',
    place: "Hulhumale'",
  },
  {
    quote:
      'Asked for something not on the page and they sourced it in a week. Gift wrapped it too.',
    name: 'Mariyam N.',
    place: "Male'",
  },
];

export function Testimonials() {
  return (
    <section className="border-y border-line bg-white py-12">
      <div className="container-shop">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow bg-sand">Customer reviews</p>
              <h2 className="mt-3 font-display text-2xl font-bold tracking-tight sm:text-3xl">
                986+ orders delivered
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <span className="flex gap-0.5 text-accent">
                {Array.from({ length: 5 }).map((_, i) => (
                  <StarIcon key={i} className="h-4 w-4" />
                ))}
              </span>
              <span className="text-sm text-muted">
                <span className="price text-ink">4.9</span> average
              </span>
            </div>
          </div>
        </Reveal>

        <ul className="mt-7 grid gap-4 md:grid-cols-3">
          {REVIEWS.map((review, i) => (
            <Reveal key={review.name} index={i} className="h-full">
              <li className="flex h-full flex-col rounded-xl border border-line bg-sand p-5 transition-all duration-300 ease-shop hover:-translate-y-1 hover:border-brand/25 hover:bg-white hover:shadow-lift">
                <span className="flex gap-0.5 text-accent">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <StarIcon key={s} className="h-3.5 w-3.5" />
                  ))}
                </span>

                <blockquote className="mt-3 flex-1 text-sm leading-relaxed text-ink">
                  “{review.quote}”
                </blockquote>

                <footer className="mt-4 flex items-center gap-2.5 border-t border-line pt-3.5">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-brand/10 font-display text-xs font-semibold text-brand">
                    {review.name.charAt(0)}
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[13px] font-semibold leading-tight">
                      {review.name}
                    </span>
                    <span className="block text-xs text-muted">{review.place}</span>
                  </span>
                </footer>
              </li>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
