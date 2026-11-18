-- ZuForce Fit migration 002 — safe, additive, preserves all existing entries.
-- Run in Supabase SQL Editor before testing the new thigh/biceps form.
alter table public.fit_weight
  add column if not exists thigh numeric(6,1),
  add column if not exists biceps numeric(6,1);
alter table public.fit_weight
  drop constraint if exists fit_weight_thigh_check;
alter table public.fit_weight
  add constraint fit_weight_thigh_check check (thigh between 20 and 150);
alter table public.fit_weight
  drop constraint if exists fit_weight_biceps_check;
alter table public.fit_weight
  add constraint fit_weight_biceps_check check (biceps between 15 and 100);
-- Existing RLS policies on fit_weight continue to apply.
