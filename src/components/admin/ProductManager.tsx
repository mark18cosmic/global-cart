'use client';

import Image from 'next/image';
import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';

import {
  CheckIcon,
  ImageIcon,
  PencilIcon,
  PlusIcon,
  RefreshIcon,
  SearchIcon,
  StarIcon,
  TrashIcon,
} from '@/components/icons';
import { formatMVRShort } from '@/lib/format';
import { createClient } from '@/lib/supabase/client';
import type { Category, Product } from '@/lib/types';

/** Storage bucket holding product photos. Must stay in sync with schema.sql. */
const BUCKET = 'Images';

const empty = {
  id: '',
  name: '',
  slug: '',
  description: '',
  price: '',
  category_id: '',
  images: [] as string[],
  stock: '0',
  is_featured: false,
};

type Draft = typeof empty;

const slugify = (value: string) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

const toDraft = (product: Product): Draft => ({
  id: product.id,
  name: product.name,
  slug: product.slug,
  description: product.description ?? '',
  price: String(product.price),
  category_id: product.category_id ?? '',
  images: product.images ?? [],
  stock: String(product.stock),
  is_featured: product.is_featured,
});

export function ProductManager({
  initialProducts,
  categories,
}: {
  initialProducts: Product[];
  categories: Category[];
}) {
  const supabase = createClient();
  const router = useRouter();
  const [products, setProducts] = useState(initialProducts);
  const [draft, setDraft] = useState<Draft>(empty);
  const [status, setStatus] = useState<{ kind: 'error' | 'ok'; text: string } | null>(null);
  const [busy, setBusy] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [query, setQuery] = useState('');

  useEffect(() => setProducts(initialProducts), [initialProducts]);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return products;
    return products.filter(
      (p) => p.name.toLowerCase().includes(q) || p.slug.toLowerCase().includes(q),
    );
  }, [products, query]);

  async function refresh() {
    const { data } = await supabase
      .from('products')
      .select('*')
      .order('created_at', { ascending: false });
    if (data) setProducts(data as Product[]);
    router.refresh();
  }

  async function uploadImage(file: File) {
    setUploading(true);
    setStatus(null);

    const extension = file.name.match(/\.[^.]+$/)?.[0] ?? '';
    const base = slugify(file.name.replace(/\.[^.]+$/, '')) || 'photo';
    const path = `${Date.now()}-${base}${extension}`;

    const { error } = await supabase.storage.from(BUCKET).upload(path, file, { upsert: false });
    setUploading(false);

    if (error) {
      setStatus({ kind: 'error', text: `Upload failed: ${error.message}` });
      return;
    }

    const { data } = supabase.storage.from(BUCKET).getPublicUrl(path);
    setDraft((d) => ({ ...d, images: [...d.images, data.publicUrl] }));
  }

  async function save(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus(null);
    setBusy(true);

    const payload = {
      name: draft.name.trim(),
      slug: (draft.slug.trim() || slugify(draft.name)).trim(),
      description: draft.description.trim() || null,
      price: Number(draft.price),
      category_id: draft.category_id || null,
      images: draft.images,
      stock: Number(draft.stock),
      is_featured: draft.is_featured,
    };

    const { error } = draft.id
      ? await supabase.from('products').update(payload).eq('id', draft.id)
      : await supabase.from('products').insert(payload);

    setBusy(false);

    if (error) {
      setStatus({ kind: 'error', text: error.message });
      return;
    }

    setStatus({ kind: 'ok', text: draft.id ? 'Product updated.' : 'Product added.' });
    setDraft(empty);
    refresh();
  }

  async function remove(product: Product) {
    if (!window.confirm(`Delete "${product.name}"? Past orders keep their line items.`)) return;
    const { error } = await supabase.from('products').delete().eq('id', product.id);
    if (error) setStatus({ kind: 'error', text: error.message });
    else {
      if (draft.id === product.id) setDraft(empty);
      refresh();
    }
  }

  /** Inline toggles — the two fields a shopkeeper changes without opening the form. */
  async function patch(product: Product, changes: Partial<Product>) {
    const previous = products;
    setProducts((list) =>
      list.map((p) => (p.id === product.id ? ({ ...p, ...changes } as Product) : p)),
    );

    const { error } = await supabase.from('products').update(changes).eq('id', product.id);
    if (error) {
      setProducts(previous);
      setStatus({ kind: 'error', text: error.message });
      return;
    }
    router.refresh();
  }

  const editing = Boolean(draft.id);

  return (
    <div className="grid gap-6 lg:grid-cols-[380px_1fr]">
      {/* ------------------------------------------------------------- form */}
      <form onSubmit={save} className="card h-fit space-y-4 p-4 sm:p-5 lg:sticky lg:top-4">
        <div className="flex items-center gap-2.5">
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-brand/[0.07] text-brand">
            {editing ? <PencilIcon className="h-4 w-4" /> : <PlusIcon className="h-4 w-4" />}
          </span>
          <h2 className="font-display text-base font-semibold">
            {editing ? 'Edit product' : 'Add product'}
          </h2>
        </div>

        <label className="block">
          <span className="label">Name</span>
          <input
            required
            value={draft.name}
            onChange={(e) => setDraft({ ...draft, name: e.target.value })}
            placeholder="Digital Air Fryer 6L"
            className="field mt-1.5"
          />
        </label>

        <label className="block">
          <span className="label">Link slug (optional)</span>
          <input
            value={draft.slug}
            placeholder={slugify(draft.name) || 'auto-generated'}
            onChange={(e) => setDraft({ ...draft, slug: e.target.value })}
            className="field mt-1.5"
          />
        </label>

        <div className="grid grid-cols-2 gap-3">
          <label className="block">
            <span className="label">Price (MVR)</span>
            <input
              required
              type="number"
              min="0"
              step="0.01"
              value={draft.price}
              onChange={(e) => setDraft({ ...draft, price: e.target.value })}
              className="field mt-1.5"
            />
          </label>

          <label className="block">
            <span className="label">Stock</span>
            <input
              required
              type="number"
              min="0"
              value={draft.stock}
              onChange={(e) => setDraft({ ...draft, stock: e.target.value })}
              className="field mt-1.5"
            />
          </label>
        </div>

        <label className="block">
          <span className="label">Category</span>
          <select
            value={draft.category_id}
            onChange={(e) => setDraft({ ...draft, category_id: e.target.value })}
            className="field mt-1.5 cursor-pointer"
          >
            <option value="">Uncategorised</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="label">Description</span>
          <textarea
            rows={4}
            value={draft.description}
            onChange={(e) => setDraft({ ...draft, description: e.target.value })}
            placeholder="What it is, what's in the box, any warranty."
            className="field mt-1.5 resize-none"
          />
        </label>

        {/* ---------------------------------------------------------- images */}
        <div>
          <span className="label">Photos</span>

          <label
            className={`mt-1.5 flex cursor-pointer flex-col items-center gap-1.5 rounded-lg border border-dashed border-line bg-sand px-4 py-5 text-center transition-colors duration-200 hover:border-brand/40 hover:bg-brand/[0.03] ${
              uploading ? 'pointer-events-none opacity-60' : ''
            }`}
          >
            {uploading ? (
              <RefreshIcon className="h-5 w-5 animate-spin text-brand" />
            ) : (
              <ImageIcon className="h-5 w-5 text-muted" />
            )}
            <span className="text-xs font-medium">
              {uploading ? 'Uploading…' : 'Click to upload a photo'}
            </span>
            <span className="text-[11px] text-muted">JPG or PNG · first photo is the cover</span>
            <input
              type="file"
              accept="image/*"
              disabled={uploading}
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) uploadImage(file);
                e.target.value = '';
              }}
              className="sr-only"
            />
          </label>

          {draft.images.length > 0 && (
            <ul className="mt-2.5 flex flex-wrap gap-2">
              {draft.images.map((src, i) => (
                <li
                  key={src}
                  className="group relative h-16 w-16 overflow-hidden rounded-lg border border-line"
                >
                  {/* Storage URLs vary by project, so a plain img keeps this simple. */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={src} alt="" className="h-full w-full object-cover" />

                  {i === 0 && (
                    <span className="absolute inset-x-0 bottom-0 bg-ink/70 py-0.5 text-center text-[9px] font-semibold uppercase text-white">
                      Cover
                    </span>
                  )}

                  <button
                    type="button"
                    aria-label="Remove photo"
                    onClick={() =>
                      setDraft({ ...draft, images: draft.images.filter((img) => img !== src) })
                    }
                    className="absolute right-0 top-0 grid h-5 w-5 place-items-center bg-ink/70 text-[11px] leading-none text-white transition hover:bg-danger"
                  >
                    ×
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <label className="flex cursor-pointer items-start gap-2.5 rounded-lg border border-line p-3 text-sm transition hover:border-brand/30">
          <input
            type="checkbox"
            checked={draft.is_featured}
            onChange={(e) => setDraft({ ...draft, is_featured: e.target.checked })}
            className="mt-0.5 h-4 w-4 accent-brand"
          />
          <span>
            <span className="font-medium">Feature on the homepage</span>
            <span className="mt-0.5 block text-xs text-muted">
              Featured products rotate through the hero banner.
            </span>
          </span>
        </label>

        {status && (
          <p
            role="alert"
            className={`flex items-center gap-2 rounded-lg p-3 text-sm ${
              status.kind === 'error' ? 'bg-danger/10 text-danger' : 'bg-whatsapp/10 text-whatsapp-ink'
            }`}
          >
            {status.kind === 'ok' && <CheckIcon className="h-4 w-4 shrink-0" />}
            {status.text}
          </p>
        )}

        <div className="flex gap-2">
          <button type="submit" disabled={busy} className="btn-brand flex-1 py-3">
            {busy && <RefreshIcon className="h-4 w-4 animate-spin" />}
            {busy ? 'Saving…' : editing ? 'Save changes' : 'Add product'}
          </button>
          {editing && (
            <button type="button" onClick={() => setDraft(empty)} className="btn-outline py-3">
              Cancel
            </button>
          )}
        </div>
      </form>

      {/* ------------------------------------------------------------- list */}
      <div>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-display text-base font-semibold">
            Catalog <span className="text-sm font-normal text-muted">({products.length})</span>
          </h2>

          <label className="relative w-full sm:w-56">
            <span className="sr-only">Search products</span>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Find a product…"
              className="field pl-10"
            />
            <SearchIcon className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
          </label>
        </div>

        {visible.length === 0 ? (
          <div className="card mt-3 flex flex-col items-center px-6 py-12 text-center">
            <span className="grid h-12 w-12 place-items-center rounded-full bg-sand text-muted">
              <ImageIcon className="h-5 w-5" />
            </span>
            <p className="mt-3 font-display text-base font-semibold">
              {products.length === 0 ? 'No products yet' : 'Nothing matches that search'}
            </p>
            <p className="mt-1 text-sm text-muted">
              {products.length === 0
                ? 'Add your first product with the form on the left.'
                : 'Try a different name.'}
            </p>
          </div>
        ) : (
          <ul className="mt-3 space-y-2">
            {visible.map((product, i) => {
              const stock = Number(product.stock);
              const active = draft.id === product.id;

              return (
                <li
                  key={product.id}
                  className={`card flex animate-rise-in flex-wrap items-center gap-3 p-3 transition-colors duration-200 ${
                    active ? 'border-brand/50 bg-brand/[0.03]' : ''
                  }`}
                  style={{ animationDelay: `${Math.min(i, 10) * 35}ms` }}
                >
                  <span className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg bg-sand">
                    {product.images?.[0]?.startsWith('/') ? (
                      <Image
                        src={product.images[0]}
                        alt=""
                        fill
                        sizes="48px"
                        className="object-cover"
                      />
                    ) : product.images?.[0] ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={product.images[0]} alt="" className="h-full w-full object-cover" />
                    ) : (
                      <span className="grid h-full w-full place-items-center text-muted">
                        <ImageIcon className="h-4 w-4" />
                      </span>
                    )}
                  </span>

                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">{product.name}</p>
                    <p className="text-xs text-muted">
                      {formatMVRShort(Number(product.price))}
                      {' · '}
                      <span
                        className={
                          stock === 0 ? 'font-medium text-danger' : stock <= 5 ? 'text-ink' : ''
                        }
                      >
                        {stock === 0 ? 'sold out' : `${stock} in stock`}
                      </span>
                    </p>
                  </div>

                  <div className="ml-auto flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => patch(product, { is_featured: !product.is_featured })}
                      aria-pressed={product.is_featured}
                      title={product.is_featured ? 'Remove from hero banner' : 'Feature on homepage'}
                      className={`grid h-9 w-9 place-items-center rounded-lg transition ${
                        product.is_featured
                          ? 'bg-accent/15 text-accent'
                          : 'text-muted hover:bg-sand hover:text-ink'
                      }`}
                    >
                      <StarIcon className="h-4 w-4" />
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setDraft(toDraft(product));
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      aria-label={`Edit ${product.name}`}
                      className="grid h-9 w-9 place-items-center rounded-lg text-muted transition hover:bg-sand hover:text-brand"
                    >
                      <PencilIcon className="h-4 w-4" />
                    </button>

                    <button
                      type="button"
                      onClick={() => remove(product)}
                      aria-label={`Delete ${product.name}`}
                      className="grid h-9 w-9 place-items-center rounded-lg text-muted transition hover:bg-danger/10 hover:text-danger"
                    >
                      <TrashIcon className="h-4 w-4" />
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}
