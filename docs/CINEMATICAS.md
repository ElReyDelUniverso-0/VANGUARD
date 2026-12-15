# Intros de inicio — Umbral de VANGUARD

Las ocho escenas nuevas solo se montan en `/`. Se muestra una en la primera visita de la pestaña,
se rota en las sesiones siguientes y se puede saltar inmediatamente con el botón o Escape. La intro
no interrumpe un enlace directo a una sección de la portada, y no se muestra con movimiento reducido
o desactivado. `/intros/` y las proyecciones internas se retiraron.

- **Constelación terrestre** y **El atlas plegado**: posiciones reales del atlas con dos puestas en escena distintas.
- **Meridiano cero**: coordenadas y nombres de los teatros de la agencia, sin simular actividad.
- **La placa de luz** y **Prisma viajero**: fotos locales con sus créditos, reveladas en negativo o en un tríptico.
- **Armonía de lenguas**: palabras que usa el menú de VANGUARD.
- **Órbita de la casa**: símbolos, nombres y colores de los espacios que aparecen en portada.
- **El sello de VANGUARD**: cifras del atlas, la agencia, la fototeca y los diccionarios.

La portada sigue prerenderizada. La rotación se decide en el navegador, no se consulta D1, no se
envían eventos y no se incorporan vídeos ni bibliotecas. La nueva serie dura como máximo 3,8 s y
no tiene sonido automático. Las estadísticas previas en `/medida` son históricas.

<details>
<summary>Archivo: primera serie v476.0</summary>

## LAS OCHO CINEMÁTICAS CON ELEMENTOS DE VERDAD — v476.0

Mandato del Dueño (textual): **«hazlas todas pero me impresionen los elementos de verdad»**.
Ocho escenas, un motor, cero dependencias nuevas, cero vídeo, y cada cifra que aparece en
pantalla sale de una fuente real de la casa.

Vista previa navegable (fuera del repo, con el mismo CSS y datos reales extraídos):
`/home/user/cinematicas-vanguard-v2.html` · generador: `/home/user/vista-previa-cine.mjs`.

---

## 1 · Dónde vive cada escena

| # | Escena | Ruta | Duración | Qué la alimenta de verdad |
|---|--------|------|----------|---------------------------|
| ① | El ojo que nunca duerme | `/` (solo primera visita) | 4 s | censo del atlas (249 países), teatros (9), fototeca (50), idiomas (8) |
| ② | La costura del mundo | `/mundo` | 4 s | 249 coordenadas reales (`PAISES_GEO`) + 9 teatros (`TEATRO_3D`) |
| ③ | Los nombres | `/atlas` | 3,6 s | los 249 nombres en español con su coordenada, volando a su sitio |
| ④ | El pulso de la casa | `/` (franja permanente) | viva | `/api/mundo`: cables reales de 24 h por teatro |
| ⑤ | La cámara oscura | `/galeria` | 3,8 s | una fotografía real de `IMAGENES_REALES` con su fuente y su nota |
| ⑥ | La forja | `/creadores` | 3,2 s | `/api/creadores/obras`: obras aprobadas, con su autor |
| ⑦ | El telar de las lenguas | `/navegador` | 3,2 s | los 8 diccionarios reales de `src/lib/navegacion/idiomas.ts` |
| ⑧ | El salón de antorchas | `/zona-cero` | 4 s | los 9 teatros reales de `TEATROS`, con su puerta a `/mundo?teatro=` |

**Repetir la entrada del ojo:** `/?cine=1` (a propósito; si no, se vería una sola vez y nadie
podría enseñársela a nadie).

## 2 · Las seis leyes (y dónde se cumplen)

1. **Siempre se puede saltar.** Botón disponible al abrir la escena. Saltar deja el último
   fotograma o cierra el ojo para dar paso a la portada.
2. **Tres ritmos.** Normal (3,2–4 s), `?cine=micro` (0,8 s), `?cine=gran` (9 s).
   Los dos últimos son optativos por URL; el pulso es un indicador, no una animación.
3. **`prefers-reduced-motion` manda, y manda en CSS.** La media query de `cine.css` lleva toda
   animación a 0,001 s: funciona aunque el JavaScript no llegue. Las escenas con canvas dibujan
   el fotograma final una sola vez.
4. **Cero dependencias y cero vídeo.** Todo es SVG, CSS y canvas 2D. `cine.css` es el único
   fichero de estilo; no entra ninguna librería en el bundle.
5. **Ningún número inventado.** Las cifras se derivan en `src/lib/experiencia/cine.ts`; si una
   fuente faltara, la escena se queda sin ese dato. El pulso, sin señal, dibuja una línea plana
   y lo dice; la forja, sin obras, dice que el yunque está vacío.
6. **Se mide.** `marco.tsx` avisa al colector de la MISIÓN 003 con tres pasos por escena:
   `cine-<escena>`, `cine-<escena>-fin`, `cine-<escena>-salta-<segundo>`. El panel `/medida` los
   suma y muestra **vistas, terminadas, saltadas, % que se saltan y segundo medio del salto**.
   El pulso no registra finales ni saltos: es un indicador estático.
   Ninguna tabla nueva en D1: se usa la que ya existía (`m3_medida`, clave `dia, paso`).

## 3 · Coste

| Concepto | Coste |
|---|---|
| Dependencias nuevas | 0 |
| Vídeo / imágenes nuevas | 0 (la foto de la cámara oscura ya estaba en la casa) |
| Peticiones al catálogo | `/api/mundo` (caché de sesión al entrar, refresco cada 3 min si la pestaña es visible) y `/api/creadores/obras` al abrir Creadores |
| Compilación y tamaño del Worker | Pendientes de medición en el flujo de despliegue |

## 4 · Lo que se puede ajustar sin tocar código creativo

- **Duración de una escena**: la constante `DURACION` de su componente (el `ms` del `useEscena`)
  y las duraciones de los `@keyframes` de esa sección en `cine.css`.
- **Fuente de una escena**: solo `src/lib/experiencia/cine.ts`.
- **Cuándo se ve la entrada del ojo**: `CLAVE` (`vg:cine:ojo:v1`) en `ojo.tsx`. Cambiar el nombre
  de la clave equivale a enseñarla otra vez a todo el mundo.
- **Vocabulario nuevo** (saltar / repetir / fuente / midiendo): `cine.*` en `src/lib/i18n.ts` y en
  los siete `src/lib/i18n/lang-*.ts` — los ocho idiomas, como manda la ley de la casa.

## 5 · Pendiente, dicho en voz alta

- **No hay banco de pruebas A/B.** El panel `/medida` da saltos y segundo medio por escena; con
  esos datos se decide, pero comparar dos versiones de la misma escena exige partir el tráfico a
  mano. No se ha hecho.
- **Sin sonido.** A propósito: el audio de la casa es la radio y una cinemática que suena sola es
  una cinemática que la gente cierra.
- **La vista previa no tiene acceso a las APIs.** No muestra cables ni obras de muestra.
  En el sitio, un resultado vacío y un error de red se distinguen.
- **El pulso depende de `/api/mundo`.** La línea queda plana si no hay cables en los teatros de la muestra. Si falla la lectura, el pulso lo avisa y conserva la última lectura disponible.
- **La entrada del ojo no se puede desactivar desde la interfaz.** Se puede saltar y se puede
  repetir, pero no hay un interruptor «no me enseñes más cinemáticas». Es deuda declarada: si
  molesta, el sitio donde tiene que ir es el panel de ajustes, no un truco en `localStorage`.

- **Idiomas:** los controles, títulos, descripciones y estados de las ocho escenas están traducidos en los ocho idiomas. Los nombres, firmas, fuentes y notas de archivo se conservan tal como llegan.

</details>
