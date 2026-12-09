import type { Metadata } from "next";
import UniversoAliensCliente from "@/components/aliens/universo-aliens-cliente";

// v446.x · MÓDULO ALIEN — el universo alienígena como zona cero.
//
// El Worker de Cloudflare (plan gratuito) tiene un límite de CPU de 10 ms
// por petición: la página NO se renderiza en el Worker. Se construye una
// vez en el build (`revalidate = false`) y la frescura viene del workflow
// de reconstrucción (crón cada 2 h). Los datos dinámicos (universo,
// recursos) viven en el cliente, en el navegador, sin peticiones al server.

export const revalidate = false;

export const metadata: Metadata = {
  title: "Vanguard Aliens · El universo alienígena como zona cero",
  description:
    "Vanguard Aliens: mundos, civilizaciones, el Hermano legendario que golpea al jugador como evento aleatorio y el Hermano Divino que habla del mundo, los tiempos, Enoc, el diluvio y las religiones. Zona Cero, fotos reales.",
};

export default function PageAliens() {
  return (
    <div style={{ minHeight: "100vh" }}>
      <UniversoAliensCliente />
    </div>
  );
}
