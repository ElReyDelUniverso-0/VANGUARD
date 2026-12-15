# LOS TECHOS DE LA CASA — qué aguanta Vanguard y dónde se cae (v472.1, 2026-12-11)

> Números medidos el 2026-12-11 sobre el despliegue real y el código de la casa.
> Complemento de `docs/PESO-DEL-WORKER.md` (ese mide el tamaño; este mide el tráfico).

## 1. Los cuatro techos, en el orden en que te van a parar

| # | Techo | Límite real hoy | Cómo se rompe |
|---|---|---|---|
| 1 | **CPU por petición** | **10 ms** (Workers Free) | `error 1102` / 503 en las salas pesadas. **Ya pasó** (lo dice `cloudflare/cache-d1.ts`), y por eso existe la caché en D1. |
| 2 | **Escrituras de D1** | **100.000 filas/día** (toda la cuenta) | Toda consulta a D1 falla **hasta las 00:00 UTC**. No se pierden datos; se apaga la memoria de la casa (cables, visitas, presencia, caché ISR). |
| 3 | **Peticiones al Worker** | **100.000/día** (toda la cuenta) | `error 1027` hasta las 00:00 UTC. Los estáticos siguen vivos (imágenes, vídeos, `/nexo`, `/nexo/mando`). |
| 4 | **Tamaño del bundle** | **64 MiB** sin comprimir | `error 10027` en el despliegue. Hoy 49,81 MiB: **14,19 MiB de aire** y guardián en CI. |

Fuera de la lista, y a favor: **los archivos estáticos son gratis e ilimitados**. 139 MB de
imágenes, vídeos, modelos 3D y las salas horneadas en el build **no gastan ni una petición**.
Por eso `/nexo/mando` (la v457) es la estrategia correcta: cero CPU, cero 1102.

## 2. Por qué el techo 2 es el más traicionero

Cada revalidación de una página ISR escribe **una fila** en D1 (`INSERT OR REPLACE` en
`cloudflare/cache-d1.ts`). Y la portada se sirve con `s-maxage=2`: comprobado en vivo,
`/` y `/en-vivo` responden `x-nextjs-cache: STALE` con `s-maxage=2`.

Cuentas: una sala que se revalide cada 2 s = **43.200 escrituras al día**.
Dos salas así y media = **100.000**. Se acabó D1 para todo el mundo hasta medianoche.

Y no hace falta un ataque: con una caché sin tráfico que la mantenga caliente, cada
visitante dispara la revalidación.

## 3. ¿Cuánta gente aguanta? (estimación honesta)

Una visita no es una petición: es el HTML + prefetch RSC + alguna llamada a `/api`.
Estimando 3 peticiones al Worker por visita:

| Escenario | Peticiones/día | ¿Cabe en Free? |
|---|---|---|
| 1.000 visitas/día | ~3.000 | Sí, sobradísimo |
| 10.000 visitas/día | ~30.000 | Sí, con margen |
| **33.000 visitas/día** | **~100.000** | **Aquí se acaba el día** |
| Un vídeo de TikTok con 50.000 visitas en 6 h | ~150.000 | **No: 1027 hasta medianoche UTC** |

Traducido: **~1.400 visitas por hora** es el techo cómodo del plan gratis. Un pico viral
en hora punta lo cruza con facilidad. El tráfico normal de la casa hoy no está ni cerca.

**Respuesta directa a «¿si entra mucha gente se puede caer?»: sí.** No se cae el sitio
entero —los estáticos y las salas horneadas siguen sirviendo— pero las salas que
renderizan y todo lo que toque D1 dejan de responder hasta las 00:00 UTC. Ningún dato
se pierde: se apaga la casa hasta medianoche.

## 4. Qué hacer, por orden de retorno

### Gratis (hoy mismo, sin pagar nada)
1. **Subir el `s-maxage` de las salas de 2 s a 60 s** (portada y salas de noticias).
   Multiplica por 30 la gente que cabe y baja las escrituras de D1 en la misma
   proporción. Es la palanca más grande y cuesta una línea por página.
2. **`/api/og` responde `no-store`** y genera la imagen con `resvg.wasm` en cada
   petición: es la ruta más cara de CPU que tiene la casa. Debe llevar
   `Cache-Control: public, s-maxage=86400, immutable` (la tarjeta de una noticia no cambia).
3. **Hornear en el build** las salas que no dependen del minuto (academia, historia,
   aliengs, catálogo…): pasan a estáticos, gratis e ilimitados, como `/nexo/mando`.

### Pagando 5 dólares
4. **Workers Paid ($5/mes)** levanta los tres primeros techos de golpe:
   10 M peticiones/mes (~333.000/día), 30 M ms de CPU/mes y 10.000 subpeticiones;
   D1 pasa a 25.000 M lecturas y 50 M escrituras/mes. **Es la única forma de decir
   «nunca se cae» con tráfico de verdad.** Sigue siendo el plan más barato para lo que
   hace la casa.

## 5. El guardián nuevo (v472.1)

`.github/workflows/cloudflare.yml` ya no publica a ciegas: el paso
**GUARDIÁN DEL PESO** lee el `Total Upload` del dry-run y **rompe el build** si el
bundle pasa de **58 MiB** (59.392 KiB), avisa desde **55 MiB**, y deja constancia en
cada despliegue del margen que queda hasta los 64 MiB reales.

Consecuencia práctica: si un commit futuro engorda la casa, **el despliegue se para y
la versión anterior sigue viva**. Nunca más un `10027` en producción por sorpresa.

## 6. Lo que hay que mirar todas las semanas

En el panel de Cloudflare → Workers & Pages → *vanguard* → *Metrics*, y en
Storage & Databases → D1 → *vanguard* → *Metrics*:

- Peticiones del día (techo 100.000) — si un día pasa de 60.000, toca decidir.
- Filas escritas en D1 (techo 100.000) — la más frágil.
- Errores `1027` (peticiones), `1102` (CPU) y `503`.

Si aparece cualquiera de los tres, ya se cruzó una pared: la respuesta es el punto 4
($5) o adelgazar el punto 1.

### Horario y fecha de «Hoy»

- Una hornada automática se programa a las **07:17 en Santo Domingo** (`11:17 UTC`) en `cloudflare.yml`, además de los despliegues de producto. GitHub Actions puede demorar o saltar una ejecución; el horario no es un SLA.
- El horario automático no cancela una publicación en marcha. Si la hornada automática no es nueva o ningún medio respondió, esa ejecución no publica: se conserva el Worker existente. Un cambio que solo edita `COORDINACION.md` no vuelve a construir el sitio.
- La edición agrupa por fecha de **Santo Domingo**. Entre medianoche y la hornada, `/hoy` muestra la última edición disponible con un aviso visible. La portada conserva su HTML estático y actualiza solo ese aviso en el navegador, sin peticiones.
- `/api/hoy` sigue siendo una instantánea estática: `desfasada` se refiere a `fechaEvaluada` (día local de evaluación). Para detectar el cambio de día sin una nueva hornada, se compara `fecha` con el día local actual. `horneada` es el instante real de preparación.
- Comprobación de operación: abrir Actions y verificar una ejecución `schedule` con despliegue exitoso; consultar `/api/hoy` y confirmar que `fechaEvaluada` es la fecha local y `horneada` corresponde a la ejecución. Si falló la hornada o la ejecución no se inició, revisarla antes de usar `workflow_dispatch` en `main`.
