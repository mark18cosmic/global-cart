import { CategoryManager } from '@/components/admin/CategoryManager';
import { SetupNotice } from '@/components/admin/SetupNotice';
import { createClient, supabaseConfigured } from '@/lib/supabase/server';
import type { Category } from '@/lib/types';

export const dynamic = 'force-dynamic';

export default async function AdminCategoriesPage() {
  if (!supabaseConfigured) {
    return (
      <div className="container-shop py-8">
        <SetupNotice />
      </div>
    );
  }

  const supabase = createClient();
  const [{ data: categories }, { data: products }] = await Promise.all([
    supabase.from('categories').select('*').order('name'),
    supabase.from('products').select('category_id'),
  ]);

  const productCounts: Record<string, number> = {};
  for (const row of products ?? []) {
    const id = (row as { category_id: string | null }).category_id;
    if (id) productCounts[id] = (productCounts[id] ?? 0) + 1;
  }

  return (
    <div className="container-shop py-8">
      <header className="mb-5">
        <h1 className="font-display text-xl font-bold tracking-tight">Categories</h1>
        <p className="mt-1 text-sm text-muted">
          These are the filter chips customers tap on the storefront.
        </p>
      </header>

      <CategoryManager
        initialCategories={(categories ?? []) as Category[]}
        productCounts={productCounts}
      />
    </div>
  );
}
