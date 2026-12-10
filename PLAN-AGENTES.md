# VANGUARD · Reparto de trabajo por agentes

**v471.0 · 19 de noviembre de 2026** · quién hace qué, sobre qué archivos y cómo se sabe que terminó

> Antes de repartir hay que mirar qué **ya existe**. La mitad del plan de retención está construido
> desde la v55.0 y repartirlo otra vez sería el mayor desperdicio posible: dos agentes escribiendo
> el mismo motor con nombres distintos y un merge imposible.

---

## 1 · Lo que YA está en la casa (no lo construyas otra vez)

| pieza | dónde vive | estado |
|---|---|---|
| **Motor de retención**: temporada de 30 días, cofres de recompensa variable por rareza, combo de sesión, registro de ausencia | `src/lib/retention.ts` | **existe** |
| **Economía**: créditos, rangos, XP | `src/lib/game-store.ts` | **existe** |
| **Forge / creadores**: publicar obra, moderación, permisos, reconocimiento | `src/app/creadores/*`, `src/lib/creadores/*` | **existe** |
| **Rankings** | `src/app/rankings` | **existe** |
| **Colección de fichas/tarjetas** | `src/lib/fichas-*.ts` | **existe** |
| **Briefing diario** | `src/app/parte` (v470.0) | **existe, recién nacido** |
| **Feed vertical de noticias** | `src/app/vertigo` | **existe** |
| **Service worker (registro)** | `src/components/vanguard/registro-sw.tsx` | **existe, sin push** |
| **Refugio estático** | `public/casa.html`, `/sala-abierta/` | **existe** |

**Lo que NO existe**: notificaciones push reales · alertas por evento nuevo · escuadrones con chat
· Wrapped mensual compartible · racha diaria con pérdida visible · feed infinito de *datos* (el de
noticias ya está).

---

## 2 · Las siete tareas

Cada una tiene **dueño de archivos**: lo que no es suyo, no se toca. Así no hay merges imposibles.

---

### A1 · EL PARTE — «esto pasó anoche, en 60 segundos»

**Dueño de:** `src/app/parte/`, `src/lib/parte/` (nuevo), `.github/workflows/parte.yml`

**Ya hay:** la página `/parte` (v470.0) con cinco cables, fuentes y hora.

**Lo que falta:**
1. **Snapshot y diferencia**: guardar el estado de cada corrida y publicar sólo lo que **cambió**
   ("3 cables nuevos en Gaza, 1 en Sudán"). Es lo que convierte una lista en un parte.
2. **Hora fija**: el workflow reconstruye a las 06:00 (America/Santo_Domingo) y deja la pieza
   fechada. Si no hay red, el parte anterior sigue en pie y lo declara.
3. **Contador de actividad por frente** con la serie de los últimos siete días (tabla, no gráfico).

**Criterio de aceptación:** 7 días seguidos con parte · cada parte dice qué cambió respecto al
anterior · 0 KB de JavaScript nuevo en la página · si la red falla, 200 y vacío honesto, nunca 500.

---

### A2 · EL PULSO DEL TELÉFONO — la notificación que llega antes

**Dueño de:** `public/sw.js`, `src/app/api/push/`, `src/components/vanguard/registro-sw.tsx`,
`src/app/api/cron/alertas/`

**Ya hay:** un registro de service worker sin notificaciones.

**Lo que falta:**
1. **Suscripción push** (VAPID) con permiso explícito y **botón para desactivarla** en ajustes.
2. **Cola de alertas en D1**: quién está suscrito, qué se le avisó y cuándo (para no repetir).
3. **Regla dura: máximo 1 alerta al día.** Una app que avisa tres veces se desinstala. La alerta
   sólo sale si hay evento nuevo de gravedad alta verificado en dos fuentes.

**Criterio de aceptación:** permiso pedido sólo tras un gesto · desactivar funciona y borra la
suscripción · máximo 1 push/día · documentado en `/metodo` qué se avisa y qué no.

**Aviso técnico, sin adornos:** esto necesita **claves VAPID** (secrets de GitHub, no se pegan en
el chat) y un envío desde el Worker. Es la tarea con más dependencia externa de las siete.

---

### A3 · EL FEED — el TikTok de los datos

**Dueño de:** `src/app/hoy/` (nuevo), `src/lib/feed/` (nuevo)

**Ya hay:** `/vertigo` (deslizamiento de noticias) — no lo toques, esto es otra cosa.

**Lo que falta:** tarjetas verticales de **dato**, no de noticia: una cifra, un mapa, un país, un
arma, un récord. Scroll infinito con 40 tarjetas locales (nada de red), carga de 1 segundo,
`prefers-reduced-motion` respetado, y al final del mazo una sola llamada: «entrar a la casa».

**Criterio de aceptación:** primera tarjeta pintada en <1 s en 4G simulada · 0 peticiones de red
durante el scroll · ≤40 KB de JavaScript para toda la pantalla · funciona con teclado.

---

### A4 · LA RACHA QUE DUELE — pérdida inminente

**Dueño de:** `src/lib/retention.ts` (extensión), `src/components/retorno/` (nuevo)

**Ya hay:** temporada, cofres y combo. **Falta lo que retiene de verdad: la racha diaria y su
pérdida visible.**

**Lo que falta:** racha de días con estado visible («15 días · se rompe en 6 h 12 min»), reparación
con créditos una vez al mes, y la racha en el perfil del visitante. Nada de premios nuevos: el premio
es **no perder**.

**Criterio de aceptación:** la racha sobrevive a recarga y a cambio de dispositivo (cuenta) ·
el aviso de pérdida aparece sin bloquear la lectura · 0 llamadas de red para pintarla.

---

### A5 · EL ESCUADRÓN — la tribu (la más cara, la última)

**Dueño de:** `src/app/escuadron/` (nuevo), `src/app/api/escuadron/`, migración D1

**Ya hay:** «escuadrón» sólo como unidad de juego en los datos. **No hay nada social.**

**Lo que falta:** grupos de 4 con chat, presencia («Juan está en línea») y un rival semanal. Sin
WebSockets: **D1 + sondeo cada 20 s** mientras la pantalla está abierta y nada cuando se cierra.

**Criterio de aceptación:** chat que aguanta 4 personas sin perder mensajes · 0 coste cuando nadie
mira · moderación mínima (bloquear y reportar) · sin notificaciones fuera de la pantalla.

**Aviso:** es la única tarea que necesita **backend con estado**. Si el plan gratis de Workers no
aguanta el sondeo, se aplaza antes que romper la casa. No se empieza hasta que A1–A4 estén cerradas.

---

### A6 · EL WRAPPED — el mes en una tarjeta

**Dueño de:** `src/app/wrapped/` (nuevo), `src/app/api/og/wrapped/`

**No existe nada: 0 menciones en todo el repositorio.** Terreno limpio.

**Lo que falta:** «Tu mes en VANGUARD»: qué mirabas, cuántos días seguidos, qué frente te interesó
más, tu rango, tu tarjeta más rara. Imagen OG generada para compartir, y el enlace público **sin
datos personales** si el visitante no quiere.

**Criterio de aceptación:** página <60 KB · imagen compartible 1200×630 · sin enviar datos a ningún
tercero · botón de borrar mis datos que funciona de verdad.

---

### A7 · EL PANTEÓN — status visible

**Dueño de:** `src/lib/creadores/`, `src/app/creadores/`

**Ya hay:** publicar, moderar, permisos, reconocimiento.

**Lo que falta:** lo que hace famoso a un creador — **vistas y votos públicos** por obra, perfil con
su historial, y «Panteón»: el top 100 de creadores de la casa, con su mejor obra.

**Criterio de aceptación:** una obra publicada aparece con vistas reales · el top 100 se calcula con
datos, no a mano · ningún creador puede inflar sus vistas desde el mismo aparato.

---

## 3 · Orden, dependencias y reglas

```
A1 El Parte ──┐
A4 La Racha ──┼──> A6 El Wrapped   (necesita datos de A1 y A4)
A2 El Pulso ──┘
A3 El Feed ──────> A7 El Panteón
A5 El Escuadrón ── la última, y sólo si el plan gratis aguanta
```

**Reglas de la casa, sin excepciones:**

1. **Una rama, un PR.** `agente/<nombre>-<tema>`. Nunca `main`.
2. **Medir antes y después.** Peso de la página y peticiones. Si la tarea engorda la casa, se cambia
   la tarea, no se acepta el peso.
3. **Nada de JavaScript nuevo en el layout** sin justificarlo por escrito. La casa ya perdió 223 KB
   esta semana; no se devuelven.
4. **`localStorage` primero, red después.** Y si la red falla: el último dato guardado, nunca una
   pantalla en blanco.
5. **Vacíos honestos.** Sin datos, la pantalla lo dice. Nunca relleno inventado.
6. **Un solo dueño de archivos.** Si dos agentes necesitan el mismo archivo, primero uno, luego el
   otro, con el PR fusionado entre medias.

---

## 4 · Lo que NO se reparte (y por qué)

- **Más salas.** 203 ya son más de las que el tráfico puede recorrer.
- **Rediseño visual.** Instagram es feo y lo usa medio mundo: el problema no es el diseño.
- **Publicidad.** 300 KB de anuncios se comen los 223 KB ganados.
- **Las 50 APIs.** La casa las resuelve al construir, no al visitar. Eso ya está bien hecho.

---

## 5 · La única métrica que importa

No es el peso, ni las salas, ni las animaciones. Es esta:

> **¿Cuántas personas volvieron hoy que también volvieron ayer?**

Hoy la casa **no puede responder eso** — no hay medición propia. Ese es el paso cero de todo el
plan, y va antes de cualquier agente: sin poder medir la vuelta, siete agentes trabajando a ciegas
producen siete funciones bonitas y ninguna razón para volver.
