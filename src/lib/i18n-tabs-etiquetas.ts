// ═══════════════════════════════════════════════════════════════════════════
// v468.0 · LAS ETIQUETAS DE PESTAÑA VIVEN APARTE
//
// `i18n-tabs.ts` son 93 KB de fuente: las etiquetas de todas las pestañas de
// la casa en los ocho idiomas. Hasta hoy las arrastraba `i18n.ts` en su
// import estático, y como medio país usa `useT()` para una frase suelta,
// TODO visitante se descargaba las 93 KB (chunk 84347, 44 KB con brotli)
// aunque no abriera una sola pestaña.
//
// Aquí quedan las dos funciones que sí necesitan esa tabla. `i18n.ts` —el
// diccionario general— ya no la toca: la portada y todo lo que sólo dice
// «hola» deja de pagar el vocabulario entero de las pestañas.
//
// Regla: el que pinta pestañas importa de aquí; el que sólo traduce, de i18n.
// ═══════════════════════════════════════════════════════════════════════════
import type { Lang } from "./i18n";
import { TAB_LABELS, TAB_SHORTS } from "./i18n-tabs";

export { TAB_LABELS, TAB_SHORTS };

/** Etiqueta del tab (subtema) en el idioma dado — fallback a español */
export function tabLabel(lang: Lang, key: string, fallback: string): string {
  return TAB_LABELS[lang]?.[key] ?? TAB_LABELS.es?.[key] ?? fallback;
}
