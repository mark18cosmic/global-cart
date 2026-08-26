import { BANK_TRANSFER, PAYMENT_METHODS, type PaymentMethod, SHOP_NAME } from './config';
import { formatMVRShort, orderRef } from './format';
import type { CartLine } from '@/store/cart';

const bullet = (line: CartLine) =>
  `• ${line.name} × ${line.quantity} — ${formatMVRShort(line.price * line.quantity)}`;

/** Quick "here is my cart" message, before any checkout details are filled in. */
export function cartEnquiryMessage(lines: CartLine[], total: number) {
  if (!lines.length) return `Hi ${SHOP_NAME}! 👋 I'd like to place an order.`;

  return [
    `Hi ${SHOP_NAME}! 👋 I'd like to order:`,
    '',
    ...lines.map(bullet),
    '',
    `Total: ${formatMVRShort(total)}`,
  ].join('\n');
}

export type ConfirmedOrder = {
  id: string;
  customerName: string;
  phone: string;
  address: string;
  zoneLabel: string;
  notes?: string;
  paymentMethod: PaymentMethod;
  lines: CartLine[];
  total: number;
};

/** Full order handover sent to the shop the moment checkout is confirmed. */
export function orderMessage(order: ConfirmedOrder) {
  const payment = PAYMENT_METHODS.find((m) => m.value === order.paymentMethod);

  const parts = [
    `*New order ${orderRef(order.id)}* 🛒`,
    '',
    ...order.lines.map(bullet),
    '',
    `*Total: ${formatMVRShort(order.total)}*`,
    `Payment: ${payment?.label ?? order.paymentMethod}`,
    '',
    `Name: ${order.customerName}`,
    `Phone: ${order.phone}`,
    `Zone: ${order.zoneLabel}`,
    `Address: ${order.address}`,
  ];

  if (order.notes?.trim()) parts.push(`Notes: ${order.notes.trim()}`);

  if (order.paymentMethod === 'transfer') {
    parts.push('', `I will transfer to ${BANK_TRANSFER.accountNumber} and send the slip here.`);
  } else {
    parts.push('', 'I will pay cash on delivery.');
  }

  return parts.join('\n');
}
