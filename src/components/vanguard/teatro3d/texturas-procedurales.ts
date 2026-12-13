"use client";

// ═══════════════════════════════════════════════════════════════════
// v472.1 · LAS TEXTURAS QUE SE GENERAN — cero assets que no existen
//
// EL DEFECTO, VERIFICADO EN PRODUCCIÓN (no supuesto):
//   /assets/env/earth-blue-marble.jpg  → 404
//   /assets/env/earth-topology.png     → 404
//   /assets/env/earth-night.jpg        → 404
//   /assets/env/earth-water.png        → 404
//   /assets/env/studio.hdr             → 404
//   /assets/env/outdoor.hdr            → 404
//   /assets/env/waternormals.jpg       → 404
// La carpeta `public/assets/env/` NUNCA existió en el repo. El globo de
// /teatro-3d pedía ahí sus tres pieles NASA —que sí existen, pero en
// `public/assets/globe/`— y el agua del terreno pedía sus normales.
// Resultado real: el planeta se quedaba sin piel y el mar sin ondulación,
// con siete peticiones muertas en la consola de cada visita.
//
// LA LEY QUE SE APLICA AQUÍ (AGENTS.md, líneas rojas): «cero imágenes, todo
// lo visual es código en tiempo real». Una textura que la casa necesita y no
// tiene se GENERA, no se finge ni se pide a un CDN ajeno.
//
// Este módulo NO dibuja escenas: solo fabrica texturas de canvas. Se llama
// siempre dentro de efectos de cliente (nunca en SSR): toca `document`.
// ═══════════════════════════════════════════════════════════════════

import * as THREE from "three";

/**
 * Normales de agua en mosaico, generadas por código (sustituye al
 * inexistente /assets/env/waternormals.jpg que pedía Water.js).
 *
 * Suma determinista de ondas sinusoidales cruzadas: el patrón es el mismo en
 * cada visita (nada de azar en la casa), y al ser periódico en los dos ejes
 * el `RepeatWrapping` de Water.js no deja costura visible.
 *
 * @param lado resolución del lienzo (256 basta: el shader la repite)
 */
export function normalesDeAgua(lado = 256): THREE.Texture {
  const lienzo = document.createElement("canvas");
  lienzo.width = lado;
  lienzo.height = lado;
  const ctx = lienzo.getContext("2d");

  // Sin canvas 2D (contexto perdido) se devuelve un mapa plano neutro:
  // el agua queda quieta, pero NUNCA rota ni pide un asset que no existe.
  if (!ctx) {
    const plana = new THREE.DataTexture(
      new Uint8Array([128, 128, 255, 255]),
      1,
      1,
      THREE.RGBAFormat
    );
    plana.wrapS = THREE.RepeatWrapping;
    plana.wrapT = THREE.RepeatWrapping;
    plana.needsUpdate = true;
    return plana;
  }

  const TAU = Math.PI * 2;
  // altura de la ola en un punto (periódica en x e y: sin costuras al repetir)
  const altura = (x: number, y: number) => {
    const u = (x / lado) * TAU;
    const v = (y / lado) * TAU;
    return (
      Math.sin(u * 3 + Math.cos(v * 2)) * 0.5 +
      Math.sin(v * 5 - Math.sin(u * 3)) * 0.3 +
      Math.sin((u + v) * 7) * 0.2
    );
  };

  const img = ctx.createImageData(lado, lado);
  const datos = img.data;
  const pendiente = 1.6; // cuánto inclina la ola a la normal

  for (let y = 0; y < lado; y++) {
    for (let x = 0; x < lado; x++) {
      const dx = altura((x + 1) % lado, y) - altura((x - 1 + lado) % lado, y);
      const dy = altura(x, (y + 1) % lado) - altura(x, (y - 1 + lado) % lado);
      const nx = -dx * pendiente;
      const ny = -dy * pendiente;
      const nz = 1;
      const largo = Math.hypot(nx, ny, nz);
      const i = (y * lado + x) * 4;
      // RGB = normal en [0,255] (formato de mapa de normales de three)
      datos[i] = Math.round(((nx / largo) * 0.5 + 0.5) * 255);
      datos[i + 1] = Math.round(((ny / largo) * 0.5 + 0.5) * 255);
      datos[i + 2] = Math.round(((nz / largo) * 0.5 + 0.5) * 255);
      datos[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);

  const tex = new THREE.CanvasTexture(lienzo);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.needsUpdate = true;
  return tex;
}
