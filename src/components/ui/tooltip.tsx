/**
 * Ayuda breve al señalar o enfocar · controles reutilizables.
 * Las props reciben valores, eventos y contenido del consumidor; forwardRef conserva la referencia
 * al elemento final. Radix u otra biblioteca resuelve la interacción cuando está presente; este archivo
 * aplica presentación común y no decide reglas tácticas ni guarda datos de ejercicios.
 */

import * as React from "react";
import * as TooltipPrimitive from "@radix-ui/react-tooltip";

import { cn } from "@/lib/utils";

/**
 * Comparte el contexto requerido por los controles de esta familia.
 */
const TooltipProvider = TooltipPrimitive.Provider;

/**
 * Ayuda breve al señalar o enfocar: dibuja el control con estilos, propiedades y eventos del consumidor. No contiene reglas de combate.
 */
const Tooltip = TooltipPrimitive.Root;

/**
 * Dibuja o reexporta el control que abre/activa el contenido asociado.
 */
const TooltipTrigger = TooltipPrimitive.Trigger;

/**
 * Dibuja el contenido asociado con estilos y propiedades recibidas.
 */
const TooltipContent = React.forwardRef<
  React.ElementRef<typeof TooltipPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof TooltipPrimitive.Content>
>(({ className, sideOffset = 4, ...props }, ref) => (
  <TooltipPrimitive.Content
    ref={ref}
    sideOffset={sideOffset}
    className={cn(
      "z-50 overflow-hidden rounded-md border bg-popover px-3 py-1.5 text-sm text-popover-foreground shadow-md animate-in fade-in-0 zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2",
      className,
    )}
    {...props}
  />
));
TooltipContent.displayName = TooltipPrimitive.Content.displayName;

export { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider };
