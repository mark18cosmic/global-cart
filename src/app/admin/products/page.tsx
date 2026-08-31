import { ProductManager } from '@/components/admin/ProductManager';
import { SetupNotice } from '@/components/admin/SetupNotice';
import { createClient, supabaseConfigured } from '@/lib/supabase/server';
import type { Category, Product } from '@/lib/types';

export const dynamic = 'force-dynamic';

export default async function AdminProductsPage() {
  if (!supabaseConfigured) {
    return (
      <div className="container-shop py-8">
        <SetupNotice />
      </div>
    );
  }

  const supabase = createClient();
  const [{ data: products }, { data: categories }] = await Promise.all([
    supabase.from('products').select('*').order('created_at', { ascending: false }),
    supabase.from('categories').select('*').order('name'),
  ]);

  return (
    <div className="container-shop py-8">
      <h1 className="font-display text-xl font-bold tracking-tight">Products</h1>
      <p className="mt-1 text-sm text-muted">
        Add, edit and remove catalog items. Changes show on the storefront within a minute.
      </p>

      <div className="mt-5">
        <ProductManager
          initialProducts={(products ?? []) as Product[]}
          categories={(categories ?? []) as Category[]}
        />
      </div>
    </div>
  );
}
