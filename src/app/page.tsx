import { Cinemateca } from '@/components/identidad/cinemateca';
import { datosCine } from '@/components/cine/cine-vanguard';
import type { Metadata } from 'next';
import { RebirthHome } from '@/components/rebirth/inicio';
// v476.0 LAS CINEMÁTICAS CON ELEMENTOS DE VERDAD — la franja del pulso (fija,
// viva, con los cables reales de /api/mundo) y la entrada del ojo, que se ve
// UNA vez por aparato y salta sola con prefers-reduced-motion.
import { CineOjo } from '@/components/experiencia/cine/ojo';
import { CinePulso } from '@/components/experiencia/cine/pulso';
import { cifrasDeLaCasa } from '@/lib/experiencia/cine';
import { CATALOGO } from '@/lib/mi-universo/catalogo';
// v475.0 · LA PORTADA TAMBIÉN SE NAVEGA: esta portada nueva no monta la
// cabecera clásica, así que aquí se monta la capa universal (menú + ⌘K +
// franja) para que el índice siga siendo lo primero que uno ve.
import { BotonMenuUniversal } from '@/components/navegador/menu-universal';
import { PaletaUniversal } from '@/components/navegador/paleta';
import { FranjaNavegador } from '@/components/navegador/franja';
import '@/components/rebirth/rebirth.css';
export const dynamic = 'force-static';
export const revalidate = false;
export const metadata: Metadata = {
  title: { absolute: 'VANGUARD — Un universo. Infinitas posibilidades.' },
  description: 'Explora, crea y conecta. Conocimiento, mundos, mapas, simuladores y creadores en un solo universo.',
  alternates: { canonical: '/' },
};
export default function Home() {
  return (
    <>
      <div className="nv-capa-portada">
        <BotonMenuUniversal />
        <PaletaUniversal compacto />
      </div>
      <FranjaNavegador />
      <CinePulso />
      <RebirthHome catalogo={CATALOGO} experiencia={<details className="vl-entry"><summary>Identidad viva · Contemplar una entrada opcional</summary><Cinemateca datos={datosCine()}/></details>} />
      <CineOjo cifras={cifrasDeLaCasa()} />
    </>
  );
}
