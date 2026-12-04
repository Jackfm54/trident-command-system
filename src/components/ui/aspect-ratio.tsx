/**
 * Contenedor de proporción fija · controles reutilizables.
 * Las props reciben valores, eventos y contenido del consumidor; forwardRef conserva la referencia
 * al elemento final. Radix u otra biblioteca resuelve la interacción cuando está presente; este archivo
 * aplica presentación común y no decide reglas tácticas ni guarda datos de ejercicios.
 */

import * as AspectRatioPrimitive from "@radix-ui/react-aspect-ratio";

/**
 * Contenedor de proporción fija: dibuja el control con estilos, propiedades y eventos del consumidor. No contiene reglas de combate.
 */
const AspectRatio = AspectRatioPrimitive.Root;

export { AspectRatio };
