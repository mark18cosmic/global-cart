import { OrderStatusSelect } from '@/components/admin/OrderStatusSelect';
import { SetupNotice } from '@/components/admin/SetupNotice';
import { formatMVRShort, orderRef } from '@/lib/format';
import { createClient, supabaseConfigured } from '@/lib/supabase/server';
import type { OrderWithItems } from '@/lib/types';

export const dynamic = 'force-dynamic';

const STATUS_STYLE: Record<string, string> = {
  pending: 'bg-brand/10 text-brand',
  confirmed: 'bg-whatsapp/15 text-whatsapp-ink',
  delivered: 'bg-ink/10 text-ink',
  cancelled: 'bg-danger/10 text-danger',
};

export default async function AdminOrdersPage() {
  if (!supabaseConfigured) {
    return (
      <div className="container-shop py-8">
        <SetupNotice />
      </div>
    );
  }

  const { data, error } = await createClient()
    .from('orders')
    .select('*, order_items(*, product:products(name, slug))')
    .order('created_at', { ascending: false })
    .limit(100);

  const orders = (data ?? []) as OrderWithItems[];

  return (
    <div className="container-shop py-8">
      <h1 className="font-display text-lg font-semibold">Incoming orders</h1>
      <p className="mt-1 text-sm text-muted">
        {orders.length} order{orders.length === 1 ? '' : 's'} · newest first
      </p>

      {error && (
        <p role="alert" className="mt-4 rounded-lg bg-danger/10 p-3 text-sm text-danger">
          {error.message}
        </p>
      )}

      {orders.length === 0 && !error ? (
        <p className="card mt-5 p-6 text-sm text-muted">No orders yet.</p>
      ) : (
        <ul className="mt-5 space-y-3">
          {orders.map((order) => (
            <li key={order.id} className="card p-4">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="price text-sm">{orderRef(order.id)}</p>
                  <p className="mt-0.5 text-xs text-muted">
                    {new Date(order.created_at).toLocaleString('en-GB', {
                      dateStyle: 'medium',
                      timeStyle: 'short',
                    })}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <span
                    className={`rounded px-2 py-1 text-[11px] font-semibold uppercase ${
                      STATUS_STYLE[order.status] ?? 'bg-ink/10'
                    }`}
                  >
                    {order.status}
                  </span>
                  <OrderStatusSelect id={order.id} status={order.status} />
                </div>
              </div>

              <div className="mt-3 grid gap-3 text-sm sm:grid-cols-2">
                <div>
                  <p className="font-medium">{order.customer_name}</p>
                  <p className="text-muted">
                    <a href={`tel:${order.phone}`} className="hover:text-brand">
                      {order.phone}
                    </a>
                  </p>
                  <p className="mt-1 text-muted">{order.address}</p>
                  {order.zone && <p className="text-xs text-muted">Zone: {order.zone}</p>}
                  {order.notes && <p className="mt-1 text-xs text-muted">Notes: {order.notes}</p>}
                </div>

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
                  <div className="mt-2 flex justify-between border-t border-line pt-2">
                    <span className="text-xs uppercase text-muted">
                      {order.payment_method === 'transfer' ? 'Bank transfer' : 'Cash on delivery'}
                    </span>
                    <span className="price">{formatMVRShort(Number(order.total))}</span>
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
