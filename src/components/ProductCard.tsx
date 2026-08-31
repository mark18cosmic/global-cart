'use client';

import Image from 'next/image';
import Link from 'next/link';

import { CheckIcon, WhatsAppIcon } from '@/components/icons';
import { whatsappLink } from '@/lib/config';
import { formatMVRShort } from '@/lib/format';
import type { ProductWithCategory } from '@/lib/types';
import { useCart } from '@/store/cart';
import { useState } from 'react';

export function ProductCard({ product }: { product: ProductWithCategory }) {
  const add = useCart((s) => s.add);
  const [added, setAdded] = useState(false);
  const soldOut = product.stock <= 0;
  const lowStock = !soldOut && product.stock <= 5;

  const enquiry = `Hi Global Cart! Is the ${product.name} (${formatMVRShort(
    product.price,
  )}) available?`;

  /** Flip the button to a tick for a beat, so the add is acknowledged in place. */
  function onAdd() {
    add({
      productId: product.id,
      name: product.name,
      slug: product.slug,
      price: product.price,
      image: product.images[0] ?? null,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 1400);
  }

  return (
    <article className="group card relative flex h-full flex-col overflow-hidden transition-all duration-300 ease-shop hover:-translate-y-1 hover:border-brand/25 hover:shadow-lift">
      <Link
        href={`/product/${product.slug}`}
        className="relative block aspect-square overflow-hidden bg-sand"
      >
        {product.images[0] && (
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
            className="object-cover transition-transform duration-500 ease-shop group-hover:scale-105"
          />
        )}

        {/* Warms the image on hover without washing out the product. */}
        <span
          aria-hidden
          className="absolute inset-0 bg-gradient-to-t from-brand/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />

        {soldOut ? (
          <span className="absolute left-2 top-2 rounded bg-ink/85 px-2 py-1 text-[11px] font-semibold text-white">
            Sold out
          </span>
        ) : (
          product.is_featured && (
            <span className="absolute left-2 top-2 rounded bg-white/90 px-2 py-1 text-[11px] font-semibold uppercase tracking-wide text-brand backdrop-blur">
              Featured
            </span>
          )
        )}
      </Link>

      <div className="flex flex-1 flex-col p-3">
        {product.category && <p className="label truncate">{product.category.name}</p>}

        <h3 className="mt-1 line-clamp-2 text-sm font-medium leading-snug">
          <Link
            href={`/product/${product.slug}`}
            className="transition-colors hover:text-brand after:absolute after:inset-0 after:content-['']"
          >
            {product.name}
          </Link>
        </h3>

        <p className="price mt-2 text-base">{formatMVRShort(product.price)}</p>

        <p className="mt-0.5 text-xs text-muted">
          {lowStock ? (
            <span className="font-medium text-danger">Only {product.stock} left</span>
          ) : (
            'Cash on delivery'
          )}
        </p>

        <div className="relative z-10 mt-3 flex flex-1 items-end gap-2">
          <button
            type="button"
            disabled={soldOut}
            onClick={onAdd}
            className={`btn h-11 flex-1 px-3 text-white shadow-sm hover:-translate-y-0.5 hover:shadow-float ${
              added ? 'bg-whatsapp-ink' : 'bg-brand hover:bg-brand-dark'
            }`}
          >
            {soldOut ? (
              'Sold out'
            ) : added ? (
              <>
                <CheckIcon className="h-4 w-4 animate-pop" />
                Added
              </>
            ) : (
              'Add to cart'
            )}
          </button>

          <a
            href={whatsappLink(enquiry)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Ask about ${product.name} on WhatsApp`}
            className="grid h-11 w-11 shrink-0 place-items-center rounded-lg border border-line text-whatsapp-ink transition-all duration-200 ease-shop hover:-translate-y-0.5 hover:border-whatsapp hover:bg-whatsapp/5"
          >
            <WhatsAppIcon />
          </a>
        </div>
      </div>
    </article>
  );
}
