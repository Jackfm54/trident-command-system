/**
 * Utilidad compartida para combinar clases CSS sin conservar utilidades Tailwind contradictorias.
 */

import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Combina cadenas y condiciones de clases con clsx y resuelve conflictos Tailwind con twMerge; devuelve una sola cadena CSS.
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
