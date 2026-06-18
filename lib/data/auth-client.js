import { createBrowserClient } from "@supabase/ssr";

/** عميل Supabase في المتصفح (للّوجِن) — بالـ Publishable key. */
export function createBrowserSupabase() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
  );
}
