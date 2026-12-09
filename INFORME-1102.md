# INFORME · POR QUÉ LA CASA DA 1102 Y CÓMO SE ARREGLA DE VERDAD
### Medido en producción el 23 de noviembre de 2026 · v457.4

---

## Lo que está hecho y publicado

| Versión | Qué hace | Estado |
|---|---|---|
| `v457.0` | `public/casa.html` — la lámina de 20 piezas, 103 cortes | **VIVA**: `/casa` → 200, 470.736 B, 12/12 |
| `v457.2` | `/conflicto/[tag]` sale de `force-dynamic` | **VIVA**: los 9 teatros, 54/54 |
| `v457.3/4` | `opennext.config.ts` con la caché estática real | **VIVA**: `x-opennext-cache: HIT` |

`/casa` es lo único que **nunca** falla: es un archivo, y un archivo no gasta CPU.

---

## La causa raíz del 1102 (medida, no supuesta)

### 1. No era `force-dynamic`
Las rutas que fallan YA tenían `revalidate = false`. El aviso culpaba a
`force-dynamic`; ese era **un** problema (y ya está arreglado en
`/conflicto/[tag]`, `/nucleo`), pero no el que tumba la portada.

### 2. Era la caché de mentira de OpenNext
Sin `opennext.config.ts`, OpenNext no copia las páginas prerenderizadas a los
assets del Worker. Cada visita renderizaba la página entera con React.
**Arreglado**: ahora las respuestas traen `x-opennext-cache: HIT`.

### 3. Pero sigue fallando, y esta es la razón de fondo
El Worker **arranca un motor de Next.js entero en cada isolate frío**, y eso
cuesta más de los 10 ms de CPU que da el plan gratis. En cuanto Cloudflare
recicla un isolate, la siguiente petición muere con 1102.

**La prueba que lo demuestra** (misma estática pura, resultados opuestos):

| Ruta | Medición | Por qué |
|---|---|---|
| `/casa` | **12 / 12** | Cloudflare la sirve **sin arrancar el Worker** |
| `/nexo/` | **12 / 12** | igual: ruta de assets directa |
| `/nexo` (rewrite) | **0 / 12** | el rewrite la mete **en el Worker** |
| `/nexo/index.html` (307) | **0 / 12** | la redirección la mete en el Worker |
| `/` | 7 / 20 | Worker, isolate frío → muere |
| `/radio` | 11 / 30 | idem |

Un archivo servido por la capa de assets nunca falla.
Todo lo que pasa por el Worker falla cuando el isolate está frío.

### 4. El peso lo empeora todo
| Página | HTML que el Worker tiene que entregar |
|---|---|
| `/` | **635 KB** |
| `/nucleo` | 853 KB |
| `/radio` | 418 KB |
| `/mundo` | 316 KB |

Más **2.208 KB de JavaScript** en 32 archivos. Next mete el árbol RSC completo
en un `<script>` dentro del HTML: cada página arrastra el árbol de toda la app.

---

## Las dos salidas reales

### SALIDA A · Plan de pago de Workers — 5 $/mes · 5 minutos · arregla todo
El límite de CPU pasa de **10 ms a 30 s**. Con eso:
- los 1102 desaparecen sin tocar una línea de código,
- el límite de archivos estáticos sube de 20.000 a 100.000,
- los rewrites (`/nexo`, `/nexo/mando`) vuelven a funcionar,
- la navegación interna deja de morir.

Es la única salida que arregla el problema **de raíz** sin reescribir la casa.

### SALIDA B · Servir las páginas sin el Worker
Que Cloudflare entregue cada página como archivo y el Worker no participe.
La técnica está probada por la propia comunidad OpenNext y consiste en
**interceptar las rutas en el build (rewrites estáticos) apuntando a los
archivos prerenderizados**, dejando el Worker solo para `/api/*`.

**Coste real:** las rutas bonitas (`/`, `/mundo`, `/radio`) tienen que existir
como archivo en los assets (p. ej. `/mundo.html`) y un rewrite de Cloudflare
las sirve. Requiere:
- pasar el `populateCache` de OpenNext al bundle (unos 200 archivos más),
- mover los `redirects`/`rewrites` de `next.config.ts` a `wrangler.jsonc`,
- una tarde de trabajo y una medición por ruta.

**Lo que no se puede hacer** sin plan de pago: que la navegación interna
(RSC, `?_rsc=`) funcione siempre. Esa petición **siempre** pasa por el Worker,
y en frío siempre muere. En la Salida B hay que aceptar que la navegación
entre módulos recargue la página completa — que es lo que ya hace
`RescateNavegacion` a los 2,5 s.

---

## Recomendación

**Salida A.** Cinco dólares al mes contra una tarde de trabajo delicado que
solo arregla las páginas y deja la navegación rota igual. Y la casa ya está
gastando la cuota del plan gratis: 100.000 peticiones al día se agotan con
muy poco tráfico si cada visita falla 1 de cada 2 veces y el visitante
recarga.

Si el Dueño no quiere pagar, la Salida B es posible: hay que hacerla con
tiempo y midiendo cada ruta, no a ciegas.

---

## Lo que NO se va a hacer
- **No** se va a apagar la casa ni a quitarle páginas para que "quepa".
- **No** se va a decir que está arreglado cuando falla 1 de cada 2.
- **No** se va a tocar el token de Cloudflare (el aviso lo prohíbe: sale
  desde IPs distintas y empezaría a dar 9109).
