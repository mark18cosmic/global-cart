import 'server-only';

import { createClient as createSupabaseClient } from '@supabase/supabase-js';

export const supabaseConfigured = Boolean(
  process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
);

/**
 * Anonymous, cookie-free Supabase client for public catalog reads.
 *
 * The cookie-bound client in `./server` cannot be used here: `generateStaticParams`
 * and other build-time callers run outside a request scope, where `cookies()`
 * throws. The catalog is world-readable under RLS, so no session is needed.
 */
export function createPublicClient() {
  return createSupabaseClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    { auth: { persistSession: false, autoRefreshToken: false } },
  );
}
