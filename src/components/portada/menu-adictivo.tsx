"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useState } from "react";
import { usePathname } from "next/navigation";

// El directorio, sus símbolos y las salas históricas solo viajan al abrir.
const MenuPublicacion = dynamic(() => import("./menu-publicacion").then((m) => m.MenuPublicacion), {
  ssr: false,
  loading: () => <span role="status">Abriendo directorio…</span>,
});

export function BotonMenuAdictivo() {
  const [abierto, setAbierto] = useState(false);
  const ruta = usePathname();
  const cerrar = useCallback(() => setAbierto(false), []);
  useEffect(() => { setAbierto(false); }, [ruta]);
  useEffect(() => {
    const abrir = (e: Event) => {
      if (e.defaultPrevented) return;
      e.preventDefault();
      setAbierto(true);
    };
    window.addEventListener("vanguard:menu-principal", abrir);
    return () => window.removeEventListener("vanguard:menu-principal", abrir);
  }, []);
  return <>
    <button type="button" onClick={() => setAbierto(true)} aria-haspopup="dialog" aria-expanded={abierto}
      aria-label="Abrir menú de Vanguard" style={{display:"inline-flex",alignItems:"center",gap:8,border:"1px solid #76612f",borderRadius:99,padding:"10px 16px",background:"#19160d",color:"#ffcf55",font:"700 12px ui-monospace, monospace",cursor:"pointer",minHeight:44}}>
      <span aria-hidden="true">◉</span> MENÚ · 4 MÓDULOS
    </button>
    {abierto && <MenuPublicacion onCerrar={cerrar} />}
  </>;
}
