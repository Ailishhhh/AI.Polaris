-- =========================================================================
-- POLARIS DATABASE SCHEMA
-- Run this in your Supabase project: SQL Editor -> New query -> paste -> Run.
-- Safe to re-run (drops/recreates policies). Sets up profiles, projects,
-- page_versions, and Row-Level Security so users only ever see their own data.
-- =========================================================================

-- ---------- profiles (1:1 with auth.users) ----------
create table if not exists public.profiles (
  id          uuid primary key references auth.users (id) on delete cascade,
  email       text,
  full_name   text,
  onboarded   boolean not null default false,
  created_at  timestamptz not null default now()
);

-- ---------- projects ----------
create table if not exists public.projects (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid not null references auth.users (id) on delete cascade,
  name        text not null default 'Untitled',
  prompt      text not null default '',
  current_code text not null default '',
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);
create index if not exists projects_user_id_idx on public.projects (user_id);

-- ---------- page_versions (history per project) ----------
create table if not exists public.page_versions (
  id            uuid primary key default gen_random_uuid(),
  project_id    uuid not null references public.projects (id) on delete cascade,
  user_id       uuid not null references auth.users (id) on delete cascade,
  prompt        text not null default '',
  code          text not null default '',
  art_direction jsonb,
  created_at    timestamptz not null default now()
);
create index if not exists page_versions_project_id_idx on public.page_versions (project_id);

-- =========================================================================
-- Row-Level Security
-- =========================================================================
alter table public.profiles      enable row level security;
alter table public.projects      enable row level security;
alter table public.page_versions enable row level security;

-- profiles: a user can see/update only their own profile row
drop policy if exists "own profile - select" on public.profiles;
create policy "own profile - select" on public.profiles
  for select using (auth.uid() = id);

drop policy if exists "own profile - update" on public.profiles;
create policy "own profile - update" on public.profiles
  for update using (auth.uid() = id);

drop policy if exists "own profile - insert" on public.profiles;
create policy "own profile - insert" on public.profiles
  for insert with check (auth.uid() = id);

-- projects: full CRUD limited to the owner
drop policy if exists "own projects - all" on public.projects;
create policy "own projects - all" on public.projects
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- page_versions: full CRUD limited to the owner
drop policy if exists "own versions - all" on public.page_versions;
create policy "own versions - all" on public.page_versions
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- =========================================================================
-- Auto-create a profile row when a new auth user signs up
-- =========================================================================
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, email, full_name)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data ->> 'full_name', new.raw_user_meta_data ->> 'name')
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ---------- keep projects.updated_at fresh ----------
create or replace function public.touch_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists projects_touch_updated_at on public.projects;
create trigger projects_touch_updated_at
  before update on public.projects
  for each row execute function public.touch_updated_at();
