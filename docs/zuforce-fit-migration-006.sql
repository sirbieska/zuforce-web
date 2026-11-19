-- ZuForce Fit migration 006: detailed aerobic plans in calendar.
-- Safe additive columns, retains existing schedule rows and other training logs.
alter table public.fit_schedule
  add column if not exists cardio_activity text,
  add column if not exists cardio_minutes integer,
  add column if not exists cardio_incline_percent numeric(4,1);
alter table public.fit_schedule
  drop constraint if exists fit_schedule_cardio_activity_check;
alter table public.fit_schedule
  add constraint fit_schedule_cardio_activity_check check (
    cardio_activity is null or cardio_activity in ('treadmill_run','treadmill_walk','outdoor_walk','elliptical','stationary_bike')
  );
alter table public.fit_schedule
  drop constraint if exists fit_schedule_cardio_minutes_check;
alter table public.fit_schedule
  add constraint fit_schedule_cardio_minutes_check check (
    cardio_minutes is null or cardio_minutes between 1 and 300
  );
alter table public.fit_schedule
  drop constraint if exists fit_schedule_cardio_incline_check;
alter table public.fit_schedule
  add constraint fit_schedule_cardio_incline_check check (
    cardio_incline_percent is null or (
      cardio_incline_percent between 0 and 30
      and cardio_activity in ('treadmill_run','treadmill_walk')
    )
  );
-- Historical cardio calendar entries (created before migration 006) can remain without activity details.
-- Existing owner-only RLS for fit_schedule (migration 003) continues to apply.
