/** Shop-wide constants. Phone numbers live here so they are changed in one place. */

/** Local display format, e.g. on badges and the header call button. */
export const SHOP_PHONE_DISPLAY = '746 9944';

/** tel: href target. */
export const SHOP_PHONE = process.env.NEXT_PUBLIC_SHOP_PHONE ?? '7469944';

/** wa.me requires the full international number with no +, spaces or dashes. */
export const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? '9607469944';

export const SHOP_NAME = 'Global Cart';
export const SHOP_TAGLINE = 'Everything you need is here on our single shopping page';

/** Build credit shown in the footer. */
export const BUILT_BY = 'KM Solutions';

const LOCAL_SITE_URL = 'http://localhost:3000';

/**
 * Canonical site origin, used for metadataBase, OpenGraph and the sitemap.
 *
 * Never throws: a value pasted without a protocol ("my-shop.vercel.app") or an
 * outright malformed one falls back rather than breaking the build — an
 * unguarded `new URL()` here fails Next's page-data collection with a bare
 * "Failed to collect page data for /_not-found".
 */
function resolveSiteUrl(): string {
  const candidate =
    process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
    // Vercel exposes these without a protocol.
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : '') ||
    (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : '') ||
    LOCAL_SITE_URL;

  const withProtocol = /^https?:\/\//i.test(candidate) ? candidate : `https://${candidate}`;

  try {
    return new URL(withProtocol).origin;
  } catch {
    return LOCAL_SITE_URL;
  }
}

export const SITE_URL = resolveSiteUrl();

/** Bank details shown to customers who pick transfer payment. */
export const BANK_TRANSFER = {
  bank: 'Bank of Maldives',
  accountName: 'Global Cart',
  accountNumber: '7730000123456',
  currency: 'MVR',
};

export const DELIVERY_ZONES = [
  { value: 'male', label: "Male'", note: 'Free delivery to apartment' },
  { value: 'hulhumale', label: "Hulhumale'", note: 'Free delivery to apartment' },
  { value: 'villimale', label: "Villimale'", note: 'Delivery fee confirmed on call' },
  { value: 'other', label: 'Other island', note: 'We will call to arrange shipping' },
] as const;

export const PAYMENT_METHODS = [
  {
    value: 'cod',
    label: 'Cash on delivery',
    blurb: 'Pay the rider in cash when your order arrives.',
    icon: 'cash',
  },
  {
    value: 'transfer',
    label: 'Bank transfer',
    blurb: 'Transfer to our BML account and send the receipt on WhatsApp.',
    icon: 'bank',
  },
] as const;

export type PaymentMethod = (typeof PAYMENT_METHODS)[number]['value'];

export function whatsappLink(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function telLink() {
  return `tel:+960${SHOP_PHONE}`;
}
