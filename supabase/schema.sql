-- Supabase SQL Editor: run once after creating the single admin account.
create table if not exists public.schedule_state (
  id integer primary key check (id = 1),
  schedule jsonb not null,
  updated_at timestamptz not null default now(),
  updated_by uuid references auth.users(id)
);

create table if not exists public.schedule_admins (
  id integer primary key check (id = 1),
  user_id uuid not null unique references auth.users(id) on delete cascade
);

alter table public.schedule_state enable row level security;
alter table public.schedule_admins enable row level security;

-- Anyone can read the current schedule; only listed admin can change it.
drop policy if exists "Public can read schedule" on public.schedule_state;
create policy "Public can read schedule"
on public.schedule_state for select
to anon, authenticated
using (true);

drop policy if exists "Admin can insert schedule" on public.schedule_state;
create policy "Admin can insert schedule"
on public.schedule_state for insert
to authenticated
with check (exists (
  select 1 from public.schedule_admins a where a.user_id = auth.uid()
));

drop policy if exists "Admin can update schedule" on public.schedule_state;
create policy "Admin can update schedule"
on public.schedule_state for update
to authenticated
using (exists (
  select 1 from public.schedule_admins a where a.user_id = auth.uid()
))
with check (exists (
  select 1 from public.schedule_admins a where a.user_id = auth.uid()
));

-- Admin can only read their own allow-list row. No client-side insert/delete policies.
drop policy if exists "Admin can read own membership" on public.schedule_admins;
create policy "Admin can read own membership"
on public.schedule_admins for select
to authenticated
using (user_id = auth.uid());

grant select on public.schedule_state to anon, authenticated;
grant insert, update on public.schedule_state to authenticated;
grant select on public.schedule_admins to authenticated;

-- After creating the ONE admin user in Supabase Authentication, add their UUID:
-- insert into public.schedule_admins (id, user_id) values (1, 'PASTE-ADMIN-USER-UUID-HERE');
