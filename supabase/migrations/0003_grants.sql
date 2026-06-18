-- ============================================================
-- راديو مظبوط — منح صلاحيات الجداول للـ API roles
-- لازم ده بالإضافة للـ RLS: الـ GRANT بيقول "تقدر تلمس الجدول"،
-- والـ RLS بيقول "تقدر تلمس أنهي صفوف". الاتنين مطلوبين.
-- شغّله في Supabase: SQL Editor (بعد 0001 و 0002).
-- ============================================================

grant usage on schema public to anon, authenticated, service_role;

-- قراءة للجميع
grant select on all tables in schema public to anon, authenticated, service_role;

-- كتابة للمسجّل دخول + السيرفر (الـ RLS بيظل يحكم الصفوف)
grant insert, update, delete on all tables in schema public to authenticated, service_role;

-- نفس الصلاحيات تلقائيًا لأي جداول تتعمل مستقبلاً
alter default privileges in schema public
  grant select on tables to anon, authenticated, service_role;
alter default privileges in schema public
  grant insert, update, delete on tables to authenticated, service_role;

-- إعادة تحميل كاش PostgREST عشان يشوف الصلاحيات الجديدة فورًا
notify pgrst, 'reload schema';
