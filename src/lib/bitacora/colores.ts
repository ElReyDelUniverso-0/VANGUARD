// ═══════════════════════════════════════════════════════════════════
// v476.25 · LA HISTORIA A PETICIÓN — lo poco que el navegador necesita de
// la bitácora, separado del archivo entero.
//
// EL PROBLEMA, MEDIDO: `src/lib/bitacora.ts` guarda la historia completa de la
// casa: **535 KB de texto**, y crece con cada entrega. La entrada de VANGUARD
// transfería ~955 KB comprimidos; **194 KB de ellos eran este archivo**, porque
// la cadena `app/layout.tsx → Rehidratador → agentes-autonomos → bitacora`
// metía la historia entera en el paquete de TODAS las páginas. Y dentro de
// `agentes-autonomos` solo se usaba `bitacoraViva()[0]` — dos cadenas.
//
// LA REGLA QUE DEJA ESTO: quien esté en la cadena de la entrada no importa
// `@/lib/bitacora`. Lo que necesita está aquí, que pesa nada:
//   · los tipos y los colores (`colores.ts`)
//   · la última entrega (`ultima.ts`, derivada de `version.ts`)
//   · la historia completa, a petición, por `/api/bitacora`
// ═══════════════════════════════════════════════════════════════════

export type TipoEntrada = "nav" | "musica" | "mundo" | "ia" | "tecno" | "reten" | "luxe";

/** Lo que pinta la lista de cambios: el texto completo de los hitos incluido. */
export type EntradaBitacora = {
  version: string;
  nombre: string;
  hitos: string[];
  tipo: TipoEntrada;
};

export const BITACORA_COLOR: Record<TipoEntrada, string> = {
  nav: "#FF8A2A",
  musica: "#FFC53D",
  mundo: "#5EEAD4",
  ia: "#A8C7FF",
  tecno: "#34C759",
  reten: "#FF3B30",
  luxe: "#D4AF37",
};
