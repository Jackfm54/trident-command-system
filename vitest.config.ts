/**
 * Configura las pruebas de la aplicación: jsdom simula el navegador, setup.ts prepara
 * las utilidades DOM y include encuentra pruebas junto al código. El alias @/ coincide
 * con Vite para que los mismos imports funcionen dentro y fuera de las pruebas.
 */

import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react-swc";
import path from "path";

export default defineConfig({
  plugins: [react()],
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: ["./src/test/setup.ts"],
    include: ["src/**/*.{test,spec}.{ts,tsx}"],
  },
  resolve: {
    alias: { "@": path.resolve(__dirname, "./src") },
  },
});
