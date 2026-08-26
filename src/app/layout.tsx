import type { Metadata, Viewport } from 'next';
import { Inter, Poppins } from 'next/font/google';

import './globals.css';
import { CartDrawer } from '@/components/CartDrawer';
import { FloatingContact } from '@/components/FloatingContact';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { SHOP_NAME, SHOP_TAGLINE, SITE_URL } from '@/lib/config';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });
const poppins = Poppins({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-poppins',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SHOP_NAME} — Gadgets, Fitness & Home Essentials in Male'`,
    template: `%s · ${SHOP_NAME}`,
  },
  description:
    "Shop gadgets, fitness equipment, gifts and household items with free delivery to your apartment in Male' and Hulhumale'. Cash on delivery or bank transfer — order on WhatsApp.",
  keywords: ['Maldives online shop', "Male' delivery", 'cash on delivery Maldives', 'Global Cart'],
  openGraph: {
    type: 'website',
    siteName: SHOP_NAME,
    title: `${SHOP_NAME} — ${SHOP_TAGLINE}`,
    description:
      "Free delivery to apartments in Male' and Hulhumale'. Pay cash on delivery or by transfer.",
    url: SITE_URL,
    locale: 'en_MV',
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: SHOP_NAME }],
  },
  twitter: { card: 'summary_large_image' },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: '#5B3E9E',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable}`}>
      <body className="flex min-h-dvh flex-col">
        <Header />
        <main className="flex-1 pb-28">{children}</main>
        <Footer />
        <CartDrawer />
        <FloatingContact />
      </body>
    </html>
  );
}
