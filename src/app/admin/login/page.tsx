'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { Suspense, useState } from 'react';

import { LogoMark } from '@/components/Logo';
import { createClient, supabaseConfigured } from '@/lib/supabase/client';

function LoginForm() {
  const router = useRouter();
  const params = useSearchParams();
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setPending(true);

    const form = new FormData(event.currentTarget);
    const { error: signInError } = await createClient().auth.signInWithPassword({
      email: String(form.get('email')),
      password: String(form.get('password')),
    });

    setPending(false);
    if (signInError) {
      setError(signInError.message);
      return;
    }

    router.replace(params.get('next') ?? '/admin');
    router.refresh();
  }

  return (
    <form onSubmit={onSubmit} className="card space-y-4 p-6">
      <label className="block">
        <span className="label">Email</span>
        <input name="email" type="email" required autoComplete="email" className="field mt-1.5" />
      </label>

      <label className="block">
        <span className="label">Password</span>
        <input
          name="password"
          type="password"
          required
          autoComplete="current-password"
          className="field mt-1.5"
        />
      </label>

      {error && (
        <p role="alert" className="rounded-lg bg-danger/10 p-3 text-sm text-danger">
          {error}
        </p>
      )}

      <button type="submit" disabled={pending} className="btn-brand w-full py-3">
        {pending ? 'Signing in…' : 'Sign in'}
      </button>
    </form>
  );
}

export default function AdminLoginPage() {
  return (
    <div className="container-shop max-w-sm py-12">
      <div className="mb-6 flex flex-col items-center text-center">
        <LogoMark className="h-11 w-11 text-lg" />
        <h1 className="mt-3 font-display text-lg font-semibold">Shop admin</h1>
        <p className="mt-1 text-sm text-muted">Sign in to manage products and orders.</p>
      </div>

      {supabaseConfigured ? (
        <Suspense fallback={<div className="card p-6 text-sm text-muted">Loading…</div>}>
          <LoginForm />
        </Suspense>
      ) : (
        <div className="card p-6 text-sm text-muted">
          <p className="font-medium text-ink">Supabase is not connected yet.</p>
          <p className="mt-2">
            Add <code>NEXT_PUBLIC_SUPABASE_URL</code> and{' '}
            <code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code> to <code>.env.local</code>, then create a
            staff user in the Supabase dashboard.
          </p>
        </div>
      )}
    </div>
  );
}
