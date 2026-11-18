-- ZuForce Fit: execute in the Supabase SQL Editor.
-- Create the ONLY account from Supabase Authentication > Users > Add user.
-- Disable public signup in Authentication > Providers > Email.
create extension if not exists pgcrypto;
create table if not exists public.fit_food (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  day date not null,
  name text not null check (char_length(name) between 1 and 100),
  kcal numeric(9,1) not null check (kcal between 0 and 10000),
  protein numeric(9,1) not null check (protein between 0 and 1000),
  fat numeric(9,1) not null check (fat between 0 and 1000),
  carbs numeric(9,1) not null check (carbs between 0 and 1000),
  created_at timestamptz not null default now()
);
create table if not exists public.fit_weight (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  day date not null,
  kg numeric(6,1) not null check (kg between 30 and 400),
  waist numeric(6,1) check (waist between 30 and 250),
  created_at timestamptz not null default now()
);
create table if not exists public.fit_training (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  day date not null,
  kind text not null check (kind in ('A','B')),
  notes text not null default '' check (char_length(notes) <= 500),
  created_at timestamptz not null default now()
);
create index if not exists fit_food_owner_day on public.fit_food(user_id,day desc);
create index if not exists fit_weight_owner_day on public.fit_weight(user_id,day desc);
create index if not exists fit_training_owner_day on public.fit_training(user_id,day desc);
alter table public.fit_food enable row level security;
alter table public.fit_weight enable row level security;
alter table public.fit_training enable row level security;
revoke all on public.fit_food,public.fit_weight,public.fit_training from anon;
grant select,insert,delete on public.fit_food,public.fit_weight,public.fit_training to authenticated;
drop policy if exists fit_food_owner_select on public.fit_food;
drop policy if exists fit_food_owner_insert on public.fit_food;
drop policy if exists fit_food_owner_delete on public.fit_food;
create policy fit_food_owner_select on public.fit_food for select to authenticated using ((select auth.uid())=user_id);
create policy fit_food_owner_insert on public.fit_food for insert to authenticated with check ((select auth.uid())=user_id);
create policy fit_food_owner_delete on public.fit_food for delete to authenticated using ((select auth.uid())=user_id);
drop policy if exists fit_weight_owner_select on public.fit_weight;
drop policy if exists fit_weight_owner_insert on public.fit_weight;
drop policy if exists fit_weight_owner_delete on public.fit_weight;
create policy fit_weight_owner_select on public.fit_weight for select to authenticated using ((select auth.uid())=user_id);
create policy fit_weight_owner_insert on public.fit_weight for insert to authenticated with check ((select auth.uid())=user_id);
create policy fit_weight_owner_delete on public.fit_weight for delete to authenticated using ((select auth.uid())=user_id);
drop policy if exists fit_training_owner_select on public.fit_training;
drop policy if exists fit_training_owner_insert on public.fit_training;
drop policy if exists fit_training_owner_delete on public.fit_training;
create policy fit_training_owner_select on public.fit_training for select to authenticated using ((select auth.uid())=user_id);
create policy fit_training_owner_insert on public.fit_training for insert to authenticated with check ((select auth.uid())=user_id);
create policy fit_training_owner_delete on public.fit_training for delete to authenticated using ((select auth.uid())=user_id);
