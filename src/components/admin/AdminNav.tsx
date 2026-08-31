'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { ChartIcon, GridIcon, PackageIcon, TagIcon } from '@/components/icons';

const LINKS = [
  { href: '/admin', label: 'Dashboard', Icon: ChartIcon },
  { href: '/admin/orders', label: 'Orders', Icon: PackageIcon },
  { href: '/admin/products', label: 'Products', Icon: GridIcon },
  { href: '/admin/categories', label: 'Categories', Icon: TagIcon },
];

/** Tabbed admin nav. Scrolls horizontally on a phone rather than wrapping. */
export function AdminNav() {
  const pathname = usePathname();

  return (
    <nav className="no-scrollbar -mb-px flex gap-1 overflow-x-auto">
      {LINKS.map(({ href, label, Icon }) => {
        // /admin must not light up for every nested route.
        const active = href === '/admin' ? pathname === href : pathname.startsWith(href);

        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? 'page' : undefined}
            className={`inline-flex shrink-0 items-center gap-2 border-b-2 px-3 py-3 text-sm font-medium transition-colors duration-200 ${
              active
                ? 'border-brand text-brand'
                : 'border-transparent text-muted hover:border-line hover:text-ink'
            }`}
          >
            <Icon className="h-4 w-4" />
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
