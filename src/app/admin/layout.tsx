import type { Metadata } from 'next';
import Link from 'next/link';

import { SignOutButton } from '@/components/admin/SignOutButton';
import { LogoMark } from '@/components/Logo';
import { supabaseConfigured } from '@/lib/supabase/server';

export const metadata: Metadata = {
  title: 'Admin',
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-[70vh] bg-sand">
      <div className="border-b border-line bg-white">
        <div className="container-shop flex h-14 items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <LogoMark className="h-8 w-8 text-sm" />
            <span className="font-display text-sm font-semibold">Shop admin</span>
          </div>

          <nav className="flex items-center gap-4 text-sm">
            <Link href="/admin" className="font-medium hover:text-brand">
              Orders
            </Link>
            <Link href="/admin/products" className="font-medium hover:text-brand">
              Products
            </Link>
            <Link href="/" className="text-muted hover:text-brand">
              Storefront
            </Link>
            {supabaseConfigured && <SignOutButton />}
          </nav>
        </div>
      </div>

      {children}
    </div>
  );
}
