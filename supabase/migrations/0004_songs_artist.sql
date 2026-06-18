-- ============================================================
-- راديو مظبوط — إضافة عمود artist (اختياري) لجدول songs
-- شغّله في Supabase: SQL Editor (بعد ما الجداول اتعملت واتعبّت).
-- بعده شغّل: npm run migrate  (هيعمل backfill لاسم الفنان للأغاني الموجودة)
-- ============================================================

alter table public.songs add column if not exists artist text;

notify pgrst, 'reload schema';
