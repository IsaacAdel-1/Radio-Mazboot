-- ============================================================
-- راديو مظبوط — Storage bucket لصور البرامج (thumbnails)
-- شغّله في Supabase: SQL Editor
-- bucket عام (قراءة للجميع)، الرفع/التعديل/الحذف للمسجّل دخول فقط.
-- ============================================================

insert into storage.buckets (id, name, public)
values ('thumbnails', 'thumbnails', true)
on conflict (id) do nothing;

drop policy if exists "thumbnails public read" on storage.objects;
create policy "thumbnails public read" on storage.objects
  for select using (bucket_id = 'thumbnails');

drop policy if exists "thumbnails auth insert" on storage.objects;
create policy "thumbnails auth insert" on storage.objects
  for insert to authenticated with check (bucket_id = 'thumbnails');

drop policy if exists "thumbnails auth update" on storage.objects;
create policy "thumbnails auth update" on storage.objects
  for update to authenticated using (bucket_id = 'thumbnails') with check (bucket_id = 'thumbnails');

drop policy if exists "thumbnails auth delete" on storage.objects;
create policy "thumbnails auth delete" on storage.objects
  for delete to authenticated using (bucket_id = 'thumbnails');
