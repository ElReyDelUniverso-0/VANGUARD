// v476.25 · EL HORNO DE LA HISTORIA — la bitácora como archivo estático.
//
// Lo que se arregló: `src/lib/bitacora.ts` son 535 KB de texto y estaba entrando
// en el paquete del cliente por la cadena `layout → Rehidratador →
// agentes-autonomos → bitacora`, donde solo se usaba `bitacoraViva()[0]`.
//
// Lo que se hornea: la historia completa y su cuenta, como DOS archivos en
// `public/`, que Cloudflare sirve como estáticos — sin Worker, sin CPU, sin
// límite de 10 ms y con caché de borde. El texto es el mismo, sin recortar.
//
// Por qué no una ruta de API: devolver 500 KB de JSON cuesta CPU de Worker en
// cada petición fría, y ya sabemos cómo acaba eso (503 · 1102). Un archivo
// estático no se cocina: se sirve.
//
// Lo que NO se hace: inventar. Si la bitácora no se puede leer, el horno falla
// y el archivo anterior se queda — con su hora a la vista en `generado`.
import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { BITACORA, bitacoraViva } from "../../src/lib/bitacora";
import { BITACORA_COLOR } from "../../src/lib/bitacora/colores";
import { APP_CODENAME, APP_VERSION } from "../../src/lib/version";

const PUBLICO = resolve(process.cwd(), "public");
mkdirSync(PUBLICO, { recursive: true });

const entradas = bitacoraViva();
const generado = Date.now();

const historia = {
  generado,
  version: APP_VERSION,
  nombre: APP_CODENAME,
  /** la lista viva (la entrega en curso arriba, si no tenía hito escrito) */
  total: entradas.length,
  /** las que están escritas a mano en el archivo */
  archivo: BITACORA.length,
  colores: BITACORA_COLOR,
  entradas,
};

const cuenta = {
  generado,
  version: APP_VERSION,
  nombre: APP_CODENAME,
  total: entradas.length,
  archivo: BITACORA.length,
};

writeFileSync(resolve(PUBLICO, "bitacora.json"), JSON.stringify(historia) + "\n", "utf8");
writeFileSync(resolve(PUBLICO, "bitacora-cuenta.json"), JSON.stringify(cuenta) + "\n", "utf8");

const kb = (JSON.stringify(historia).length / 1024).toFixed(1);
const kbCuenta = (JSON.stringify(cuenta).length / 1024).toFixed(2);
console.log(
  `✔ hornada la historia de la casa · ${entradas.length} entregas (${BITACORA.length} escritas) · ${kb} KB · la cuenta sola ${kbCuenta} KB`
);
