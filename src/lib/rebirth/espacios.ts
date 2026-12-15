/** Experience taxonomy, not a second tool registry. Links resolve to existing systems. */
export const ESPACIOS_REBIRTH = [
  { id: 'explore', nombre: 'Explore', verbo: 'Descubre algo extraordinario', desc: 'Conocimiento, países y experiencias para seguir tu curiosidad.', icono: '◎', color: '#a9c9f5', href: '/descubrir', rutas: ['/descubrir', '/mundos', '/conocimiento', '/academia', '/historia', '/ciencia', '/espacio', '/universo', '/lingua', '/memoria', '/archivo-mundial', '/dark-history', '/abandonados'], imagen: '/portadas/ciencia.jpg' },
  { id: 'creator', nombre: 'Creator', verbo: 'Dale forma a tu universo', desc: 'Del primer boceto a una creación propia. Empieza con las herramientas de la casa.', icono: '✧', color: '#c4afff', href: '/taller', rutas: ['/taller', '/cuaderno', '/creadores/publicar'], imagen: '/portadas/galeria.jpg' },
  { id: 'studio', nombre: 'Studio', verbo: 'Prueba lo que imaginas', desc: 'Motores, escenarios y simulación: experimenta antes de dar el siguiente paso.', icono: '◇', color: '#ffc393', href: '/estudio', rutas: ['/estudio', '/motores', '/escenarios', '/teatro-3d', '/labs', '/cuartel', '/vanguard2'], imagen: '/imagenes-reales/control.jpg' },
  { id: 'maps', nombre: 'Maps', verbo: 'El mundo es tu lienzo', desc: 'Explora el planeta y construye tus propios mapas con herramientas geográficas.', icono: '◉', color: '#7de2cd', href: '/mapas', rutas: ['/mapas', '/mapa', '/mundo', '/atlas', '/tierra', '/zona-cero'], imagen: '/portadas/demografia.jpg' },
  { id: 'community', nombre: 'Community', verbo: 'Las ideas crecen juntas', desc: 'Conoce a los creadores, encuentra sus obras y participa en la casa.', icono: '⌘', color: '#ffb0bd', href: '/creadores', rutas: ['/creadores', '/votacion', '/organizaciones'], imagen: '/portadas/galeria.jpg' },
  { id: 'intelligence', nombre: 'Intelligence', verbo: 'Mira más allá del titular', desc: 'Fuentes, actualidad y análisis para comprender qué pasa y por qué.', icono: '⌁', color: '#8bd5f5', href: '/investigacion', rutas: ['/investigacion', '/inteligencia', '/en-vivo', '/redaccion', '/datos', '/conflictos', '/conflicto', '/centinela', '/gdelt', '/guerra-hoy', '/cronica', '/cruce', '/verdad-cruda', '/radio', '/musica', '/voz', '/rostros', '/divisas', '/finanzas', '/poder', '/espia', '/global-danger', '/desastres', '/demografia', '/regiones', '/noticia', '/lectura'], imagen: '/portadas/inteligencia.jpg' },
  { id: 'assets', nombre: 'Assets', verbo: 'Encuentra tu próxima pieza', desc: 'Galerías, objetos y recursos existentes para explorar y consultar.', icono: '▧', color: '#e4cb8f', href: '/galeria', rutas: ['/galeria', '/armeria', '/colecciones', '/simbolos', '/herramientas', '/audios', '/catalogo'], imagen: '/portadas/datos.jpg' },
  { id: 'exchange', nombre: 'Exchange', verbo: 'Lo que creas tiene un lugar', desc: 'Descubre obras y colecciones. Comparte las tuyas desde el espacio de creadores.', icono: '⇄', color: '#bdcc99', href: '/estudio/galeria', rutas: ['/estudio/galeria', '/mercado', '/creadores/obra', '/creadores/coleccion'], imagen: '/portadas/investigacion.jpg' },
] as const;
export type EspacioRebirth = typeof ESPACIOS_REBIRTH[number]['id'];
export function espacioDeHref(href: string): EspacioRebirth {
  const path = href.split('?')[0];
  // Longest match wins, so publishing belongs to Creator, not Community.
  const matches = ESPACIOS_REBIRTH.flatMap(e => e.rutas.filter(r => path === r || path.startsWith(r + '/')).map(r => ({ id: e.id, length: r.length })));
  return matches.sort((a, b) => b.length - a.length)[0]?.id ?? 'explore';
}

/** Etiquetas españolas aditivas: los nombres históricos, IDs y rutas no cambian. */
export const ETIQUETAS_ESPACIOS: Record<EspacioRebirth, string> = {explore:"Explorar",creator:"Crear",studio:"Estudio creativo",maps:"Mapas",community:"Comunidad",intelligence:"Actualidad y análisis",assets:"Biblioteca de recursos",exchange:"Obras y colecciones"};
