import { Reveal } from '@/components/Reveal';
import { BanknoteIcon, CartIcon, PhoneIcon, TruckIcon } from '@/components/icons';

const STEPS = [
  {
    Icon: CartIcon,
    title: 'Pick your items',
    body: 'Add anything from the catalog, or send us a photo of what you want on WhatsApp.',
  },
  {
    Icon: PhoneIcon,
    title: 'We call to confirm',
    body: 'A quick call to check the address and delivery time before anything is dispatched.',
  },
  {
    Icon: TruckIcon,
    title: 'Delivered to your door',
    body: "Free to apartments in Male' and Hulhumale'. Other islands quoted on the call.",
  },
  {
    Icon: BanknoteIcon,
    title: 'Pay on arrival',
    body: 'Cash to the rider, or a BML transfer — no card and no online payment needed.',
  },
];

/** Four-step explainer. The connector line only draws on wide screens. */
export function HowItWorks() {
  return (
    <section className="container-shop py-12">
      <Reveal>
        <div className="text-center">
          <p className="eyebrow">How it works</p>
          <h2 className="mt-3 font-display text-2xl font-bold tracking-tight sm:text-3xl">
            Ordering takes about a minute
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted">
            No account, no card details. Just tell us what you need and where to bring it.
          </p>
        </div>
      </Reveal>

      <div className="relative mt-9">
        <span
          aria-hidden
          className="absolute left-0 right-0 top-6 hidden h-px bg-gradient-to-r from-transparent via-line to-transparent lg:block"
        />

        <ol className="relative grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {STEPS.map(({ Icon, title, body }, i) => (
            <Reveal key={title} index={i}>
              <li className="group flex flex-col items-center text-center">
                <span className="relative grid h-12 w-12 place-items-center rounded-full border border-line bg-white text-brand shadow-card transition-all duration-300 ease-shop group-hover:-translate-y-1 group-hover:border-brand/30 group-hover:shadow-glow">
                  <Icon className="h-5 w-5" />
                  <span className="absolute -right-1 -top-1 grid h-5 w-5 place-items-center rounded-full bg-brand text-[10px] font-bold text-white">
                    {i + 1}
                  </span>
                </span>

                <h3 className="mt-4 font-display text-[15px] font-semibold">{title}</h3>
                <p className="mt-1.5 max-w-[16rem] text-sm leading-relaxed text-muted">{body}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
