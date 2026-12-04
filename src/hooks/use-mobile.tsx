/**
 * Detecta el tamaño de pantalla y avisa a React cuando cruza el umbral móvil.
 */

import * as React from "react";

const MOBILE_BREAKPOINT = 768;

/**
 * Devuelve si la ventana mide menos de 768 px; escucha cambios de matchMedia y retira el listener al desmontarse.
 */
export function useIsMobile() {
  const [isMobile, setIsMobile] = React.useState<boolean | undefined>(undefined);

  /**
   * Registra matchMedia para actualizar el estado móvil y retira el listener al desmontar.
   */
  React.useEffect(() => {
    const mql = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT - 1}px)`);
    /**
     * Actualiza el indicador móvil comparando innerWidth con el umbral de 768 px.
     */
    const onChange = () => {
      setIsMobile(window.innerWidth < MOBILE_BREAKPOINT);
    };
    mql.addEventListener("change", onChange);
    setIsMobile(window.innerWidth < MOBILE_BREAKPOINT);
    return () => mql.removeEventListener("change", onChange);
  }, []);

  return !!isMobile;
}
