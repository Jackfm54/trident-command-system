/**
 * Reexporta el hook y la función de avisos desde hooks/use-toast.ts; no crea una segunda cola de notificaciones.
 */

import { useToast, toast } from "@/hooks/use-toast";

export { useToast, toast };
