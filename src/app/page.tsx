import type { Metadata } from 'next';
import { RebirthHome } from '@/components/rebirth/inicio';
import { CATALOGO } from '@/lib/mi-universo/catalogo';
import '@/components/rebirth/rebirth.css';
export const dynamic = 'force-static';
export const revalidate = false;
export const metadata: Metadata = {
  title: { absolute: 'VANGUARD — Un universo. Infinitas posibilidades.' },
  description: 'Explora, crea y conecta. Conocimiento, mundos, mapas, simuladores y creadores en un solo universo.',
  alternates: { canonical: '/' },
};
export default function Home() { return <RebirthHome catalogo={CATALOGO} />; }
