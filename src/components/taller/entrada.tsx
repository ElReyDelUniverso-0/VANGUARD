"use client";
import { useLangStore } from "@/lib/i18n";
import { Taller } from "./taller";
export function EntradaTaller() {
  const idioma = useLangStore((s) => s.lang);
  return <Taller idioma={idioma} />;
}
