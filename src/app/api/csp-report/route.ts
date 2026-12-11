// ============================================================
// v473.0 · MISIÓN 002 · FASE 4 — /api/csp-report
// La CSP de la casa entra en modo REVISIÓN (report-only): no bloquea nada
// (así lo pide SECURITY.md — el riesgo de romper el globo 3D, los workers o
// el SDK de voz supera a la cura), pero cada violación llega aquí y queda
// anotada. Cuando el informe esté limpio, la cabecera se endurece.
// Contrato: POST con el cuerpo de los informes CSP (JSON o CSPReport). El
// cuerpo exacto del informe NO se devuelve jamás al cliente: 204 y a correr.
// ============================================================
import { NextResponse } from "next/server";
import { anotar } from "@/lib/sistema/actividad";
import { conManejo, limpiarDetalle } from "@/lib/sistema/contrato";

export const dynamic = "force-dynamic";

export const POST = conManejo("/api/csp-report", async (req) => {
  let fragmento: Record<string, unknown> = {};
  try {
    const crudo = (await req.json()) as Record<string, unknown> | null;
    if (crudo && typeof crudo === "object") {
      const informe = (crudo["csp-report"] as Record<string, unknown> | undefined) ?? crudo;
      fragmento = limpiarDetalle({
        documento: informe["document-uri"],
        violado: informe["violated-directive"],
        bloqueado: informe["blocked-uri"],
      }) ?? {};
    }
  } catch {
    // cuerpo no-JSON: también es información (un cliente raro)
    fragmento = { nota: "informe no-JSON" };
  }
  anotar("aviso", "csp.violacion", fragmento);
  return new NextResponse(null, { status: 204 });
});
