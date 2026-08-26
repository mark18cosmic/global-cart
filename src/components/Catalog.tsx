'use client';

import { useMemo, useState } from 'react';

import { ProductCard } from '@/components/ProductCard';
import { whatsappLink } from '@/lib/config';
import type { Category, ProductWithCategory } from '@/lib/types';

type Props = {
  products: ProductWithCategory[];
  categories: Category[];
};

/**
 * The single shopping page: category chips filter this one grid in place
 * rather than navigating to separate category pages.
 */
export function Catalog({ products, categories }: Props) {
  const [active, setActive] = useState<string>('all');
  const [query, setQuery] = useState('');

  const counts = useMemo(() => {
    const map = new Map<string, number>();
    for (const p of products) {
      if (!p.category_id) continue;
      map.set(p.category_id, (map.get(p.category_id) ?? 0) + 1);
    }
    return map;
  }, [products]);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((p) => {
      const matchesCategory = active === 'all' || p.category_id === active;
      const matchesQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        (p.description ?? '').toLowerCase().includes(q) ||
        (p.category?.name.toLowerCase().includes(q) ?? false);
      return matchesCategory && matchesQuery;
    });
  }, [products, active, query]);

  return (
    <section id="catalog" className="container-shop scroll-mt-32 py-10">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="font-display text-lg font-semibold tracking-tight sm:text-xl">
            Everything in one page
          </h2>
          <p className="mt-1 text-sm text-muted">
            {products.length} products · tap a category to filter
          </p>
        </div>

        <label className="relative w-full sm:w-64">
          <span className="sr-only">Search products</span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products…"
            className="field pl-10"
          />
          <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" aria-hidden>
            🔍
          </span>
        </label>
      </div>

      {/* Category chips */}
      <div className="no-scrollbar -mx-4 mt-5 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:px-0">
        <Chip active={active === 'all'} onClick={() => setActive('all')} count={products.length}>
          🛍️ All
        </Chip>
        {categories.map((c) => (
          <Chip
            key={c.id}
            active={active === c.id}
            onClick={() => setActive(c.id)}
            count={counts.get(c.id) ?? 0}
          >
            {c.icon} {c.name}
          </Chip>
        ))}
      </div>

      {visible.length === 0 ? (
        <div className="card mt-8 p-8 text-center">
          <p className="font-display text-base font-semibold">Nothing matches that search</p>
          <p className="mt-1 text-sm text-muted">
            We stock far more than what&apos;s listed — ask us and we&apos;ll source it.
          </p>
          <a
            href={whatsappLink(`Hi Global Cart! Do you have "${query || 'this item'}"?`)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp mt-4"
          >
            Ask on WhatsApp
          </a>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {visible.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </section>
  );
}

function Chip({
  active,
  onClick,
  count,
  children,
}: {
  active: boolean;
  onClick: () => void;
  count: number;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`inline-flex h-10 shrink-0 items-center gap-1.5 rounded-lg border px-3.5 text-sm font-medium transition ${
        active
          ? 'border-brand bg-brand text-white'
          : 'border-line bg-white text-ink hover:border-ink/25'
      }`}
    >
      {children}
      <span className={`text-[11px] tabular-nums ${active ? 'text-white/70' : 'text-muted'}`}>
        {count}
      </span>
    </button>
  );
}
