'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';

import { createClient } from '@/lib/supabase/client';
import type { OrderStatus } from '@/lib/types';

const STATUSES: OrderStatus[] = ['pending', 'confirmed', 'delivered', 'cancelled'];

export function OrderStatusSelect({ id, status }: { id: string; status: OrderStatus }) {
  const [value, setValue] = useState(status);
  const [saving, setSaving] = useState(false);
  const router = useRouter();

  return (
    <select
      value={value}
      disabled={saving}
      aria-label="Order status"
      onChange={async (event) => {
        const next = event.target.value as OrderStatus;
        setValue(next);
        setSaving(true);
        await createClient().from('orders').update({ status: next }).eq('id', id);
        setSaving(false);
        router.refresh();
      }}
      className="field w-auto py-1.5 text-xs"
    >
      {STATUSES.map((s) => (
        <option key={s} value={s}>
          {s}
        </option>
      ))}
    </select>
  );
}
