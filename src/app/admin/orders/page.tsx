import { OrderBoard } from '@/components/admin/OrderBoard';
import { SetupNotice } from '@/components/admin/SetupNotice';
import { createClient, supabaseConfigured } from '@/lib/supabase/server';
import type { OrderStatus, OrderWithItems } from '@/lib/types';

export const dynamic = 'force-dynamic';

const STATUSES: OrderStatus[] = ['pending', 'confirmed', 'delivered', 'cancelled'];

type Props = { searchParams: { status?: string } };

export default async function AdminOrdersPage({ searchParams }: Props) {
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
    .limit(200);

  const orders = (data ?? []) as OrderWithItems[];

  // The dashboard links here with ?status=pending; anything else falls back to all.
  const requested = searchParams.status as OrderStatus | undefined;
  const initialFilter = requested && STATUSES.includes(requested) ? requested : 'all';

  return (
    <div className="container-shop py-8">
      <header className="mb-5">
        <h1 className="font-display text-xl font-bold tracking-tight">Orders</h1>
        <p className="mt-1 text-sm text-muted">
          Newest first. Call the customer, then move the order along.
        </p>
      </header>

      {error && (
        <p role="alert" className="mb-4 rounded-lg bg-danger/10 p-3 text-sm text-danger">
          {error.message}
        </p>
      )}

      <OrderBoard initialOrders={orders} initialFilter={initialFilter} />
    </div>
  );
}
