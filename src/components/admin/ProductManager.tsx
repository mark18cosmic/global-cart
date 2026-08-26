'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';

import { formatMVRShort } from '@/lib/format';
import { createClient } from '@/lib/supabase/client';
import type { Category, Product } from '@/lib/types';

const BUCKET = 'product-images';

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

export function ProductManager({
  initialProducts,
  categories,
}: {
  initialProducts: Product[];
  categories: Category[];
}) {
  const supabase = createClient();
  const [products, setProducts] = useState(initialProducts);
  const [draft, setDraft] = useState<Draft>(empty);
  const [status, setStatus] = useState<{ kind: 'error' | 'ok'; text: string } | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => setProducts(initialProducts), [initialProducts]);

  async function refresh() {
    const { data } = await supabase
      .from('products')
      .select('*')
      .order('created_at', { ascending: false });
    if (data) setProducts(data as Product[]);
  }

  async function uploadImage(file: File) {
    setBusy(true);
    const path = `${Date.now()}-${slugify(file.name.replace(/\.[^.]+$/, ''))}${file.name.match(/\.[^.]+$/)?.[0] ?? ''}`;
    const { error } = await supabase.storage.from(BUCKET).upload(path, file, { upsert: false });
    setBusy(false);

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

  async function remove(id: string) {
    if (!window.confirm('Delete this product? Past orders keep their line items.')) return;
    const { error } = await supabase.from('products').delete().eq('id', id);
    if (error) setStatus({ kind: 'error', text: error.message });
    else refresh();
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[380px_1fr]">
      <form onSubmit={save} className="card h-fit space-y-4 p-4 sm:p-5 lg:sticky lg:top-4">
        <h2 className="font-display text-base font-semibold">
          {draft.id ? 'Edit product' : 'Add product'}
        </h2>

        <label className="block">
          <span className="label">Name</span>
          <input
            required
            value={draft.name}
            onChange={(e) => setDraft({ ...draft, name: e.target.value })}
            className="field mt-1.5"
          />
        </label>

        <label className="block">
          <span className="label">Slug (optional)</span>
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
            className="field mt-1.5"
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
            rows={3}
            value={draft.description}
            onChange={(e) => setDraft({ ...draft, description: e.target.value })}
            className="field mt-1.5 resize-none"
          />
        </label>

        <div>
          <span className="label">Images</span>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) uploadImage(file);
              e.target.value = '';
            }}
            className="mt-1.5 block w-full text-xs text-muted file:mr-3 file:rounded-lg file:border file:border-line file:bg-white file:px-3 file:py-2 file:text-xs file:font-medium"
          />

          {draft.images.length > 0 && (
            <ul className="mt-2 flex flex-wrap gap-2">
              {draft.images.map((src) => (
                <li key={src} className="relative h-14 w-14 overflow-hidden rounded-lg border border-line">
                  {/* Storage URLs vary by project, so a plain img keeps this simple. */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={src} alt="" className="h-full w-full object-cover" />
                  <button
                    type="button"
                    aria-label="Remove image"
                    onClick={() =>
                      setDraft({ ...draft, images: draft.images.filter((i) => i !== src) })
                    }
                    className="absolute right-0 top-0 grid h-5 w-5 place-items-center bg-ink/70 text-[10px] text-white"
                  >
                    ×
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={draft.is_featured}
            onChange={(e) => setDraft({ ...draft, is_featured: e.target.checked })}
            className="h-4 w-4 accent-brand"
          />
          Show in the featured banner
        </label>

        {status && (
          <p
            role="alert"
            className={`rounded-lg p-3 text-sm ${
              status.kind === 'error' ? 'bg-danger/10 text-danger' : 'bg-brand/10 text-brand'
            }`}
          >
            {status.text}
          </p>
        )}

        <div className="flex gap-2">
          <button type="submit" disabled={busy} className="btn-brand flex-1 py-3">
            {busy ? 'Saving…' : draft.id ? 'Save changes' : 'Add product'}
          </button>
          {draft.id && (
            <button type="button" onClick={() => setDraft(empty)} className="btn-outline py-3">
              Cancel
            </button>
          )}
        </div>
      </form>

      <div>
        <h2 className="font-display text-base font-semibold">
          Catalog <span className="text-sm font-normal text-muted">({products.length})</span>
        </h2>

        <ul className="mt-3 space-y-2">
          {products.map((product) => (
            <li key={product.id} className="card flex items-center gap-3 p-3">
              <span className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg bg-sand">
                {product.images?.[0]?.startsWith('/') ? (
                  <Image src={product.images[0]} alt="" fill sizes="48px" className="object-cover" />
                ) : product.images?.[0] ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={product.images[0]} alt="" className="h-full w-full object-cover" />
                ) : null}
              </span>

              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">{product.name}</p>
                <p className="text-xs text-muted">
                  {formatMVRShort(Number(product.price))} · stock {product.stock}
                  {product.is_featured && ' · featured'}
                </p>
              </div>

              <button
                type="button"
                onClick={() =>
                  setDraft({
                    id: product.id,
                    name: product.name,
                    slug: product.slug,
                    description: product.description ?? '',
                    price: String(product.price),
                    category_id: product.category_id ?? '',
                    images: product.images ?? [],
                    stock: String(product.stock),
                    is_featured: product.is_featured,
                  })
                }
                className="text-sm font-medium text-brand hover:underline"
              >
                Edit
              </button>

              <button
                type="button"
                onClick={() => remove(product.id)}
                className="text-sm font-medium text-muted hover:text-danger"
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
