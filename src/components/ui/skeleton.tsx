/**
 * Marcador visual mientras carga contenido · controles reutilizables.
 * Las props reciben valores, eventos y contenido del consumidor; forwardRef conserva la referencia
 * al elemento final. Radix u otra biblioteca resuelve la interacción cuando está presente; este archivo
 * aplica presentación común y no decide reglas tácticas ni guarda datos de ejercicios.
 */

import { cn } from "@/lib/utils";

/**
 * Devuelve un marcador animado mientras el contenido real carga; no consulta los datos que representa.
 */
function Skeleton({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("animate-pulse rounded-md bg-muted", className)} {...props} />;
}

export { Skeleton };
