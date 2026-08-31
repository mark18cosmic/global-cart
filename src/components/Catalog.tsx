'use client';

import { useMemo, useState } from 'react';

import { CategoryIcon } from '@/components/CategoryIcon';
import { Reveal } from '@/components/Reveal';
import { ProductCard } from '@/components/ProductCard';
import { CloseIcon, GridIcon, SearchIcon } from '@/components/icons';
import { whatsappLink } from '@/lib/config';
import type { Category, ProductWithCategory } from '@/lib/types';
import { useCatalogFilter } from '@/store/catalog-filter';

type Props = {
  products: ProductWithCategory[];
  categories: Category[];
};

type Sort = 'featured' | 'price-asc' | 'price-desc';

const SORTS: { value: Sort; label: string }[] = [
  { value: 'featured', label: 'Featured first' },
  { value: 'price-asc', label: 'Price: low to high' },
  { value: 'price-desc', label: 'Price: high to low' },
];

/**
 * The single shopping page: category chips filter this one grid in place
 * rather than navigating to separate category pages. The active chip lives in
 * a store so the category tiles higher up the page drive the same grid.
 */
export function Catalog({ products, categories }: Props) {
  const active = useCatalogFilter((s) => s.active);
  const setActive = useCatalogFilter((s) => s.setActive);
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState<Sort>('featured');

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
    const filtered = products.filter((p) => {
      const matchesCategory = active === 'all' || p.category_id === active;
      const matchesQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        (p.description ?? '').toLowerCase().includes(q) ||
        (p.category?.name.toLowerCase().includes(q) ?? false);
      return matchesCategory && matchesQuery;
    });

    if (sort === 'price-asc') return [...filtered].sort((a, b) => a.price - b.price);
    if (sort === 'price-desc') return [...filtered].sort((a, b) => b.price - a.price);
    return filtered;
  }, [products, active, query, sort]);

  const activeName = categories.find((c) => c.id === active)?.name;

  return (
    <section id="catalog" className="container-shop scroll-mt-32 py-12">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow bg-white">Full catalog</p>
          <h2 className="mt-3 font-display text-2xl font-bold tracking-tight sm:text-3xl">
            Everything in one page
          </h2>
          <p className="mt-1.5 text-sm text-muted">
            Showing <span className="tabular-nums font-medium text-ink">{visible.length}</span> of{' '}
            <span className="tabular-nums">{products.length}</span> products
            {activeName && ` in ${activeName}`}
          </p>
        </div>

        <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row">
          <label className="relative w-full sm:w-60">
            <span className="sr-only">Search products</span>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search products…"
              className="field pl-10"
            />
            <SearchIcon className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
          </label>

          <label className="w-full sm:w-auto">
            <span className="sr-only">Sort products</span>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as Sort)}
              className="field cursor-pointer sm:w-auto"
            >
              {SORTS.map((s) => (
                <option key={s.value} value={s.value}>
                  {s.label}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      {/* Category chips */}
      <div className="sticky top-16 z-20 -mx-4 mt-5 bg-sand/95 px-4 py-2 backdrop-blur sm:mx-0 sm:px-0">
        <div className="no-scrollbar flex gap-2 overflow-x-auto pb-0.5">
          <Chip active={active === 'all'} onClick={() => setActive('all')} count={products.length}>
            <GridIcon className="h-4 w-4" />
            All
          </Chip>
          {categories.map((c) => (
            <Chip
              key={c.id}
              active={active === c.id}
              onClick={() => setActive(c.id)}
              count={counts.get(c.id) ?? 0}
            >
              <CategoryIcon slug={c.slug} className="h-4 w-4" />
              {c.name}
            </Chip>
          ))}

          {(active !== 'all' || query) && (
            <button
              type="button"
              onClick={() => {
                setActive('all');
                setQuery('');
              }}
              className="inline-flex h-10 shrink-0 cursor-pointer items-center gap-1.5 rounded-lg px-3 text-sm font-medium text-muted transition hover:text-danger"
            >
              <CloseIcon className="h-4 w-4" />
              Clear
            </button>
          )}
        </div>
      </div>

      {visible.length === 0 ? (
        <div className="card mt-8 animate-scale-in p-8 text-center">
          <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-sand text-muted">
            <SearchIcon className="h-5 w-5" />
          </span>
          <p className="mt-3 font-display text-base font-semibold">Nothing matches that search</p>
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
        <div
          /* Keyed on the filter so cards re-run their entrance when it changes. */
          key={`${active}-${sort}`}
          className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4"
        >
          {visible.map((product, i) => (
            <Reveal key={product.id} index={i} className="h-full">
              <ProductCard product={product} />
            </Reveal>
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
      className={`inline-flex h-10 shrink-0 cursor-pointer items-center gap-2 rounded-lg border px-3.5 text-sm font-medium transition-all duration-200 ease-shop ${
        active
          ? 'border-brand bg-brand text-white shadow-float'
          : 'border-line bg-white text-ink hover:-translate-y-0.5 hover:border-brand/30 hover:shadow-card'
      }`}
    >
      {children}
      <span className={`text-[11px] tabular-nums ${active ? 'text-white/70' : 'text-muted'}`}>
        {count}
      </span>
    </button>
  );
}
