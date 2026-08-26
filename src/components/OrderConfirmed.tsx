'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';

import { CheckIcon, WhatsAppIcon } from '@/components/icons';
import { BANK_TRANSFER, SHOP_PHONE_DISPLAY, telLink, whatsappLink } from '@/lib/config';
import { formatMVRShort, orderRef } from '@/lib/format';
import { type ConfirmedOrder, orderMessage } from '@/lib/whatsapp';

const AUTO_OPEN_SECONDS = 4;

/**
 * Shown the moment an order is confirmed. WhatsApp is the primary hand-off:
 * we count down and then open the chat with the whole order pre-filled, unless
 * the customer cancels and sends it themselves.
 */
export function OrderConfirmed({ order }: { order: ConfirmedOrder }) {
  const link = whatsappLink(orderMessage(order));
  const [seconds, setSeconds] = useState(AUTO_OPEN_SECONDS);
  const [autoOpen, setAutoOpen] = useState(true);

  useEffect(() => {
    if (!autoOpen) return;
    if (seconds <= 0) {
      window.location.assign(link);
      return;
    }
    const timer = setTimeout(() => setSeconds((s) => s - 1), 1000);
    return () => clearTimeout(timer);
  }, [autoOpen, seconds, link]);

  return (
    <div className="container-shop max-w-xl py-10">
      <div className="card p-6 text-center">
        <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-brand/10 text-brand">
          <CheckIcon className="h-6 w-6" />
        </span>

        <h1 className="mt-4 font-display text-xl font-semibold">Order confirmed</h1>
        <p className="mt-1 text-sm text-muted">
          Reference <span className="price text-ink">{orderRef(order.id)}</span> · we&apos;ll call you
          to confirm delivery.
        </p>

        <div className="mt-5 rounded-lg border border-line text-left text-sm">
          <ul className="divide-y divide-line">
            {order.lines.map((line) => (
              <li key={line.productId} className="flex items-baseline justify-between gap-3 px-4 py-3">
                <span className="min-w-0">
                  <span className="block truncate">{line.name}</span>
                  <span className="text-xs text-muted">Qty {line.quantity}</span>
                </span>
                <span className="price shrink-0">
                  {formatMVRShort(line.price * line.quantity)}
                </span>
              </li>
            ))}
          </ul>
          <div className="flex items-baseline justify-between border-t border-line px-4 py-3">
            <span className="font-medium">Total</span>
            <span className="price text-lg">{formatMVRShort(order.total)}</span>
          </div>
        </div>

        {order.paymentMethod === 'transfer' ? (
          <div className="mt-4 rounded-lg border border-line bg-sand p-4 text-left text-sm">
            <p className="font-medium">Transfer {formatMVRShort(order.total)} to:</p>
            <p className="mt-1.5 text-muted">{BANK_TRANSFER.bank}</p>
            <p className="text-muted">{BANK_TRANSFER.accountName}</p>
            <p className="price mt-0.5 text-base">{BANK_TRANSFER.accountNumber}</p>
            <p className="mt-2 text-xs text-muted">
              Send the transfer slip on WhatsApp with your reference {orderRef(order.id)} and we
              dispatch straight away.
            </p>
          </div>
        ) : (
          <p className="mt-4 rounded-lg border border-line bg-sand p-4 text-left text-sm text-muted">
            Have <span className="price text-ink">{formatMVRShort(order.total)}</span> ready in cash
            — pay the rider when your order arrives. Delivery is free in Male&apos; and
            Hulhumale&apos;.
          </p>
        )}

        <a
          href={link}
          className="btn mt-5 w-full bg-whatsapp py-3.5 text-base text-white hover:bg-[#1eb85a]"
        >
          <WhatsAppIcon className="h-5 w-5" />
          Send order on WhatsApp
        </a>

        {autoOpen ? (
          <p className="mt-2 text-xs text-muted">
            Opening WhatsApp in {seconds}s ·{' '}
            <button
              type="button"
              onClick={() => setAutoOpen(false)}
              className="font-medium text-brand underline underline-offset-2"
            >
              stay here
            </button>
          </p>
        ) : (
          <p className="mt-2 text-xs text-muted">
            Tap the button above to send us the order details.
          </p>
        )}

        <div className="mt-5 border-t border-line pt-4 text-sm text-muted">
          <p>
            Prefer to talk?{' '}
            <a href={telLink()} className="price text-ink hover:text-brand">
              {SHOP_PHONE_DISPLAY}
            </a>
          </p>
          <Link href="/" className="mt-2 inline-block font-medium text-brand hover:underline">
            Continue shopping
          </Link>
        </div>
      </div>
    </div>
  );
}
