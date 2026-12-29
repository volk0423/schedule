-- Выполни этот SQL в Supabase → SQL Editor.
-- Данные расписания доступны для чтения всем посетителям сайта.
-- Изменять их могут только пользователи, чьи UUID внесены в schedule_admins.

create table if not exists public.schedule_admins (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

create table if not exists public.schedule_data (
  id integer primary key check (id = 1),
  data jsonb not null,
  updated_at timestamptz not null default now()
);

alter table public.schedule_admins enable row level security;
alter table public.schedule_data enable row level security;

drop policy if exists "Admins can read admin list" on public.schedule_admins;
create policy "Admins can read admin list" on public.schedule_admins
for select to authenticated
using (user_id = (select auth.uid()));

drop policy if exists "Public can read schedule" on public.schedule_data;
create policy "Public can read schedule" on public.schedule_data
for select to anon, authenticated using (true);

drop policy if exists "Admins can insert schedule" on public.schedule_data;
create policy "Admins can insert schedule" on public.schedule_data
for insert to authenticated
with check (exists (select 1 from public.schedule_admins a where a.user_id = (select auth.uid())));

drop policy if exists "Admins can update schedule" on public.schedule_data;
create policy "Admins can update schedule" on public.schedule_data
for update to authenticated
using (exists (select 1 from public.schedule_admins a where a.user_id = (select auth.uid())))
with check (exists (select 1 from public.schedule_admins a where a.user_id = (select auth.uid())));

-- После выполнения SQL добавь UUID своего созданного Auth-пользователя:
-- insert into public.schedule_admins (user_id) values ('UUID_ИЗ_AUTH_USERS');
