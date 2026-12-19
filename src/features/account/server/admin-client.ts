import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { getSupabaseEnv } from "@/features/auth/lib/supabase-browser";

/**
 * Service-role client for operations a user cannot do for themselves (deleting their auth user).
 * Server-only: `SUPABASE_SERVICE_ROLE_KEY` must never be prefixed with `NEXT_PUBLIC_`.
 * Returns `null` when the key is not configured.
 */
export function createSupabaseAdminClient(): SupabaseClient | null {
  const { url } = getSupabaseEnv();
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();
  if (!url || !serviceKey) return null;
  return createClient(url, serviceKey, {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
  });
}
