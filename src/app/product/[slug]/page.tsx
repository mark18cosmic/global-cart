import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import { CategoryIcon } from '@/components/CategoryIcon';
import { ProductBuyBox } from '@/components/ProductBuyBox';
import { ProductCard } from '@/components/ProductCard';
import { ProductGallery } from '@/components/ProductGallery';
import { MobileBuyBar } from '@/components/MobileBuyBar';
import { Reveal } from '@/components/Reveal';
import { BanknoteIcon, PhoneIcon, TruckIcon } from '@/components/icons';
import { getProductBySlug, getProducts } from '@/lib/catalog';
import { SHOP_PHONE_DISPLAY, telLink } from '@/lib/config';
import { formatMVRShort } from '@/lib/format';

export const revalidate = 60;

type Props = { params: { slug: string } };

export async function generateStaticParams() {
  const products = await getProducts();
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = await getProductBySlug(params.slug);
  if (!product) return { title: 'Product not found' };

  return {
    title: product.name,
    description: product.description ?? undefined,
    openGraph: {
      title: `${product.name} — ${formatMVRShort(product.price)}`,
      description: product.description ?? undefined,
      images: product.images.length ? [{ url: product.images[0] }] : undefined,
    },
  };
}

export default async function ProductPage({ params }: Props) {
  const product = await getProductBySlug(params.slug);
  if (!product) notFound();

  const related = (await getProducts())
    .filter((p) => p.id !== product.id && p.category_id === product.category_id)
    .slice(0, 4);

  return (
    <div className="container-shop pb-24 pt-6 md:pb-6">
      <nav aria-label="Breadcrumb" className="mb-4 text-xs text-muted">
        <Link href="/" className="hover:text-brand">
          Home
        </Link>
        <span className="mx-1.5">/</span>
        <Link href="/#catalog" className="hover:text-brand">
          {product.category?.name ?? 'Catalog'}
        </Link>
        <span className="mx-1.5">/</span>
        <span className="text-ink">{product.name}</span>
      </nav>

      <div className="grid gap-8 md:grid-cols-2">
        <ProductGallery images={product.images} name={product.name} />

        <div>
          {product.category && (
            <p className="label inline-flex items-center gap-1.5">
              <CategoryIcon slug={product.category.slug} className="h-3.5 w-3.5" />
              {product.category.name}
            </p>
          )}

          <h1 className="mt-1.5 font-display text-xl font-semibold leading-snug tracking-tight sm:text-2xl">
            {product.name}
          </h1>

          <p className="mt-3 text-sm leading-relaxed text-muted">{product.description}</p>

          <div className="mt-5">
            <ProductBuyBox product={product} />
          </div>

          <ul className="card mt-6 grid gap-2.5 p-4 text-sm">
            <li className="flex items-start gap-2.5">
              <TruckIcon className="h-[18px] w-[18px] shrink-0 text-brand" />
              <span>
                <strong className="font-semibold">Free delivery</strong> to apartments in Male&apos;
                &amp; Hulhumale&apos;. Other islands quoted on call.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <BanknoteIcon className="h-[18px] w-[18px] shrink-0 text-brand" />
              <span>
                Pay <strong className="font-semibold">cash on delivery</strong> or by bank transfer —
                no online payment needed.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <PhoneIcon className="h-[18px] w-[18px] shrink-0 text-brand" />
              <span>
                Prefer to talk? Call{' '}
                <a href={telLink()} className="price text-ink hover:text-brand">
                  {SHOP_PHONE_DISPLAY}
                </a>{' '}
                and we&apos;ll take the order.
              </span>
            </li>
          </ul>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-12">
          <h2 className="font-display text-lg font-semibold tracking-tight">
            More in {product.category?.name ?? 'the shop'}
          </h2>
          <div className="mt-4 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {related.map((p, i) => (
              <Reveal key={p.id} index={i} className="h-full">
                <ProductCard product={p} />
              </Reveal>
            ))}
          </div>
        </section>
      )}

      <MobileBuyBar product={product} />
    </div>
  );
}
