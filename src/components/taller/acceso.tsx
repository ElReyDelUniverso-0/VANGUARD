"use client";
import { useLangStore } from "@/lib/i18n";
import { TEXTOS } from "@/lib/taller/idiomas";
export function AccesoTaller() {
  const idioma = useLangStore((s) => s.lang);
  const t = TEXTOS[idioma];
  return <aside style={{ padding: "24px", borderBottom: "1px solid #49402a", background: "#15150e", color: "#f5f2e9" }}><a href="/taller" style={{ display: "block", maxWidth: "1150px", margin: "auto", color: "#f6c453", fontSize: "20px", fontWeight: 700 }}>{t.title} → <span style={{ fontSize: "14px", fontWeight: 400 }}>{t.subtitle}</span></a></aside>;
}
