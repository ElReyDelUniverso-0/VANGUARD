"use client";

// v474.0 EL ESTUDIO — la puerta: detecta el idioma de la casa y monta el
// estudio. Se separa de la página para que el servidor no toque `document`.
import { useEffect, useState } from "react";
import { Estudio, idiomaDeLaCasa } from "./estudio";
import type { IdiomaEstudio } from "@/lib/estudio/idiomas";

export function EntradaEstudio() {
  const [idioma, setIdioma] = useState<IdiomaEstudio>("es");
  // el idioma se lee del documento tras hidratar, fuera del cuerpo del efecto
  useEffect(() => {
    let vivo = true;
    queueMicrotask(() => {
      if (vivo) setIdioma(idiomaDeLaCasa());
    });
    return () => {
      vivo = false;
    };
  }, []);
  return <Estudio idioma={idioma} />;
}
