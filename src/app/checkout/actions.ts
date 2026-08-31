'use server';

import { randomUUID } from 'node:crypto';

import { demoProducts } from '@/lib/demo-data';
import { createPublicClient, supabaseConfigured } from '@/lib/supabase/public';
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

  const items = [...quantities.entries()].map(([productId, quantity]) => ({
    product_id: productId,
    quantity,
  }));

  // Demo mode: no database, but the WhatsApp hand-off still needs a reference.
  if (!supabaseConfigured) {
    const ids = items.map((i) => i.product_id);
    const priced = demoProducts.filter((p) => ids.includes(p.id));

    if (priced.length !== ids.length) {
      return { ok: false, error: 'One of the items is no longer available. Please refresh your cart.' };
    }

    const total = priced.reduce((sum, p) => sum + p.price * (quantities.get(p.id) ?? 0), 0);
    return { ok: true, orderId: randomUUID(), total, persisted: false };
  }

  /**
   * One RPC rather than two inserts. Customers may write an order but not read
   * one back, so `insert(...).select()` would trip RLS; `place_order` is also a
   * single transaction, so an order can never be saved without its items, and it
   * re-reads prices from `products` — the total can never come from the browser.
   */
  const { data, error } = await createPublicClient().rpc('place_order', {
    p_customer_name: customerName,
    p_phone: phone,
    p_address: address,
    p_zone: input.zone || null,
    p_notes: input.notes?.trim() || null,
    p_payment_method: input.paymentMethod,
    p_items: items,
  });

  const row = Array.isArray(data) ? data[0] : data;

  if (error || !row) {
    return { ok: false, error: 'Could not save your order. Please send it on WhatsApp instead.' };
  }

  return {
    ok: true,
    orderId: row.order_id as string,
    total: Number(row.order_total),
    persisted: true,
  };
}
