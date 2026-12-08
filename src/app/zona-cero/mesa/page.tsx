import type { Metadata } from "next";
import { MesaOrdenes } from "@/components/zona-cero/mesa-ordenes";

// ═══════════════════════════════════════════════════════════════════════════
// v434.2 · ZONA CERO · LA MESA DE ÓRDENES — el módulo completo
//
// La Zona Cero tenía el ojo (buscar en toda la casa) y el teatro global (la
// mesa de guerra en 3D). Le faltaba EL PAPEL: dónde se escriben las órdenes,
// se numeran, se señalan en un tablero, se pegan las capturas, se corrigen con
// rastro y se calculan probabilidades. Esto es esa sala.
//
// Todo vive en el aparato del operador (localStorage). El servidor solo entra
// si se le pide una narración con /api/zona-cero/predecir.
// ═══════════════════════════════════════════════════════════════════════════

// v443.3 LA CASA LIGERA — antes force-dynamic: en Cloudflare gratis (10 ms de CPU)
// renderizar en CADA visita daba 503. Ahora se regenera como mucho cada 2 min
// y entre medias se sirve desde la caché.
// v446.9 EL TURNO LARGO — de 120 s a 600 s: cada regeneración es un render
// completo y en el plan gratuito de Workers cada render arriesga el 1102
// («me saca del módulo»). Diez minutos de antigüedad no se notan en una
// fuente que se actualiza una vez al día; el 1102 sí se nota.
// v447.0 LA CASA SE CONSTRUYE UNA VEZ — revalidate = false: la página se
// genera en el build (GitHub Actions, sin cronómetro) y sale como archivo
// estático. Cloudflare la sirve sin despertar al Worker: cero CPU, cero
// 1102. La frescura la da el workflow, que reconstruye cada 2 horas.
export const revalidate = false;

export const metadata: Metadata = {
  title: "Zona Cero · Mesa de órdenes — VANGUARD",
  description:
    "El puesto de mando de la Zona Cero: órdenes numeradas, tablero para señalar, capturas pegadas, correcciones con historial y predicciones explicadas. Con tu propia API key si la quieres.",
  robots: { index: false, follow: true },
};

export default function MesaPage() {
  return (
    <main className="mx-auto w-full max-w-6xl px-3 py-4 sm:px-5">
      <MesaOrdenes />
      <noscript>
        <p style={{ color: "#93a1b8", fontFamily: "monospace", fontSize: 12, padding: 12 }}>
          La mesa de órdenes necesita JavaScript: guarda lo que escribes en tu propio aparato.
        </p>
      </noscript>
    </main>
  );
}
