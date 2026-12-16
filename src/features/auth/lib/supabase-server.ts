import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { getSupabaseEnv } from "./supabase-browser";

/**
 * Creates a request-scoped Supabase server client using Next.js cookies().
 * Always verify identity with `supabase.auth.getUser()` rather than `getSession()`.
 */
export async function createSupabaseServerClient() {
  const { url, key } = getSupabaseEnv();
  if (!url || !key) return null;

  const cookieStore = await cookies();

  return createServerClient(url, key, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        try {
          for (const { name, value, options } of cookiesToSet) {
            cookieStore.set(name, value, options);
          }
        } catch {
          // Called from a Server Component where mutating cookies is not allowed.
        }
      },
    },
  });
}
