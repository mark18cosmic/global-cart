'use client';

import { CategoryIcon } from '@/components/CategoryIcon';
import { Reveal } from '@/components/Reveal';
import { ArrowRightIcon } from '@/components/icons';
import { focusCatalog } from '@/store/catalog-filter';
import type { Category, ProductWithCategory } from '@/lib/types';

/** A tint per category so the rail has colour without the rest of the page shouting. */
const TINTS: Record<string, string> = {
  fitness: 'from-brand/15 to-brand/[0.03]',
  gadgets: 'from-brand-light/20 to-brand-light/[0.03]',
  household: 'from-accent/20 to-accent/[0.04]',
  gifts: 'from-whatsapp/20 to-whatsapp/[0.04]',
};

/**
 * "Shop by category" tiles. They set the chip in <Catalog> and scroll to it
 * rather than navigating, so the shop stays a single page.
 */
export function CategoryRail({
  categories,
  products,
}: {
  categories: Category[];
  products: ProductWithCategory[];
}) {
  if (!categories.length) return null;

  const countFor = (id: string) => products.filter((p) => p.category_id === id).length;

  return (
    <section className="container-shop pt-12">
      <Reveal>
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="section-title">Shop by category</h2>
            <p className="mt-1 text-sm text-muted">Tap a category to filter the grid below.</p>
          </div>
          <button
            type="button"
            onClick={() => focusCatalog('all')}
            className="group hidden shrink-0 items-center gap-1.5 text-sm font-medium text-brand sm:inline-flex"
          >
            See everything
            <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </button>
        </div>
      </Reveal>

      <div className="mt-5 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {categories.map((category, i) => (
          <Reveal key={category.id} index={i} className="h-full">
            <button
              type="button"
              onClick={() => focusCatalog(category.id)}
              className="group relative flex h-full w-full flex-col items-start overflow-hidden rounded-xl border border-line bg-white p-4 text-left transition-all duration-300 ease-shop hover:-translate-y-1 hover:border-brand/30 hover:shadow-lift sm:p-5"
            >
              <span
                aria-hidden
                className={`absolute inset-0 bg-gradient-to-br ${
                  TINTS[category.slug] ?? 'from-brand/10 to-transparent'
                } opacity-70 transition-opacity duration-300 group-hover:opacity-100`}
              />

              <span className="relative grid h-11 w-11 place-items-center rounded-xl bg-white text-brand shadow-card transition-transform duration-300 ease-shop group-hover:-rotate-6 group-hover:scale-110">
                <CategoryIcon slug={category.slug} className="h-5 w-5" />
              </span>

              <span className="relative mt-3 font-display text-[15px] font-semibold">
                {category.name}
              </span>
              <span className="relative mt-0.5 text-xs text-muted">
                <span className="tabular-nums">{countFor(category.id)}</span> products
              </span>

              <span className="relative mt-3 inline-flex items-center gap-1 text-xs font-semibold text-brand opacity-0 transition-all duration-300 ease-shop group-hover:opacity-100">
                Browse
                <ArrowRightIcon className="h-3.5 w-3.5" />
              </span>
            </button>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
