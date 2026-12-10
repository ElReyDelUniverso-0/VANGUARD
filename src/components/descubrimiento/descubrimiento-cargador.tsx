"use client";

// ═══════════════════════════════════════════════════════════════════
// v459.5 · CARGADOR DE CLIENTE (FIX DE BUILD)
//
// Igual que el cargador de Registrador: la carga diferida con `ssr: false`
// de Descubrimiento pasaba a un Server Component (layout.tsx), que Next
// 16 rechaza. Aquí, en Client Component, el lanzador de Descubrimiento
// sigue bajando en su propio chunk, fuera del HTML crítico.
// ═══════════════════════════════════════════════════════════════════
import dynamic from "next/dynamic";

export const Descubrimiento = dynamic(
  () => import("@/components/descubrimiento/descubrimiento").then((m) => m.Descubrimiento),
  { ssr: false }
);
