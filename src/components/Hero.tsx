'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';

import { ArrowRightIcon, StarIcon, TruckIcon, WhatsAppIcon } from '@/components/icons';
import { whatsappLink } from '@/lib/config';
import { formatMVRShort } from '@/lib/format';
import type { ProductWithCategory } from '@/lib/types';
import { useCart } from '@/store/cart';

/** Rotating featured product. Image first on mobile, side by side from md up. */
export function Hero({ products }: { products: ProductWithCategory[] }) {
  const [index, setIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const add = useCart((s) => s.add);

  // Drive the rotation off a visible progress bar so the carousel reads as
  // deliberate rather than as the page twitching on its own.
  useEffect(() => {
    if (products.length < 2) return;

    const STEP = 50;
    const DURATION = 7000;
    setProgress(0);

    const timer = setInterval(() => {
      setProgress((p) => {
        const next = p + (STEP / DURATION) * 100;
        if (next >= 100) {
          setIndex((i) => (i + 1) % products.length);
          return 0;
        }
        return next;
      });
    }, STEP);

    return () => clearInterval(timer);
  }, [products.length, index]);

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
            <p className="inline-flex items-center gap-1.5 self-start rounded-full border border-line bg-sand px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-muted">
              <StarIcon className="h-3 w-3 text-brand" />
              Featured this week
            </p>

            <h1 className="mt-2 font-display text-xl font-semibold leading-snug tracking-tight sm:text-2xl">
              {product.name}
            </h1>

            <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">
              {product.description}
            </p>

            <p className="price mt-4 text-3xl">{formatMVRShort(product.price)}</p>

            <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-muted">
              <TruckIcon className="h-4 w-4 text-brand" />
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
              className="group/link mt-3 inline-flex items-center gap-1.5 self-start text-sm font-medium text-brand"
            >
              View details
              <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover/link:translate-x-0.5" />
            </Link>
          </div>
        </div>

        {products.length > 1 && (
          <div className="flex justify-center gap-1.5 border-t border-line py-3">
            {products.map((p, i) => (
              <button
                key={p.id}
                type="button"
                onClick={() => {
                  setIndex(i);
                  setProgress(0);
                }}
                aria-label={`Show ${p.name}`}
                aria-current={i === index}
                className={`h-1.5 cursor-pointer overflow-hidden rounded-full transition-all duration-300 ${
                  i === index ? 'w-8 bg-line' : 'w-1.5 bg-line hover:bg-muted/40'
                }`}
              >
                {i === index && (
                  <span
                    className="block h-full rounded-full bg-brand"
                    style={{ width: `${progress}%` }}
                  />
                )}
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
