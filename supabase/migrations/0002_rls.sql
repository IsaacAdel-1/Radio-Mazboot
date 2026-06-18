-- ============================================================
-- راديو مظبوط — Row Level Security
-- القراءة: عامة (الموقع). الكتابة/التعديل/الحذف: للمستخدم المسجّل دخول فقط.
-- (مفتاح service_role بيتخطّى RLS تلقائيًا — للسكربتات والسيرفر.)
-- ============================================================

alter table public.programs enable row level security;
alter table public.episodes enable row level security;
alter table public.songs    enable row level security;

-- ---------- قراءة عامة (anon + authenticated) ----------
drop policy if exists "Public read programs" on public.programs;
create policy "Public read programs" on public.programs for select using (true);

drop policy if exists "Public read episodes" on public.episodes;
create policy "Public read episodes" on public.episodes for select using (true);

drop policy if exists "Public read songs" on public.songs;
create policy "Public read songs" on public.songs for select using (true);

-- ---------- كتابة للمستخدم المسجّل دخول فقط ----------
drop policy if exists "Auth write programs" on public.programs;
create policy "Auth write programs" on public.programs
  for all to authenticated using (true) with check (true);

drop policy if exists "Auth write episodes" on public.episodes;
create policy "Auth write episodes" on public.episodes
  for all to authenticated using (true) with check (true);

drop policy if exists "Auth write songs" on public.songs;
create policy "Auth write songs" on public.songs
  for all to authenticated using (true) with check (true);
