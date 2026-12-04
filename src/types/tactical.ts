/**
 * Contratos de los datos tácticos que usan las pantallas y el simulador. Los identificadores se mantienen estables al traducir; los metadatos al final vinculan dominios y clasificaciones con etiquetas, símbolos y colores.
 */

/**
 * Identificadores estables de guerra aérea, superficie, submarina y electrónica; no se traducen en los datos.
 */
export type Domain = "air" | "surface" | "subsurface" | "electronic";
/**
 * Identificadores estables para amigo, hostil, neutral, sospechoso y desconocido.
 */
export type Classification = "friend" | "hostile" | "neutral" | "suspect" | "unknown";

/**
 * Pista táctica: identificadores, escenario, dominio, clasificación y cinemática. bearing/heading en grados, range_nm en NM, speed_kts en nudos y altitude_ft en pies; ai_confidence en 0–1. target_unit_id relaciona una amenaza con su buque objetivo.
 */
export interface Contact {
  id: string;
  scenario_id: string | null;
  track_id: string;
  domain: Domain;
  classification: Classification;
  platform_type: string | null;
  bearing: number | null;
  range_nm: number | null;
  speed_kts: number | null;
  altitude_ft: number | null;
  heading: number | null;
  ai_confidence: number | null;
  ai_reasoning: string | null;
  status: string;
  target_unit_id?: string | null;
  created_at: string;
  updated_at: string;
}

/**
 * Definición visible de escenario: nombre, descripción, dominio y nivel de amenaza; los datos de pistas se guardan aparte.
 */
export interface Scenario {
  id: string;
  name: string;
  description: string | null;
  domain: string;
  threat_level: string;
}

/**
 * Entrada de bitácora con escenario/contacto opcionales, tipo, dominio, severidad, mensaje y fecha de creación.
 */
export interface TacticalEvent {
  id: string;
  scenario_id: string | null;
  contact_id: string | null;
  event_type: string;
  domain: string;
  severity: string;
  message: string;
  created_at: string;
}

/**
 * Etiqueta, abreviatura y token de color de cada dominio; las pantallas traducen la etiqueta, no la clave.
 */
export const DOMAIN_META: Record<Domain, { label: string; color: string; abbr: string }> = {
  air: { label: "Aéreo", color: "domain-air", abbr: "AAW" },
  surface: { label: "Superficie", color: "domain-surface", abbr: "ASuW" },
  subsurface: { label: "Submarino", color: "domain-subsurface", abbr: "ASW" },
  electronic: { label: "Electrónico", color: "domain-electronic", abbr: "EW" },
};

/**
 * Etiqueta, símbolo y token de color por clasificación para lista y radar.
 */
export const CLASSIFICATION_META: Record<Classification, { label: string; color: string; symbol: string }> = {
  friend: { label: "Amigo", color: "threat-friend", symbol: "◯" },
  hostile: { label: "Hostil", color: "threat-hostile", symbol: "◇" },
  neutral: { label: "Neutral", color: "threat-neutral", symbol: "□" },
  suspect: { label: "Sospechoso", color: "threat-suspect", symbol: "△" },
  unknown: { label: "Desconocido", color: "threat-unknown", symbol: "?" },
};
