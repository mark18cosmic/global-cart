import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="container-shop max-w-md py-20 text-center">
      <p className="label">404</p>
      <h1 className="mt-2 font-display text-xl font-semibold">We couldn&apos;t find that page</h1>
      <p className="mt-2 text-sm text-muted">
        The product may have sold out or been renamed. Everything we stock is on the shop page.
      </p>
      <Link href="/#catalog" className="btn-brand mt-6">
        Back to the shop
      </Link>
    </div>
  );
}
