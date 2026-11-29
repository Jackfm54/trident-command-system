CREATE OR REPLACE FUNCTION public.accessible_scenario_ids()
RETURNS SETOF uuid LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT id FROM public.scenarios WHERE is_template OR created_by = auth.uid()
  UNION
  SELECT scenario_id FROM public.exercises
    WHERE scenario_id IS NOT NULL AND (status IN ('planning','active') OR id IN (SELECT public.user_exercise_ids()))
  UNION
  SELECT scenario_id FROM public.exercise_units
    WHERE scenario_id IS NOT NULL AND (exercise_id IN (SELECT public.open_exercise_ids()) OR exercise_id IN (SELECT public.user_exercise_ids()))
$$;
REVOKE EXECUTE ON FUNCTION public.accessible_scenario_ids() FROM public, anon;
GRANT EXECUTE ON FUNCTION public.accessible_scenario_ids() TO authenticated, service_role;

DROP POLICY IF EXISTS "contacts signed in" ON public.contacts;
CREATE POLICY "contacts scoped" ON public.contacts FOR ALL TO authenticated
  USING ((select public.has_role((select auth.uid()), 'instructor')) OR scenario_id IN (SELECT public.accessible_scenario_ids()))
  WITH CHECK ((select public.has_role((select auth.uid()), 'instructor')) OR scenario_id IN (SELECT public.accessible_scenario_ids()));