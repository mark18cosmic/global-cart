'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState, useTransition } from 'react';

import { OrderConfirmed } from '@/components/OrderConfirmed';
import { BanknoteIcon, CheckIcon, LandmarkIcon, WhatsAppIcon } from '@/components/icons';
import { placeOrder } from '@/app/checkout/actions';
import {
  BANK_TRANSFER,
  DELIVERY_ZONES,
  PAYMENT_METHODS,
  type PaymentMethod,
  whatsappLink,
} from '@/lib/config';
import { formatMVRShort } from '@/lib/format';
import { cartEnquiryMessage, type ConfirmedOrder } from '@/lib/whatsapp';
import { cartTotal, useCart, useCartHydrated } from '@/store/cart';

export function CheckoutForm() {
  const { lines, clear } = useCart();
  const hydrated = useCartHydrated();
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [confirmed, setConfirmed] = useState<ConfirmedOrder | null>(null);
  const [payment, setPayment] = useState<PaymentMethod>('cod');

  const total = cartTotal(lines);

  if (confirmed) return <OrderConfirmed order={confirmed} />;

  if (!hydrated) {
    return <div className="container-shop py-16 text-center text-sm text-muted">Loading…</div>;
  }

  if (lines.length === 0) {
    return (
      <div className="container-shop max-w-md py-16 text-center">
        <p className="font-display text-lg font-semibold">Your cart is empty</p>
        <p className="mt-1 text-sm text-muted">Add a few items and come back to check out.</p>
        <Link href="/#catalog" className="btn-brand mt-5">
          Browse products
        </Link>
      </div>
    );
  }

  function onSubmit(formData: FormData) {
    setError(null);

    const customerName = String(formData.get('customerName') ?? '');
    const phone = String(formData.get('phone') ?? '');
    const address = String(formData.get('address') ?? '');
    const zone = String(formData.get('zone') ?? '');
    const notes = String(formData.get('notes') ?? '');

    startTransition(async () => {
      const result = await placeOrder({
        customerName,
        phone,
        address,
        zone,
        notes,
        paymentMethod: payment,
        items: lines.map((l) => ({ productId: l.productId, quantity: l.quantity })),
      });

      if (!result.ok) {
        setError(result.error);
        return;
      }

      setConfirmed({
        id: result.orderId,
        customerName,
        phone,
        address,
        zoneLabel: DELIVERY_ZONES.find((z) => z.value === zone)?.label ?? zone,
        notes,
        paymentMethod: payment,
        lines,
        total: result.total,
      });
      clear();
    });
  }

  return (
    <div className="container-shop py-6">
      <h1 className="font-display text-xl font-semibold tracking-tight">Confirm your order</h1>
      <p className="mt-1 text-sm text-muted">
        No online payment. We call to confirm, then deliver.
      </p>

      <form action={onSubmit} className="mt-6 grid gap-6 lg:grid-cols-[1fr_360px]">
        <div className="space-y-6">
          <section className="card p-4 sm:p-5">
            <h2 className="font-display text-base font-semibold">Delivery details</h2>

            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="label">Full name</span>
                <input name="customerName" required autoComplete="name" className="field mt-1.5" />
              </label>

              <label className="block">
                <span className="label">Phone number</span>
                <input
                  name="phone"
                  required
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  placeholder="7XX XXXX"
                  className="field mt-1.5"
                />
              </label>

              <label className="block sm:col-span-2">
                <span className="label">Delivery zone</span>
                <select name="zone" defaultValue="male" className="field mt-1.5">
                  {DELIVERY_ZONES.map((zone) => (
                    <option key={zone.value} value={zone.value}>
                      {zone.label} — {zone.note}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block sm:col-span-2">
                <span className="label">Address</span>
                <input
                  name="address"
                  required
                  autoComplete="street-address"
                  placeholder="Building, floor / apartment, street"
                  className="field mt-1.5"
                />
              </label>

              <label className="block sm:col-span-2">
                <span className="label">Notes (optional)</span>
                <textarea
                  name="notes"
                  rows={2}
                  placeholder="Landmark, best delivery time, gift wrapping…"
                  className="field mt-1.5 resize-none"
                />
              </label>
            </div>
          </section>

          <section className="card p-4 sm:p-5">
            <h2 className="font-display text-base font-semibold">Payment</h2>

            <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
              {PAYMENT_METHODS.map((method) => {
                const active = payment === method.value;
                return (
                  <button
                    key={method.value}
                    type="button"
                    onClick={() => setPayment(method.value)}
                    aria-pressed={active}
                    className={`rounded-lg border p-4 text-left transition ${
                      active ? 'border-brand bg-brand/5' : 'border-line hover:border-ink/25'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      {method.icon === 'bank' ? (
                        <LandmarkIcon className={`h-[18px] w-[18px] ${active ? 'text-brand' : 'text-muted'}`} />
                      ) : (
                        <BanknoteIcon className={`h-[18px] w-[18px] ${active ? 'text-brand' : 'text-muted'}`} />
                      )}
                      <span className="text-sm font-semibold">{method.label}</span>
                      {active && (
                        <span className="ml-auto grid h-5 w-5 place-items-center rounded-full bg-brand text-white">
                          <CheckIcon className="h-3 w-3" />
                        </span>
                      )}
                    </span>
                    <span className="mt-1 block text-xs text-muted">{method.blurb}</span>
                  </button>
                );
              })}
            </div>

            {payment === 'transfer' && (
              <div className="mt-3 rounded-lg border border-line bg-sand p-3 text-xs leading-relaxed text-muted">
                <p className="font-medium text-ink">{BANK_TRANSFER.bank}</p>
                <p>{BANK_TRANSFER.accountName}</p>
                <p className="price text-sm text-ink">{BANK_TRANSFER.accountNumber}</p>
                <p className="mt-1">
                  Transfer after confirming — we&apos;ll open WhatsApp so you can send the slip.
                </p>
              </div>
            )}
          </section>
        </div>

        {/* Summary — first thing seen on mobile once the form is filled */}
        <aside className="lg:sticky lg:top-20 lg:h-fit">
          <div className="card p-4 sm:p-5">
            <h2 className="font-display text-base font-semibold">Order summary</h2>

            <ul className="mt-3 divide-y divide-line">
              {lines.map((line) => (
                <li key={line.productId} className="flex gap-3 py-3">
                  <span className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg bg-sand">
                    {line.image && (
                      <Image src={line.image} alt="" fill sizes="48px" className="object-cover" />
                    )}
                  </span>
                  <span className="min-w-0 flex-1 text-sm">
                    <span className="block truncate">{line.name}</span>
                    <span className="text-xs text-muted">Qty {line.quantity}</span>
                  </span>
                  <span className="price shrink-0 text-sm">
                    {formatMVRShort(line.price * line.quantity)}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-1 flex items-baseline justify-between border-t border-line pt-3 text-sm">
              <span className="text-muted">Delivery</span>
              <span>Free in Male&apos;</span>
            </div>
            <div className="mt-2 flex items-baseline justify-between">
              <span className="font-medium">Total</span>
              <span className="price text-xl">{formatMVRShort(total)}</span>
            </div>

            {error && (
              <p role="alert" className="mt-3 rounded-lg bg-danger/10 p-3 text-sm text-danger">
                {error}
              </p>
            )}

            <button type="submit" disabled={pending} className="btn-brand mt-4 w-full py-3.5 text-base">
              {pending ? 'Confirming…' : 'Confirm order'}
            </button>

            <p className="mt-2 text-center text-xs text-muted">
              We open WhatsApp with your order right after confirming.
            </p>

            <a
              href={whatsappLink(cartEnquiryMessage(lines, total))}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp mt-3 w-full py-3"
            >
              <WhatsAppIcon className="h-4 w-4 text-whatsapp-ink" />
              Order on WhatsApp instead
            </a>
          </div>
        </aside>
      </form>
    </div>
  );
}
