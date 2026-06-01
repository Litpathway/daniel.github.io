-- ============================================================
-- Daniel Bolu Portfolio — Supabase Schema
-- Run this in the Supabase SQL Editor (supabase.com → project → SQL)
-- ============================================================

-- PROFILE (single row, id must always be 1)
create table if not exists profile (
  id            int primary key default 1,
  name          text not null default 'Daniel Bolu',
  eyebrow       text,
  role_html     text,
  intro         text,
  about_eyebrow text,
  about_title   text,
  about_p1      text,
  about_p2_title text,
  about_p2      text,
  contact_line  text,
  email         text,
  cv_url        text,
  hero_image    text,
  about_image   text,
  socials       jsonb default '[]',
  cta_title     text,
  cta_body      text,
  constraint single_row check (id = 1)
);

-- STATS (badge stats shown in hero; counter stats shown in about)
create table if not exists stats (
  id        uuid primary key default gen_random_uuid(),
  kind      text not null check (kind in ('badge','counter')),
  position  int  not null default 0,
  value     text not null,
  caption   text not null
);

create table if not exists services (
  id          uuid primary key default gen_random_uuid(),
  position    int not null default 0,
  tag         text,
  title       text not null,
  description text not null,
  featured    boolean default false
);

create table if not exists skills (
  id        uuid primary key default gen_random_uuid(),
  position  int not null default 0,
  name      text not null,
  level     text,
  percent   int not null default 80 check (percent between 0 and 100)
);

create table if not exists projects (
  id          uuid primary key default gen_random_uuid(),
  position    int not null default 0,
  title       text not null,
  category    text,
  description text not null,
  status      text,
  accent      text default 'green',
  stack       text[] default '{}',
  filters     text[] default '{}',
  image       text
);

-- Admin allowlist — only these emails may write via RLS
create table if not exists admins (
  email text primary key
);

-- ─── is_admin() helper ──────────────────────────────────────
create or replace function is_admin() returns boolean
language sql security definer stable as $$
  select exists (
    select 1 from admins
    where email = (select auth.jwt() ->> 'email')
  );
$$;

-- ─── Row Level Security ──────────────────────────────────────
alter table profile  enable row level security;
alter table stats    enable row level security;
alter table services enable row level security;
alter table skills   enable row level security;
alter table projects enable row level security;
alter table admins   enable row level security;

-- Public read
create policy "public read profile"  on profile  for select using (true);
create policy "public read stats"    on stats    for select using (true);
create policy "public read services" on services for select using (true);
create policy "public read skills"   on skills   for select using (true);
create policy "public read projects" on projects for select using (true);

-- Admin write
create policy "admin write profile"  on profile  for all using (is_admin()) with check (is_admin());
create policy "admin write stats"    on stats    for all using (is_admin()) with check (is_admin());
create policy "admin write services" on services for all using (is_admin()) with check (is_admin());
create policy "admin write skills"   on skills   for all using (is_admin()) with check (is_admin());
create policy "admin write projects" on projects for all using (is_admin()) with check (is_admin());

-- Admins table: only admins can read it
create policy "admin read admins" on admins for select using (is_admin());

-- ─── Storage policies ────────────────────────────────────────
-- First create the bucket manually in Storage → New bucket → "portfolio" (public)
-- Then run:
create policy "public read portfolio" on storage.objects
  for select using ( bucket_id = 'portfolio' );

create policy "admin write portfolio" on storage.objects
  for all using ( bucket_id = 'portfolio' and is_admin() )
  with check ( bucket_id = 'portfolio' and is_admin() );
