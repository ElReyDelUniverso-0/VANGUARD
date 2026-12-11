import type { Metadata } from 'next';
import Radar from './radar';
import { EnlacesNucleo } from '@/components/vanguard/enlaces-nucleo';
import './radar.css';
export const metadata: Metadata = { title:'Disaster Radar · Observatorio de desastres | VANGUARD', description:'Observatorio de eventos naturales con fuentes NASA EONET y USGS. No sustituye a las alertas oficiales.' };
export default function Desastres() {
  return (
    <>
      <Radar />
      {/* v472.0 LA COBERTURA (MISIÓN 002) — puertas conectadas: ida y vuelta */}
      <section className="max-w-4xl mx-auto px-4 sm:px-5 pb-12">
        <EnlacesNucleo
          enlaces={[
            {
              etiqueta: "EL PLANETA POR CAPAS ▸",
              ruta: "/tierra",
              motivo: "el planeta entero capa por capa, donde estos eventos ocurren",
              tipoRelacion: "visible_en",
            },
          ]}
          titulo="PUERTAS DE LA CASA"
        />
      </section>
    </>
  );
}
