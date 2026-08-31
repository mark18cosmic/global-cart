import Link from 'next/link';

import { SetupNotice } from '@/components/admin/SetupNotice';
import {
  ArrowRightIcon,
  BanknoteIcon,
  ChartIcon,
  GridIcon,
  PackageIcon,
  ShieldCheckIcon,
} from '@/components/icons';
import { formatMVRShort, orderRef } from '@/lib/format';
import { createClient, supabaseConfigured } from '@/lib/supabase/server';
import type { Order, Product } from '@/lib/types';

export const dynamic = 'force-dynamic';

const LOW_STOCK_AT = 5;

export default async function AdminDashboardPage() {
  if (!supabaseConfigured) {
    return (
      <div className="container-shop py-8">
        <SetupNotice />
      </div>
    );
  }

  const supabase = createClient();
  const [{ data: orderRows }, { data: productRows }] = await Promise.all([
    supabase.from('orders').select('*').order('created_at', { ascending: false }).limit(200),
    supabase.from('products').select('*'),
  ]);

  const orders = (orderRows ?? []) as Order[];
  const products = (productRows ?? []) as Product[];

  const pending = orders.filter((o) => o.status === 'pending');
  const earned = orders
    .filter((o) => o.status !== 'cancelled')
    .reduce((sum, o) => sum + Number(o.total), 0);
  const lowStock = products.filter((p) => Number(p.stock) <= LOW_STOCK_AT);

  const stats = [
    {
      label: 'Orders',
      value: String(orders.length),
      note: `${pending.length} awaiting confirmation`,
      Icon: PackageIcon,
    },
    {
      label: 'Order value',
      value: formatMVRShort(earned),
      note: 'Excluding cancelled orders',
      Icon: BanknoteIcon,
    },
    {
      label: 'Products live',
      value: String(products.length),
      note: `${products.filter((p) => p.is_featured).length} featured on the homepage`,
      Icon: GridIcon,
    },
    {
      label: 'Low stock',
      value: String(lowStock.length),
      note: `At or below ${LOW_STOCK_AT} units`,
      Icon: ShieldCheckIcon,
    },
  ];

  return (
    <div className="container-shop space-y-8 py-8">
      <header>
        <h1 className="font-display text-xl font-bold tracking-tight">Dashboard</h1>
        <p className="mt-1 text-sm text-muted">
          A snapshot of the shop. Everything here is live from Supabase.
        </p>
      </header>

      {/* ------------------------------------------------------------- stats */}
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map(({ label, value, note, Icon }, i) => (
          <li
            key={label}
            className="card animate-rise-in p-4"
            style={{ animationDelay: `${i * 70}ms` }}
          >
            <div className="flex items-start justify-between gap-3">
              <p className="label">{label}</p>
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-brand/[0.07] text-brand">
                <Icon className="h-4 w-4" />
              </span>
            </div>
            <p className="price mt-2 text-2xl">{value}</p>
            <p className="mt-1 text-xs text-muted">{note}</p>
          </li>
        ))}
      </ul>

      {/* ---------------------------------------------------- action needed */}
      {pending.length > 0 && (
        <section className="rounded-xl border border-brand/25 bg-brand/[0.04] p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-base font-semibold">
                {pending.length} order{pending.length === 1 ? '' : 's'} need confirming
              </h2>
              <p className="mt-1 text-sm text-muted">
                Call the customer, then set the status to confirmed.
              </p>
            </div>
            <Link href="/admin/orders?status=pending" className="group btn-brand shrink-0">
              Open orders
              <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </section>
      )}

      <div className="grid gap-6 lg:grid-cols-2">
        {/* ---------------------------------------------------- recent orders */}
        <section>
          <div className="flex items-center justify-between gap-3">
            <h2 className="font-display text-base font-semibold">Latest orders</h2>
            <Link href="/admin/orders" className="text-sm font-medium text-brand hover:underline">
              See all
            </Link>
          </div>

          {orders.length === 0 ? (
            <EmptyCard
              Icon={PackageIcon}
              title="No orders yet"
              body="Orders placed on the storefront land here straight away."
            />
          ) : (
            <ul className="mt-3 space-y-2">
              {orders.slice(0, 6).map((order) => (
                <li key={order.id} className="card flex items-center gap-3 p-3">
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">{order.customer_name}</p>
                    <p className="text-xs text-muted">
                      {orderRef(order.id)} ·{' '}
                      {new Date(order.created_at).toLocaleDateString('en-GB', {
                        day: 'numeric',
                        month: 'short',
                      })}
                    </p>
                  </div>
                  <span className="price shrink-0 text-sm">
                    {formatMVRShort(Number(order.total))}
                  </span>
                  <span className="shrink-0 rounded px-2 py-1 text-[11px] font-semibold uppercase text-muted">
                    {order.status}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* ------------------------------------------------------- low stock */}
        <section>
          <div className="flex items-center justify-between gap-3">
            <h2 className="font-display text-base font-semibold">Running low</h2>
            <Link href="/admin/products" className="text-sm font-medium text-brand hover:underline">
              Manage stock
            </Link>
          </div>

          {lowStock.length === 0 ? (
            <EmptyCard
              Icon={ChartIcon}
              title="Stock looks healthy"
              body={`Nothing is at or below ${LOW_STOCK_AT} units.`}
            />
          ) : (
            <ul className="mt-3 space-y-2">
              {lowStock.slice(0, 6).map((product) => (
                <li key={product.id} className="card flex items-center gap-3 p-3">
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">{product.name}</p>
                    <p className="text-xs text-muted">{formatMVRShort(Number(product.price))}</p>
                  </div>
                  <span
                    className={`shrink-0 rounded px-2 py-1 text-xs font-semibold tabular-nums ${
                      Number(product.stock) === 0
                        ? 'bg-danger/10 text-danger'
                        : 'bg-accent/15 text-ink'
                    }`}
                  >
                    {Number(product.stock) === 0 ? 'Sold out' : `${product.stock} left`}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}

function EmptyCard({
  Icon,
  title,
  body,
}: {
  Icon: (props: { className?: string }) => JSX.Element;
  title: string;
  body: string;
}) {
  return (
    <div className="card mt-3 flex flex-col items-center px-6 py-8 text-center">
      <span className="grid h-11 w-11 place-items-center rounded-full bg-sand text-muted">
        <Icon className="h-5 w-5" />
      </span>
      <p className="mt-3 text-sm font-semibold">{title}</p>
      <p className="mt-1 text-xs text-muted">{body}</p>
    </div>
  );
}
