/**
 * Configuración del servidor de desarrollo y empaquetado de la aplicación React.
 * server define dirección/puerto y HMR; optimizeDeps adelanta dependencias de uso frecuente;
 * plugins activa React y el etiquetado de vista previa solo en desarrollo; resolve.alias
 * permite importar desde @/ y dedupe evita copias incompatibles de React y Query.
 */

import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
    hmr: {
      overlay: false,
    },
  },
  optimizeDeps: {
    include: ["react", "react-dom", "react/jsx-runtime", "@radix-ui/react-tooltip", "leaflet", "react-leaflet"],
  },
  plugins: [react(), mode === "development" && componentTagger()].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
    dedupe: ["react", "react-dom", "react/jsx-runtime", "react/jsx-dev-runtime", "@tanstack/react-query", "@tanstack/query-core"],
  },
}));
