"use client";

// v458.6b · LO QUE NO SE VE AL PRIMER TRAZO, DETRÁS DE UNA FRONTERA DE CLIENTE.
// `next/dynamic` con ssr:false no se puede usar desde un componente de servidor
// (el layout lo es), así que las dos piezas que no hacen falta para pintar la
// casa se montan desde aquí, que sí es de cliente:
//   · Registrador — devuelve null; solo apunta qué ruta se ha visitado.
//   · Descubrimiento — cartel de bienvenida que aparece cuando toca.
// Su código y su CSS salen del paquete inicial y bajan aparte.
import dynamic from "next/dynamic";

const Registrador = dynamic(
  () => import("@/components/travesia/registrador").then((m) => m.Registrador),
  { ssr: false }
);
const Descubrimiento = dynamic(
  () => import("@/components/descubrimiento/descubrimiento").then((m) => m.Descubrimiento),
  { ssr: false }
);

export function CapasDiferidas() {
  return (
    <>
      <Registrador />
      <Descubrimiento />
    </>
  );
}
