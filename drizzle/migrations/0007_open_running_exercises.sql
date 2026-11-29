CREATE OR REPLACE FUNCTION public.open_exercise_ids()
RETURNS SETOF uuid LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT id FROM public.exercises WHERE status IN ('planning','active','running')
$$;
DROP POLICY IF EXISTS "exercises read" ON public.exercises;
CREATE POLICY "exercises read" ON public.exercises FOR SELECT TO authenticated
  USING (status IN ('planning','active','running') OR id IN (SELECT public.user_exercise_ids()));
CREATE OR REPLACE FUNCTION public.accessible_scenario_ids()
RETURNS SETOF uuid LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT id FROM public.scenarios WHERE is_template OR created_by = auth.uid()
  UNION
  SELECT scenario_id FROM public.exercises
    WHERE scenario_id IS NOT NULL AND (status IN ('planning','active','running') OR id IN (SELECT public.user_exercise_ids()))
  UNION
  SELECT scenario_id FROM public.exercise_units
    WHERE scenario_id IS NOT NULL AND (exercise_id IN (SELECT public.open_exercise_ids()) OR exercise_id IN (SELECT public.user_exercise_ids()))
$$;