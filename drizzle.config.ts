/**
 * Configuración de las herramientas de migración PostgreSQL: localiza esquema e historial
 * SQL y toma la dirección privada de conexión del entorno. El esquema vacío es administrado
 * automáticamente; no escribir credenciales aquí ni ejecutar migraciones históricas de nuevo.
 */

import { defineConfig } from "drizzle-kit";

export default defineConfig({
  dialect: "postgresql",
  schema: "./drizzle/schema.ts",
  out: "./drizzle/migrations",
  dbCredentials: {
    url: process.env.LOVABLE_DB_MIGRATION_URL ?? "",
  },
});
