import type { Metadata } from 'next';
import { RebirthHome } from '@/components/rebirth/inicio';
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
      <RebirthHome catalogo={CATALOGO} />
    </>
  );
}
