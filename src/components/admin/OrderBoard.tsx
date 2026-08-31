'use client';

import { useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';

import {
  CheckIcon,
  PackageIcon,
  PhoneIcon,
  RefreshIcon,
  SearchIcon,
  WhatsAppIcon,
} from '@/components/icons';
import { formatMVRShort, orderRef } from '@/lib/format';
import { createClient } from '@/lib/supabase/client';
import type { OrderStatus, OrderWithItems } from '@/lib/types';

const STATUSES: OrderStatus[] = ['pending', 'confirmed', 'delivered', 'cancelled'];

const STATUS_STYLE: Record<OrderStatus, string> = {
  pending: 'bg-accent/15 text-ink ring-accent/30',
  confirmed: 'bg-brand/10 text-brand ring-brand/20',
  delivered: 'bg-whatsapp/15 text-whatsapp-ink ring-whatsapp/25',
  cancelled: 'bg-danger/10 text-danger ring-danger/20',
};

/** The next status a shopkeeper usually wants, offered as a single button. */
const NEXT_STEP: Partial<Record<OrderStatus, OrderStatus>> = {
  pending: 'confirmed',
  confirmed: 'delivered',
};

type Filter = OrderStatus | 'all';

/**
 * Order queue. Filtering and search run in the browser over the fetched page of
 * orders so the shopkeeper never waits on a round trip; only status writes go
 * to Supabase, and those update the row optimistically.
 */
export function OrderBoard({
  initialOrders,
  initialFilter = 'all',
}: {
  initialOrders: OrderWithItems[];
  initialFilter?: Filter;
}) {
  const router = useRouter();
  const [orders, setOrders] = useState(initialOrders);
  const [filter, setFilter] = useState<Filter>(initialFilter);
  const [query, setQuery] = useState('');
  const [savingId, setSavingId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const counts = useMemo(() => {
    const map = new Map<Filter, number>([['all', orders.length]]);
    for (const status of STATUSES) {
      map.set(status, orders.filter((o) => o.status === status).length);
    }
    return map;
  }, [orders]);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return orders.filter((order) => {
      const matchesFilter = filter === 'all' || order.status === filter;
      const matchesQuery =
        !q ||
        order.customer_name.toLowerCase().includes(q) ||
        order.phone.includes(q) ||
        order.address.toLowerCase().includes(q) ||
        orderRef(order.id).toLowerCase().includes(q);
      return matchesFilter && matchesQuery;
    });
  }, [orders, filter, query]);

  async function setStatus(id: string, status: OrderStatus) {
    const previous = orders;
    setSavingId(id);
    setError(null);
    setOrders((list) => list.map((o) => (o.id === id ? { ...o, status } : o)));

    const { error: updateError } = await createClient()
      .from('orders')
      .update({ status })
      .eq('id', id);

    setSavingId(null);

    if (updateError) {
      setOrders(previous); // Put the row back rather than showing a lie.
      setError(updateError.message);
      return;
    }

    router.refresh();
  }

  return (
    <div>
      {/* ------------------------------------------------------ filter bar */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="no-scrollbar flex gap-2 overflow-x-auto">
          {(['all', ...STATUSES] as Filter[]).map((value) => (
            <button
              key={value}
              type="button"
              onClick={() => setFilter(value)}
              aria-pressed={filter === value}
              className={`inline-flex h-9 shrink-0 cursor-pointer items-center gap-2 rounded-lg border px-3 text-sm font-medium capitalize transition-all duration-200 ease-shop ${
                filter === value
                  ? 'border-brand bg-brand text-white'
                  : 'border-line bg-white text-ink hover:border-brand/30'
              }`}
            >
              {value}
              <span
                className={`text-[11px] tabular-nums ${
                  filter === value ? 'text-white/70' : 'text-muted'
                }`}
              >
                {counts.get(value) ?? 0}
              </span>
            </button>
          ))}
        </div>

        <label className="relative w-full sm:w-64">
          <span className="sr-only">Search orders</span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Name, phone or GC-ref…"
            className="field pl-10"
          />
          <SearchIcon className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
        </label>
      </div>

      {error && (
        <p role="alert" className="mt-4 rounded-lg bg-danger/10 p-3 text-sm text-danger">
          {error}
        </p>
      )}

      {visible.length === 0 ? (
        <div className="card mt-5 flex flex-col items-center px-6 py-12 text-center">
          <span className="grid h-12 w-12 place-items-center rounded-full bg-sand text-muted">
            <PackageIcon className="h-5 w-5" />
          </span>
          <p className="mt-3 font-display text-base font-semibold">
            {orders.length === 0 ? 'No orders yet' : 'Nothing matches that filter'}
          </p>
          <p className="mt-1 text-sm text-muted">
            {orders.length === 0
              ? 'Orders placed on the storefront show up here immediately.'
              : 'Try a different status or clear the search.'}
          </p>
        </div>
      ) : (
        <ul className="mt-5 space-y-3">
          {visible.map((order, i) => {
            const next = NEXT_STEP[order.status];
            const saving = savingId === order.id;

            return (
              <li
                key={order.id}
                className="card animate-rise-in p-4 transition-shadow duration-200 hover:shadow-card"
                style={{ animationDelay: `${Math.min(i, 8) * 40}ms` }}
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="price text-sm">{orderRef(order.id)}</p>
                      <span
                        className={`rounded px-2 py-0.5 text-[11px] font-semibold uppercase ring-1 ${
                          STATUS_STYLE[order.status]
                        }`}
                      >
                        {order.status}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs text-muted">
                      {new Date(order.created_at).toLocaleString('en-GB', {
                        dateStyle: 'medium',
                        timeStyle: 'short',
                      })}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    {next && (
                      <button
                        type="button"
                        disabled={saving}
                        onClick={() => setStatus(order.id, next)}
                        className="btn-brand h-9 px-3 text-xs capitalize"
                      >
                        {saving ? (
                          <RefreshIcon className="h-3.5 w-3.5 animate-spin" />
                        ) : (
                          <CheckIcon className="h-3.5 w-3.5" />
                        )}
                        Mark {next}
                      </button>
                    )}

                    <label>
                      <span className="sr-only">Order status</span>
                      <select
                        value={order.status}
                        disabled={saving}
                        onChange={(e) => setStatus(order.id, e.target.value as OrderStatus)}
                        className="field w-auto cursor-pointer py-1.5 text-xs capitalize"
                      >
                        {STATUSES.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                    </label>
                  </div>
                </div>

                <div className="mt-3 grid gap-4 border-t border-line pt-3 text-sm sm:grid-cols-2">
                  {/* --------------------------------------------- customer */}
                  <div>
                    <p className="font-medium">{order.customer_name}</p>
                    <p className="mt-0.5 text-muted">{order.address}</p>
                    {order.zone && <p className="text-xs capitalize text-muted">Zone: {order.zone}</p>}
                    {order.notes && (
                      <p className="mt-1.5 rounded-lg bg-sand p-2 text-xs text-muted">
                        “{order.notes}”
                      </p>
                    )}

                    <div className="mt-2.5 flex flex-wrap gap-2">
                      <a href={`tel:${order.phone}`} className="btn-outline h-9 px-3 text-xs">
                        <PhoneIcon className="h-3.5 w-3.5 text-brand" />
                        {order.phone}
                      </a>
                      <a
                        href={`https://wa.me/960${order.phone.replace(/\D/g, '').slice(-7)}?text=${encodeURIComponent(
                          `Hi ${order.customer_name}, this is Global Cart about your order ${orderRef(order.id)}.`,
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-whatsapp h-9 px-3 text-xs"
                      >
                        <WhatsAppIcon className="h-3.5 w-3.5 text-whatsapp-ink" />
                        WhatsApp
                      </a>
                    </div>
                  </div>

                  {/* ------------------------------------------------ items */}
                  <div>
                    <ul className="space-y-1 text-muted">
                      {order.order_items?.map((item) => (
                        <li key={item.id} className="flex justify-between gap-3">
                          <span className="min-w-0 truncate">
                            {item.product?.name ?? 'Removed product'} × {item.quantity}
                          </span>
                          <span className="price shrink-0 text-ink">
                            {formatMVRShort(Number(item.unit_price) * item.quantity)}
                          </span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-2 flex items-center justify-between border-t border-line pt-2">
                      <span className="text-xs uppercase tracking-wide text-muted">
                        {order.payment_method === 'transfer' ? 'Bank transfer' : 'Cash on delivery'}
                      </span>
                      <span className="price text-base">{formatMVRShort(Number(order.total))}</span>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
