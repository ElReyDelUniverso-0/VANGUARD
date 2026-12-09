// Un solo trabajo en vuelo. Sin temporizadores de sondeo en pestañas ocultas.
// La vuelta a la pestaña no borra el plazo mínimo entre consultas.
export function iniciarSondeoVisible(trabajo: (signal: AbortSignal) => Promise<void>, cadaMs: number) {
  let detenido = false;
  let siguiente = 0;
  let timer: ReturnType<typeof setTimeout> | undefined;
  let controller: AbortController | null = null;
  const limpiarTimer = () => { if (timer !== undefined) clearTimeout(timer); timer = undefined; };
  const programar = () => {
    limpiarTimer();
    if (detenido || document.visibilityState !== "visible" || controller) return;
    timer = setTimeout(() => { void ejecutar(); }, Math.max(0, siguiente - Date.now()));
  };
  const ejecutar = async () => {
    if (detenido || controller || document.visibilityState !== "visible") return;
    if (Date.now() < siguiente) { programar(); return; }
    const actual = new AbortController();
    controller = actual;
    siguiente = Date.now() + cadaMs;
    const timeout = setTimeout(() => actual.abort(), 12_000);
    try { await trabajo(actual.signal); } catch { /* Próximo intento sin solapar. */ }
    finally {
      clearTimeout(timeout);
      if (controller === actual) controller = null;
      programar();
    }
  };
  const alVisibilidad = () => {
    if (document.visibilityState !== "visible") { limpiarTimer(); controller?.abort(); }
    else programar();
  };
  document.addEventListener("visibilitychange", alVisibilidad);
  programar();
  return () => {
    detenido = true;
    limpiarTimer();
    controller?.abort();
    document.removeEventListener("visibilitychange", alVisibilidad);
  };
}
