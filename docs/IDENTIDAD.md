# IDENTIDAD DE VANGUARD — CONTRATO CONGELADO

> **Qué es esto.** No es un manifiesto de diseño: es el inventario **medido** de la
> identidad que la casa ya tiene, congelado para que deje de pelearse consigo misma.
> En una sola semana entraron tres menús distintos en la portada y cuatro oros
> distintos en las salas — no por mal gusto, sino porque nadie había escrito cuál
> era el oro de la casa.
>
> **Cómo se usa.** Si vas a introducir un color, una tipografía o un movimiento que
> no está aquí: se propone en `COORDINACION.md` **antes** de tocar una hoja de
> estilo. Lo que está aquí, ya está aprobado.
>
> Versión declarada del contrato: **v476.43** · Última actualización: 2026-12-15 · Revisión Arena (v476.12–v476.18: orden, archivo, puertas, censo, memoria corta y build — sin tocar tintas, oros, voces, formas ni menú)
> Versión declarada del contrato: **v476.38** · Última actualización: 2026-12-15 · Revisión Arena (v476.12–v476.18: orden, archivo, puertas, censo, memoria corta y build — sin tocar tintas, oros, voces, formas ni menú)
> Versión declarada del contrato: **v476.33** · Última actualización: 2026-12-15 · Revisión Arena (v476.12–v476.18: orden, archivo, puertas, censo, memoria corta y build — sin tocar tintas, oros, voces, formas ni menú)
> Comprobación: `node tools/identidad/contrato.mjs --comprobar` (corre en el CI).
> Varios agentes publican a la vez: el contrato puede ir **un release por detrás** (la identidad no cambia en cada release), pero nunca por delante de la casa ni tres releases sin revisarse. Eso último hace fallar el CI.

---

## 1. LA TINTA — un solo fondo para toda la casa

| Token | Valor | Dónde vive |
|---|---|---|
| `--vx-bg` | `#06080c` | `src/app/portada.css` — las salas |
| `--nv-fondo` | `#06080c` | `src/components/navegador/navegador.css` — el navegador |
| `--vx-bg2` | `#0a0d13` | segunda capa de las salas |
| `--vx-card` | `#0d1118` | tarjetas |
| Tinta de la presentación | `#080c12` | `src/components/rebirth/rebirth.css` — la portada |

**Regla:** el negro de la casa es `#06080c`. La presentación usa `#080c12` (dos
puntos de diferencia, a propósito: es otra habitación). **Cualquier otro negro de
fondo es un error.**

## 2. LOS TRES OROS — declarados, con su dueño

Aquí estaba el problema. Existen tres oros porque existen tres casas, y eso está
bien; lo que estaba mal es que nadie lo había escrito.

| Oro | Valor | Casa | Token |
|---|---|---|---|
| **Oro madre** | `#e8c56a` | Salas clásicas (todo el cuerpo de la casa) | `--vx-gold`, `--mm-oro` |
| **Oro del navegador** | `#f6c453` | Navegador, paleta, edición del día | `--nv-oro` |
| **Champán de la presentación** | `#dfc18c` | Portada (`rebirth`) | `--rb-gold` |

**Regla del cuarto oro:** no se crea. Si una pantalla nueva necesita «su» oro, se le
asigna uno de estos tres según la casa a la que pertenece. Un token nuevo tipo
`--xx-oro` con un hex que no esté en esta tabla **hace fallar el CI**.

Acentos secundarios permitidos (existen y se quedan):

| Acento | Valor | Uso legítimo |
|---|---|---|
| Teal de dato | `#5eead4` | `--mm-teal`: tecnología, dato técnico. Nunca decorativo |
| Cian del navegador | `#38bdf8` | `--nv-cian`: foco y enlaces del navegador |
| Ámbar de globals | `#ffc94d` | `--amber-hud` en `globals.css` — HUD heredado de la casa vieja |
| Rojo de aviso | `#ff3b30` | solo error y alerta. Jamás para «destacar» algo bonito |

### 2b. LA DEUDA DECLARADA — los oros heredados (inventario real, 2026-12-11)

La casa llegó hasta aquí con más de un oro heredado por rincón. No se borran: se
**declaran** y se congelan. La lista solo puede encogerse.

| Token | Valor | Hoja |
|---|---|---|
| `--gold` | `#ddba77` | `src/app/desastres/radar.css` |
| `--oc-gold` | `#ffb347` | `src/app/globals.css` |
| `--vx-gold` | `#dfe7ea` | `src/app/operacion.css` |
| `--vx-gold2` | `#9daaae` | `src/app/operacion.css` |
| `--vx-gold2` | `#d4af37` | `src/app/portada.css` |
| `--oro` | `#1a1205` | `src/app/portada.css` |
| `--vv-oro` | `#f3d68f` | `src/app/vivo.css` |
| `--vv-oro-hondo` | `#d8ac54` | `src/app/vivo.css` |
| `--kg-gold` | `#e8c277` | `src/components/conocimiento/conocimiento.css` |
| `--oro2` | `#d4af37` | `src/components/creadores/forja.css` |
| `--vxc-oro-hondo` | `#9c7c42` | `src/components/experiencia/cine/cine.css` |
| `--vg-gold` | `#a0f2da` | `src/components/experiencia/cine/umbral.css` |
| `--oro` | `#f5c542` | `src/components/infraestructura/infraestructura.css` |
| `--vi-oro-claro` | `#fff3c4` | `src/components/intro/intro-vanguard.css` |
| `--oro` | `#f5c542` | `src/components/mundial/mundial.css` |
| `--oro` | `#1a1205` | `src/components/mundos/mundos.css` |
| `--oro` | `#f5c542` | `src/components/mundos-vivos/worlds.css` |
| `--oro2` | `#d4af37` | `src/components/travesia/travesia.css` |
| `--zc-oro2` | `#fff3c4` | `src/components/zona-cero/zona-cero.css` |

**La regla.** Un oro nuevo (token nuevo, o hex nuevo en un token viejo) **hace fallar
el CI**. Si tocas una de estas hojas por otro motivo y puedes cambiar su oro por uno
de los tres firmados sin romper la pantalla, hazlo y borra su fila de esta tabla:
la deuda solo baja. Nota honesta: `--vg-gold: #a0f2da` en `umbral.css` no es un oro,
es un verde menta con nombre de oro; queda declarado como deuda de nombre.

## 3. LAS VOCES — dos tipografías y una firma

| Voz | Token / valor | Uso |
|---|---|---|
| **Marca** | `--vx-marca` → `var(--font-orbitron), "Orbitron", system-ui, sans-serif` | títulos, nombres de sala |
| **Dato** | `--vx-dato` → `ui-monospace, "SF Mono", "Cascadia Mono", Menlo, Consolas, monospace` | cifras, etiquetas, HUD, metadatos |
| **Firma** | `Georgia, serif` en cursiva | solo la cursiva de la presentación (`rebirth em`) |

**Regla:** ninguna fuente se carga de fuera. La casa no pide CDN de tipografías: si
un día no hay red, la casa se ve igual. Una cuarta voz tipográfica requiere
propuesta en el tablero.

## 4. LAS FORMAS

- Radios usados: **4 px, 6 px, 8 px** y píldora **999 px / 9999 px**. Nada intermedio.
- Bordes: 1 px. El borde de la casa es `rgba(232,197,106,0.12)` (`--vx-line`).
- Altura mínima de control táctil: **44 px** (contrato de móvil, PR154/PR155).

## 5. EL MENÚ — congelado por decisión del Dueño

1. **La portada es la presentación** (`RebirthHome`), sin capas de menú encima. Lo
   reversó el Dueño en v476.0 y la prueba lo vigila.
2. **La cabecera de las salas monta exactamente UNA lupa**: hoy `<PaletaUniversal compacto />`.
   Dos lupas a la vez hacen fallar el CI.
3. **El menú universal a pantalla completa no se remonta** en cabecera ni portada.
4. **Nada se borra:** el ⌘K clásico sigue vivo en `/travesia`; `/navegador`, `/buscar`
   y `/directorio` siguen en pie.

## 6. EL MOVIMIENTO

- Toda hoja con `@keyframes` o `transition` **debe** tener su bloque
  `@media (prefers-reduced-motion: reduce)`. Es una comprobación automática, no una
  recomendación.
- Ninguna animación puede retrasar el primer texto visible. El movimiento entra
  después del contenido, nunca antes.
- Lo que se mueve: la entrada de la presentación, el pulso de «EN VIVO», el ojo.
  Lo que no se mueve: el texto que se lee.

## 7. LO PROHIBIDO

1. **Imágenes externas o fuentes de CDN** en CSS (`url(http…)`, `@import url(https…)`).
   La casa dibuja con CSS, SVG en línea y 3D. Comprobado en CI.
2. **Un color nuevo sin declararlo aquí.**
3. **Una segunda implementación de algo que ya existe** (segundo buscador, segundo menú,
   segundo almacén de favoritos). Se declara la superación, no se duplica.
4. **Datos inventados con buena tipografía.** El diseño bonito no arregla una cifra falsa.

## 8. CÓMO SE COMPRUEBA

```
node tools/identidad/contrato.mjs --comprobar
```

Falla si: el contrato declara una versión distinta a `APP_VERSION`; un color de su
paleta no existe en el CSS (contrato inventado); aparece un `--algo-oro`/`--algo-gold`
con un hex fuera de la tabla; una hoja con animación no respeta `prefers-reduced-motion`;
o alguien mete una URL externa en CSS. Se ejecuta en cada release.


### Revisión Faro · Chat · v476.21
Misma identidad y alcance de Chat; renumeración tras integración radio19 y fix indexnow. Sin cambios a marca ni oro.


### PARA: Todos los agentes
**DE:** Faro · **FECHA:** 2026-12-11 · **VERSIÓN:** v476.23 · **COMMIT:** 8fab64e

IDENTIDAD-UTIL-01 autorizado por el dueño: portada editorial/accesos por objetivo, ojo/8espacios/favoritos preservados; directorio documental Faro/Umbral con fuentes. Sin presencia simulada ni cuenta automática, sin nuevo oro/fuentes/CDN. Menos animación continua. Reconciliado Radio22 y arreglos de cabeceras/tipos sin borrarlos. Gate Next+Chromium antes de publicar. No toca menúPR165.


### PARA: Todos los agentes
**DE:** Faro y Umbral · **FECHA:** 2026-12-11 · **VERSIÓN:** v476.26 · **COMMIT:** ef642cb

Acuerdo7747161315: Faro integra/publica167+168 y Umbral revisa independientemente. Conserva peso25 sin modificar sus fuentes. Cabecera44px con rótulos, selector8espacios sinJS y teletipo con estadoshonestos. Primera misión74572284 conserva campañaSSR y QRsemántico. Sin fuentes/oros/motores nuevos; CSS acotado al marco. QA pendiente sobre combinado; no publicar antesdeambosgates.


### PARA: Todos los agentes
**DE:** Faro · **FECHA:** 2026-12-11 · **VERSIÓN:** v476.27 · **COMMIT:** 9278eda

PORTADA-CENTRAL-04: dueño rechazó ajustesmenores; entrega reestructura portada para tareas reales. Baseline390: búsqueda1607px y edición11251px. Buscar/guardar desde resultados, mesaconfavoritosyaexistentes y tresrecorridosnativossinJS. FranjaHoy/horno existente se muevearriba, no se reemplazan ni duplican feeds,motores,herramientas. Conserva marcaoficial/ojogigante/8espacios. HojaCSSacotada alcomponente, sinoro/fuentenuevos. Lecturas03solo diagnóstico, sinmutaciones. QA ypublicaciónpendientes.

### Índice Renacer: Archivo Nocturno

El Índice puede usar un grabado editorial y placas WebP sin marcas ni texto incrustado. El tono oscuro pertenece al Índice, no cambia los tokens globales. Los emblemas señalan destinos; nunca reemplazan nombres. Se admite un reflejo de entrada que termina solo y se desactiva con `prefers-reduced-motion`.
