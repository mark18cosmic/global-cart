'use client';

import Image from 'next/image';
import Link from 'next/link';

import { WhatsAppIcon } from '@/components/icons';
import { whatsappLink } from '@/lib/config';
import { formatMVRShort } from '@/lib/format';
import type { ProductWithCategory } from '@/lib/types';
import { useCart } from '@/store/cart';

export function ProductCard({ product }: { product: ProductWithCategory }) {
  const add = useCart((s) => s.add);
  const soldOut = product.stock <= 0;
  const lowStock = !soldOut && product.stock <= 5;

  const enquiry = `Hi Global Cart! Is the ${product.name} (${formatMVRShort(
    product.price,
  )}) available?`;

  return (
    <article className="group card relative flex h-full flex-col overflow-hidden transition duration-200 hover:-translate-y-0.5 hover:border-ink/15 hover:shadow-lift">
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
            className="object-cover transition duration-300 group-hover:scale-[1.03]"
          />
        )}

        {soldOut && (
          <span className="absolute left-2 top-2 rounded bg-ink/85 px-2 py-1 text-[11px] font-semibold text-white">
            Sold out
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col p-3">
        {product.category && <p className="label truncate">{product.category.name}</p>}

        <h3 className="mt-1 line-clamp-2 text-sm font-medium leading-snug">
          <Link
            href={`/product/${product.slug}`}
            className="hover:text-brand after:absolute after:inset-0 after:content-['']"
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
            onClick={() =>
              add({
                productId: product.id,
                name: product.name,
                slug: product.slug,
                price: product.price,
                image: product.images[0] ?? null,
              })
            }
            className="btn-brand h-11 flex-1 px-3"
          >
            {soldOut ? 'Sold out' : 'Add to cart'}
          </button>

          <a
            href={whatsappLink(enquiry)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Ask about ${product.name} on WhatsApp`}
            className="grid h-11 w-11 shrink-0 place-items-center rounded-lg border border-line text-whatsapp-ink transition hover:border-whatsapp hover:bg-whatsapp/5"
          >
            <WhatsAppIcon />
          </a>
        </div>
      </div>
    </article>
  );
}
