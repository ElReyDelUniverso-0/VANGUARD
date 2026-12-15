const TAREAS = [
  { id:'entender', numero:'01', nombre:'Entender una noticia', resultado:'Del titular a sus fuentes.', simbolo:'↗', pasos:[
    {href:'/hoy', titulo:'Elige un asunto de la edición', detalle:'Titulares agrupados, fecha y medios de origen.'},
    {href:'/atlas', titulo:'Sitúa el país en el Atlas', detalle:'Busca un país y abre su ficha geográfica.'},
    {href:'/cuaderno', titulo:'Conserva tus notas', detalle:'Abre el cuaderno de Vanguard para organizar tu lectura.'},
  ]},
  { id:'explorar', numero:'02', nombre:'Explorar un territorio', resultado:'Un país, su contexto y tu mapa.', simbolo:'◎', pasos:[
    {href:'/mision', titulo:'Haz la primera misión', detalle:'Tres pasos para encontrar un país, sin cuenta.'},
    {href:'/atlas', titulo:'Encuentra tu país', detalle:'El Atlas tiene búsqueda y enlaces a Tierra.'},
    {href:'/mapas/taller', titulo:'Abre el taller de mapas', detalle:'Elige una herramienta geográfica del taller existente.'},
  ]},
  { id:'crear', numero:'03', nombre:'Empezar un proyecto', resultado:'De una idea a tu espacio de trabajo.', simbolo:'＋', pasos:[
    {href:'/estudio', titulo:'Abre Vanguard Studio', detalle:'Trabaja con proyectos y las herramientas integradas.'},
    {href:'/galeria', titulo:'Consulta la biblioteca visual', detalle:'Explora recursos y obras antes de decidir qué crear.'},
    {href:'/estudio/galeria', titulo:'Vuelve a tus creaciones', detalle:'Consulta la galería del estudio, sin salir de Vanguard.'},
  ]},
];
/** Rutas existentes, no herramientas nuevas. Details nativo permite usar todos los planes sin JS. */
export function MesaTareas(){return <section className="pc-tareas" aria-labelledby="pc-tareas-titulo"><div className="pc-section-head"><div><p className="rb-eyebrow">NO NECESITAS CONOCER EL MENÚ</p><h2 id="pc-tareas-titulo">¿Qué quieres conseguir?</h2></div><p>Elige un recorrido. Cada paso abre una herramienta de la casa.</p></div><div className="pc-planes">{TAREAS.map(t=><details className="pc-plan" key={t.id} open={t.id==='entender'}><summary><span className="pc-plan-num">{t.numero}</span><span><strong>{t.nombre}</strong><small>{t.resultado}</small></span><span className="pc-plan-icon" aria-hidden="true">{t.simbolo}</span></summary><ol>{t.pasos.map((p,i)=><li key={p.href}><a href={p.href}><span className="pc-paso">{i+1}</span><span><strong>{p.titulo}</strong><small>{p.detalle}</small></span><span aria-hidden="true">↗</span></a></li>)}</ol></details>)}</div></section>}
