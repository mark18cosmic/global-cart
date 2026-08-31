'use client';

import { useEffect, useRef, useState } from 'react';

import { CartIcon, PhoneIcon } from '@/components/icons';
import { Logo } from '@/components/Logo';
import { SHOP_PHONE_DISPLAY, telLink } from '@/lib/config';
import { cartCount, useCart, useCartHydrated } from '@/store/cart';

export function Header() {
  const lines = useCart((s) => s.lines);
  const openCart = useCart((s) => s.open);
  const hydrated = useCartHydrated();
  const count = hydrated ? cartCount(lines) : 0;

  const [scrolled, setScrolled] = useState(false);
  const [bump, setBump] = useState(false);
  const previousCount = useRef(count);

  // Lift the header off the page once it stops sitting on the hero.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Pop the badge when the count grows, so an add from anywhere is visible here.
  useEffect(() => {
    const grew = count > previousCount.current;
    previousCount.current = count;
    if (!grew) return;

    setBump(true);
    const timer = setTimeout(() => setBump(false), 320);
    return () => clearTimeout(timer);
  }, [count]);

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-all duration-300 ease-shop ${
        scrolled
          ? 'border-line bg-white/85 shadow-card backdrop-blur-md'
          : 'border-transparent bg-white/60 backdrop-blur'
      }`}
    >
      <div className="container-shop flex h-16 items-center justify-between gap-3">
        <Logo />

        <div className="flex items-center gap-2">
          <a href={telLink()} className="btn-outline hidden sm:inline-flex">
            <PhoneIcon className="h-4 w-4 text-brand" />
            <span className="price text-[15px] leading-none">{SHOP_PHONE_DISPLAY}</span>
          </a>

          <a
            href={telLink()}
            aria-label={`Call ${SHOP_PHONE_DISPLAY}`}
            className="grid h-10 w-10 place-items-center rounded-lg border border-line bg-white text-brand transition hover:border-brand/30 sm:hidden"
          >
            <PhoneIcon className="h-5 w-5" />
          </a>

          <button
            type="button"
            onClick={openCart}
            aria-label={`Open cart, ${count} item${count === 1 ? '' : 's'}`}
            className="relative grid h-10 w-10 place-items-center rounded-lg border border-line bg-white text-ink transition-all duration-200 ease-shop hover:-translate-y-0.5 hover:border-brand/30 hover:text-brand"
          >
            <CartIcon />
            {count > 0 && (
              <span
                className={`absolute -right-1.5 -top-1.5 grid h-5 min-w-5 place-items-center rounded-full bg-brand px-1 text-[11px] font-semibold text-white ${
                  bump ? 'animate-pop' : ''
                }`}
              >
                {count}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
