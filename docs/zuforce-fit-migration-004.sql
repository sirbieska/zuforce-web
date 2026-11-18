-- ZuForce Fit migration 004 — editing personal entries without deleting history.
-- Add UPDATE privileges and owner-only RLS. Existing data stays intact.
grant update on public.fit_food,public.fit_weight,public.fit_training,public.fit_exercise_sets to authenticated;
drop policy if exists fit_food_owner_update on public.fit_food;
create policy fit_food_owner_update on public.fit_food for update to authenticated
 using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
drop policy if exists fit_weight_owner_update on public.fit_weight;
create policy fit_weight_owner_update on public.fit_weight for update to authenticated
 using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
drop policy if exists fit_training_owner_update on public.fit_training;
create policy fit_training_owner_update on public.fit_training for update to authenticated
 using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
drop policy if exists fit_exercise_sets_update on public.fit_exercise_sets;
create policy fit_exercise_sets_update on public.fit_exercise_sets for update to authenticated
 using ((select auth.uid()) = user_id) with check (
   (select auth.uid()) = user_id and
   exists(select 1 from public.fit_training t where t.id=training_id and t.user_id=(select auth.uid()))
 );
