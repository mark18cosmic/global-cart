import { Reveal } from '@/components/Reveal';
import { BanknoteIcon, PhoneIcon, ShieldCheckIcon, TruckIcon } from '@/components/icons';

const BADGES = [
  { Icon: TruckIcon, title: 'Free delivery', note: "Male' & Hulhumale' apartments" },
  { Icon: BanknoteIcon, title: 'Pay on delivery', note: 'Cash or bank transfer' },
  { Icon: PhoneIcon, title: 'Confirmed by call', note: 'Before every dispatch' },
  { Icon: ShieldCheckIcon, title: 'Warranty support', note: 'Local after-sales help' },
];

/** Reusable icon + label row. Monochrome, with the icon carrying the weight. */
export function TrustStrip() {
  return (
    <section className="container-shop pt-10">
      <ul className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {BADGES.map(({ Icon, title, note }, i) => (
          <Reveal key={title} index={i} className="h-full">
            <li className="group flex h-full items-center gap-3 rounded-xl border border-line bg-white p-3.5 transition-all duration-300 ease-shop hover:-translate-y-1 hover:border-brand/25 hover:shadow-lift">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-brand/[0.07] text-brand transition-all duration-300 ease-shop group-hover:scale-110 group-hover:bg-brand group-hover:text-white">
                <Icon className="h-[18px] w-[18px]" />
              </span>
              <div className="min-w-0">
                <p className="text-[13px] font-semibold leading-tight">{title}</p>
                <p className="mt-0.5 truncate text-xs text-muted">{note}</p>
              </div>
            </li>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
