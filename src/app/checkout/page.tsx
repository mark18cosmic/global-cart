import type { Metadata } from 'next';

import { CheckoutForm } from '@/components/CheckoutForm';

export const metadata: Metadata = {
  title: 'Checkout',
  description: 'Confirm your Global Cart order — cash on delivery or bank transfer.',
  robots: { index: false, follow: false },
};

export default function CheckoutPage() {
  return <CheckoutForm />;
}
