/**
 * Etiqueta asociada a un campo · controles reutilizables.
 * Las props reciben valores, eventos y contenido del consumidor; forwardRef conserva la referencia
 * al elemento final. Radix u otra biblioteca resuelve la interacción cuando está presente; este archivo
 * aplica presentación común y no decide reglas tácticas ni guarda datos de ejercicios.
 */

import * as React from "react";
import * as LabelPrimitive from "@radix-ui/react-label";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

/**
 * Define la función de clases de labelVariants con cva: recibe las variantes configuradas y devuelve estilos; no cambia estado ni datos.
 */
const labelVariants = cva("text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70");

/**
 * Dibuja la etiqueta del grupo o campo.
 */
const Label = React.forwardRef<
  React.ElementRef<typeof LabelPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof LabelPrimitive.Root> & VariantProps<typeof labelVariants>
>(({ className, ...props }, ref) => (
  <LabelPrimitive.Root ref={ref} className={cn(labelVariants(), className)} {...props} />
));
Label.displayName = LabelPrimitive.Root.displayName;

export { Label };
