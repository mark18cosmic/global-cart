'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';

import { QuantityStepper } from '@/components/QuantityStepper';
import { WhatsAppIcon } from '@/components/icons';
import { whatsappLink } from '@/lib/config';
import { formatMVRShort } from '@/lib/format';
import type { ProductWithCategory } from '@/lib/types';
import { useCart } from '@/store/cart';

export function ProductBuyBox({ product }: { product: ProductWithCategory }) {
  const [quantity, setQuantity] = useState(1);
  const add = useCart((s) => s.add);
  const router = useRouter();
  const soldOut = product.stock <= 0;

  const line = {
    productId: product.id,
    name: product.name,
    slug: product.slug,
    price: product.price,
    image: product.images[0] ?? null,
  };

  const message = `Hi Global Cart! 👋 I'd like to order:\n\n• ${product.name} × ${quantity} — ${formatMVRShort(
    product.price * quantity,
  )}`;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3">
        <span className="price text-3xl">{formatMVRShort(product.price)}</span>
        {soldOut ? (
          <span className="text-sm font-medium text-muted">Sold out</span>
        ) : product.stock <= 5 ? (
          <span className="text-sm font-medium text-danger">Only {product.stock} left</span>
        ) : (
          <span className="text-sm text-muted">In stock</span>
        )}
      </div>

      {!soldOut && (
        <div className="flex items-center gap-3">
          <span className="text-sm font-semibold text-muted">Quantity</span>
          <QuantityStepper value={quantity} onChange={setQuantity} max={Math.max(1, product.stock)} />
        </div>
      )}

      <div className="flex flex-col gap-2.5 sm:flex-row">
        <button
          type="button"
          disabled={soldOut}
          onClick={() => add(line, quantity)}
          className="btn-outline flex-1 py-3"
        >
          Add to cart
        </button>

        <button
          type="button"
          disabled={soldOut}
          onClick={() => {
            add(line, quantity);
            router.push('/checkout');
          }}
          className="btn-brand flex-1 py-3"
        >
          Order now →
        </button>
      </div>

      <a
        href={whatsappLink(message)}
        target="_blank"
        rel="noopener noreferrer"
        className="btn-whatsapp w-full py-3"
      >
        <WhatsAppIcon className="h-4 w-4 text-whatsapp-ink" />
        Order this on WhatsApp
      </a>
    </div>
  );
}
