import type { Metadata } from 'next';
import { RebirthHome } from '@/components/rebirth/inicio';
import { IntroUmbral } from '@/components/experiencia/cine/umbral';
import { datosDelUmbral } from '@/lib/experiencia/umbral';
import { CATALOGO } from '@/lib/mi-universo/catalogo';
// v476.0 · EL DUEÑO HABLA: «ese menú» (la capa universal montada sobre la
// portada) no le gusta. La portada vuelve a ser LA PRESENTACIÓN DE LA CASA —
// sola, sin capas encima: el universo, el ojo y la curiosidad primero. El
// índice universal sigue vivo y a un gesto: la lupa clásica (⌘K), /buscar,
// /directorio y el navegador de pestañas siguen en su sitio.
// v476.43: el nuevo Índice tiene un botón explícito en Rebirth. No se
// muestra ninguna capa hasta que el visitante pulsa Menú.
import '@/components/rebirth/rebirth.css';
import '@/components/rebirth/portada-central.css';
export const dynamic = 'force-static';
export const revalidate = false;
export const metadata: Metadata = {
  title: { absolute: 'VANGUARD — Un universo. Infinitas posibilidades.' },
  description: 'Explora, crea y conecta. Conocimiento, mundos, mapas, simuladores y creadores en un solo universo.',
  alternates: { canonical: '/' },
};
// v476.6 · LA ENTRADA VIVA: al pie de la presentación, la edición del día.
// No es una capa ni un menú (D1 sigue intacto): es contenido, pedido cuando el
// navegador está libre, con sus estados honestos. La portada sigue estática.
import { FranjaHoy } from "@/components/hoy/franja-hoy";
import { cargaDeHoy } from "@/lib/hoy/horneada";

export default function Home() {
  return (
    <>
      <RebirthHome catalogo={CATALOGO} actualidad={<FranjaHoy datos={cargaDeHoy()} />} />
      <IntroUmbral datos={datosDelUmbral()} />
    </>
  );
}
