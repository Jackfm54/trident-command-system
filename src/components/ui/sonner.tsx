/**
 * Presentación de avisos Sonner · controles reutilizables.
 * Las props reciben valores, eventos y contenido del consumidor; forwardRef conserva la referencia
 * al elemento final. Radix u otra biblioteca resuelve la interacción cuando está presente; este archivo
 * aplica presentación común y no decide reglas tácticas ni guarda datos de ejercicios.
 */

import { useTheme } from "next-themes";
import { Toaster as Sonner, toast } from "sonner";

type ToasterProps = React.ComponentProps<typeof Sonner>;

/**
 * Dibuja avisos Sonner usando el tema y estilos compartidos; recibe opciones de presentación sin crear otra cola de entrenamiento.
 */
const Toaster = ({ ...props }: ToasterProps) => {
  const { theme = "system" } = useTheme();

  return (
    <Sonner
      theme={theme as ToasterProps["theme"]}
      className="toaster group"
      toastOptions={{
        classNames: {
          toast:
            "group toast group-[.toaster]:bg-background group-[.toaster]:text-foreground group-[.toaster]:border-border group-[.toaster]:shadow-lg",
          description: "group-[.toast]:text-muted-foreground",
          actionButton: "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground",
          cancelButton: "group-[.toast]:bg-muted group-[.toast]:text-muted-foreground",
        },
      }}
      {...props}
    />
  );
};

export { Toaster, toast };
