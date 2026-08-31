import 'server-only';

import { demoCategories, demoProducts } from './demo-data';
import { createPublicClient, supabaseConfigured } from './supabase/public';
import type { Category, Product, ProductWithCategory } from './types';

/**
 * Catalog reads. When Supabase is not configured (or a query fails) we fall
 * back to the bundled demo catalog so the storefront is never empty.
 */

/** Postgres `numeric` arrives as a string over PostgREST; the UI wants numbers. */
function normalise(row: Product): Product {
  return {
    ...row,
    price: Number(row.price),
    stock: Number(row.stock),
    images: row.images ?? [],
  };
}

function withCategory(products: Product[], categories: Category[]): ProductWithCategory[] {
  const byId = new Map(categories.map((c) => [c.id, c]));
  return products.map((p) => ({
    ...normalise(p),
    category: p.category_id ? byId.get(p.category_id) ?? null : null,
  }));
}

export async function getCategories(): Promise<Category[]> {
  if (!supabaseConfigured) return demoCategories;

  const { data, error } = await createPublicClient().from('categories').select('*').order('name');
  if (error || !data?.length) return demoCategories;
  return data as Category[];
}

export async function getProducts(): Promise<ProductWithCategory[]> {
  const categories = await getCategories();

  if (!supabaseConfigured) return withCategory(demoProducts, categories);

  const { data, error } = await createPublicClient()
    .from('products')
    .select('*')
    .order('is_featured', { ascending: false })
    .order('created_at', { ascending: false });

  if (error || !data?.length) return withCategory(demoProducts, categories);
  return withCategory(data as Product[], categories);
}

export async function getProductBySlug(slug: string): Promise<ProductWithCategory | null> {
  const products = await getProducts();
  return products.find((p) => p.slug === slug) ?? null;
}

export async function getFeaturedProducts(): Promise<ProductWithCategory[]> {
  const products = await getProducts();
  const featured = products.filter((p) => p.is_featured);
  return featured.length ? featured : products.slice(0, 3);
}
