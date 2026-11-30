begin;
create table if not exists public.fit_favorite_meals (
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null check (char_length(trim(name)) between 1 and 100),
  name_key text generated always as (lower(trim(regexp_replace(name, '[[:space:]]+', ' ', 'g')))) stored,
  kcal numeric(9,1) not null check (kcal between 0 and 10000),
  protein numeric(9,1) not null check (protein between 0 and 1000),
  fat numeric(9,1) not null check (fat between 0 and 1000),
  carbs numeric(9,1) not null check (carbs between 0 and 1000),
  primary key (user_id, name_key)
);
alter table public.fit_favorite_meals enable row level security;
revoke all on public.fit_favorite_meals from public, anon;
grant select, insert, update on public.fit_favorite_meals to authenticated;
drop policy if exists own_favorites on public.fit_favorite_meals;
create policy own_favorites on public.fit_favorite_meals to authenticated
using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));

create or replace function public.fit_remember_meal() returns trigger
language plpgsql security invoker set search_path = '' as $$
begin
  if trim(new.name) <> '' and new.name !~* 'cheat[[:space:]-]*meal' then
    insert into public.fit_favorite_meals (user_id,name,kcal,protein,fat,carbs)
    values (new.user_id,new.name,new.kcal,new.protein,new.fat,new.carbs)
    on conflict (user_id,name_key) do update set
      name=excluded.name,kcal=excluded.kcal,protein=excluded.protein,fat=excluded.fat,carbs=excluded.carbs;
  end if;
  return new;
end;
$$;
drop trigger if exists fit_remember_meal on public.fit_food;
create trigger fit_remember_meal after insert or update of name,kcal,protein,fat,carbs
on public.fit_food for each row execute function public.fit_remember_meal();

insert into public.fit_favorite_meals (user_id,name,kcal,protein,fat,carbs)
select distinct on (user_id, lower(trim(regexp_replace(name,'[[:space:]]+',' ','g'))))
  user_id,name,kcal,protein,fat,carbs from public.fit_food
where trim(name) <> '' and name !~* 'cheat[[:space:]-]*meal'
order by user_id,lower(trim(regexp_replace(name,'[[:space:]]+',' ','g'))),day desc,created_at desc,id desc
on conflict do nothing;
commit;