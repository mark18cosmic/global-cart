import type { Metadata } from 'next';
import Link from 'next/link';

import { AdminNav } from '@/components/admin/AdminNav';
import { SignOutButton } from '@/components/admin/SignOutButton';
import { LogoMark } from '@/components/Logo';
import { ArrowRightIcon } from '@/components/icons';
import { supabaseConfigured } from '@/lib/supabase/server';

export const metadata: Metadata = {
  title: 'Admin',
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-[80vh] bg-sand">
      <div className="border-b border-line bg-white">
        <div className="container-shop flex h-14 items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <LogoMark className="h-8 w-8 text-sm" />
            <span className="font-display text-sm font-semibold">Shop admin</span>
          </div>

          <div className="flex items-center gap-4 text-sm">
            <Link
              href="/"
              className="group hidden items-center gap-1.5 text-muted hover:text-brand sm:inline-flex"
            >
              View storefront
              <ArrowRightIcon className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
            {supabaseConfigured && <SignOutButton />}
          </div>
        </div>

        <div className="container-shop">
          <AdminNav />
        </div>
      </div>

      {children}
    </div>
  );
}
