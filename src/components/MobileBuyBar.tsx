'use client';

import { useRouter } from 'next/navigation';

import { WhatsAppIcon } from '@/components/icons';
import { whatsappLink } from '@/lib/config';
import { formatMVRShort } from '@/lib/format';
import type { ProductWithCategory } from '@/lib/types';
import { useCart } from '@/store/cart';

/** Thumb-reachable buy bar pinned to the bottom on phones. */
export function MobileBuyBar({ product }: { product: ProductWithCategory }) {
  const add = useCart((s) => s.add);
  const router = useRouter();
  const soldOut = product.stock <= 0;

  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-white/95 px-4 py-3 backdrop-blur md:hidden">
      <div className="flex items-center gap-3">
        <div className="min-w-0">
          <p className="price text-lg leading-none">{formatMVRShort(product.price)}</p>
          <p className="mt-1 truncate text-[11px] text-muted">Free delivery · COD</p>
        </div>

        <a
          href={whatsappLink(`Hi Global Cart! Is the ${product.name} available?`)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Ask on WhatsApp"
          className="grid h-11 w-11 shrink-0 place-items-center rounded-lg border border-line text-whatsapp-ink"
        >
          <WhatsAppIcon />
        </a>

        <button
          type="button"
          disabled={soldOut}
          onClick={() => {
            add({
              productId: product.id,
              name: product.name,
              slug: product.slug,
              price: product.price,
              image: product.images[0] ?? null,
            });
            router.push('/checkout');
          }}
          className="btn-brand h-11 flex-1"
        >
          {soldOut ? 'Sold out' : 'Order now'}
        </button>
      </div>
    </div>
  );
}
