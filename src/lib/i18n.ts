/**
 * Idioma compartido y reactivo: valida la preferencia, la guarda localmente y traduce presentación e impresiones. translations.ts relaciona cada texto fuente en español con sus versiones en inglés y francés; los identificadores tácticos y nombres libres no se modifican en la base de datos.
 */

import { useSyncExternalStore } from "react";
import { translations } from "./translations";

/**
 * Idiomas admitidos por el selector y el catálogo; sus códigos son estables.
 */
export const LANGUAGES = ["es", "en", "fr"] as const;
export type Language = (typeof LANGUAGES)[number];
const STORAGE_KEY = "tcm.language";
/**
 * Acepta en/fr y devuelve es para cualquier otra preferencia o valor ausente; garantiza un idioma admitido.
 */
export function parseLanguage(value: string | null): Language {
  return value === "en" || value === "fr" ? value : "es";
}
/**
 * Lee tcm.language del almacenamiento local y lo valida; devuelve español si el almacenamiento falla.
 */
function readLanguage(): Language {
  try {
    return parseLanguage(localStorage.getItem(STORAGE_KEY));
  } catch {
    return "es";
  }
}
let language = readLanguage();
const listeners = new Set<() => void>();
/**
 * Actualiza el idioma compartido, intenta persistirlo, ajusta lang del documento y notifica a los suscriptores. No modifica datos de ejercicios.
 */
export function setLanguage(value: Language) {
  language = parseLanguage(value);
  try {
    localStorage.setItem(STORAGE_KEY, language);
  } catch {
    /* Storage may be unavailable. */
  }
  document.documentElement.lang = language;
  listeners.forEach((notify) => notify());
}
if (typeof window !== "undefined") {
  document.documentElement.lang = language;
  window.addEventListener("storage", (event) => {
    if (event.key !== STORAGE_KEY) return;
    language = parseLanguage(event.newValue);
    document.documentElement.lang = language;
    listeners.forEach((notify) => notify());
  });
}
/**
 * Registra un callback de cambio de idioma y devuelve la función que lo elimina al desmontar el consumidor.
 */
function subscribe(notify: () => void) {
  listeners.add(notify);
  return () => {
    listeners.delete(notify);
  };
}
/**
 * Conecta React al idioma compartido mediante useSyncExternalStore y devuelve { language, setLanguage }; reacciona sin recargar la página.
 */
export function useLanguage() {
  const selected = useSyncExternalStore(
    subscribe,
    () => language,
    () => "es" as Language,
  );
  return { language: selected, setLanguage };
}
/**
 * Devuelve es-CO, en-GB o fr-FR para formatear fechas y horas según el idioma actual.
 */
export function locale() {
  return language === "fr" ? "fr-FR" : language === "en" ? "en-GB" : "es-CO";
}
/**
 * Traduce una clave conocida del catálogo y sustituye {0}, {1}, etc. con values. Si falta traducción mantiene el texto fuente, y si falta un valor conserva su marcador.
 */
export function t(source: string, ...values: unknown[]): string {
  const template =
    language === "es" ? source : (translations[source]?.[language] ?? source);
  return template.replace(/\{(\d+)\}/g, (match, index: string) =>
    values[Number(index)] === undefined ? match : String(values[Number(index)]),
  );
}

// Localize known system-generated records without rewriting shared exercise data.
/**
 * Expresiones regulares derivadas de claves con {n} para traducir mensajes del sistema con valores variables sin reescribir datos.
 */
const patterns = Object.keys(translations)
  .filter((key) => /\{\d+\}/.test(key))
  .map((key) => {
    const parts = key.split(/\{\d+\}/);
    const escaped = parts.map((part) =>
      part.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
    );
    return { key, regex: new RegExp("^" + escaped.join("(.*?)") + "$", "s") };
  });
/**
 * Traduce textos conocidos o plantillas que coinciden con patrones del catálogo. Mantiene textos libres o sin coincidencia; no reescribe registros guardados.
 */
export function translateText(source: string): string {
  if (language === "es") return source;
  if (translations[source]) return t(source);
  for (const { key, regex } of patterns) {
    const match = source.match(regex);
    if (match) return t(key, ...match.slice(1));
  }
  return source;
}

/**
 * Analiza HTML de impresión, traduce nodos de texto y ajusta lang; excluye script/style y conserva valores libres de etiquetas. Devuelve el documento completo como cadena.
 */
export function localizePrintHTML(html: string): string {
  const doc = new DOMParser().parseFromString(html, "text/html");
  doc.documentElement.lang = language;
  const walker = doc.createTreeWalker(doc, NodeFilter.SHOW_TEXT);
  let node = walker.nextNode();
  while (node) {
    if (!node.parentElement?.closest("script, style")) {
      const original = node.textContent ?? "";
      node.textContent = original
        .split(" · ")
        .map((part) => {
          const trimmed = part.trim();
          let translated = translateText(trimmed);
          for (const label of ["Ejercicio:", "Buques:", "Impreso:"]) {
            if (trimmed.startsWith(label))
              translated = t(label) + trimmed.slice(label.length);
          }
          translated = translated.replace(
            /(\d+) eventos$/,
            "$1 " + t("eventos"),
          );
          return part.replace(trimmed, translated);
        })
        .join(" · ");
    }
    node = walker.nextNode();
  }
  return "<!doctype html>" + doc.documentElement.outerHTML;
}
