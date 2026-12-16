import { createClient } from '@supabase/supabase-js';

/**
 * Supabase browser client.
 *
 * The publishable (anon) key is safe to ship in client code. Environment variables
 * override the checked-in project defaults so staging/production projects can be
 * swapped without editing source.
 */
const fallbackUrl = 'https://gdgxhievebeatzplwpnm.supabase.co';
const fallbackKey = 'sb_publishable_JUF-iLqCyErStavudNjfvQ_ZqXzGhCD';

export const supabaseUrl = import.meta.env.VITE_SUPABASE_URL ?? fallbackUrl;
export const supabasePublishableKey =
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY ?? fallbackKey;

export const supabase = createClient(supabaseUrl, supabasePublishableKey, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    // Auth callbacks are handled once, synchronously during bootstrap in
    // authStore. PKCE is the primary flow; legacy implicit callback tokens are
    // still accepted explicitly with auth.setSession().
    detectSessionInUrl: false,
    flowType: 'pkce',
  },
});
