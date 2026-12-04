/**
 * Puesto Maestro independiente de los buques: administra ejercicios, escenarios, formaciones y participantes. Mantiene el simulador central del teatro integrado mientras la pantalla está abierta y el ejercicio está running; guarda los daños antes de que las consolas los reflejen.
 */

import { LanguageSelector } from "@/components/LanguageSelector";
import { InstructorConsole } from "@/components/tactical/InstructorConsole";
import {
  t as tr,
  translateText,
  locale,
  useLanguage,
  localizePrintHTML,
} from "@/lib/i18n";
import logoAsset from "@/assets/poseidon.jpeg.asset.json";
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import {
  THREATS,
  PLATFORM_LABEL,
  waveFromThreats,
  attackerSeedAt,
  advanceToward,
  distTo,
  toXY,
  applyUnitImpact,
} from "@/lib/combatEngine";
import { advanceContact, generateRandomContact } from "@/lib/simulator";
import { unitRepairState } from "@/lib/combatSystems";
import { useRef } from "react";
import type { Contact } from "@/types/tactical";
import { PLATFORM_BY_DOMAIN } from "@/lib/simulator";
import { DOMAIN_META, Domain } from "@/types/tactical";
import {
  Play,
  Square,
  Plus,
  Rocket,
  FileText,
  Printer,
  Monitor,
  LogOut,
  Trash2,
} from "lucide-react";

/**
 * Ejercicio compartido con estado, modo, teatro común opcional y fechas de inicio/finalización.
 */
type Exercise = {
  id: string;
  name: string;
  status: string;
  mode: string;
  scenario_id: string | null;
  started_at: string | null;
  ended_at: string | null;
  created_at: string;
};
/**
 * Buque participante: escenario, posición en NM desde el centro, recursos porcentuales, munición, contadores y fecha de actualización.
 */
type Unit = {
  id: string;
  exercise_id: string;
  name: string;
  scenario_id: string | null;
  status: string;
  hull_integrity: number;
  propulsion: number;
  power: number;
  alert_level: string;
  kills: number;
  impacts: number;
  shots: number;
  ammo_pct: number;
  updated_at: string;
  pos_x_nm: number;
  pos_y_nm: number;
};
/**
 * Asignación persistida de usuario a buque y puesto; no contiene credenciales de inicio de sesión.
 */
type Member = { id: string; unit_id: string; user_id: string; station: string };
/**
 * Plantilla/escenario leído por el Maestro, con dominio, amenaza y filas de contactos configuradas.
 */
type Scn = {
  id: string;
  name: string;
  domain: string;
  threat_level: string;
  threats: any;
  is_template: boolean;
};
/**
 * Fila del constructor: plataforma, dominio, cantidad y marca hostile que indica si genera un atacante admitido.
 */
type ThreatRow = {
  platform: string;
  domain: Domain;
  count: number;
  hostile: boolean;
};

/**
 * Etiquetas de puestos para informes y enlaces; sus claves coinciden con station guardado.
 */
const STATION_LABEL: Record<string, string> = {
  command: "Mando",
  aaw: "AAW",
  asuw: "ASuW",
  asw: "ASW",
  ew: "EW",
};
/**
 * Etiquetas y clases de estado active/out_of_action/sunk para las tarjetas del Maestro.
 */
const STATUS_META: Record<string, { label: string; cls: string }> = {
  active: {
    label: "EN COMBATE",
    cls: "text-threat-friend border-threat-friend",
  },
  out_of_action: {
    label: "FUERA DE COMBATE",
    cls: "text-primary border-primary",
  },
  sunk: {
    label: "HUNDIDO",
    cls: "text-destructive border-destructive animate-blink-alert",
  },
};

/**
 * Calcula y redondea derribos × 10 − impactos × 15 + casco × 0,5 − 50 si hundido; se usa para ordenar el informe y no modifica la unidad.
 */
export const unitScore = (u: Unit) =>
  Math.round(
    u.kills * 10 -
      u.impacts * 15 +
      Number(u.hull_integrity) * 0.5 +
      (u.status === "sunk" ? -50 : 0),
  );

/**
 * Devuelve una barra de porcentaje y su etiqueta; cambia el color por umbrales 70 y 40. No modifica ni calcula daños.
 */
function Bar({ v, label }: { v: number; label: string }) {
  useLanguage();
  const c =
    v > 70 ? "bg-threat-friend" : v > 40 ? "bg-primary" : "bg-destructive";
  return (
    <div>
      <div className="flex justify-between text-[10px] font-mono text-muted-foreground">
        <span>{label}</span>
        <span>{Math.round(v)}%</span>
      </div>
      <div className="h-1 bg-secondary">
        <div
          className={`h-full ${c}`}
          style={{ width: `${Math.max(0, v)}%` }}
        />
      </div>
    </div>
  );
}

/**
 * Puesto Maestro independiente de los buques: administra ejercicios, escenarios, formaciones y participantes. Mantiene el simulador central del teatro integrado mientras la pantalla está abierta y el ejercicio está running; guarda los daños antes de que las consolas los reflejen.
 */
export default function Master() {
  useLanguage();
  const { user, displayName, signOut } = useAuth();
  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [exId, setExId] = useState<string | null>(null);
  const [units, setUnits] = useState<Unit[]>([]);
  const [exerciseToDelete, setExerciseToDelete] = useState<Exercise | null>(null);
  const [deletingExercise, setDeletingExercise] = useState(false);
  const [toDelete, setToDelete] = useState<Unit | null>(null);
  const [toDeleteScn, setToDeleteScn] = useState<Scn | null>(null);
  const [members, setMembers] = useState<Member[]>([]);
  const [names, setNames] = useState<Record<string, string>>({});
  const [templates, setTemplates] = useState<Scn[]>([]);
  const [events, setEvents] = useState<any[]>([]);
  const [contactCounts, setContactCounts] = useState<
    Record<string, Record<string, number>>
  >({});
  const [newEx, setNewEx] = useState("");
  const [newMode, setNewMode] = useState<"independent" | "integrated">(
    "integrated",
  );
  const [newUnit, setNewUnit] = useState({
    name: "",
    template: "",
    bearing: 0,
    dist: 0,
  });
  const [seedTpl, setSeedTpl] = useState("");
  const [fleetContacts, setFleetContacts] = useState<Contact[]>([]);
  const fcRef = useRef<Contact[]>([]);
  // Amenazas retiradas tras impacto: evita que reaparezcan durante consultas de respaldo.
  const resolvedImpactIdsRef = useRef<Set<string>>(new Set());
  const unitsRef = useRef<Unit[]>([]);
  const [raid, setRaid] = useState<{ platform: string; count: number }>({
    platform: THREATS[0].platform,
    count: 2,
  });
  const [showReport, setShowReport] = useState(false);
  // scenario builder
  const [sb, setSb] = useState({
    name: "",
    domain: "mixed",
    threat_level: "high",
  });
  const [sbThreats, setSbThreats] = useState<ThreatRow[]>([]);
  const [sbPick, setSbPick] = useState<ThreatRow>({
    platform: "frigate",
    domain: "surface",
    count: 1,
    hostile: false,
  });

  const ex = exercises.find((e) => e.id === exId) ?? null;

  /**
   * Consulta ejercicios del más reciente al más antiguo y actualiza la lista; selecciona el primero únicamente cuando no hay ejercicio elegido.
   */
  const loadExercises = () =>
    supabase
      .from("exercises")
      .select("*")
      .order("created_at", { ascending: false })
      .then(({ data }) => {
        setExercises((data ?? []) as Exercise[]);
        if (!exId && data?.length) setExId(data[0].id);
      });
  /**
   * Consulta escenarios is_template y los ordena por creación para los selectores y el constructor.
   */
  const loadTemplates = () =>
    supabase
      .from("scenarios")
      .select("*")
      .eq("is_template", true)
      .order("created_at")
      .then(({ data }) => setTemplates((data ?? []) as Scn[]));

  /**
   * Carga ejercicios, plantillas y nombres de perfiles al abrir el Puesto Maestro.
   */
  useEffect(() => {
    loadExercises();
    loadTemplates();
    supabase
      .from("profiles")
      .select("id, display_name")
      .then(({ data }) => {
        setNames(
          Object.fromEntries((data ?? []).map((p) => [p.id, p.display_name])),
        );
      });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /**
   * Sigue buques y miembros del ejercicio por canal en vivo y consulta de respaldo cada tres segundos; elimina canal e intervalo al cambiar de ejercicio.
   */
  useEffect(() => {
    if (!exId) return;
    /**
     * Carga buques del ejercicio elegido y después sus miembros; la usan la carga inicial, el canal en vivo y la consulta de respaldo.
     */
    const load = async () => {
      const { data: u } = await supabase
        .from("exercise_units")
        .select("*")
        .eq("exercise_id", exId)
        .order("created_at");
      const list = (u ?? []) as Unit[];
      setUnits(list);
      const ids = list.map((x) => x.id);
      if (ids.length) {
        const { data: m } = await supabase
          .from("unit_members")
          .select("*")
          .in("unit_id", ids);
        setMembers((m ?? []) as Member[]);
      } else setMembers([]);
    };
    load();
    const ch = supabase
      .channel(`master-${exId}`)
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "exercise_units",
          filter: `exercise_id=eq.${exId}`,
        },
        load,
      )
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "unit_members" },
        load,
      )
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "exercises" },
        loadExercises,
      )
      .subscribe();
    const poll = window.setInterval(load, 3000);
    return () => {
      window.clearInterval(poll);
      supabase.removeChannel(ch);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [exId]);

  // Live picture: contact counts + combined event feed (poll every 4s)
  /**
   * Actualiza conteos y bitácora combinada cada cuatro segundos usando los escenarios de las unidades; vacía la vista si no hay escenarios.
   */
  useEffect(() => {
    const scnIds = units.map((u) => u.scenario_id).filter(Boolean) as string[];
    if (!scnIds.length) {
      setEvents([]);
      setContactCounts({});
      return;
    }
    /**
     * Consulta contactos y hasta 60 eventos de los escenarios de los buques; actualiza conteos por dominio/hostilidad y bitácora de flota. Se repite cada cuatro segundos.
     */
    const tick = async () => {
      const [{ data: cs }, { data: ev }] = await Promise.all([
        supabase
          .from("contacts")
          .select("scenario_id, domain, classification")
          .in("scenario_id", scnIds),
        supabase
          .from("tactical_events")
          .select("*")
          .in("scenario_id", scnIds)
          .order("created_at", { ascending: false })
          .limit(60),
      ]);
      const counts: Record<string, Record<string, number>> = {};
      (cs ?? []).forEach((c) => {
        const k = c.scenario_id!;
        counts[k] = counts[k] ?? {};
        counts[k][c.domain] = (counts[k][c.domain] ?? 0) + 1;
        if (c.classification === "hostile")
          counts[k].hostile = (counts[k].hostile ?? 0) + 1;
      });
      setContactCounts(counts);
      setEvents(ev ?? []);
    };
    tick();
    const id = window.setInterval(tick, 4000);
    return () => window.clearInterval(id);
  }, [units.map((u) => u.scenario_id).join(",")]); // eslint-disable-line react-hooks/exhaustive-deps

  /**
   * Construye un mapa de escenario a nombre de buque para las etiquetas de eventos; cuando varios buques comparten escenario la última unidad del mapa determina esa etiqueta.
   */
  const unitByScenario = useMemo(
    () => Object.fromEntries(units.map((u) => [u.scenario_id, u.name])),
    [units],
  );

  /**
   * Valida nombre y sesión; crea primero un teatro común en modo integrado y luego el ejercicio. Selecciona el nuevo ejercicio y refresca la lista; comunica cualquier error de inserción.
   */
  const createExercise = async () => {
    if (!newEx.trim() || !user) return;
    let scenario_id: string | null = null;
    if (newMode === "integrated") {
      const { data: scn, error: e0 } = await supabase
        .from("scenarios")
        .insert({
          name: `${newEx.trim()} · Teatro común`,
          domain: "mixed",
          threat_level: "high",
          is_template: false,
          created_by: user.id,
        })
        .select()
        .single();
      if (e0) return toast.error(e0.message);
      scenario_id = scn.id;
    }
    const { data, error } = await supabase
      .from("exercises")
      .insert({
        name: newEx.trim(),
        created_by: user.id,
        mode: newMode,
        scenario_id,
      })
      .select()
      .single();
    if (error) return toast.error(error.message);
    setNewEx("");
    setExId(data.id);
    loadExercises();
    toast.success(tr("Ejercicio creado"));
  };

  /**
   * Borra el ejercicio elegido y evita solicitudes simultáneas. Las relaciones en la base de datos eliminan buques, puestos y órdenes dependientes; si estaba seleccionado limpia la vista y pasa al siguiente ejercicio.
   */
  const removeExercise = async (exercise: Exercise) => {
    if (deletingExercise) return;
    setDeletingExercise(true);
    const { error } = await supabase
      .from("exercises")
      .delete()
      .eq("id", exercise.id);
    setDeletingExercise(false);
    if (error) return toast.error(error.message);

    const remaining = exercises.filter((item) => item.id !== exercise.id);
    setExercises(remaining);
    setExerciseToDelete(null);
    if (exId === exercise.id) {
      setExId(remaining[0]?.id ?? null);
      setUnits([]);
      setMembers([]);
      setEvents([]);
      setFleetContacts([]);
      fcRef.current = [];
      setShowReport(false);
    }
    toast.success(tr("Ejercicio {0} eliminado", exercise.name));
  };

  /**
   * Convierte marcación/distancia a x este e y norte y crea el buque. En integrado comparte el escenario común; en independiente crea un escenario propio basado en la plantilla elegida.
   */
  const addUnit = async () => {
    if (!ex || !newUnit.name.trim())
      return toast.warning(tr("Escriba el nombre del buque"));
    const b = (newUnit.bearing * Math.PI) / 180;
    const pos = {
      pos_x_nm: newUnit.dist * Math.sin(b),
      pos_y_nm: newUnit.dist * Math.cos(b),
    };
    if (ex.mode === "integrated") {
      const { error } = await supabase
        .from("exercise_units")
        .insert({
          exercise_id: ex.id,
          name: newUnit.name.trim(),
          scenario_id: ex.scenario_id,
          ...pos,
        });
      if (error) return toast.error(error.message);
      setNewUnit({ ...newUnit, name: "" });
      return toast.success(
        tr(
          "Buque {0} posicionado a {1} NM / {2}°",
          newUnit.name,
          newUnit.dist,
          newUnit.bearing,
        ),
      );
    }
    const tpl = templates.find((t) => t.id === newUnit.template);
    const { data: scn, error: e1 } = await supabase
      .from("scenarios")
      .insert({
        name: `${ex.name} · ${newUnit.name.trim()}`,
        description: tpl ? `Basado en ${tpl.name}` : "Escenario de ejercicio",
        domain: tpl?.domain ?? "mixed",
        threat_level: tpl?.threat_level ?? "medium",
        threats: tpl?.threats ?? [],
        is_template: false,
        created_by: user?.id,
      })
      .select()
      .single();
    if (e1) return toast.error(e1.message);
    const { error } = await supabase
      .from("exercise_units")
      .insert({
        exercise_id: ex.id,
        name: newUnit.name.trim(),
        scenario_id: scn.id,
        ...pos,
      });
    if (error) return toast.error(error.message);
    setNewUnit({ ...newUnit, name: "" });
    toast.success(tr("Buque {0} añadido", newUnit.name));
  };

  /**
   * Retira la referencia de objetivo de sus contactos y elimina el buque. Las relaciones eliminan los puestos dependientes; actualiza la lista local y muestra errores si falla el borrado.
   */
  const removeUnit = async (u: Unit) => {
    setToDelete(null);
    await supabase
      .from("contacts")
      .update({ target_unit_id: null })
      .eq("target_unit_id", u.id);
    const { error } = await supabase
      .from("exercise_units")
      .delete()
      .eq("id", u.id);
    if (error) return toast.error(error.message);
    setUnits((prev: any[]) => prev.filter((x) => x.id !== u.id));
    toast.success(tr("Buque {0} eliminado", u.name));
  };

  /**
   * Elimina la definición del escenario elegido y la retira de la lista de plantillas tras confirmar éxito; no inicia un nuevo ejercicio.
   */
  const removeScenario = async (s: Scn) => {
    setToDeleteScn(null);
    const { error } = await supabase.from("scenarios").delete().eq("id", s.id);
    if (error) return toast.error(error.message);
    setTemplates((prev) => prev.filter((x) => x.id !== s.id));
    toast.success(tr("Escenario {0} eliminado", s.name));
  };

  /**
   * Cambia a running/ended, actualiza fechas y comunica start/end a los puestos. Antes de iniciar elimina amenazas hostiles attacking/engaged del intento anterior; al finalizar abre el informe.
   */
  const setStatus = async (status: "running" | "ended") => {
    if (!ex || !user) return;
    if (status === "running") {
      // Fresh start: purge leftover hostile threats from the previous run
      const sids = Array.from(
        new Set(
          [ex.scenario_id, ...unitsRef.current.map((u) => u.scenario_id)].filter(
            Boolean,
          ) as string[],
        ),
      );
      if (sids.length)
        await supabase
          .from("contacts")
          .delete()
          .in("scenario_id", sids)
          .eq("classification", "hostile")
          .in("status", ["attacking", "engaged"]);
      fcRef.current = fcRef.current.filter(
        (c) =>
          !(
            c.classification === "hostile" &&
            (c.status === "attacking" || c.status === "engaged")
          ),
      );
      setFleetContacts(fcRef.current);
    }
    await supabase
      .from("exercises")
      .update(
        status === "running"
          ? { status, started_at: new Date().toISOString(), ended_at: null }
          : { status, ended_at: new Date().toISOString() },
      )
      .eq("id", ex.id);
    await supabase
      .from("exercise_commands")
      .insert({
        exercise_id: ex.id,
        unit_id: null,
        command_type: status === "running" ? "start" : "end",
        created_by: user.id,
      });
    toast.success(
      status === "running"
        ? tr("Ejercicio iniciado")
        : tr("Ejercicio finalizado"),
    );
    if (status === "ended") setShowReport(true);
    loadExercises();
  };

  /**
   * Recibe buques objetivo, omite hundidos o sin escenario y guarda amenazas de la plataforma/cantidad elegidas. En integrado las posiciona alrededor de cada buque; en independiente usa su escenario local. Escribe bitácora y órdenes raid incluso sin consolas conectadas.
   */
  const launchRaid = async (targets: Unit[]) => {
    if (!ex || !user) return;
    const live = targets.filter((u) => u.status !== "sunk" && u.scenario_id);
    if (!live.length)
      return toast.warning(tr("No hay buques a flote para atacar"));
    const threats = [{ platform: raid.platform, count: raid.count }];
    if (ex.mode === "integrated" && ex.scenario_id) {
      for (const u of live) {
        const wave = threats
          .flatMap((t) =>
            Array.from({ length: Math.min(20, t.count) }, () =>
              attackerSeedAt(
                ex.scenario_id!,
                t.platform,
                u.id,
                Number(u.pos_x_nm),
                Number(u.pos_y_nm),
              ),
            ),
          )
          .filter(Boolean) as any[];
        await supabase.from("contacts").insert(wave);
        await supabase.from("tactical_events").insert({
          scenario_id: ex.scenario_id,
          event_type: "raid",
          domain: "mixed",
          severity: "critical",
          message: `🚨 RAID DEL INSTRUCTOR · ${wave.length}× ${PLATFORM_LABEL[raid.platform]} contra ${u.name}`,
        });
        await supabase
          .from("exercise_commands")
          .insert({
            exercise_id: ex.id,
            unit_id: u.id,
            command_type: "raid",
            payload: { threats },
            created_by: user.id,
          });
      }
      return toast.error(tr("Raid lanzado contra {0} buque(s)", live.length));
    }
    for (const u of live) {
      // Insert threats directly so the raid arrives even if the ship console is momentarily disconnected
      const wave = waveFromThreats(u.scenario_id!, threats);
      await supabase.from("contacts").insert(wave);
      await supabase.from("tactical_events").insert({
        scenario_id: u.scenario_id,
        event_type: "raid",
        domain: "mixed",
        severity: "critical",
        message: `🚨 RAID DEL INSTRUCTOR · ${wave.length}× ${PLATFORM_LABEL[raid.platform]} inbound`,
      });
      await supabase
        .from("exercise_commands")
        .insert({
          exercise_id: ex.id,
          unit_id: u.id,
          command_type: "raid",
          payload: { threats },
          created_by: user.id,
        });
    }
    toast.error(tr("Raid lanzado contra {0} buque(s)", live.length));
  };

  /**
   * Guarda primero la reparación completa y munición mediante unitRepairState, lee el resultado y actualiza la vista; solo después envía reset a las consolas. Así un buque sin operadores también queda reparado.
   */
  const resetUnit = async (u: Unit) => {
    if (!ex || !user) return;
    const { data: repaired, error } = await supabase
      .from("exercise_units")
      .update({ ...unitRepairState(), updated_at: new Date().toISOString() })
      .eq("id", u.id)
      .eq("exercise_id", ex.id)
      .select("*")
      .single();
    if (error || !repaired) {
      toast.error(error?.message ?? tr("Error"));
      return;
    }
    unitsRef.current = unitsRef.current.map((unit) => unit.id === u.id ? repaired : unit);
    setUnits((previous) => previous.map((unit) => unit.id === u.id ? repaired : unit));
    const { error: commandError } = await supabase
      .from("exercise_commands")
      .insert({
        exercise_id: ex.id,
        unit_id: u.id,
        command_type: "reset",
        created_by: user.id,
      });
    if (commandError) toast.error(commandError.message);
    toast.success(tr("{0} reparado · en servicio", u.name));
  };

  /**
   * Valida nombre y al menos una fila de contactos, guarda una plantilla con autor y amenazas, limpia el formulario y recarga las plantillas.
   */
  const saveScenario = async () => {
    if (!sb.name.trim()) return toast.warning(tr("Nombre del escenario"));
    if (!sbThreats.length)
      return toast.warning(tr("Agregue al menos un contacto"));
    const { error } = await supabase
      .from("scenarios")
      .insert({
        ...sb,
        name: sb.name.trim(),
        threats: sbThreats,
        is_template: true,
        created_by: user?.id,
        description: `Escenario personalizado · ${sbThreats.reduce((a, t) => a + t.count, 0)} contactos`,
      });
    if (error) return toast.error(error.message);
    toast.success(tr("Escenario guardado"));
    setSb({ name: "", domain: "mixed", threat_level: "high" });
    setSbThreats([]);
    loadTemplates();
  };

  unitsRef.current = units;

  const [formation, setFormation] = useState({
    type: "circle",
    spacing: 3,
    axis: 0,
  });
  /**
   * Calcula posiciones según círculo, columna, línea, cuña, escalón o diamante. Usa el primer buque como guía, separación en NM y eje en grados, rota los desplazamientos y los guarda en cada unidad.
   */
  const applyFormation = async () => {
    if (!units.length) return toast.warning(tr("Añada buques primero"));
    const { type, spacing: d, axis } = formation;
    const n = units.length;
    // offsets in formation frame: f = forward along axis, r = to starboard
    const offs: { f: number; r: number }[] = units.map((_, i) => {
      if (i === 0) return { f: 0, r: 0 }; // guide / flagship at centre
      const k = Math.ceil(i / 2),
        side = i % 2 ? 1 : -1;
      switch (type) {
        case "column":
          return { f: -i * d, r: 0 };
        case "line":
          return { f: 0, r: side * k * d };
        case "wedge":
          return { f: -k * d, r: side * k * d };
        case "echelon":
          return { f: -i * d, r: i * d };
        case "diamond":
          return (
            [
              { f: d, r: 0 },
              { f: 0, r: d },
              { f: 0, r: -d },
              { f: -d, r: 0 },
            ][(i - 1) % 4] && {
              ...[
                { f: d, r: 0 },
                { f: 0, r: d },
                { f: 0, r: -d },
                { f: -d, r: 0 },
              ][(i - 1) % 4],
              f: [d, 0, 0, -d][(i - 1) % 4] * Math.ceil(i / 4),
            }
          );
        default: {
          const a = ((i - 1) / Math.max(1, n - 1)) * 2 * Math.PI;
          return { f: Math.cos(a) * d, r: Math.sin(a) * d };
        } // circle (AAW screen)
      }
    });
    const ax = (axis * Math.PI) / 180;
    await Promise.all(
      units.map((u, i) => {
        const { f, r } = offs[i];
        const x = f * Math.sin(ax) + r * Math.cos(ax);
        const y = f * Math.cos(ax) - r * Math.sin(ax);
        return supabase
          .from("exercise_units")
          .update({ pos_x_nm: x, pos_y_nm: y })
          .eq("id", u.id);
      }),
    );
    toast.success(tr("Formación aplicada · {0} como guía", units[0].name));
  };

  /**
   * Reemplaza todos los contactos del teatro común por los de la plantilla o una cantidad aleatoria. Cuando una amenaza ataca y hay buques a flote, le asigna objetivo y posición alrededor de ese buque; registra la nueva siembra.
   */
  const seedTheatre = async () => {
    if (!ex?.scenario_id) return;
    const tpl = templates.find((t) => t.id === seedTpl);
    const sid = ex.scenario_id;
    const live = units.filter((u) => u.status !== "sunk");
    const threats: any[] = Array.isArray(tpl?.threats) ? tpl!.threats : [];
    let seeds: any[];
    if (threats.length) {
      seeds = threats.flatMap((t: any) =>
        Array.from({ length: Math.min(20, t.count) }, () => {
          const tgt = live[Math.floor(Math.random() * live.length)];
          return (
            (t.hostile &&
              tgt &&
              attackerSeedAt(
                sid,
                t.platform,
                tgt.id,
                Number(tgt.pos_x_nm),
                Number(tgt.pos_y_nm),
              )) || {
              ...generateRandomContact(sid, t.domain),
              domain: t.domain,
              platform_type: t.platform,
            }
          );
        }),
      );
    } else {
      const n =
        tpl?.threat_level === "critical"
          ? 10
          : tpl?.threat_level === "high"
            ? 8
            : 6;
      const dom =
        tpl && tpl.domain !== "mixed" ? (tpl.domain as Domain) : undefined;
      seeds = Array.from({ length: n }, () => generateRandomContact(sid, dom));
    }
    await supabase.from("contacts").delete().eq("scenario_id", sid);
    await supabase.from("contacts").insert(seeds);
    await supabase
      .from("tactical_events")
      .insert({
        scenario_id: sid,
        event_type: "scenario",
        domain: "mixed",
        severity: "info",
        message: `Teatro común sembrado: ${tpl?.name ?? "aleatorio"} · ${seeds.length} contactos`,
      });
    toast.success(tr("Teatro común con {0} contactos", seeds.length));
  };

  /**
   * Recibe buque, marcación en grados y distancia en NM; convierte a coordenadas este/norte y guarda la nueva posición desde el centro del ejercicio.
   */
  const moveUnit = async (u: Unit, bearing: number, dist: number) => {
    const b = (bearing * Math.PI) / 180;
    await supabase
      .from("exercise_units")
      .update({ pos_x_nm: dist * Math.sin(b), pos_y_nm: dist * Math.cos(b) })
      .eq("id", u.id);
  };

  // Integrated exercise: this station is the authoritative simulator of the common sea
  /**
   * Mantiene el teatro integrado: carga contactos y consulta cada tres segundos. Solo con estado running avanza cada 1,5 segundos, reasigna objetivos hundidos, elimina amenazas que impactan y persiste daños acumulados; guarda posiciones cada dos ticks. Al salir cancela consultas, canal y simulación.
   */
  useEffect(() => {
    if (!ex || ex.mode !== "integrated" || !ex.scenario_id) {
      setFleetContacts([]);
      return;
    }
    const sid = ex.scenario_id;
    let alive = true;
    /**
     * Carga contactos del teatro común, descarta impactos ya resueltos y conserva las posiciones locales de pistas existentes. Actualiza la referencia y la pantalla para recuperar cambios aunque no llegue el canal en vivo.
     */
    const loadTheatre = async () => {
      const { data } = await supabase
        .from("contacts")
        .select("*")
        .eq("scenario_id", sid);
      if (!alive) return;
      const current = new Map(fcRef.current.map((c) => [c.id, c]));
      fcRef.current = ((data ?? []) as Contact[])
        .filter((c) => !resolvedImpactIdsRef.current.has(c.id))
        .map((c) => {
          const local = current.get(c.id);
          return local
            ? {
                ...c,
                range_nm: local.range_nm,
                bearing: local.bearing,
                heading: local.heading,
              }
            : c;
        });
      setFleetContacts(fcRef.current);
    };
    loadTheatre();
    const poll = window.setInterval(loadTheatre, 3000);
    const ch = supabase
      .channel(`theatre-${sid}`)
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "contacts",
          filter: `scenario_id=eq.${sid}`,
        },
        (p) => {
          if (p.eventType === "INSERT") {
            const incoming = p.new as Contact;
            if (!fcRef.current.some((c) => c.id === incoming.id))
              fcRef.current = [...fcRef.current, incoming];
          } else if (p.eventType === "DELETE")
            fcRef.current = fcRef.current.filter(
              (c) => c.id !== (p.old as any).id,
            );
          else if (p.eventType === "UPDATE")
            fcRef.current = fcRef.current.map((c) =>
              c.id === (p.new as any).id
                ? {
                    ...c,
                    status: (p.new as any).status,
                    classification: (p.new as any).classification,
                    platform_type: (p.new as any).platform_type,
                    speed_kts: (p.new as any).speed_kts,
                  }
                : c,
            );
          setFleetContacts(fcRef.current);
        },
      )
      .subscribe();
    if (ex.status !== "running")
      return () => {
        alive = false;
        window.clearInterval(poll);
        supabase.removeChannel(ch);
      };
    let n = 0;
    const id = window.setInterval(() => {
      const us = unitsRef.current;
      const alive = us.filter((u) => u.status !== "sunk");
      const impacts: { c: Contact; u: Unit }[] = [];
      const next: Contact[] = [];
      for (const c of fcRef.current) {
        let t = c.target_unit_id
          ? us.find((u) => u.id === c.target_unit_id)
          : undefined;
        if (t && t.status === "sunk") {
          // retarget to nearest surviving ship
          const near = alive.sort(
            (a, b) =>
              distTo(c, Number(a.pos_x_nm), Number(a.pos_y_nm)) -
              distTo(c, Number(b.pos_x_nm), Number(b.pos_y_nm)),
          )[0];
          if (near) {
            c.target_unit_id = near.id;
            t = near;
            supabase
              .from("contacts")
              .update({ target_unit_id: near.id })
              .eq("id", c.id)
              .then();
          } else t = undefined;
        }
        if (t && (c.status === "attacking" || c.status === "engaged")) {
          const m = {
            ...c,
            ...advanceToward(c, Number(t.pos_x_nm), Number(t.pos_y_nm), 1.5),
          };
          if (distTo(m, Number(t.pos_x_nm), Number(t.pos_y_nm)) <= 0.15)
            impacts.push({ c: m, u: t });
          else next.push(m);
        } else next.push({ ...c, ...advanceContact(c) });
      }
      fcRef.current = next;
      setFleetContacts(next);
      const damagedUnits = new Map<string, Unit>();
      for (const { c, u } of impacts) {
        resolvedImpactIdsRef.current.add(c.id);
        const current =
          damagedUnits.get(u.id) ??
          unitsRef.current.find((unit) => unit.id === u.id) ??
          u;
        const { unit: damaged, damage: dmg } = applyUnitImpact(
          current,
          c.platform_type,
        );
        damagedUnits.set(u.id, damaged);
        supabase.from("contacts").delete().eq("id", c.id).then();
        supabase
          .from("exercise_commands")
          .insert({
            exercise_id: ex.id,
            unit_id: u.id,
            command_type: "impact",
            created_by: user!.id,
            payload: {
              track_id: c.track_id,
              platform_type: c.platform_type,
              domain: c.domain,
              scenario_id: sid,
              applied: true,
              damage: dmg,
              hull_integrity: damaged.hull_integrity,
              propulsion: damaged.propulsion,
              power: damaged.power,
              impacts: damaged.impacts,
              status: damaged.status,
            },
          })
          .then();
        supabase
          .from("tactical_events")
          .insert({
            scenario_id: sid,
            event_type: "impact",
            domain: c.domain,
            severity: "critical",
            message: `💥 IMPACTO en ${u.name} · ${c.track_id} (${translateText(c.platform_type)}) · daño ${dmg}%`,
          })
          .then();
      }
      if (damagedUnits.size) {
        const updatedAt = new Date().toISOString();
        const merged = unitsRef.current.map(
          (u) => damagedUnits.get(u.id) ?? u,
        );
        unitsRef.current = merged;
        setUnits(merged);
        damagedUnits.forEach((u) => {
          supabase
            .from("exercise_units")
            .update({
              hull_integrity: u.hull_integrity,
              propulsion: u.propulsion,
              power: u.power,
              impacts: u.impacts,
              status: u.status,
              updated_at: updatedAt,
            })
            .eq("id", u.id)
            .then();
        });
      }
      if (++n % 2 === 0)
        next.forEach((c) =>
          supabase
            .from("contacts")
            .update({
              range_nm: c.range_nm,
              bearing: c.bearing,
              heading: c.heading,
            })
            .eq("id", c.id)
            .then(),
        );
    }, 1500);
    return () => {
      alive = false;
      window.clearInterval(poll);
      window.clearInterval(id);
      supabase.removeChannel(ch);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ex?.id, ex?.mode, ex?.scenario_id, ex?.status]);

  const ranking = [...units].sort((a, b) => unitScore(b) - unitScore(a));
  /**
   * Devuelve los miembros cuyo unit_id coincide con el buque recibido; se usa para ocupación y nombres de los puestos.
   */
  const unitMembers = (uid: string) => members.filter((m) => m.unit_id === uid);
  /**
   * Devuelve true si updated_at tiene menos de 15 segundos de antigüedad. Es un indicador de actualización reciente, no una prueba de conectividad física.
   */
  const fresh = (u: Unit) =>
    Date.now() - new Date(u.updated_at).getTime() < 15000;

  /**
   * Construye la invitación en la dirección actual con unit y station y la copia al portapapeles; si el navegador lo rechaza ofrece copiarla manualmente.
   */
  const copyLink = (u: Unit, station: string) => {
    const url = `${window.location.origin}/?unit=${u.id}&station=${station}`;
    navigator.clipboard.writeText(url).then(
      () =>
        toast.success(
          tr("Enlace {0} de {1} copiado", STATION_LABEL[station], u.name),
        ),
      () => window.prompt("Copie el enlace:", url),
    );
  };

  const sel =
    "bg-input border border-border rounded px-2 py-1.5 text-xs font-mono";

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border bg-hud-bg/80 backdrop-blur sticky top-0 z-20 print:hidden">
        <div className="container py-2 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <img
              src={logoAsset.url}
              alt={tr("Logo Poseidón")}
              className="w-16 h-16 rounded-full border border-primary/60 object-cover"
            />
            <div>
              <h1 className="font-display text-base text-primary glow-amber">
                {tr("PUESTO MAESTRO · INSTRUCTOR")}
              </h1>
              <p className="text-[10px] font-mono uppercase tracking-[0.3em] text-accent/80">
                {tr("Control de ejercicio multi-buque ·")} {displayName}
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <LanguageSelector />
            <Button
              asChild
              size="sm"
              variant="outline"
              className="font-mono text-xs"
            >
              <Link to="/">
                <Monitor className="w-3.5 h-3.5 mr-1" />
                {tr("Consola")}
              </Link>
            </Button>
            <Button
              size="sm"
              variant="ghost"
              className="font-mono text-xs"
              onClick={signOut}
            >
              <LogOut className="w-3.5 h-3.5 mr-1" />
              {tr("Salir")}
            </Button>
          </div>
        </div>
      </header>

      <main className="container py-4 space-y-3">
        {/* Exercise selector */}
        <div className="hud-panel p-3 flex flex-wrap items-center gap-2 print:hidden">
          <span className="hud-label mr-2">{tr("Ejercicios")}</span>
          {exercises.map((e) => (
            <div key={e.id} className="flex items-stretch">
              <button
                onClick={() => {
                  setExId(e.id);
                  setShowReport(false);
                }}
                className={`px-3 py-1.5 text-xs font-mono uppercase border ${e.id === exId ? "bg-primary text-primary-foreground border-primary" : "border-border hover:border-accent"}`}
              >
                {e.name} ·{" "}
                {e.status === "running"
                  ? tr("EN CURSO")
                  : e.status === "ended"
                    ? tr("FINALIZADO")
                    : tr("PLANEACIÓN")}
              </button>
              <button
                type="button"
                title={tr("Eliminar ejercicio")}
                aria-label={`${tr("Eliminar ejercicio")}: ${e.name}`}
                onClick={() => setExerciseToDelete(e)}
                className={`px-2 border border-l-0 text-destructive hover:bg-destructive/10 ${e.id === exId ? "border-primary" : "border-border"}`}
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
          <div className="ml-auto flex gap-2">
            <Input
              value={newEx}
              onChange={(e) => setNewEx(e.target.value)}
              placeholder={tr("Nuevo ejercicio (ej. UNITAS 2026)")}
              className="h-8 w-56 text-xs"
            />
            <select
              className="bg-input border border-border rounded px-2 text-xs font-mono"
              value={newMode}
              onChange={(e) => setNewMode(e.target.value as any)}
            >
              <option value="integrated">
                {tr("Flota integrada (mismo mar)")}
              </option>
              <option value="independent">{tr("Buques independientes")}</option>
            </select>
            <Button
              size="sm"
              onClick={createExercise}
              className="font-mono text-xs"
            >
              <Plus className="w-3.5 h-3.5 mr-1" />
              {tr("Crear")}
            </Button>
          </div>
        </div>

        {ex && (
          <div className="hud-panel p-3 flex flex-wrap items-center gap-2 print:hidden">
            <span className="font-display text-sm text-accent">{ex.name}</span>
            {ex.status !== "running" && (
              <Button
                size="sm"
                onClick={() => setStatus("running")}
                className="font-mono text-xs"
              >
                <Play className="w-3.5 h-3.5 mr-1" />
                {tr("Iniciar ejercicio")}
              </Button>
            )}
            {ex.status === "running" && (
              <Button
                size="sm"
                variant="destructive"
                onClick={() => setStatus("ended")}
                className="font-mono text-xs"
              >
                <Square className="w-3.5 h-3.5 mr-1" />
                {tr("Finalizar ejercicio")}
              </Button>
            )}
            <Button
              size="sm"
              variant="outline"
              onClick={() => setShowReport((v) => !v)}
              className="font-mono text-xs"
            >
              <FileText className="w-3.5 h-3.5 mr-1" />
              {showReport ? tr("Ver tablero") : tr("Informe")}
            </Button>
            <div className="ml-auto flex flex-wrap items-center gap-2">
              <span className="hud-label">{tr("Raid")}</span>
              <select
                className={sel}
                value={raid.platform}
                onChange={(e) => setRaid({ ...raid, platform: e.target.value })}
              >
                {THREATS.map((t) => (
                  <option
                    key={t.platform}
                    value={t.platform}
                  >
                    {translateText(PLATFORM_LABEL[t.platform])}
                  </option>
                ))}
              </select>
              <Input
                type="number"
                min={1}
                max={20}
                value={raid.count}
                onChange={(e) =>
                  setRaid({ ...raid, count: Number(e.target.value) })
                }
                className="h-8 w-16 text-xs"
              />
              <Button
                size="sm"
                variant="destructive"
                disabled={ex.status !== "running"}
                onClick={() => launchRaid(units)}
                className="font-mono text-xs"
              >
                <Rocket className="w-3.5 h-3.5 mr-1" />
                {tr("A toda la flota")}
              </Button>
            </div>
          </div>
        )}

        {ex && showReport && (
          <div className="hud-panel p-4 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-primary">
                {tr("INFORME FINAL ·")} {ex.name}
              </h2>
              <Button
                size="sm"
                variant="outline"
                onClick={() => window.print()}
                className="font-mono text-xs print:hidden"
              >
                <Printer className="w-3.5 h-3.5 mr-1" />
                {tr("Imprimir")}
              </Button>
            </div>
            <p className="text-xs font-mono text-muted-foreground">
              {tr("Inicio:")}{" "}
              {ex.started_at
                ? new Date(ex.started_at).toLocaleString(locale())
                : "—"}{" "}
              {tr("· Fin:")}{" "}
              {ex.ended_at
                ? new Date(ex.ended_at).toLocaleString(locale())
                : tr("en curso")}
            </p>
            <table className="w-full text-xs font-mono">
              <thead className="text-muted-foreground text-left border-b border-border">
                <tr>
                  <th className="py-1">#</th>
                  <th>{tr("Buque")}</th>
                  <th>{tr("Estado")}</th>
                  <th>{tr("Casco")}</th>
                  <th>{tr("Derribos")}</th>
                  <th>{tr("Impactos")}</th>
                  <th>{tr("Disparos")}</th>
                  <th>{tr("Efectividad")}</th>
                  <th>{tr("Munición")}</th>
                  <th>{tr("Puntaje")}</th>
                </tr>
              </thead>
              <tbody>
                {ranking.map((u, i) => (
                  <tr key={u.id} className="border-b border-border/40">
                    <td className="py-1">{i + 1}</td>
                    <td className="text-accent">{u.name}</td>
                    <td>{tr(STATUS_META[u.status]?.label ?? u.status)}</td>
                    <td>{Math.round(u.hull_integrity)}%</td>
                    <td>{u.kills}</td>
                    <td>{u.impacts}</td>
                    <td>{u.shots}</td>
                    <td>
                      {u.shots ? Math.round((u.kills / u.shots) * 100) : 0}%
                    </td>
                    <td>{Math.round(u.ammo_pct)}%</td>
                    <td className="text-primary">{unitScore(u)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="text-[10px] font-mono text-muted-foreground">
              {tr(
                "Puntaje = derribos×10 − impactos×15 + casco×0.5 − 50 si hundido.",
              )}
            </p>
          </div>
        )}

        {ex && !showReport && (
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-3">
            <section className="xl:col-span-8 space-y-3">
              <div className="hud-panel p-3 flex flex-wrap gap-2 items-center">
                <span className="hud-label mr-1">{tr("Añadir buque")}</span>
                <Input
                  value={newUnit.name}
                  onChange={(e) =>
                    setNewUnit({ ...newUnit, name: e.target.value })
                  }
                  placeholder="ARC Almirante Padilla"
                  className="h-8 w-52 text-xs"
                />
                {ex.mode !== "integrated" && (
                  <select
                    className={sel}
                    value={newUnit.template}
                    onChange={(e) =>
                      setNewUnit({ ...newUnit, template: e.target.value })
                    }
                  >
                    <option value="">{tr("Escenario: vacío")}</option>
                    {templates.map((t) => (
                      <option key={t.id} value={t.id}>
                        {translateText(t.name)}
                      </option>
                    ))}
                  </select>
                )}
                <span className="text-[10px] font-mono text-muted-foreground">
                  {tr("Posición")}
                </span>
                <Input
                  type="number"
                  value={newUnit.bearing}
                  onChange={(e) =>
                    setNewUnit({ ...newUnit, bearing: Number(e.target.value) })
                  }
                  className="h-8 w-16 text-xs"
                  title={tr("Demora desde el centro (°)")}
                />
                <span className="text-[10px] font-mono">°</span>
                <Input
                  type="number"
                  value={newUnit.dist}
                  onChange={(e) =>
                    setNewUnit({ ...newUnit, dist: Number(e.target.value) })
                  }
                  className="h-8 w-16 text-xs"
                  title={tr("Distancia desde el centro (NM)")}
                />
                <span className="text-[10px] font-mono">NM</span>
                <Button
                  size="sm"
                  onClick={addUnit}
                  className="font-mono text-xs"
                >
                  <Plus className="w-3.5 h-3.5 mr-1" />
                  {tr("Añadir")}
                </Button>
              </div>

              {ex.mode === "integrated" && (
                <div className="hud-panel p-3 space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="hud-label">
                      {tr("Teatro común · flota integrada")}
                    </span>
                    <select
                      className={sel}
                      value={seedTpl}
                      onChange={(e) => setSeedTpl(e.target.value)}
                    >
                      <option value="">{tr("Contactos aleatorios")}</option>
                      {templates.map((t) => (
                        <option key={t.id} value={t.id}>
                          {translateText(t.name)}
                        </option>
                      ))}
                    </select>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={seedTheatre}
                      className="font-mono text-xs h-8"
                    >
                      {tr("Sembrar escenario")}
                    </Button>
                    <span className="hud-label ml-2">{tr("Formación")}</span>
                    <select
                      className={sel}
                      value={formation.type}
                      onChange={(e) =>
                        setFormation({ ...formation, type: e.target.value })
                      }
                    >
                      <option value="circle">
                        {tr("Circular (pantalla AAW)")}
                      </option>
                      <option value="column">
                        {tr("Columna / línea de fila")}
                      </option>
                      <option value="line">{tr("Línea de frente")}</option>
                      <option value="wedge">{tr("Cuña (V)")}</option>
                      <option value="echelon">{tr("Escalón")}</option>
                      <option value="diamond">{tr("Diamante")}</option>
                    </select>
                    <Input
                      type="number"
                      min={0.5}
                      step={0.5}
                      value={formation.spacing}
                      onChange={(e) =>
                        setFormation({
                          ...formation,
                          spacing: Number(e.target.value),
                        })
                      }
                      className="h-8 w-16 text-xs"
                      title={tr("Distancia entre buques (NM)")}
                    />
                    <span className="text-[10px] font-mono">NM</span>
                    <Input
                      type="number"
                      value={formation.axis}
                      onChange={(e) =>
                        setFormation({
                          ...formation,
                          axis: Number(e.target.value),
                        })
                      }
                      className="h-8 w-16 text-xs"
                      title={tr("Eje / rumbo de la formación (°)")}
                    />
                    <span className="text-[10px] font-mono">{tr("° eje")}</span>
                    <Button
                      size="sm"
                      onClick={applyFormation}
                      className="font-mono text-xs h-8"
                    >
                      {tr("Aplicar")}
                    </Button>
                    {ex.status !== "running" && (
                      <span className="text-[10px] font-mono text-primary">
                        {tr(
                          "Inicie el ejercicio para que las amenazas se muevan. Mantenga esta pantalla abierta: es el simulador central.",
                        )}
                      </span>
                    )}
                  </div>
                </div>
              )}

              {units.length > 0 && (
                <InstructorConsole
                  integrated={ex.mode === "integrated"}
                  units={units as any}
                  theatreContacts={fleetContacts}
                />
              )}

              {units.length === 0 && (
                <div className="hud-panel p-6 text-center text-xs font-mono text-muted-foreground">
                  {tr(
                    "Añada buques al ejercicio. Cada operador se une desde su consola con su usuario.",
                  )}
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {units.map((u) => {
                  const st = STATUS_META[u.status] ?? STATUS_META.active;
                  const cc =
                    (u.scenario_id && contactCounts[u.scenario_id]) || {};
                  return (
                    <div
                      key={u.id}
                      className={`hud-panel p-3 space-y-2 ${u.status === "sunk" ? "opacity-70" : ""}`}
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="font-display text-sm text-accent">
                            {u.name}
                          </div>
                          <div className="text-[10px] font-mono text-muted-foreground flex items-center gap-1">
                            <span
                              className={`w-1.5 h-1.5 rounded-full ${fresh(u) ? "bg-threat-friend animate-pulse" : "bg-muted-foreground"}`}
                            />
                            {fresh(u) ? tr("En línea") : tr("Sin enlace")} ·
                            COND{" "}
                            {u.alert_level === "red"
                              ? "I"
                              : u.alert_level === "yellow"
                                ? "II"
                                : "III"}
                          </div>
                        </div>
                        <span
                          className={`text-[10px] font-mono border px-1.5 py-0.5 ${st.cls}`}
                        >
                          {translateText(st.label)}
                        </span>
                      </div>
                      <Bar v={Number(u.hull_integrity)} label={tr("Casco")} />
                      <Bar v={Number(u.propulsion)} label={tr("Propulsión")} />
                      <Bar v={Number(u.ammo_pct)} label={tr("Munición")} />
                      <div className="grid grid-cols-4 gap-1 text-center font-mono">
                        <div>
                          <div className="text-threat-friend">{u.kills}</div>
                          <div className="text-[9px] text-muted-foreground">
                            {tr("Derribos")}
                          </div>
                        </div>
                        <div>
                          <div className="text-threat-hostile">{u.impacts}</div>
                          <div className="text-[9px] text-muted-foreground">
                            {tr("Impactos")}
                          </div>
                        </div>
                        <div>
                          <div>{u.shots}</div>
                          <div className="text-[9px] text-muted-foreground">
                            {tr("Disparos")}
                          </div>
                        </div>
                        <div>
                          <div className="text-primary">{unitScore(u)}</div>
                          <div className="text-[9px] text-muted-foreground">
                            {tr("Puntaje")}
                          </div>
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-1 text-[10px] font-mono">
                        {(
                          [
                            "air",
                            "surface",
                            "subsurface",
                            "electronic",
                          ] as Domain[]
                        ).map((d) => (
                          <span key={d} className="border border-border px-1">
                            {DOMAIN_META[d].abbr} {cc[d] ?? 0}
                          </span>
                        ))}
                        <span className="border border-destructive text-destructive px-1">
                          {tr("Hostiles")} {cc.hostile ?? 0}
                        </span>
                      </div>
                      <div className="text-[10px] font-mono text-muted-foreground">
                        {tr("Puestos:")}{" "}
                        {unitMembers(u.id).length === 0
                          ? tr("ninguno conectado")
                          : unitMembers(u.id)
                              .map(
                                (m) =>
                                  `${tr(STATION_LABEL[m.station] ?? m.station)}: ${names[m.user_id] ?? "?"}`,
                              )
                              .join(" · ")}
                      </div>
                      {ex.mode === "integrated" && (
                        <PosEditor u={u} onSave={(b, d) => moveUnit(u, b, d)} />
                      )}
                      <div className="space-y-1">
                        <div className="text-[10px] font-mono text-muted-foreground">
                          {tr("Copiar enlace de invitación por puesto:")}
                        </div>
                        <div className="grid grid-cols-5 gap-1">
                          {Object.keys(STATION_LABEL).map((st) => {
                            const taken = unitMembers(u.id).find(
                              (m) => m.station === st,
                            );
                            return (
                              <button
                                key={st}
                                onClick={() => copyLink(u, st)}
                                title={
                                  taken
                                    ? tr(
                                        "Ocupado por {0}",
                                        names[taken.user_id] ?? "?",
                                      )
                                    : tr("Libre")
                                }
                                className={`text-[10px] font-mono border py-1 ${taken ? "border-threat-friend text-threat-friend" : "border-border hover:border-accent"}`}
                              >
                                {translateText(STATION_LABEL[st])}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                      <div className="flex gap-1">
                        <Button
                          size="sm"
                          variant="destructive"
                          disabled={
                            ex.status !== "running" || u.status === "sunk"
                          }
                          onClick={() => launchRaid([u])}
                          className="flex-1 font-mono text-[10px] h-7"
                        >
                          <Rocket className="w-3 h-3 mr-1" />
                          {tr("Raid")}
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => resetUnit(u)}
                          className="flex-1 font-mono text-[10px] h-7"
                        >
                          {tr("Reparar")}
                        </Button>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => setToDelete(u)}
                          className="h-7 px-2"
                        >
                          <Trash2 className="w-3 h-3" />
                        </Button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            <aside className="xl:col-span-4 space-y-3">
              <div className="hud-panel p-3">
                <div className="flex items-center justify-between mb-2">
                  <div className="hud-label">
                    {tr("Bitácora de toda la flota")}
                  </div>
                  <button
                    title={tr("Imprimir bitácora del ejercicio")}
                    className="flex items-center gap-1 text-[10px] font-mono uppercase text-accent hover:text-primary border border-border rounded px-2 py-0.5"
                    onClick={() => {
                      const w = window.open("", "_blank");
                      if (!w)
                        return toast.warning(
                          tr("Permita ventanas emergentes para imprimir"),
                        );
                      /**
                       * Escapa &, <, > y comillas antes de insertar texto de eventos o nombres en el HTML de impresión; devuelve texto, no marcado ejecutable.
                       */
                      const esc = (s: string) =>
                        String(s ?? "").replace(
                          /[&<>"]/g,
                          (c) =>
                            (
                              ({
                                "&": "&amp;",
                                "<": "&lt;",
                                ">": "&gt;",
                                '"': "&quot;",
                              }) as any
                            )[c],
                        );
                      const rows = [...events]
                        .reverse()
                        .map(
                          (e: any) =>
                            `<tr class="${e.severity}"><td>${new Date(e.created_at).toLocaleString(locale(), { hour12: false })}</td><td>${esc(unitByScenario[e.scenario_id] ?? "?")}</td><td>${esc(e.domain)}</td><td>${esc(e.event_type)}</td><td>${esc(e.severity)}</td><td>${esc(e.message)}</td></tr>`,
                        )
                        .join("");
                      w.document.write(
                        localizePrintHTML(
                          `<!doctype html><html><head><meta charset="utf-8"><title>Bitácora del ejercicio</title><style>body{font-family:monospace;font-size:11px;margin:16px;color:#111}h1{font-size:16px;margin:0}p{margin:2px 0 12px;color:#555}table{width:100%;border-collapse:collapse}th,td{border:1px solid #ccc;padding:4px;text-align:left;vertical-align:top}th{background:#eee}tr{break-inside:avoid}.critical td{color:#b00}.warning td{color:#a60}@page{size:A4;margin:12mm}</style></head><body><h1>SISTEMA TCM POSEIDÓN · BITÁCORA DEL EJERCICIO</h1><p>Ejercicio: ${esc(ex?.name ?? "")} · Buques: ${esc(units.map((u) => u.name).join(", "))} · Impreso: ${new Date().toLocaleString(locale(), { hour12: false })} · ${events.length} eventos</p><table><thead><tr><th>Hora</th><th>Buque</th><th>Dominio</th><th>Tipo</th><th>Severidad</th><th>Mensaje</th></tr></thead><tbody>${rows || '<tr><td colspan="6">Sin eventos</td></tr>'}</tbody></table><script>window.onload=()=>window.print()</script></body></html>`,
                        ),
                      );
                      w.document.close();
                    }}
                  >
                    <Printer className="w-3 h-3" /> {tr("Imprimir")}{" "}
                  </button>
                </div>
                <div className="space-y-1 max-h-[420px] overflow-y-auto">
                  {events.length === 0 && (
                    <div className="text-xs font-mono text-muted-foreground">
                      {tr("Sin eventos.")}
                    </div>
                  )}
                  {events.map((e) => (
                    <div
                      key={e.id}
                      className={`text-[10px] font-mono border-l-2 pl-2 ${e.severity === "critical" ? "border-destructive" : e.severity === "warning" ? "border-primary" : "border-accent"}`}
                    >
                      <span className="text-muted-foreground">
                        {new Date(e.created_at).toLocaleTimeString(locale(), {
                          hour12: false,
                        })}{" "}
                      </span>
                      <span className="text-accent">
                        [{unitByScenario[e.scenario_id] ?? "?"}]
                      </span>{" "}
                      {translateText(e.message)}
                    </div>
                  ))}
                </div>
              </div>

              <div className="hud-panel p-3 space-y-2">
                <div className="hud-label">{tr("Crear escenario")}</div>
                <Input
                  value={sb.name}
                  onChange={(e) => setSb({ ...sb, name: e.target.value })}
                  placeholder={tr("Nombre del escenario")}
                  className="h-8 text-xs"
                />
                <div className="flex gap-1">
                  <select
                    className={sel + " flex-1"}
                    value={sb.domain}
                    onChange={(e) => setSb({ ...sb, domain: e.target.value })}
                  >
                    <option value="mixed">{tr("Mixto")}</option>
                    <option value="air">{tr("Aéreo")}</option>
                    <option value="surface">{tr("Superficie")}</option>
                    <option value="subsurface">{tr("Submarino")}</option>
                    <option value="electronic">{tr("Electrónico")}</option>
                  </select>
                  <select
                    className={sel + " flex-1"}
                    value={sb.threat_level}
                    onChange={(e) =>
                      setSb({ ...sb, threat_level: e.target.value })
                    }
                  >
                    <option value="low">{tr("Amenaza baja")}</option>
                    <option value="medium">{tr("Media")}</option>
                    <option value="high">{tr("Alta")}</option>
                    <option value="critical">{tr("Crítica")}</option>
                  </select>
                </div>
                <div className="flex gap-1 flex-wrap">
                  <select
                    className={sel + " flex-1"}
                    value={`${sbPick.domain}|${sbPick.platform}`}
                    onChange={(e) => {
                      const [d, p] = e.target.value.split("|");
                      setSbPick({
                        ...sbPick,
                        domain: d as Domain,
                        platform: p,
                      });
                    }}
                  >
                    {(Object.keys(PLATFORM_BY_DOMAIN) as Domain[]).map((d) => (
                      <optgroup key={d} label={tr(DOMAIN_META[d].label)}>
                        {PLATFORM_BY_DOMAIN[d].map((p) => (
                          <option key={p} value={`${d}|${p}`}>
                            {translateText(p)}
                          </option>
                        ))}
                      </optgroup>
                    ))}
                  </select>
                  <Input
                    type="number"
                    min={1}
                    max={20}
                    value={sbPick.count}
                    onChange={(e) =>
                      setSbPick({ ...sbPick, count: Number(e.target.value) })
                    }
                    className="h-8 w-14 text-xs"
                  />
                  <label className="flex items-center gap-1 text-[10px] font-mono">
                    <input
                      type="checkbox"
                      checked={sbPick.hostile}
                      onChange={(e) =>
                        setSbPick({ ...sbPick, hostile: e.target.checked })
                      }
                    />
                    {tr("Ataca")}
                  </label>
                  <Button
                    size="sm"
                    variant="outline"
                    className="h-8 text-xs"
                    onClick={() => setSbThreats([...sbThreats, sbPick])}
                  >
                    <Plus className="w-3 h-3" />
                  </Button>
                </div>
                <div className="space-y-0.5">
                  {sbThreats.map((t, i) => (
                    <div
                      key={i}
                      className="flex justify-between text-[10px] font-mono border border-border/50 px-1"
                    >
                      <span>
                        {t.count}× {translateText(t.platform)} (
                        {DOMAIN_META[t.domain].abbr})
                        {t.hostile ? tr(" · ATACA") : ""}
                      </span>
                      <button
                        onClick={() =>
                          setSbThreats(sbThreats.filter((_, j) => j !== i))
                        }
                        className="text-destructive"
                      >
                        ✕
                      </button>
                    </div>
                  ))}
                </div>
                <p className="text-[9px] font-mono text-muted-foreground">
                  {tr(
                    '"Ataca" solo aplica a misiles, drones kamikaze, lanchas kamikaze y torpedos; esos contactos irán directo contra el buque.',
                  )}
                </p>
                <Button
                  size="sm"
                  onClick={saveScenario}
                  className="w-full font-mono text-xs"
                >
                  {tr("Guardar escenario")}
                </Button>
                <div className="hud-label pt-1">{tr("Escenarios creados")}</div>
                <div className="space-y-0.5 max-h-40 overflow-y-auto">
                  {templates.length === 0 && (
                    <div className="text-[10px] font-mono text-muted-foreground">
                      {tr("Sin escenarios.")}
                    </div>
                  )}
                  {templates.map((t) => (
                    <div
                      key={t.id}
                      className="flex items-center justify-between text-[10px] font-mono border border-border/50 px-1 py-0.5"
                    >
                      <span className="truncate pr-1">{translateText(t.name)}</span>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => setToDeleteScn(t)}
                        className="h-6 px-1.5"
                      >
                        <Trash2 className="w-3 h-3" />
                      </Button>
                    </div>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        )}

        {!ex && (
          <div className="hud-panel p-6 text-center text-xs font-mono text-muted-foreground">
            {tr("Cree un ejercicio para empezar.")}
          </div>
        )}
      </main>
      <AlertDialog
        open={!!exerciseToDelete}
        onOpenChange={(open) => {
          if (!open && !deletingExercise) setExerciseToDelete(null);
        }}
      >
        <AlertDialogContent className="hud-panel border-primary/60">
          <AlertDialogHeader>
            <AlertDialogTitle className="font-display text-primary">
              {tr("Eliminar ejercicio")}
            </AlertDialogTitle>
            <AlertDialogDescription className="font-mono text-xs">
              {tr("¿Desea eliminar el ejercicio")}{" "}
              <span className="text-accent">{exerciseToDelete?.name}</span>
              {tr(
                "? También se eliminarán sus buques, puestos y órdenes. Esta acción no se puede deshacer.",
              )}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel
              className="font-mono"
              disabled={deletingExercise}
            >
              {tr("Cancelar")}
            </AlertDialogCancel>
            <AlertDialogAction
              className="font-mono bg-destructive text-destructive-foreground hover:bg-destructive/90"
              disabled={deletingExercise}
              onClick={(event) => {
                event.preventDefault();
                if (exerciseToDelete) removeExercise(exerciseToDelete);
              }}
            >
              {deletingExercise ? tr("Eliminando...") : tr("Eliminar")}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <AlertDialog
        open={!!toDelete}
        onOpenChange={(o) => !o && setToDelete(null)}
      >
        <AlertDialogContent className="hud-panel border-primary/60">
          <AlertDialogHeader>
            <AlertDialogTitle className="font-display text-primary">
              {tr("Eliminar buque")}
            </AlertDialogTitle>
            <AlertDialogDescription className="font-mono text-xs">
              {tr("¿Desea retirar el buque")}{" "}
              <span className="text-accent">{toDelete?.name}</span>{" "}
              {tr(
                "del ejercicio? Sus puestos asignados también se eliminarán.",
              )}{" "}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="font-mono">
              {tr("Cancelar")}
            </AlertDialogCancel>
            <AlertDialogAction
              className="font-mono bg-destructive text-destructive-foreground hover:bg-destructive/90"
              onClick={() => toDelete && removeUnit(toDelete)}
            >
              {tr("Eliminar")}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <AlertDialog
        open={!!toDeleteScn}
        onOpenChange={(o) => !o && setToDeleteScn(null)}
      >
        <AlertDialogContent className="hud-panel border-primary/60">
          <AlertDialogHeader>
            <AlertDialogTitle className="font-display text-primary">
              {tr("Eliminar escenario")}
            </AlertDialogTitle>
            <AlertDialogDescription className="font-mono text-xs">
              {tr("¿Desea eliminar el escenario")}{" "}
              <span className="text-accent">{translateText(toDeleteScn?.name ?? "")}</span>
              {tr("? Ya no podrá usarse para crear nuevos ejercicios.")}{" "}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="font-mono">
              {tr("Cancelar")}
            </AlertDialogCancel>
            <AlertDialogAction
              className="font-mono bg-destructive text-destructive-foreground hover:bg-destructive/90"
              onClick={() => toDeleteScn && removeScenario(toDeleteScn)}
            >
              {tr("Eliminar")}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

/**
 * Inicializa marcación y distancia desde la posición del buque, permite editarlas y comunica los valores mediante onSave al pulsar Mover.
 */
function PosEditor({
  u,
  onSave,
}: {
  u: Unit;
  onSave: (b: number, d: number) => void;
}) {
  useLanguage();
  const x = Number(u.pos_x_nm),
    y = Number(u.pos_y_nm);
  const [b, setB] = useState(
    Math.round(((Math.atan2(x, y) * 180) / Math.PI + 360) % 360),
  );
  const [d, setD] = useState(Math.round(Math.hypot(x, y) * 10) / 10);
  return (
    <div className="flex items-center gap-1 text-[10px] font-mono">
      <span className="text-muted-foreground">{tr("Posición")}</span>
      <Input
        type="number"
        value={b}
        onChange={(e) => setB(Number(e.target.value))}
        className="h-6 w-14 text-[10px]"
      />
      °
      <Input
        type="number"
        value={d}
        onChange={(e) => setD(Number(e.target.value))}
        className="h-6 w-14 text-[10px]"
      />
      NM
      <Button
        size="sm"
        variant="outline"
        className="h-6 text-[10px] px-2"
        onClick={() => onSave(b, d)}
      >
        {tr("Mover")}
      </Button>
    </div>
  );
}

