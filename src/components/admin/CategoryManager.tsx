'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

import { CategoryIcon } from '@/components/CategoryIcon';
import { PlusIcon, RefreshIcon, TagIcon, TrashIcon } from '@/components/icons';
import { createClient } from '@/lib/supabase/client';
import type { Category } from '@/lib/types';

/** Slugs the storefront has a dedicated icon for; anything else gets the grid. */
const KNOWN_ICONS = ['fitness', 'gadgets', 'household', 'gifts'];

const slugify = (value: string) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

export function CategoryManager({
  initialCategories,
  productCounts,
}: {
  initialCategories: Category[];
  productCounts: Record<string, number>;
}) {
  const supabase = createClient();
  const router = useRouter();
  const [categories, setCategories] = useState(initialCategories);
  const [name, setName] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function refresh() {
    const { data } = await supabase.from('categories').select('*').order('name');
    if (data) setCategories(data as Category[]);
    router.refresh();
  }

  async function add(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) return;

    setBusy(true);
    setError(null);

    const slug = slugify(trimmed);
    const { error: insertError } = await supabase.from('categories').insert({
      name: trimmed,
      slug,
      // Store the slug as the icon key when we ship an icon for it.
      icon: KNOWN_ICONS.includes(slug) ? slug : null,
    });

    setBusy(false);

    if (insertError) {
      setError(insertError.message);
      return;
    }

    setName('');
    refresh();
  }

  async function remove(category: Category) {
    const count = productCounts[category.id] ?? 0;
    const warning = count
      ? `Delete "${category.name}"? ${count} product${count === 1 ? '' : 's'} will become uncategorised.`
      : `Delete "${category.name}"?`;
    if (!window.confirm(warning)) return;

    const { error: deleteError } = await supabase.from('categories').delete().eq('id', category.id);
    if (deleteError) setError(deleteError.message);
    else refresh();
  }

  async function rename(category: Category, next: string) {
    const trimmed = next.trim();
    if (!trimmed || trimmed === category.name) return;

    const { error: updateError } = await supabase
      .from('categories')
      .update({ name: trimmed, slug: slugify(trimmed) })
      .eq('id', category.id);

    if (updateError) setError(updateError.message);
    else refresh();
  }

  return (
    <div className="max-w-2xl">
      <form onSubmit={add} className="card flex flex-col gap-2 p-4 sm:flex-row sm:items-end">
        <label className="flex-1">
          <span className="label">New category</span>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Kitchen"
            className="field mt-1.5"
          />
        </label>
        <button type="submit" disabled={busy || !name.trim()} className="btn-brand py-2.5 sm:px-5">
          {busy ? <RefreshIcon className="h-4 w-4 animate-spin" /> : <PlusIcon className="h-4 w-4" />}
          Add
        </button>
      </form>

      {error && (
        <p role="alert" className="mt-3 rounded-lg bg-danger/10 p-3 text-sm text-danger">
          {error}
        </p>
      )}

      {categories.length === 0 ? (
        <div className="card mt-4 flex flex-col items-center px-6 py-10 text-center">
          <span className="grid h-11 w-11 place-items-center rounded-full bg-sand text-muted">
            <TagIcon className="h-5 w-5" />
          </span>
          <p className="mt-3 text-sm font-semibold">No categories yet</p>
          <p className="mt-1 text-xs text-muted">
            Add one above — products can also sit uncategorised.
          </p>
        </div>
      ) : (
        <ul className="mt-4 space-y-2">
          {categories.map((category, i) => (
            <li
              key={category.id}
              className="card flex animate-rise-in items-center gap-3 p-3"
              style={{ animationDelay: `${i * 50}ms` }}
            >
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-brand/[0.07] text-brand">
                <CategoryIcon slug={category.slug} className="h-4 w-4" />
              </span>

              <label className="min-w-0 flex-1">
                <span className="sr-only">Category name</span>
                <input
                  defaultValue={category.name}
                  onBlur={(e) => rename(category, e.target.value)}
                  className="w-full rounded-lg border border-transparent bg-transparent px-2 py-1 text-sm font-medium outline-none transition hover:border-line focus:border-brand focus:bg-white"
                />
                <span className="block px-2 text-xs text-muted">/{category.slug}</span>
              </label>

              <span className="shrink-0 text-xs tabular-nums text-muted">
                {productCounts[category.id] ?? 0} products
              </span>

              <button
                type="button"
                onClick={() => remove(category)}
                aria-label={`Delete ${category.name}`}
                className="grid h-9 w-9 shrink-0 place-items-center rounded-lg text-muted transition hover:bg-danger/10 hover:text-danger"
              >
                <TrashIcon className="h-4 w-4" />
              </button>
            </li>
          ))}
        </ul>
      )}

      <p className="mt-3 text-xs text-muted">
        Tip: click a name to rename it — the change saves when you click away.
      </p>
    </div>
  );
}
