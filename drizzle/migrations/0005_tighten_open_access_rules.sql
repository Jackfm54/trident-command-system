CREATE OR REPLACE FUNCTION public.user_exercise_ids()
RETURNS SETOF uuid LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT DISTINCT eu.exercise_id FROM public.unit_members um
  JOIN public.exercise_units eu ON eu.id = um.unit_id
  WHERE um.user_id = auth.uid()
$$;
REVOKE EXECUTE ON FUNCTION public.user_exercise_ids() FROM public, anon;
GRANT EXECUTE ON FUNCTION public.user_exercise_ids() TO authenticated, service_role;

CREATE OR REPLACE FUNCTION public.open_exercise_ids()
RETURNS SETOF uuid LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT id FROM public.exercises WHERE status IN ('planning','active')
$$;
REVOKE EXECUTE ON FUNCTION public.open_exercise_ids() FROM public, anon;
GRANT EXECUTE ON FUNCTION public.open_exercise_ids() TO authenticated, service_role;

CREATE OR REPLACE FUNCTION public.shares_exercise_with(_other uuid)
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT EXISTS (SELECT 1 FROM public.unit_members um JOIN public.exercise_units eu ON eu.id = um.unit_id
    WHERE um.user_id = _other AND eu.exercise_id IN (SELECT public.user_exercise_ids()))
$$;
REVOKE EXECUTE ON FUNCTION public.shares_exercise_with(uuid) FROM public, anon;
GRANT EXECUTE ON FUNCTION public.shares_exercise_with(uuid) TO authenticated, service_role;

-- contacts
DROP POLICY IF EXISTS "demo open contacts" ON public.contacts;
CREATE POLICY "contacts signed in" ON public.contacts FOR ALL TO authenticated
  USING ((select auth.uid()) IS NOT NULL) WITH CHECK ((select auth.uid()) IS NOT NULL);

-- tactical events
DROP POLICY IF EXISTS "demo open events" ON public.tactical_events;
CREATE POLICY "events signed in" ON public.tactical_events FOR ALL TO authenticated
  USING ((select auth.uid()) IS NOT NULL) WITH CHECK ((select auth.uid()) IS NOT NULL);

-- scenarios
DROP POLICY IF EXISTS "demo open scenarios" ON public.scenarios;
CREATE POLICY "scenarios read" ON public.scenarios FOR SELECT TO authenticated
  USING ((select auth.uid()) IS NOT NULL);
CREATE POLICY "scenarios insert" ON public.scenarios FOR INSERT TO authenticated
  WITH CHECK (created_by = (select auth.uid()) OR (select public.has_role((select auth.uid()), 'instructor')));
CREATE POLICY "scenarios update" ON public.scenarios FOR UPDATE TO authenticated
  USING (created_by = (select auth.uid()) OR (select public.has_role((select auth.uid()), 'instructor')))
  WITH CHECK (created_by = (select auth.uid()) OR (select public.has_role((select auth.uid()), 'instructor')));
CREATE POLICY "scenarios delete" ON public.scenarios FOR DELETE TO authenticated
  USING (created_by = (select auth.uid()) OR (select public.has_role((select auth.uid()), 'instructor')));

-- exercises
DROP POLICY IF EXISTS "exercises read" ON public.exercises;
CREATE POLICY "exercises read" ON public.exercises FOR SELECT TO authenticated
  USING (status IN ('planning','active') OR id IN (SELECT public.user_exercise_ids()));

-- exercise units
DROP POLICY IF EXISTS "units read" ON public.exercise_units;
CREATE POLICY "units read" ON public.exercise_units FOR SELECT TO authenticated
  USING (exercise_id IN (SELECT public.open_exercise_ids()) OR exercise_id IN (SELECT public.user_exercise_ids()));

-- commands
DROP POLICY IF EXISTS "commands read" ON public.exercise_commands;
CREATE POLICY "commands read" ON public.exercise_commands FOR SELECT TO authenticated
  USING (exercise_id IN (SELECT public.user_exercise_ids()) OR (select public.has_role((select auth.uid()), 'instructor')));

-- unit members
DROP POLICY IF EXISTS "members read" ON public.unit_members;
CREATE POLICY "members read" ON public.unit_members FOR SELECT TO authenticated
  USING (user_id = (select auth.uid())
    OR unit_id IN (SELECT id FROM public.exercise_units WHERE exercise_id IN (SELECT public.open_exercise_ids()))
    OR (select public.has_role((select auth.uid()), 'instructor')));

-- profiles
DROP POLICY IF EXISTS "profiles readable" ON public.profiles;
CREATE POLICY "profiles readable" ON public.profiles FOR SELECT TO authenticated
  USING (id = (select auth.uid())
    OR (select public.has_role((select auth.uid()), 'instructor'))
    OR public.shares_exercise_with(id));