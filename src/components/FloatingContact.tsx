'use client';

import { usePathname } from 'next/navigation';

import { WhatsAppIcon } from '@/components/icons';
import { whatsappLink } from '@/lib/config';
import { useCart } from '@/store/cart';

const GREETING = 'Hi Global Cart! I would like to order something.';

/** Single always-on WhatsApp shortcut — this audience orders by phone. */
export function FloatingContact() {
  const cartOpen = useCart((s) => s.isOpen);
  const pathname = usePathname();

  // Product and checkout pages carry their own primary action bar.
  const hasOwnActionBar = pathname.startsWith('/product/') || pathname.startsWith('/checkout');
  if (cartOpen || hasOwnActionBar) return null;

  return (
    <a
      href={whatsappLink(GREETING)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Order on WhatsApp"
      className="fixed bottom-4 right-4 z-30 grid h-14 w-14 place-items-center rounded-full bg-whatsapp text-white shadow-lift transition hover:bg-[#1eb85a] sm:h-12 sm:w-12"
    >
      <WhatsAppIcon className="h-7 w-7 sm:h-6 sm:w-6" />
    </a>
  );
}
