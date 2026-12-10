"use client";

// ═══════════════════════════════════════════════════════════════════
// v459.5 · CARGADOR DE CLIENTE (FIX DE BUILD)
//
// El `dynamic(…, { ssr: false })` de Registrador vivía directamente en
// `src/app/layout.tsx` — un Server Component. Next 16 prohibió `ssr: false`
// en Server Components ("move it into a Client Component"), y eso rota
// todo el `npm run build`. Este cargador, marcado `"use client"`, alberga
// la carga diferida: el código y el CSS de Registrador siguen saliendo
// del paquete inicial y bajando aparte, tal y como quería v458.6.
// ═══════════════════════════════════════════════════════════════════
import dynamic from "next/dynamic";

export const Registrador = dynamic(
  () => import("@/components/travesia/registrador").then((m) => m.Registrador),
  { ssr: false }
);
