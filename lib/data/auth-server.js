import { cookies } from "next/headers";
import { createServerClient } from "@supabase/ssr";

/**
 * عميل Supabase على السيرفر مربوط بجلسة المستخدم (كوكيز) — بالـ Publishable key.
 * بيُستخدم في الـ Server Components / Server Actions للقراءة والكتابة بصلاحيات
 * المستخدم المسجّل دخول (RLS بيطبّق سياسة "authenticated"). مش الـ Secret key.
 */
export async function createServerSupabase() {
  const cookieStore = await cookies();
  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options)
            );
          } catch {
            // التعيين من Server Component ممكن يترفض — الـ middleware بيحدّث الجلسة
          }
        },
      },
    }
  );
}

/** يرجّع المستخدم الحالي أو null */
export async function getCurrentUser() {
  const supabase = await createServerSupabase();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  return user;
}
