import { createClient } from "@supabase/supabase-js";

/* ============================================================
   عملاء Supabase — جزء من الـ Data Access Layer.
   مفيش أي مكان تاني في المشروع يعمل createClient غير هنا.
   نظام المفاتيح الجديد:
     - Publishable key (sb_publishable_...) → عام، آمن للمتصفح، بيحترم RLS.
     - Secret key     (sb_secret_...)      → سرّي، للسيرفر فقط، بيتخطّى RLS.
   ============================================================ */

/**
 * عميل القراءة العامة (Publishable) — للقراءة على السيرفر والمتصفح.
 * RLS بيسمح بالقراءة فقط من خلاله.
 */
export function createPublicClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) {
    throw new Error(
      "ناقص NEXT_PUBLIC_SUPABASE_URL أو NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY في البيئة (.env.local)"
    );
  }
  return createClient(url, key, {
    auth: { persistSession: false },
  });
}

/**
 * عميل العمليات المحمية (Secret) — للسيرفر والسكربتات فقط.
 *
 * ⚠️ متستوردش الملف ده في كومبوننت بيشتغل على المتصفح بطريقة بتستدعي الدالة دي.
 * SUPABASE_SECRET_KEY مش NEXT_PUBLIC فمش بيتحط في باندل المتصفح أصلاً —
 * فحتى لو حصل استيراد بالغلط، المفتاح مش هيتسرّب.
 *
 * بيتخطّى RLS، فاستخدمه في الترحيل/الاستيراد فقط (مش للكتابة العادية من الداشبورد).
 */
export function createSecretClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY;
  if (!url || !key) {
    throw new Error(
      "ناقص NEXT_PUBLIC_SUPABASE_URL أو SUPABASE_SECRET_KEY في البيئة (.env.local)"
    );
  }
  return createClient(url, key, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
}
