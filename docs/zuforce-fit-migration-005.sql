-- ZuForce Fit 005: aerobic sessions + timed plank. Additive migration: existing history remains.
alter table public.fit_exercise_sets
 add column if not exists duration_seconds integer;
alter table public.fit_exercise_sets
 drop constraint if exists fit_exercise_sets_duration_seconds_check;
alter table public.fit_exercise_sets
 add constraint fit_exercise_sets_duration_seconds_check
 check (duration_seconds is null or duration_seconds between 1 and 3600);

create table if not exists public.fit_cardio (
 id uuid primary key default gen_random_uuid(),
 user_id uuid not null references auth.users(id) on delete cascade,
 training_id uuid null references public.fit_training(id) on delete cascade,
 day date not null,
 activity text not null check (activity in ('treadmill_run','treadmill_walk','outdoor_walk','elliptical','stationary_bike')),
 minutes integer not null check (minutes between 1 and 300),
 incline_percent numeric(4,1) null check (incline_percent between 0 and 30),
 notes text not null default '' check (char_length(notes) <= 300),
 created_at timestamptz not null default now(),
 constraint fit_cardio_incline_only_treadmill check (incline_percent is null or activity in ('treadmill_run','treadmill_walk'))
);
create index if not exists fit_cardio_owner_day on public.fit_cardio(user_id,day desc);
create index if not exists fit_cardio_training on public.fit_cardio(training_id);
alter table public.fit_cardio enable row level security;
revoke all on public.fit_cardio from anon;
grant select,insert,update,delete on public.fit_cardio to authenticated;
drop policy if exists fit_cardio_select on public.fit_cardio;
drop policy if exists fit_cardio_insert on public.fit_cardio;
drop policy if exists fit_cardio_update on public.fit_cardio;
drop policy if exists fit_cardio_delete on public.fit_cardio;
create policy fit_cardio_select on public.fit_cardio
 for select to authenticated using ((select auth.uid())=user_id);
create policy fit_cardio_insert on public.fit_cardio
 for insert to authenticated with check (
  (select auth.uid())=user_id and
  (training_id is null or exists(select 1 from public.fit_training t where t.id=training_id and t.user_id=(select auth.uid())))
 );
create policy fit_cardio_update on public.fit_cardio
 for update to authenticated using ((select auth.uid())=user_id)
 with check (
  (select auth.uid())=user_id and
  (training_id is null or exists(select 1 from public.fit_training t where t.id=training_id and t.user_id=(select auth.uid())))
 );
create policy fit_cardio_delete on public.fit_cardio
 for delete to authenticated using ((select auth.uid())=user_id);

-- Permit cardio-only scheduled days (kind C), preserve current A/B plans.
alter table public.fit_schedule drop constraint if exists fit_schedule_kind_check;
alter table public.fit_schedule add constraint fit_schedule_kind_check check (kind in ('A','B','C'));
