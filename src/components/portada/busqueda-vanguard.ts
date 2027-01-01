export type DestinoVanguard = {
  href: string;
  label: string;
  contexto: string;
  descripcion?: string;
  aliases?: string;
  signo?: string;
  principal?: boolean;
};

const OMITIR = new Set('a al con como cual cuales de del donde el en encontrar es esta estoy hay la las lo los me mi mis para por puedo queda que quiero se si sobre toda todas todo todos tu tus un una ver y'.split(' '));
export const normalizarConsulta = (texto: string) => texto.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g,' ').trim();
const tokens = (texto: string) => normalizarConsulta(texto).split(' ').filter(Boolean);

// Una letra distinta, añadida, omitida o dos letras adyacentes intercambiadas.
function cerca(a: string, b: string) {
  if (Math.abs(a.length-b.length) > 1) return false;
  let i = 0;
  while (i<a.length && a[i]===b[i]) i++;
  if (a.length===b.length) {
    return a.slice(i+1)===b.slice(i+1) || (a[i]===b[i+1] && a[i+1]===b[i] && a.slice(i+2)===b.slice(i+2));
  }
  return a.length>b.length ? a.slice(i+1)===b.slice(i) : b.slice(i+1)===a.slice(i);
}

export function crearBuscadorVanguard(destinos: DestinoVanguard[]) {
  const filas = destinos.map((d) => {
    const titulo = normalizarConsulta(d.label);
    const palabrasTitulo = tokens(titulo);
    const alias = tokens(d.aliases ?? '');
    return { d, titulo, palabrasTitulo, bases: [...new Set([...palabrasTitulo, ...tokens(d.href), ...alias])], alias,
      detalle: [...new Set(tokens(`${d.contexto} ${d.descripcion ?? ''}`))] };
  });
  return (consulta: string) => {
    const normal = normalizarConsulta(consulta.slice(0,80));
    const todas = normal.split(' ').filter(Boolean);
    const principales = todas.filter(t => !OMITIR.has(t));
    const terminos = [...new Set(principales.length ? principales : todas)].slice(0,10);
    if (!terminos.length) return { resultados: [] as DestinoVanguard[], aproximada: false };
    function calcular(fuzzy: boolean) {
      return filas.flatMap(({d,titulo,palabrasTitulo,bases,alias,detalle},orden) => {
        let puntos = titulo===normal ? 115 : titulo.startsWith(`${normal} `) ? 55 : titulo.includes(` ${normal}`) ? 25 : 0;
        puntos += d.principal ? 5 : 0;
        for (const t of terminos) {
          if (palabrasTitulo.includes(t)) puntos += 26;
          else if (alias.includes(t)) puntos += 19;
          else if (bases.includes(t)) puntos += 14;
          else if (t.length>=2 && bases.some(w => w.startsWith(t))) puntos += 10;
          else if (detalle.includes(t)) puntos += 7;
          else if (t.length>=3 && detalle.some(w => w.startsWith(t))) puntos += 3;
          else if (fuzzy && t.length>=4 && bases.some(w => w.length>=4 && cerca(t,w))) puntos += 1;
          else return [];
        }
        return [{ d,puntos,orden }];
      }).sort((a,b) => b.puntos-a.puntos || a.orden-b.orden).map(x => x.d);
    }
    const exactas = calcular(false);
    if (exactas.length) return { resultados: exactas, aproximada: false };
    const cercanas = calcular(true);
    return { resultados: cercanas, aproximada: cercanas.length>0 };
  };
}
