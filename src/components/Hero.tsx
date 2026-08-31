'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';

import {
  ArrowRightIcon,
  SparkleIcon,
  StarIcon,
  TruckIcon,
  WhatsAppIcon,
} from '@/components/icons';
import { whatsappLink } from '@/lib/config';
import { formatMVRShort } from '@/lib/format';
import type { ProductWithCategory } from '@/lib/types';
import { useCart } from '@/store/cart';

const ROTATE_MS = 6500;
const TICK_MS = 50;

/**
 * Landing hero: a standing pitch on the left, the rotating featured product on
 * the right. The rotation is driven off a visible progress ring so the carousel
 * reads as deliberate rather than as the page twitching on its own.
 */
export function Hero({ products }: { products: ProductWithCategory[] }) {
  const [index, setIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [paused, setPaused] = useState(false);
  const add = useCart((s) => s.add);

  useEffect(() => {
    if (products.length < 2 || paused) return;
    setProgress(0);

    const timer = setInterval(() => {
      setProgress((p) => {
        const next = p + (TICK_MS / ROTATE_MS) * 100;
        if (next >= 100) {
          setIndex((i) => (i + 1) % products.length);
          return 0;
        }
        return next;
      });
    }, TICK_MS);

    return () => clearInterval(timer);
  }, [products.length, index, paused]);

  if (!products.length) return null;
  const product = products[index] ?? products[0];

  return (
    <section className="relative overflow-hidden border-b border-line bg-brand-soft">
      {/* Outlined rings, drifting slowly. Decorative only, and they hold still
          under prefers-reduced-motion. */}
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <span className="absolute -left-24 -top-28 h-72 w-72 animate-drift rounded-full border border-brand/10" />
        <span
          className="absolute -right-20 top-6 h-80 w-80 animate-drift rounded-full border border-brand/10"
          style={{ animationDelay: '-6s' }}
        />
        <span
          className="absolute -bottom-24 left-1/3 h-64 w-64 animate-drift rounded-full border border-brand/10"
          style={{ animationDelay: '-12s' }}
        />
      </div>

      <div className="container-shop relative grid items-center gap-10 py-12 sm:py-16 md:grid-cols-2 lg:gap-14 lg:py-20">
        {/* ------------------------------------------------------------ pitch */}
        <div className="animate-rise-in">
          <p className="eyebrow bg-white/70 backdrop-blur">
            <SparkleIcon className="h-3.5 w-3.5 text-brand" />
            Delivering across Male&apos; today
          </p>

          <h1 className="mt-4 font-display text-3xl font-bold leading-[1.1] tracking-tight sm:text-4xl lg:text-5xl">
            Everything you need,
            <span className="relative ml-2 inline-block text-brand">
              one page
              <svg
                aria-hidden
                viewBox="0 0 200 12"
                className="absolute -bottom-1 left-0 h-2.5 w-full text-accent/70"
                preserveAspectRatio="none"
              >
                <path
                  d="M2 8C40 3 80 2 120 4s60 5 78 3"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h1>

          <p className="mt-5 max-w-md text-[15px] leading-relaxed text-muted">
            Gadgets, fitness gear, home essentials and gifts — delivered free to your apartment in
            Male&apos; and Hulhumale&apos;. Pay cash when it arrives, or by transfer.
          </p>

          <div className="mt-7 flex flex-col gap-2.5 sm:flex-row">
            <Link href="/#catalog" className="group btn-brand px-6 py-3.5 text-[15px]">
              Shop the catalog
              <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
            <a
              href={whatsappLink('Hi Global Cart! I would like to order something.')}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp px-6 py-3.5 text-[15px] backdrop-blur"
            >
              <WhatsAppIcon className="h-4 w-4 text-whatsapp-ink" />
              Order on WhatsApp
            </a>
          </div>

          <dl className="mt-9 flex flex-wrap gap-x-8 gap-y-4">
            {[
              { value: '986+', label: 'Happy customers' },
              { value: 'Free', label: "Delivery in Male'" },
              { value: 'Same day', label: 'On stocked items' },
            ].map((stat, i) => (
              <div
                key={stat.label}
                className="animate-rise-in"
                style={{ animationDelay: `${180 + i * 90}ms` }}
              >
                <dt className="price text-xl text-ink">{stat.value}</dt>
                <dd className="mt-0.5 text-xs text-muted">{stat.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* -------------------------------------------------- featured product */}
        <div
          className="relative animate-scale-in"
          style={{ animationDelay: '120ms' }}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="card overflow-hidden shadow-glow">
            <Link
              href={`/product/${product.slug}`}
              className="relative block aspect-[4/3] overflow-hidden bg-sand"
            >
              {product.images[0] && (
                <Image
                  key={product.images[0]}
                  src={product.images[0]}
                  alt={product.name}
                  fill
                  priority
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="animate-fade-in object-cover transition-transform duration-500 ease-shop hover:scale-[1.04]"
                />
              )}

              <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-brand backdrop-blur">
                <StarIcon className="h-3 w-3" />
                Featured
              </span>
            </Link>

            <div key={product.id} className="animate-fade-in p-5 sm:p-6">
              {product.category && <p className="label">{product.category.name}</p>}

              <h2 className="mt-1 font-display text-lg font-semibold leading-snug tracking-tight">
                <Link href={`/product/${product.slug}`} className="hover:text-brand">
                  {product.name}
                </Link>
              </h2>

              <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-muted">
                {product.description}
              </p>

              <div className="mt-4 flex items-end justify-between gap-3">
                <p className="price text-3xl">{formatMVRShort(product.price)}</p>
                <p className="inline-flex items-center gap-1.5 pb-1 text-xs text-muted">
                  <TruckIcon className="h-4 w-4 text-brand" />
                  Free delivery
                </p>
              </div>

              <div className="mt-4 flex flex-col gap-2 sm:flex-row">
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

                <Link
                  href={`/product/${product.slug}`}
                  className="group/link btn-outline py-3 sm:flex-1"
                >
                  View details
                  <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover/link:translate-x-0.5" />
                </Link>
              </div>
            </div>

            {products.length > 1 && (
              <div className="flex items-center justify-center gap-1.5 border-t border-line py-3">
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
                    className={`h-1.5 cursor-pointer overflow-hidden rounded-full bg-line transition-all duration-500 ease-shop ${
                      i === index ? 'w-9' : 'w-1.5 hover:bg-muted/40'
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

          {/* Floating proof chip — nudges gently so the card feels alive. */}
          <div className="pointer-events-none absolute -bottom-4 -left-3 hidden animate-float items-center gap-2.5 rounded-xl border border-line bg-white/95 px-3.5 py-2.5 shadow-lift backdrop-blur sm:flex">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-whatsapp/10 text-whatsapp-ink">
              <TruckIcon className="h-4 w-4" />
            </span>
            <span>
              <span className="block text-[13px] font-semibold leading-tight">Delivered free</span>
              <span className="block text-[11px] text-muted">To your apartment door</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
