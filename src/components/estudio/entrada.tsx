"use client";

// v474.0 EL ESTUDIO — la puerta: detecta el idioma de la casa y monta el
// estudio. Se separa de la página para que el servidor no toque `document`.
import { Studio } from './studio';
export function EntradaEstudio() { return <Studio />; }
