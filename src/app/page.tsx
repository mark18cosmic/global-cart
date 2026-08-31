import { Catalog } from '@/components/Catalog';
import { CategoryRail } from '@/components/CategoryRail';
import { Hero } from '@/components/Hero';
import { HowItWorks } from '@/components/HowItWorks';
import { Reveal } from '@/components/Reveal';
import { Testimonials } from '@/components/Testimonials';
import { TrustStrip } from '@/components/TrustStrip';
import { ValueMarquee } from '@/components/ValueMarquee';
import { ArrowRightIcon, PhoneIcon, WhatsAppIcon } from '@/components/icons';
import { getCategories, getFeaturedProducts, getProducts } from '@/lib/catalog';
import { SHOP_PHONE_DISPLAY, telLink, whatsappLink } from '@/lib/config';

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
      <ValueMarquee />
      <TrustStrip />
      <CategoryRail categories={categories} products={products} />
      <Catalog products={products} categories={categories} />
      <HowItWorks />
      <Testimonials />

      {/* Closing call to action — the last thing on the page is a way to reach a human. */}
      <section className="container-shop py-12">
        <Reveal>
          <div className="relative overflow-hidden rounded-2xl border border-line bg-brand-wash p-7 sm:p-10">
            <span
              aria-hidden
              className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 animate-drift rounded-full bg-brand/20 blur-3xl"
            />

            <div className="relative flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
              <div className="max-w-lg">
                <h2 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
                  Can&apos;t find what you need?
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  We source gadgets, appliances and gifts to order — send us a photo or a link and
                  we&apos;ll quote it. One call is all it takes.
                </p>
              </div>

              <div className="flex w-full flex-col gap-2.5 sm:w-auto sm:flex-row">
                <a href={telLink()} className="group btn-brand px-6 py-3.5">
                  <PhoneIcon className="h-4 w-4" />
                  <span className="price text-base">{SHOP_PHONE_DISPLAY}</span>
                  <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </a>

                <a
                  href={whatsappLink('Hi Global Cart! I am looking for something specific.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp px-6 py-3.5"
                >
                  <WhatsAppIcon className="h-4 w-4 text-whatsapp-ink" />
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
