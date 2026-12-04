/**
 * Reglas y geometría del entrenamiento simulado. Las distancias se expresan en NM, velocidades en nudos y tiempo en segundos. En el teatro común x crece al este e y al norte; el daño y la selección de armas son simplificaciones, no parámetros operacionales certificados.
 */

import { Contact, Domain } from "@/types/tactical";
import { Sensor, Weapon } from "@/lib/combatSystems";

/**
 * Devuelve si algún sensor online/degraded cubre el dominio y distancia del contacto; en degraded usa el 60% de su alcance nominal. No cambia el contacto ni el sensor.
 */
export function isDetected(c: Contact, sensors: Sensor[]): boolean {
  const r = c.range_nm ?? 0;
  return sensors.some((s) => {
    if (s.status !== "online" && s.status !== "degraded") return false;
    if (!s.domain.includes(c.domain as Domain)) return false;
    const eff = s.status === "degraded" ? s.range_nm * 0.6 : s.range_nm;
    return r <= eff;
  });
}

/**
 * Devuelve sensores online/degraded compatibles por dominio y alcance nominal. A diferencia de isDetected, esta función NO reduce el alcance de sensores degradados.
 */
export function detectingSensors(c: Contact, sensors: Sensor[]) {
  return sensors.filter((s) => (s.status === "online" || s.status === "degraded") && s.domain.includes(c.domain as Domain) && (c.range_nm ?? 0) <= s.range_nm);
}

/**
 * Recibe contacto y dtSec; calcula aproximación hacia el buque con distancia = nudos × segundos / 3600 y rumbo opuesto a la marcación. Devuelve un parche y no reduce la distancia por debajo de cero.
 */
export function advanceAttacker(c: Contact, dtSec: number): Partial<Contact> {
  const dist = ((c.speed_kts ?? 0) * dtSec) / 3600;
  return { heading: ((c.bearing ?? 0) + 180) % 360, range_nm: Math.max(0, (c.range_nm ?? 0) - dist) };
}

/**
 * Daño porcentual simulado por plataforma; applyUnitImpact y la consola usan 15 cuando el tipo no está definido.
 */
export const IMPACT_DAMAGE: Record<string, number> = {
  "anti-ship-missile": 30,
  "uav-kamikaze": 12,
  "loitering-munition": 15,
  "usv-kamikaze": 22,
  torpedo: 40,
  "uuv-kamikaze": 30,
};

/**
 * Recursos y contadores mínimos para calcular daño; ammo_pct opcional permite determinar si la unidad queda fuera de combate.
 */
export interface UnitDamageState {
  hull_integrity: number;
  propulsion: number;
  power: number;
  impacts: number;
  status: string;
  ammo_pct?: number;
}

/**
 * Devuelve una copia de la unidad y el daño por plataforma (15 por defecto): resta daño al casco, 60% a propulsión y 50% a energía, y suma un impacto. Deriva sunk con casco cero y out_of_action con casco menor a 25, propulsión cero o munición ≤ 1%; no guarda en la base de datos.
 */
export function applyUnitImpact<T extends UnitDamageState>(
  unit: T,
  platformType: string | null,
): { unit: T; damage: number } {
  const damage = IMPACT_DAMAGE[platformType ?? ""] ?? 15;
  const hull = Math.max(0, Number(unit.hull_integrity) - damage);
  const propulsion = Math.max(0, Number(unit.propulsion) - damage * 0.6);
  const power = Math.max(0, Number(unit.power) - damage * 0.5);
  const status =
    hull <= 0
      ? "sunk"
      : hull < 25 ||
          propulsion <= 0 ||
          (unit.ammo_pct !== undefined && Number(unit.ammo_pct) <= 1)
        ? "out_of_action"
        : "active";
  return {
    unit: {
      ...unit,
      hull_integrity: hull,
      propulsion,
      power,
      impacts: Number(unit.impacts) + 1,
      status,
    },
    damage,
  };
}

type Seed = Omit<Contact, "id" | "created_at" | "updated_at">;
/**
 * Devuelve un número aleatorio uniforme entre a y b para variar las amenazas; no es una fuente de aleatoriedad criptográfica.
 */
const r = (a: number, b: number) => a + Math.random() * (b - a);

/**
 * Plataformas admitidas para atacantes inbound con intervalos de velocidad, distancia y altitud; otras plataformas no crean atacantes con attackerSeed.
 */
export const THREATS: { domain: Domain; platform: string; speed: [number, number]; range: [number, number]; alt: [number, number] }[] = [
  { domain: "air", platform: "anti-ship-missile", speed: [550, 750], range: [22, 35], alt: [20, 60] },
  { domain: "air", platform: "uav-kamikaze", speed: [90, 160], range: [10, 20], alt: [200, 1200] },
  { domain: "air", platform: "loitering-munition", speed: [100, 180], range: [8, 16], alt: [150, 800] },
  { domain: "surface", platform: "usv-kamikaze", speed: [35, 55], range: [6, 12], alt: [0, 0] },
  { domain: "subsurface", platform: "torpedo", speed: [40, 55], range: [4, 8], alt: [-60, -20] },
];

/**
 * Etiquetas españolas de amenazas; el valor platform sigue estable al traducir la presentación.
 */
export const PLATFORM_LABEL: Record<string, string> = {
  "anti-ship-missile": "Misil antibuque",
  "uav-kamikaze": "Dron aéreo kamikaze",
  "loitering-munition": "Munición merodeadora",
  "usv-kamikaze": "Lancha no tripulada kamikaze",
  torpedo: "Torpedo",
};

/**
 * Devuelve un atacante hostile/attacking de la plataforma solicitada con velocidad, distancia y altitud aleatorias del catálogo THREATS; devuelve null si la plataforma no existe. No inserta el contacto.
 */
export function attackerSeed(scenarioId: string, platform: string): Seed | null {
  const t = THREATS.find((x) => x.platform === platform);
  if (!t) return null;
  const bearing = r(0, 360);
  return {
    scenario_id: scenarioId,
    track_id: `${t.domain === "air" ? "AIR" : t.domain === "surface" ? "SUR" : "SUB"}-${Math.floor(r(1000, 9999))}`,
    domain: t.domain,
    classification: "hostile",
    platform_type: t.platform,
    bearing,
    range_nm: r(t.range[0], t.range[1]),
    speed_kts: r(t.speed[0], t.speed[1]),
    altitude_ft: r(t.alt[0], t.alt[1]),
    heading: (bearing + 180) % 360,
    ai_confidence: 0.95,
    ai_reasoning: "ENTRENAMIENTO · Amenaza inbound con rumbo de colisión hacia propia unidad.",
    status: "attacking",
  } as Seed;
}

/**
 * Crea una lista de atacantes aleatorios para el escenario; su cantidad depende de la dificultad y nunca es menor que uno. La persistencia se realiza desde la consola.
 */
export function generateAttackWave(scenarioId: string, difficulty: number): Seed[] {
  const n = Math.max(1, Math.round(r(1, 1 + difficulty)));
  return Array.from({ length: n }, () => attackerSeed(scenarioId, THREATS[Math.floor(Math.random() * THREATS.length)].platform)!);
}

/**
 * Convierte filas plataforma/cantidad en contactos atacantes, limita cada fila a 0–20 y descarta plataformas no admitidas; devuelve las semillas sin guardarlas.
 */
export function waveFromThreats(scenarioId: string, threats: { platform: string; count: number }[]): Seed[] {
  return threats.flatMap((t) => Array.from({ length: Math.min(20, Math.max(0, t.count)) }, () => attackerSeed(scenarioId, t.platform)).filter(Boolean) as Seed[]);
}

/**
 * Devuelve un arma del dominio, con munición y alcance suficiente, o null. Prefiere no señuelos, mayor pk y, en empate, MENOR alcance nominal; usa señuelos solo si no hay otra candidata.
 */
export function pickWeapon(c: Contact, weapons: Weapon[]): Weapon | null {
  const range = c.range_nm ?? 0;
  const cand = weapons.filter((w) => w.domain === c.domain && w.ammo > 0 && w.range_nm >= range && w.type !== "decoy");
  const decoys = weapons.filter((w) => w.domain === c.domain && w.ammo > 0 && w.range_nm >= range && w.type === "decoy");
  const list = cand.length ? cand : decoys;
  if (!list.length) return null;
  return list.sort((a, b) => b.pk - a.pk || a.range_nm - b.range_nm)[0];
}

/**
 * Devuelve consumo simulado por disparo: 100 unidades para CIWS, 8 para cañón y 1 para otros tipos.
 */
export function ammoCost(w: Weapon) {
  return w.type === "ciws" ? 100 : w.type === "gun" ? 8 : 1;
}

// ===== Fleet geometry (integrated exercises) =====
// Reference frame: x = east nm, y = north nm from the exercise centre. Contacts store range/bearing from the centre.
/**
 * Convierte marcación/distancia del contacto a { x, y } en NM desde el centro: x al este, y al norte; los valores ausentes se toman como cero.
 */
export function toXY(c: { range_nm: number | null; bearing: number | null }) {
  const b = ((c.bearing ?? 0) * Math.PI) / 180;
  const r0 = c.range_nm ?? 0;
  return { x: r0 * Math.sin(b), y: r0 * Math.cos(b) };
}
/**
 * Convierte x este/y norte en NM a distancia y marcación normalizada en [0, 360).
 */
export function fromXY(x: number, y: number) {
  return { range_nm: Math.sqrt(x * x + y * y), bearing: ((Math.atan2(x, y) * 180) / Math.PI + 360) % 360 };
}
/**
 * Devuelve una copia del contacto reexpresado desde la posición (ox, oy); resta esa posición en el plano antes de convertir a marcación/distancia.
 */
export function relativeTo<T extends { range_nm: number | null; bearing: number | null }>(c: T, ox: number, oy: number): T {
  const p = toXY(c);
  return { ...c, ...fromXY(p.x - ox, p.y - oy) };
}
/**
 * Avanza el contacto hacia (tx, ty) usando su velocidad y dtSec, sin sobrepasar el objetivo; devuelve un parche con marcación, distancia y rumbo.
 */
export function advanceToward(c: Contact, tx: number, ty: number, dtSec: number): Partial<Contact> {
  const p = toXY(c);
  const dx = tx - p.x, dy = ty - p.y;
  const d = Math.sqrt(dx * dx + dy * dy);
  const step = ((c.speed_kts ?? 0) * dtSec) / 3600;
  const k = d <= step || d === 0 ? 1 : step / d;
  const n = fromXY(p.x + dx * k, p.y + dy * k);
  return { ...n, heading: ((Math.atan2(dx, dy) * 180) / Math.PI + 360) % 360 };
}
/**
 * Devuelve la distancia en NM entre la posición del contacto y el objetivo (tx, ty) en el marco del centro.
 */
export function distTo(c: Contact, tx: number, ty: number) {
  const p = toXY(c);
  return Math.hypot(tx - p.x, ty - p.y);
}
/**
 * Crea una semilla atacante alrededor del buque situado en (ux, uy), la convierte al marco común y asigna target_unit_id; devuelve null para plataforma desconocida.
 */
export function attackerSeedAt(scenarioId: string, platform: string, unitId: string, ux: number, uy: number): Seed | null {
  const s = attackerSeed(scenarioId, platform);
  if (!s) return null;
  const p = toXY(s);
  const n = fromXY(ux + p.x, uy + p.y);
  return { ...s, ...n, heading: ((s.bearing ?? 0) + 180) % 360, target_unit_id: unitId } as Seed;
}
