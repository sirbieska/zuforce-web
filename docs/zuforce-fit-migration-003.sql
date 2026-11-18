-- ZuForce Fit migration 003: exercise sets and training calendar.
-- Existing training sessions and measurements remain unchanged.
create table if not exists public.fit_exercise_sets (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  training_id uuid not null references public.fit_training(id) on delete cascade,
  exercise text not null check (char_length(exercise) between 1 and 120),
  set_number integer not null check (set_number between 1 and 20),
  repetitions integer not null check (repetitions between 0 and 200),
  weight_kg numeric(7,2) not null check (weight_kg between 0 and 1000),
  created_at timestamptz not null default now()
);
create index if not exists fit_exercise_sets_owner_session on public.fit_exercise_sets(user_id,training_id);
create index if not exists fit_exercise_sets_owner_name on public.fit_exercise_sets(user_id,exercise);
create table if not exists public.fit_schedule (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  day date not null,
  kind text not null check (kind in ('A','B')),
  created_at timestamptz not null default now(),
  unique (user_id, day)
);
create index if not exists fit_schedule_owner_day on public.fit_schedule(user_id,day);
alter table public.fit_exercise_sets enable row level security;
alter table public.fit_schedule enable row level security;
revoke all on public.fit_exercise_sets, public.fit_schedule from anon;
grant select,insert,delete on public.fit_exercise_sets, public.fit_schedule to authenticated;
drop policy if exists fit_exercise_sets_select on public.fit_exercise_sets;
drop policy if exists fit_exercise_sets_insert on public.fit_exercise_sets;
drop policy if exists fit_exercise_sets_delete on public.fit_exercise_sets;
create policy fit_exercise_sets_select on public.fit_exercise_sets
 for select to authenticated using ((select auth.uid())=user_id);
create policy fit_exercise_sets_insert on public.fit_exercise_sets
 for insert to authenticated with check (
   (select auth.uid())=user_id
   and exists (select 1 from public.fit_training t
     where t.id=training_id and t.user_id=(select auth.uid()))
 );
create policy fit_exercise_sets_delete on public.fit_exercise_sets
 for delete to authenticated using ((select auth.uid())=user_id);
drop policy if exists fit_schedule_select on public.fit_schedule;
drop policy if exists fit_schedule_insert on public.fit_schedule;
drop policy if exists fit_schedule_delete on public.fit_schedule;
create policy fit_schedule_select on public.fit_schedule for select to authenticated
 using ((select auth.uid())=user_id);
create policy fit_schedule_insert on public.fit_schedule for insert to authenticated
 with check ((select auth.uid())=user_id);
create policy fit_schedule_delete on public.fit_schedule for delete to authenticated
 using ((select auth.uid())=user_id);

-- Upserting an existing calendar day needs UPDATE permission and owner checks.
grant update on public.fit_schedule to authenticated;
drop policy if exists fit_schedule_update on public.fit_schedule;
create policy fit_schedule_update on public.fit_schedule for update to authenticated
 using ((select auth.uid())=user_id)
 with check ((select auth.uid())=user_id);
