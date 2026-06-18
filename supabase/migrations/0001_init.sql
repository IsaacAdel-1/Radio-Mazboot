-- ============================================================
-- راديو مظبوط — إنشاء الجداول (programs / episodes / songs)
-- شغّل ده في Supabase: Dashboard > SQL Editor > New query > الصق وشغّل
-- ============================================================

create extension if not exists "pgcrypto";

-- ---------- البرامج ----------
create table if not exists public.programs (
  id          uuid primary key default gen_random_uuid(),
  title       text not null,
  slug        text not null unique,
  description text,
  thumbnail   text,
  featured    boolean not null default false,
  created_at  timestamptz not null default now()
);

-- ---------- الحلقات (تابعة لبرنامج) ----------
create table if not exists public.episodes (
  id             uuid primary key default gen_random_uuid(),
  program_id     uuid not null references public.programs(id) on delete cascade,
  title          text not null,
  youtube_id     text not null,
  duration       text,
  episode_number integer,
  created_at     timestamptz not null default now()
);

create index if not exists episodes_program_id_idx on public.episodes(program_id);
create index if not exists episodes_program_order_idx on public.episodes(program_id, episode_number);

-- ---------- الأغاني ----------
create table if not exists public.songs (
  id         uuid primary key default gen_random_uuid(),
  title      text not null,
  youtube_id text not null,
  duration   text,
  created_at timestamptz not null default now()
);
