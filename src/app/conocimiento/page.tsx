import type {Metadata} from 'next';
import {ExploradorConocimiento} from '@/components/conocimiento/explorador';
// v476.6 · la lupa de la casa, para la única sala que no la tenía.
import {PaletaUniversal} from '@/components/navegador/paleta';
import {datosConocimiento} from '@/lib/conocimiento/datos';
import {SITE_URL} from '@/lib/site';
export const metadata:Metadata={title:'Conocimiento global · VANGUARD',description:'Enciclopedia conectada, nueve centros de investigación, comparación de países y civilizaciones, cronologías e indicadores con fuentes y límites visibles.',alternates:{canonical:`${SITE_URL}/conocimiento`}};
export default async function Page({searchParams}:{searchParams:Promise<Record<string,string|string[]|undefined>>}){const sp=await searchParams;const s=(k:string)=>typeof sp[k]==='string'?(sp[k] as string).slice(0,180):'';const all=datosConocimiento();const ligero={...all,indicadores:{...all.indicadores,indicators:all.indicadores.indicators.length&&['indicadores','estadisticas'].includes(s('modo'))?all.indicadores.indicators:[]}};// v476.6 · LA LUPA LLEGA A LA ÚLTIMA SALA SIN BUSCADOR.
// /conocimiento es un explorador a pantalla completa con su propio marco: no se
// le toca ni una línea. Solo se le cuelga la misma lupa de la casa (⌘K), en una
// esquina, para que desde aquí también se pueda buscar en las 224 páginas.
// Es la única puerta que faltaba; el marco del explorador sigue siendo suyo.
return (
  <>
    <ExploradorConocimiento datos={ligero} initialMode={s('modo')||'inicio'} initialCountry={s('pais')||'do'} initialQuery={s('q')}/>
    <div className="kg-lupa-fija">
      <PaletaUniversal compacto />
    </div>
    <style dangerouslySetInnerHTML={{ __html: `
      .kg-lupa-fija{position:fixed;right:14px;bottom:14px;z-index:60;display:flex;
        background:rgba(6,8,12,.86);border:1px solid #ffffff1f;border-radius:10px;
        backdrop-filter:blur(8px);box-shadow:0 8px 24px #00000066}
      @media (max-width:560px){.kg-lupa-fija{right:10px;bottom:10px}}
    `}} />
  </>
);}
