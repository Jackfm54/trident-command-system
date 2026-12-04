/**
 * Contenido desplegable · controles reutilizables.
 * Las props reciben valores, eventos y contenido del consumidor; forwardRef conserva la referencia
 * al elemento final. Radix u otra biblioteca resuelve la interacción cuando está presente; este archivo
 * aplica presentación común y no decide reglas tácticas ni guarda datos de ejercicios.
 */

import * as CollapsiblePrimitive from "@radix-ui/react-collapsible";

/**
 * Contenido desplegable: dibuja el control con estilos, propiedades y eventos del consumidor. No contiene reglas de combate.
 */
const Collapsible = CollapsiblePrimitive.Root;

/**
 * Dibuja o reexporta el control que abre/activa el contenido asociado.
 */
const CollapsibleTrigger = CollapsiblePrimitive.CollapsibleTrigger;

/**
 * Dibuja el contenido asociado con estilos y propiedades recibidas.
 */
const CollapsibleContent = CollapsiblePrimitive.CollapsibleContent;

export { Collapsible, CollapsibleTrigger, CollapsibleContent };
