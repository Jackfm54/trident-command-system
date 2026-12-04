/**
 * PUNTO DE ENTRADA · GUÍA PARA LEER EL SISTEMA
 * Monta React en el elemento root del documento y carga los estilos globales.
 *
 * Recorrido recomendado:
 * 1. App.tsx: rutas /auth (acceso), / (buque) y /master (instructor).
 * 2. hooks/useAuth.tsx: sesión, perfil y rol consultado en user_roles.
 * 3. pages/Index.tsx: contactos, disparos simulados, daños y sincronización del buque.
 * 4. pages/Master.tsx: ejercicios, formaciones, raids, reparaciones y simulador integrado.
 * 5. components/tactical/: radar, carta, paneles, ventanas e impresión.
 * 6. lib/combatEngine.ts: detección, impactos, oleadas y geometría.
 * 7. lib/combatSystems.ts: parámetros iniciales de sensores, armas y reparación.
 * 8. lib/simulator.ts: creación aleatoria y movimiento simplificado.
 * 9. lib/i18n.ts y translations.ts: idioma reactivo y catálogo de textos ES/EN/FR.
 * 10. types/tactical.ts: contratos de contacto, escenario y evento; unidades de medida.
 * 11. components/ui/: controles reutilizables; no contienen reglas de combate.
 * 12. supabase/functions/: clasificación y análisis visual mediante Lovable AI; requieren internet.
 *
 * Datos compartidos: scenarios (escenarios), contacts (pistas), tactical_events (bitácora),
 * exercises (ejercicios), exercise_units (buques), unit_members (puestos),
 * exercise_commands (órdenes), profiles (nombres) y user_roles (permisos).
 * Las migraciones SQL conservan el historial de tablas, relaciones y reglas de acceso;
 * no se reescriben para documentar ni deben ejecutarse de nuevo sobre una instalación existente.
 *
 * Archivos administrados automáticamente: integrations/supabase/client.ts crea la conexión;
 * previewAuthStorage.ts adapta la sesión de la vista previa; types.ts refleja las tablas;
 * .env y supabase/config.toml contienen configuración administrada. No editarlos manualmente.
 * Configuración: vite.config.ts (servidor/empaquetado), tailwind.config.ts y index.css
 * (tema), vitest.config.ts (pruebas), eslint.config.js (revisión), postcss.config.js (CSS).
 * package.json enumera dependencias y comandos; tsconfig*.json configura tipos e imports.
 * Los archivos JSON de configuración, bloqueos de dependencias y punteros de imágenes
 * no admiten comentarios; sus nombres y referencias se explican en los archivos que los usan.
 *
 * Convenciones: JSDoc encima de funciones explica propósito, entradas, resultado y efectos;
 * useState conserva estado de pantalla; useRef permite leer valores actuales en temporizadores;
 * useEffect conecta servicios y devuelve una limpieza; callbacks on... comunican acciones al padre.
 * NM = millas náuticas; kts = nudos; ft = pies; bearing = marcación; heading = rumbo.
 * Todo el combate es simulado: no controla sensores ni armas reales.
 */

import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";

createRoot(document.getElementById("root")!).render(<App />);
