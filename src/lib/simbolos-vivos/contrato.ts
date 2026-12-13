/** One visual event contract. An event reports an observation, never a simulated pulse. */
export const MODULOS_VISUALES = ['explore','creator','studio','maps','community','intelligence','assets','exchange'] as const;
export type ModuloVisual = typeof MODULOS_VISUALES[number];
export type EstadoVisual = 'normal'|'nuevo'|'actualizando'|'completado'|'importante'|'error'|'inactivo';
export const ESTADOS_VISUALES: EstadoVisual[] = ['normal','nuevo','actualizando','completado','importante','error','inactivo'];
export type EventoVisual = { id:string; modulo:ModuloVisual; estado:Exclude<EstadoVisual,'inactivo'>; origen:string; detalle:string; fecha:number; operacion?:string };
export type ActividadVisual = { evento:EventoVisual; revision:number };
export type MapaActividad = Partial<Record<ModuloVisual,ActividadVisual>>;
export const IDENTIDADES = {
 explore: { sigilo:'saber', comportamiento:'constelacion', nombre:'Exploración', efecto:'preguntas' },
 creator: { sigilo:'cuaderno', comportamiento:'trazo', nombre:'Creación', efecto:'trazos' },
 studio: { sigilo:'guerra', comportamiento:'mecanismo', nombre:'Estudio', efecto:'trazos' },
 maps: { sigilo:'mundo', comportamiento:'orbita', nombre:'Mapas', efecto:'orbita' },
 community: { sigilo:'casa', comportamiento:'conexion', nombre:'Comunidad', efecto:'orbita' },
 intelligence: { sigilo:'redaccion', comportamiento:'senal', nombre:'Inteligencia y noticias', efecto:'destello' },
 assets: { sigilo:'orden', comportamiento:'trazo', nombre:'Recursos', efecto:'destello' },
 exchange: { sigilo:'mercado', comportamiento:'conexion', nombre:'Intercambio', efecto:'preguntas' },
} as const;
export const JERARQUIA_IDENTIDAD = [
 { id:'escudo-original', rango:1, rol:'Identidad oficial histórica', descripcion:'Escudo verde con corte, identificado por el propietario.', recurso:null, evidencia:'Archivo exacto pendiente de localizar o aportar; no se reconstruye ni se sustituye.' },
 { id:'ojo-triangulo', rango:2, rol:'Identidad histórica narrativa', descripcion:'El ojo y el triángulo pertenecen a una etapa anterior, no se etiquetan como el original.', recurso:'src/components/intro/intro-vanguard.tsx', evidencia:'Trazados presentes en la entrada y las escenas de la casa.' },
 { id:'v-geometrica', rango:3, rol:'Evolución moderna', descripcion:'V alargada, órbitas, planetas y geometría.', recurso:'src/components/portada/logo.tsx', evidencia:'V moderna y emblema compuesto conservados sin reemplazar activos.' },
] as const;
export function validarEvento(e:unknown, ahora=Date.now()): e is EventoVisual {
 if(!e || typeof e!=='object')return false;
 const x=e as EventoVisual;
 return typeof x.id==='string'&&x.id.length>0&&x.id.length<=160 && MODULOS_VISUALES.includes(x.modulo) && ESTADOS_VISUALES.includes(x.estado) && String(x.estado)!=='inactivo' && typeof x.origen==='string'&&x.origen.length>0&&x.origen.length<=120 && typeof x.detalle==='string'&&x.detalle.length>0&&x.detalle.length<=240 && Number.isFinite(x.fecha)&&x.fecha>0&&x.fecha<=ahora+5000 && (x.operacion===undefined || typeof x.operacion==='string'&&x.operacion.length<=160);
}
export function aplicarEvento(mapa:MapaActividad,e:EventoVisual,ahora=Date.now()):MapaActividad {
 if(!validarEvento(e,ahora))return mapa;
 const previo=mapa[e.modulo];
 if(previo && (previo.evento.id===e.id || previo.evento.fecha>e.fecha))return mapa;
 // A stale async completion must not override a newer operation in the same module.
 if(previo?.evento.estado==='actualizando' && e.estado!=='actualizando' && previo.evento.operacion && e.operacion && previo.evento.operacion!==e.operacion)return mapa;
 return {...mapa,[e.modulo]:{evento:e,revision:(previo?.revision??0)+1}};
}
export function estadoObservado(a:ActividadVisual|undefined,ahora=Date.now()):EstadoVisual {
 if(!a)return 'normal';
 const edad=Math.max(0,ahora-a.evento.fecha);
 if(a.evento.estado==='error')return 'error';
 if(a.evento.estado==='actualizando')return edad<60000?'actualizando':'inactivo';
 if(edad>15*60000)return 'inactivo';
 if(edad>8000 && ['completado','importante'].includes(a.evento.estado))return 'normal';
 return a.evento.estado;
}
export const ETIQUETAS:Record<EstadoVisual,string> = {normal:'Sin aviso activo',nuevo:'Contenido nuevo observado',actualizando:'Procesando',completado:'Operación completada',importante:'Acontecimiento importante',error:'Problema observado',inactivo:'Sin señal reciente'};
