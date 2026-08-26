import Link from 'next/link';

import { WhatsAppIcon } from '@/components/icons';
import { LogoMark } from '@/components/Logo';
import {
  BANK_TRANSFER,
  BUILT_BY,
  DELIVERY_ZONES,
  SHOP_NAME,
  SHOP_PHONE_DISPLAY,
  SHOP_TAGLINE,
  telLink,
  whatsappLink,
} from '@/lib/config';

export function Footer() {
  return (
    <footer className="mt-14 border-t border-line bg-white">
      <div className="container-shop grid gap-8 py-10 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2.5">
            <LogoMark className="h-9 w-9 text-base" />
            <span className="font-display text-base font-semibold">{SHOP_NAME}</span>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-muted">{SHOP_TAGLINE}</p>
          <p className="mt-3 text-xs text-muted">986+ happy customers across Male&apos;</p>
        </div>

        <div>
          <h3 className="label">Order &amp; support</h3>
          <ul className="mt-3 space-y-2.5 text-sm text-muted">
            <li>
              <a href={telLink()} className="price text-base text-ink hover:text-brand">
                {SHOP_PHONE_DISPLAY}
              </a>
            </li>
            <li>
              <a
                href={whatsappLink('Hi Global Cart! I have a question.')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-brand"
              >
                <WhatsAppIcon className="h-4 w-4" /> WhatsApp us
              </a>
            </li>
            <li>Open daily · 9:00 – 22:00</li>
            <li>
              <Link href="/#catalog" className="hover:text-brand">
                Browse the catalog
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="label">Delivery zones</h3>
          <ul className="mt-3 space-y-2 text-sm">
            {DELIVERY_ZONES.map((zone) => (
              <li key={zone.value}>
                <span className="text-ink">{zone.label}</span>
                <span className="block text-xs text-muted">{zone.note}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="label">How to pay</h3>
          <ul className="mt-3 space-y-1.5 text-sm text-muted">
            <li>Cash on delivery</li>
            <li>Bank transfer</li>
          </ul>
          <div className="mt-3 rounded-lg border border-line p-3 text-xs leading-relaxed text-muted">
            <p className="font-medium text-ink">{BANK_TRANSFER.bank}</p>
            <p>{BANK_TRANSFER.accountName}</p>
            <p className="price mt-0.5 text-sm text-ink">{BANK_TRANSFER.accountNumber}</p>
            <p className="mt-1">Send the transfer slip on WhatsApp after paying.</p>
          </div>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="container-shop flex flex-col gap-1.5 py-4 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {SHOP_NAME}. Male&apos;, Maldives.
          </p>
          <p className="sm:ml-auto">Prices in Maldivian Rufiyaa (MVR)</p>
          <p className="sm:border-l sm:border-line sm:pl-4">
            Made by <span className="font-medium text-ink">{BUILT_BY}</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
