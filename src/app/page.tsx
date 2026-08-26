import { Catalog } from '@/components/Catalog';
import { Hero } from '@/components/Hero';
import { TrustStrip } from '@/components/TrustStrip';
import { getCategories, getFeaturedProducts, getProducts } from '@/lib/catalog';
import { SHOP_PHONE_DISPLAY, telLink } from '@/lib/config';

export const revalidate = 60;

export default async function HomePage() {
  const [products, categories, featured] = await Promise.all([
    getProducts(),
    getCategories(),
    getFeaturedProducts(),
  ]);

  return (
    <>
      <Hero products={featured} />
      <TrustStrip />
      <Catalog products={products} categories={categories} />

      <section className="container-shop pb-4">
        <div className="card flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-base font-semibold">Can&apos;t find what you need?</h2>
            <p className="mt-1 text-sm text-muted">
              We source gadgets, appliances and gifts to order. One call is all it takes.
            </p>
          </div>
          <a href={telLink()} className="btn-brand shrink-0 py-3">
            <span className="price text-base">Call {SHOP_PHONE_DISPLAY}</span>
          </a>
        </div>
      </section>
    </>
  );
}
