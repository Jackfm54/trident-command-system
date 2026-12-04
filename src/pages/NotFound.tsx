/**
 * Pantalla de dirección no encontrada; registra el intento y ofrece volver a la consola.
 */

import { t as tr, useLanguage } from "@/lib/i18n";
import { useLocation } from "react-router-dom";
import { useEffect } from "react";

/**
 * Pantalla de dirección no encontrada; registra el intento y ofrece volver a la consola.
 */
const NotFound = () => {
  useLanguage();
  const location = useLocation();

  /**
   * Registra la dirección desconocida cuando cambia; no envía el registro a un servicio externo.
   */
  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname,
    );
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-muted">
      <div className="text-center">
        <h1 className="mb-4 text-4xl font-bold">404</h1>
        <p className="mb-4 text-xl text-muted-foreground">
          {tr("Oops! Page not found")}
        </p>
        <a href="/" className="text-primary underline hover:text-primary/90">
          {tr("Return to Home")}{" "}
        </a>
      </div>
    </div>
  );
};

export default NotFound;
