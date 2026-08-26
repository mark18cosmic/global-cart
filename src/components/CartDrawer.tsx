'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

import { QuantityStepper } from '@/components/QuantityStepper';
import { CartIcon, CloseIcon, WhatsAppIcon } from '@/components/icons';
import { whatsappLink } from '@/lib/config';
import { formatMVRShort } from '@/lib/format';
import { cartEnquiryMessage } from '@/lib/whatsapp';
import { cartCount, cartTotal, useCart, useCartHydrated } from '@/store/cart';

export function CartDrawer() {
  const { lines, isOpen, close, setQuantity, remove } = useCart();
  const hydrated = useCartHydrated();
  const pathname = usePathname();

  // Close when navigating, and let Escape dismiss the panel.
  useEffect(() => close(), [pathname, close]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close();
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [isOpen, close]);

  if (!isOpen || !hydrated) return null;

  const total = cartTotal(lines);
  const count = cartCount(lines);

  return (
    <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label="Your cart">
      <button
        type="button"
        aria-label="Close cart"
        onClick={close}
        className="absolute inset-0 bg-ink/40"
      />

      <div className="absolute right-0 top-0 flex h-full w-full max-w-md animate-slide-in flex-col bg-white shadow-lift">
        <header className="flex items-center justify-between border-b border-line px-5 py-4">
          <h2 className="font-display text-base font-semibold">
            Your cart{' '}
            <span className="text-sm font-medium text-muted">
              ({count} item{count === 1 ? '' : 's'})
            </span>
          </h2>
          <button
            type="button"
            onClick={close}
            aria-label="Close cart"
            className="grid h-9 w-9 place-items-center rounded-full text-muted transition hover:bg-black/5 hover:text-ink"
          >
            <CloseIcon />
          </button>
        </header>

        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-3 px-8 text-center">
            <span className="grid h-14 w-14 place-items-center rounded-full bg-sand text-muted">
              <CartIcon className="h-7 w-7" />
            </span>
            <p className="font-display text-base font-semibold">Your cart is empty</p>
            <p className="text-sm text-muted">
              Add something from the catalog, or message us and we&apos;ll find it for you.
            </p>
            <button type="button" onClick={close} className="btn-brand mt-2">
              Browse products
            </button>
          </div>
        ) : (
          <>
            <ul className="flex-1 divide-y divide-line overflow-y-auto px-5">
              {lines.map((line) => (
                <li key={line.productId} className="flex gap-3 py-4">
                  <Link
                    href={`/product/${line.slug}`}
                    className="relative h-20 w-20 shrink-0 overflow-hidden rounded-lg bg-sand"
                  >
                    {line.image && (
                      <Image src={line.image} alt="" fill sizes="80px" className="object-cover" />
                    )}
                  </Link>

                  <div className="min-w-0 flex-1">
                    <Link
                      href={`/product/${line.slug}`}
                      className="line-clamp-2 text-sm font-semibold leading-snug hover:text-brand"
                    >
                      {line.name}
                    </Link>
                    <p className="price mt-1 text-sm">{formatMVRShort(line.price)}</p>

                    <div className="mt-2 flex items-center justify-between gap-2">
                      <QuantityStepper
                        size="sm"
                        value={line.quantity}
                        onChange={(q) => setQuantity(line.productId, q)}
                        label={`Quantity for ${line.name}`}
                      />
                      <button
                        type="button"
                        onClick={() => remove(line.productId)}
                        className="text-xs font-semibold text-muted underline-offset-2 hover:text-danger hover:underline"
                      >
                        Remove
                      </button>
                    </div>
                  </div>

                  <p className="price shrink-0 text-sm">
                    {formatMVRShort(line.price * line.quantity)}
                  </p>
                </li>
              ))}
            </ul>

            <footer className="space-y-3 border-t border-line bg-white px-5 py-4">
              <div className="flex items-baseline justify-between">
                <span className="text-sm text-muted">Delivery</span>
                <span className="text-sm font-medium">Free in Male&apos;</span>
              </div>
              <div className="flex items-baseline justify-between">
                <span className="font-display font-semibold">Total</span>
                <span className="price text-xl">{formatMVRShort(total)}</span>
              </div>

              <Link href="/checkout" className="btn-brand w-full py-3">
                Confirm order →
              </Link>

              <a
                href={whatsappLink(cartEnquiryMessage(lines, total))}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp w-full py-3"
              >
                <WhatsAppIcon className="h-4 w-4 text-whatsapp-ink" />
                Send this cart on WhatsApp
              </a>

              <p className="text-center text-[11px] text-muted">
                Cash on delivery or bank transfer · we confirm every order by phone
              </p>
            </footer>
          </>
        )}
      </div>
    </div>
  );
}
