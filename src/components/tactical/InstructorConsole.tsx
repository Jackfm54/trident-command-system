/**
 * Vista única del instructor: muestra todos los buques y amenazas desde el centro del ejercicio o desde una unidad elegida. Desplaza los contactos independientes por la posición de cada buque para reunirlos en un mismo marco.
 */

import { useEffect, useMemo, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { t as tr, useLanguage } from "@/lib/i18n";
import { TacticalRadar } from "@/components/tactical/TacticalRadar";
import { Contact, Domain } from "@/types/tactical";
import { fromXY, toXY } from "@/lib/combatEngine";

type U = {
  id: string;
  name: string;
  scenario_id: string | null;
  status: string;
  hull_integrity: number;
  pos_x_nm: number;
  pos_y_nm: number;
  created_at: string;
  updated_at: string;
};

/**
 * Contrato del componente: los datos recibidos determinan lo mostrado y los callbacks on... notifican acciones al consumidor; las propiedades opcionales pueden omitirse.
 */
interface Props {
  integrated: boolean;
  units: U[];
  theatreContacts: Contact[];
}

const DOMAINS: (Domain | "all")[] = ["all", "air", "surface", "subsurface", "electronic"];
const DLABEL: Record<string, string> = { all: "Todas", air: "AAW", surface: "ASuW", subsurface: "ASW", electronic: "EW" };

/**
 * Vista única del instructor: muestra todos los buques y amenazas desde el centro del ejercicio o desde una unidad elegida. Desplaza los contactos independientes por la posición de cada buque para reunirlos en un mismo marco.
 */
export function InstructorConsole({ integrated, units, theatreContacts }: Props) {
  useLanguage();
  const [view, setView] = useState<string>("theatre");
  const [domain, setDomain] = useState<Domain | "all">("all");
  const [range, setRange] = useState(40);
  const [sel, setSel] = useState<string | null>(null);
  const [indep, setIndep] = useState<Contact[]>([]);
  const scnKey = units.map((u) => u.scenario_id).filter(Boolean).join(",");

  /**
   * Solo en modo independiente carga contactos de los escenarios de los buques cada tres segundos; cancela el intervalo y evita respuestas tardías al cambiar.
   */
  useEffect(() => {
    if (integrated || !scnKey) { setIndep([]); return; }
    let alive = true;
    /**
     * Consulta contactos de los escenarios independientes de los buques y actualiza indep solo mientras el efecto sigue activo.
     */
    const load = async () => {
      const { data } = await supabase.from("contacts").select("*").in("scenario_id", scnKey.split(","));
      if (alive) setIndep((data ?? []) as Contact[]);
    };
    load();
    const id = window.setInterval(load, 3000);
    return () => { alive = false; window.clearInterval(id); };
  }, [integrated, scnKey]);

  /**
   * Reúne amenazas y buques en el marco del centro del ejercicio. Para escenarios independientes suma la posición de la unidad a cada contacto; las unidades se representan como contactos de flota solo para dibujar.
   */
  const all = useMemo(() => {
    // Everything in the exercise centre frame
    const threats: Contact[] = integrated
      ? theatreContacts
      : indep.map((c) => {
          const u = units.find((x) => x.scenario_id === c.scenario_id);
          if (!u) return c;
          const p = toXY(c);
          return { ...c, ...fromXY(p.x + Number(u.pos_x_nm), p.y + Number(u.pos_y_nm)), track_id: `${c.track_id} → ${u.name}` };
        });
    const ships: Contact[] = units.map((u) => ({
      id: `unit-${u.id}`,
      scenario_id: u.scenario_id,
      track_id: u.name,
      domain: "surface",
      classification: "friend",
      platform_type: u.status === "sunk" ? "frigate · HUNDIDO" : "frigate · FLOTA",
      ...fromXY(Number(u.pos_x_nm), Number(u.pos_y_nm)),
      speed_kts: 0, altitude_ft: 0, heading: 0, ai_confidence: 1,
      ai_reasoning: `Unidad propia de la flota · casco ${Math.round(Number(u.hull_integrity))}%`,
      status: u.status === "sunk" ? "sunk" : "fleet",
      created_at: u.created_at, updated_at: u.updated_at,
    }) as Contact);
    return [...threats, ...ships];
  }, [integrated, theatreContacts, indep, units]);

  const viewUnit = units.find((u) => u.id === view);
  /**
   * Si se eligió un buque, resta su posición a todas las pistas y omite su propio símbolo; si no, devuelve la vista completa del teatro.
   */
  const shown = useMemo(() => {
    if (!viewUnit) return all;
    const ox = Number(viewUnit.pos_x_nm), oy = Number(viewUnit.pos_y_nm);
    return all
      .filter((c) => c.id !== `unit-${viewUnit.id}`)
      .map((c) => { const p = toXY(c); return { ...c, ...fromXY(p.x - ox, p.y - oy) }; });
  }, [all, viewUnit]);

  const hostiles = all.filter((c) => c.classification === "hostile").length;
  /**
   * Devuelve clases de estado activo/inactivo para los botones de vista y dominio; no cambia la selección por sí mismo.
   */
  const btn = (on: boolean) => `text-[10px] font-mono uppercase px-2 py-1 border ${on ? "bg-primary text-primary-foreground border-primary" : "border-border text-muted-foreground hover:border-foreground"}`;

  return (
    <div className="hud-panel p-3 space-y-2">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="font-display text-xs text-primary uppercase tracking-wider">
          {tr("Consola del instructor · visión del ejercicio")}
        </h3>
        <span className="text-[10px] font-mono text-muted-foreground">
          {units.length} {tr("buques")} · {hostiles} {tr("hostiles")}
        </span>
      </div>
      <div className="flex flex-wrap gap-1">
        <button className={btn(view === "theatre")} onClick={() => setView("theatre")}>{tr("Teatro completo")}</button>
        {units.map((u) => (
          <button key={u.id} className={btn(view === u.id)} onClick={() => setView(u.id)}>{u.name}</button>
        ))}
      </div>
      <div className="flex flex-wrap gap-1">
        {DOMAINS.map((d) => (
          <button key={d} className={btn(domain === d)} onClick={() => setDomain(d)}>{tr(DLABEL[d])}</button>
        ))}
      </div>
      <div className="w-full min-w-0">
        <TacticalRadar
          ownName={viewUnit ? viewUnit.name : tr("CENTRO DEL EJERCICIO")}
          contacts={shown}
          filterDomain={domain}
          selectedId={sel}
          onSelect={setSel}
          rangeNm={range}
          onRangeChange={setRange}
          showWeaponRings={false}
        />
      </div>
    </div>
  );
}
