'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';

import { WhatsAppIcon } from '@/components/icons';
import { whatsappLink } from '@/lib/config';
import { formatMVRShort } from '@/lib/format';
import type { ProductWithCategory } from '@/lib/types';
import { useCart } from '@/store/cart';

/** Rotating featured product. Image first on mobile, side by side from md up. */
export function Hero({ products }: { products: ProductWithCategory[] }) {
  const [index, setIndex] = useState(0);
  const add = useCart((s) => s.add);

  useEffect(() => {
    if (products.length < 2) return;
    const timer = setInterval(() => setIndex((i) => (i + 1) % products.length), 7000);
    return () => clearInterval(timer);
  }, [products.length]);

  if (!products.length) return null;
  const product = products[index] ?? products[0];

  return (
    <section className="container-shop pt-4 sm:pt-6">
      <div className="card overflow-hidden">
        <div className="grid md:grid-cols-2">
          <div className="relative aspect-[4/3] bg-sand md:aspect-auto md:min-h-[340px]">
            {product.images[0] && (
              <Image
                key={product.images[0]}
                src={product.images[0]}
                alt={product.name}
                fill
                priority
                sizes="(min-width: 768px) 50vw, 100vw"
                className="animate-fade-in object-cover"
              />
            )}
          </div>

          <div key={product.id} className="animate-fade-in flex flex-col justify-center p-5 sm:p-7">
            <p className="label">Featured this week</p>

            <h1 className="mt-2 font-display text-xl font-semibold leading-snug tracking-tight sm:text-2xl">
              {product.name}
            </h1>

            <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">
              {product.description}
            </p>

            <p className="price mt-4 text-3xl">{formatMVRShort(product.price)}</p>

            <p className="mt-1.5 text-xs text-muted">
              Free delivery to your apartment · pay after delivery
            </p>

            <div className="mt-5 flex flex-col gap-2 sm:flex-row">
              <button
                type="button"
                onClick={() =>
                  add({
                    productId: product.id,
                    name: product.name,
                    slug: product.slug,
                    price: product.price,
                    image: product.images[0] ?? null,
                  })
                }
                className="btn-brand py-3 sm:flex-1"
              >
                Add to cart
              </button>

              <a
                href={whatsappLink(
                  `Hi Global Cart! I want to order the ${product.name} (${formatMVRShort(
                    product.price,
                  )}).`,
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp py-3 sm:flex-1"
              >
                <WhatsAppIcon className="h-4 w-4 text-whatsapp-ink" />
                WhatsApp
              </a>
            </div>

            <Link
              href={`/product/${product.slug}`}
              className="mt-3 text-sm font-medium text-brand underline-offset-4 hover:underline"
            >
              View details
            </Link>
          </div>
        </div>

        {products.length > 1 && (
          <div className="flex justify-center gap-1.5 border-t border-line py-3">
            {products.map((p, i) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Show ${p.name}`}
                aria-current={i === index}
                className={`h-1.5 rounded-full transition-all ${
                  i === index ? 'w-5 bg-brand' : 'w-1.5 bg-line hover:bg-muted/50'
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
