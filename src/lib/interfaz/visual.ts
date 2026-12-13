/** Extension of the existing interface preferences, not another animation engine. */
export type Experiencia = 'cinematografica'|'equilibrada'|'directa';
export type Calidad = 'auto'|'baja'|'media'|'alta';
export const ESCENAS_CINE = ['ojo','v','planeta','radar','portales'] as const;
export type EscenaVisual = typeof ESCENAS_CINE[number];
export type PreferenciasVisuales = { experiencia:Experiencia; lluvia:boolean; particulas:boolean; calidad:Calidad; favorita:EscenaVisual|'variada'; sonido:boolean };
export const VISUAL_DEFECTO:PreferenciasVisuales={experiencia:'equilibrada',lluvia:false,particulas:true,calidad:'auto',favorita:'variada',sonido:false};
export function sanearVisual(x:unknown):PreferenciasVisuales {
 const d={...VISUAL_DEFECTO};if(!x||typeof x!=='object')return d;const v=x as Record<string,unknown>;
 if(['cinematografica','equilibrada','directa'].includes(String(v.experiencia)))d.experiencia=v.experiencia as Experiencia;
 if(['auto','baja','media','alta'].includes(String(v.calidad)))d.calidad=v.calidad as Calidad;
 if(v.favorita==='variada'||ESCENAS_CINE.includes(v.favorita as EscenaVisual))d.favorita=v.favorita as PreferenciasVisuales['favorita'];
 for(const k of ['lluvia','particulas','sonido'] as const)if(typeof v[k]==='boolean')d[k]=v[k];
 return d;
}
export type PresupuestoVisual={movimiento:boolean;lluvia:boolean;particulas:number;fps:number;dpr:number;superficies:number;cine:boolean};
export function presupuesto(p:PreferenciasVisuales,limitado=false,reducido=false):PresupuestoVisual {
 const quieto=p.experiencia==='directa'||reducido;const bajo=limitado||p.calidad==='baja';
 return {movimiento:!quieto,lluvia:!quieto&&p.lluvia,particulas:quieto||!p.particulas?0:bajo?12:p.calidad==='alta'?64:32,fps:quieto?0:bajo?20:30,dpr:bajo?1:p.calidad==='alta'?2:1.5,superficies:quieto?0:bajo?4:8,cine:!quieto};
}
/** A favorite is explicit; varied selection excludes the last two entries when possible. */
export function elegirCine(p:PreferenciasVisuales,historial:readonly string[],azar:number):EscenaVisual {
 if(p.favorita!=='variada')return p.favorita;
 const candidatas=ESCENAS_CINE.filter(e=>!historial.slice(-2).includes(e));
 return candidatas[Math.min(candidatas.length-1,Math.max(0,Math.floor((Number.isFinite(azar)?azar:0)*candidatas.length)))];
}
