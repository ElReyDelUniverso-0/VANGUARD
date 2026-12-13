import type { Metadata } from 'next';
import { RebirthHome } from '@/components/rebirth/inicio';
// v476.0 LAS CINEMÁTICAS CON ELEMENTOS DE VERDAD — la franja del pulso (fija,
// viva, con los cables reales de /api/mundo) y la entrada del ojo, que se ve
// UNA vez por aparato y salta sola con prefers-reduced-motion.
import { CineOjo } from '@/components/experiencia/cine/ojo';
import { CinePulso } from '@/components/experiencia/cine/pulso';
import { cifrasDeLaCasa } from '@/lib/experiencia/cine';
import { CATALOGO } from '@/lib/mi-universo/catalogo';
// v476.0 · EL DUEÑO HABLA: «ese menú» (la capa universal montada sobre la
// portada) no le gusta. La portada vuelve a ser LA PRESENTACIÓN DE LA CASA —
// sola, sin capas encima: el universo, el ojo y la curiosidad primero. El
// índice universal sigue vivo y a un gesto: la lupa clásica (⌘K), /buscar,
// /directorio y el navegador de pestañas siguen en su sitio.
import '@/components/rebirth/rebirth.css';
export const dynamic = 'force-static';
export const revalidate = false;
export const metadata: Metadata = {
  title: { absolute: 'VANGUARD — Un universo. Infinitas posibilidades.' },
  description: 'Explora, crea y conecta. Conocimiento, mundos, mapas, simuladores y creadores en un solo universo.',
  alternates: { canonical: '/' },
};
export default function Home() {
  // v476.0 · EL DUEÑO HABLA: la portada es LA PRESENTACIÓN — sin la capa del
  // menú universal encima. Y la presentación ahora es de cine: el pulso vivo
  // de la casa, su universo, y el ojo que se presenta una sola vez.
  return (
    <>
      {/* el pulso: nueve teatros, sus cables de 24 h y la hora de la última señal */}
      <CinePulso />
      <RebirthHome catalogo={CATALOGO} />
      {/* el ojo: 4,2 s, una sola vez, con las cifras reales de la casa */}
      <CineOjo cifras={cifrasDeLaCasa()} />
    </>
  );
}
