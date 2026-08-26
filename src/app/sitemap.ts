import type { MetadataRoute } from 'next';

import { getProducts } from '@/lib/catalog';
import { SITE_URL } from '@/lib/config';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const products = await getProducts();

  return [
    { url: SITE_URL, lastModified: new Date(), changeFrequency: 'daily', priority: 1 },
    ...products.map((product) => ({
      url: `${SITE_URL}/product/${product.slug}`,
      lastModified: new Date(product.created_at),
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    })),
  ];
}
