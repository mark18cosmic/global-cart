import Link from 'next/link';

import { SHOP_NAME } from '@/lib/config';

/** Circular mark echoing the Facebook page avatar, kept monochrome. */
export function LogoMark({ className = '' }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={`grid shrink-0 place-items-center rounded-full bg-brand text-white ${className}`}
    >
      <span className="font-display text-[0.85em] font-semibold leading-none">GC</span>
    </span>
  );
}

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2.5" aria-label={`${SHOP_NAME} home`}>
      <LogoMark className="h-9 w-9 text-base" />
      <span className="font-display text-[17px] font-semibold tracking-tight text-ink">
        {SHOP_NAME}
      </span>
    </Link>
  );
}
