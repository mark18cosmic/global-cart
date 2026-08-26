'use server';

import { randomUUID } from 'node:crypto';

import { demoProducts } from '@/lib/demo-data';
import { createClient, supabaseConfigured } from '@/lib/supabase/server';
import { PAYMENT_METHODS, type PaymentMethod } from '@/lib/config';

export type PlaceOrderInput = {
  customerName: string;
  phone: string;
  address: string;
  zone: string;
  notes?: string;
  paymentMethod: PaymentMethod;
  items: { productId: string; quantity: number }[];
};

export type PlaceOrderResult =
  | { ok: true; orderId: string; total: number; persisted: boolean }
  | { ok: false; error: string };

const isValidPayment = (value: string): value is PaymentMethod =>
  PAYMENT_METHODS.some((m) => m.value === value);

/**
 * Creates the order. Prices are re-read server-side so the total can never be
 * set from the browser. Without Supabase configured the order still gets an id
 * so the WhatsApp handover works in demo mode.
 */
export async function placeOrder(input: PlaceOrderInput): Promise<PlaceOrderResult> {
  const customerName = input.customerName?.trim() ?? '';
  const phone = input.phone?.trim() ?? '';
  const address = input.address?.trim() ?? '';

  if (customerName.length < 2) return { ok: false, error: 'Please enter your name.' };
  if (!/^[\d+\s-]{7,}$/.test(phone)) return { ok: false, error: 'Please enter a valid phone number.' };
  if (address.length < 5) return { ok: false, error: 'Please enter a delivery address.' };
  if (!input.items?.length) return { ok: false, error: 'Your cart is empty.' };
  if (!isValidPayment(input.paymentMethod)) return { ok: false, error: 'Choose a payment method.' };

  const quantities = new Map<string, number>();
  for (const item of input.items) {
    const qty = Math.max(1, Math.min(99, Math.trunc(item.quantity)));
    quantities.set(item.productId, (quantities.get(item.productId) ?? 0) + qty);
  }

  const ids = [...quantities.keys()];
  let priced: { id: string; price: number }[];

  if (supabaseConfigured) {
    const supabase = createClient();
    const { data, error } = await supabase.from('products').select('id, price').in('id', ids);
    if (error) return { ok: false, error: 'Could not reach the shop. Please try WhatsApp instead.' };
    priced = (data ?? []).map((p) => ({ id: p.id as string, price: Number(p.price) }));
  } else {
    priced = demoProducts.filter((p) => ids.includes(p.id)).map((p) => ({ id: p.id, price: p.price }));
  }

  if (priced.length !== ids.length) {
    return { ok: false, error: 'One of the items is no longer available. Please refresh your cart.' };
  }

  const lines = priced.map((p) => ({
    product_id: p.id,
    quantity: quantities.get(p.id)!,
    unit_price: p.price,
  }));
  const total = lines.reduce((sum, l) => sum + l.quantity * l.unit_price, 0);

  if (!supabaseConfigured) {
    return { ok: true, orderId: randomUUID(), total, persisted: false };
  }

  const supabase = createClient();

  const { data: order, error: orderError } = await supabase
    .from('orders')
    .insert({
      customer_name: customerName,
      phone,
      address,
      zone: input.zone || null,
      notes: input.notes?.trim() || null,
      payment_method: input.paymentMethod,
      total,
    })
    .select('id')
    .single();

  if (orderError || !order) {
    return { ok: false, error: 'Could not save your order. Please send it on WhatsApp instead.' };
  }

  const { error: itemsError } = await supabase
    .from('order_items')
    .insert(lines.map((l) => ({ ...l, order_id: order.id })));

  if (itemsError) {
    return { ok: false, error: 'Could not save your order items. Please send it on WhatsApp.' };
  }

  return { ok: true, orderId: order.id as string, total, persisted: true };
}
