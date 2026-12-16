// Observar un rechazo no debe consumir una PrismaPromise al construir un lote.
// Los lotes usan requestTransaction del objeto original: no reintentar fuera de él.
export function observarOperacion(
  operacion: unknown,
  repetirLectura: (() => unknown) | null,
  fallo: (error: unknown) => void,
  reintentado: () => void,
): unknown {
  if (!operacion || typeof operacion !== "object") return operacion;
  const op = operacion as { then?: (ok: (x: unknown) => unknown, no: (e: unknown) => unknown) => unknown };
  if (typeof op.then !== "function") return operacion;
  const alFallar = (e: unknown): never => { fallo(e); throw e; };
  // then se sustituye SOLO al ser consumido, nunca se invoca al crearlo.
  return new Proxy(operacion, {
    get(target, prop) {
      if (prop === "then") return (ok: (x: unknown) => unknown, no: (e: unknown) => unknown) => {
        const consumida = op.then!(x => x, e => {
          if (repetirLectura && /This promise was created by a request that has since ended/i.test(e instanceof Error ? e.message : String(e))) {
            reintentado();
            return Promise.resolve(repetirLectura()).catch(alFallar);
          }
          return alFallar(e);
        });
        return Promise.resolve(consumida).then(ok, no);
      };
      const value = Reflect.get(target, prop, target);
      return typeof value === "function" ? value.bind(target) : value;
    },
  });
}

// Sin reejecutar escrituras o SQL arbitrario. SELECT 1 no tiene efectos laterales.
export function esSondeoLectura(prop: string | symbol, args: unknown[]): boolean {
  const sql = args[0];
  return prop === "$queryRaw" && args.length === 1 && Array.isArray(sql) && sql.length === 1 && /^\s*SELECT\s+1\s*;?\s*$/i.test(String(sql[0]));
}
