// ═══════════════════════════════════════════════════════════════════
// v476.37 · MEMO DE VALOR — memoria corta que NO comparte promesas.
//
// POR QUÉ EXISTE, CON NOMBRE Y FECHA: en workerd una promesa creada por una
// petición NO puede resolverse en otra («This promise was created by a request
// that has since ended»). `memoriaCorta` y `hoy/cache.ts` comparten la promesa
// en vuelo entre peticiones: eso es lo que convertía un cuelgue de D1 en un 503
// para el visitante. Los dos intentos de arreglarlo por ahí (v476.34 y v476.35)
// empeoraron producción y se retiraron en v476.36.
//
// Este módulo hace lo mínimo que sí es seguro: cachea el VALOR ya resuelto.
// - No guarda ninguna promesa: cada llamada crea la suya y la espera ella sola.
// - Dos peticiones simultáneas con la caché fría calculan las dos (se duplica
//   trabajo una vez cada `vidaMs`), pero ninguna hereda nada de la otra.
// - Un fallo no se cachea: se propaga, y la ruta decide qué decir.
//
// Es para datos caros y de cambio lento (conteos, catálogos): si el dato tiene
// que estar al segundo, esto no es lo que buscas.
// ═══════════════════════════════════════════════════════════════════

export type MemoDeValor<T> = (() => Promise<T>) & {
  /** tira lo guardado: la próxima llamada lee de verdad (tras escribir, no antes) */
  olvidar: () => void;
};

export function memoValor<T>(calcular: () => Promise<T>, vidaMs: number): MemoDeValor<T> {
  let valor: T;
  let tieneValor = false;
  let at = 0;

  async function obtener(): Promise<T> {
    if (tieneValor && Date.now() - at < vidaMs) return valor;
    const fresco = await calcular(); // promesa NUEVA por llamada: nada cruza
    valor = fresco;
    tieneValor = true;
    at = Date.now();
    return fresco;
  }

  // v476.42 · OLVIDAR — quien escribe tiene que verlo escrito. El memo sirve para
  // lectores anónimos; el votante que acaba de votar no puede esperar 30 s a que
  // su propio voto aparezca. Los POST invalidan al terminar.
  obtener.olvidar = () => {
    tieneValor = false;
    at = 0;
  };

  return obtener;
}
