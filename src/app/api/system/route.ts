import { NextResponse } from "next/server";
import { APP_VERSION, APP_CODENAME, APP_VERSION_LABEL } from "@/lib/version";
import { compararVersiones } from "@/lib/actualizaciones/version";

// Estado del despliegue que atiende ESTA petición. Sin BD, red externa ni hooks.
// ?cliente=v445.0 permite distinguir código en Git de una versión ya servida.
export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const cliente = new URL(req.url).searchParams.get("cliente");
  if (cliente !== null && !/^v?\d+(?:\.\d+){1,3}$/.test(cliente)) {
    return NextResponse.json({ ok: false, error: "Versión de cliente no válida." }, {
      status: 400, headers: { "Cache-Control": "no-store" },
    });
  }
  return NextResponse.json({
    ok: true,
    version: APP_VERSION,
    codename: APP_CODENAME,
    label: APP_VERSION_LABEL,
    remota: APP_VERSION,
    hayNueva: cliente !== null && compararVersiones(APP_VERSION, cliente) > 0,
    hookDisparado: false,
    origen: "despliegue-actual",
    ts: Date.now(),
  }, { headers: { "Cache-Control": "no-store, max-age=0" } });
}
