DROP POLICY IF EXISTS "events signed in" ON public.tactical_events;
CREATE POLICY "events scoped" ON public.tactical_events FOR ALL TO authenticated
USING ((SELECT public.has_role((SELECT auth.uid()), 'instructor'::app_role)) OR scenario_id IN (SELECT public.accessible_scenario_ids()))
WITH CHECK ((SELECT public.has_role((SELECT auth.uid()), 'instructor'::app_role)) OR scenario_id IN (SELECT public.accessible_scenario_ids()));
CREATE INDEX IF NOT EXISTS tactical_events_scenario_id_idx ON public.tactical_events (scenario_id);

DROP POLICY IF EXISTS "scenarios read" ON public.scenarios;
CREATE POLICY "scenarios read" ON public.scenarios FOR SELECT TO authenticated
USING ((SELECT public.has_role((SELECT auth.uid()), 'instructor'::app_role)) OR id IN (SELECT public.accessible_scenario_ids()));