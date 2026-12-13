# MISIÓN 003 — DESCUBRIMIENTO Y COMUNIDAD (v473.1, 2026-12-13)

> Informe de ejecución. Dice lo que **ya estaba**, lo que **se ha añadido** y lo que
> **sigue sin estar**, con el fichero de cada cosa. Si algo no está hecho, aquí no se
> disfraza de hecho.

## 0. El hallazgo que cambia el encargo

La casa tenía 214 páginas y **ninguna que preguntara nada al que llega**. Pero el
descubrimiento no estaba vacío: estaba **escrito y sin usar**. Dos piezas concretas:

| Pieza | Dónde estaba | Estado antes |
|---|---|---|
| `primeraVez` (marca del primer día) | `src/lib/descubrimiento/progreso.ts` | **nadie la leía** |
| `recomendar()` / `recomendarVarias()` | `src/lib/descubrimiento/progreso.ts` | **nadie las llamaba** |

O sea: el motor de recomendación existía desde la v435.2 y no tenía puerta. La misión
no pedía construir otro motor; pedía **abrirlo**.

## 1. Lo que ya estaba (y no se ha tocado)

| Punto del mandato | Ya existía | Fichero / versión |
|---|---|---|
| Descubrimiento (salas explicadas) | 117 fichas con «qué es», ejemplos y primer paso | `lib/descubrimiento/fichas.ts` (v435.2) |
| Guías paso a paso | guías con minutos y pasos | `lib/descubrimiento/guias.ts` |
| Novedades | destacados con versión real y puerta | `lib/descubrimiento/destacados.ts` |
| Búsqueda universal | buscador único (⌘K + `/buscar`) | `components/operacion/buscador-unico.tsx` (v433) |
| Colecciones / recorridos | preguntas con paradas y minutos | `lib/planeta/directorio.ts` → `/colecciones` |
| Comunidad | perfiles, publicación, comentarios, valoraciones, moderación con bitácora | La Forja → `/creadores`, `components/creadores/vitrina.tsx` |
| Progreso de visitas | qué salas pisaste, modo libre, reinicio | `lib/descubrimiento/progreso.ts` |
| Portada viva | entrada, teletipo, historias, mapa, diez familias | `app/page.tsx` (v400–v442) |
| Recomendaciones en portada | «Para ti» y «el hilo» | `components/vida/para-ti.tsx`, `components/travesia/hilo-portada.tsx` |
| Contenido verificable | países, noticias, historia, ciencia, simulación, jardín de datos con fuente | módulos D-I…D-IV |

## 2. Lo que se ha añadido en esta misión

### 2.1 · `/empezar` — la incorporación (punto 1 del mandato)
Tres pasos, **ningún formulario, ninguna cuenta, ningún correo**:

1. **Una pregunta**: «¿Qué te trae aquí hoy?» — 6 respuestas + «explorar por mi cuenta».
2. **Tres salas reales**, con el porqué, su primer paso y su ejemplo. Se recalcula en
   vivo: lo que ya pisaste no se te repite.
3. **Dónde estás**: insignias, medida de las cuatro preguntas y la siguiente puerta.

- `src/app/empezar/page.tsx` (servidor) · `empezar-cliente.tsx` · `empezar.css`
- El servidor **no sabe nada del visitante**: la incorporación entera vive en su aparato.

### 2.2 · Intereses y categorías (punto 2)
`src/lib/mision003/intereses.ts` — 9 categorías y 6 intereses que **no contienen ni una
ruta escrita a mano**: son filtros sobre `FICHAS` (el catálogo real). Si mañana una sala
desaparece, desaparece de aquí sola. Si una categoría se queda corta, se rellena con las
`PUERTAS_DE_ENTRADA` que el catálogo ya declara.

Franja de categorías en `/descubrir` (`src/components/mision003/categorias.tsx`):
**componente de servidor, cero JavaScript extra, cero CPU añadida al Worker.**

### 2.3 · Progreso sano e insignias (punto 5)
`src/lib/mision003/embudo.ts` — 5 insignias, todas con su requisito escrito en pantalla y
ganadas por hechos locales: *Primera mirada · Tres puertas · Cartógrafo · Manos a la obra ·
La vuelta*.

**Lo que este sistema NO hace, a propósito:** no cuenta rachas, no premia la frecuencia,
no castiga ausencias, no manda notificaciones, no esconde nada tras una insignia y no
pierde lo ganado. Una insignia se gana una vez y es para siempre.

### 2.4 · La medida del resultado (punto 7)
El embudo responde las cuatro preguntas del mandato, en el propio aparato del visitante:
¿encuentras lo que buscas? · ¿usas las herramientas? · ¿descubres experiencias? · ¿vuelves
por tu cuenta?

Lo único que sale hacia fuera es **una señal anónima y agregada** («alguien eligió
ciencia») al colector que la casa ya tiene (`/api/telemetria`): sin identificador, sin
interés con nombre, sin rutas concretas. Si el colector está caído, la medida local sigue
siendo cierta y no se rompe nada.

### 2.5 · La primera vez en la portada (punto 6)
`src/components/mision003/aviso-empezar.tsx` — una tarjeta pequeña, **una vez en la vida
del aparato**, que se cierra con una × y no vuelve. No es un muro: no tapa contenido ni
bloquea el scroll. Quien dice «ya conozco la casa» no vuelve a verla nunca.

## 3. La prueba (y lo que destapó)

`npx tsx tools/mision003/probar.mts` → **TODO EN PIE · 117 salas comprobadas**. Comprueba:
ninguna categoría vacía sin aviso · toda sala ofrecida tiene puerta real · ningún interés
sin recomendación · no repite lo pisado mientras haya alternativa · las insignias se ganan
con hechos (3 salas **no** dan Cartógrafo) · un registro corrupto se sanea a cero · las
rutas extra existen como fichero en el árbol.

**Lo que destapó, y es deuda de contenido, no de código:** la casa **no tiene sala de
astronomía**. «Espacio y astronomía» sale con 0 salas propias y lo dice en pantalla, con
su aviso, en vez de rellenarse con `/espacio` (que en esta casa es *tu espacio de
trabajo*) o `/universo` (tu base personal). Antes de esta misión, cualquier filtro por
palabras habría metido esas dos y habría mentido al visitante.

También flojas: **Naturaleza y animales** (2 salas propias: `/tierra` y `/desastres`).
Ahí se añadieron cuatro rutas reales de ciencia (`/ciencia/experimentos`,
`/cronologia`, `/tecnologia`, `/biblioteca`), verificadas como fichero por la prueba.

## 4. Segunda tanda (v473.2) — lo que faltaba, cerrado

### 4.1 · Comunidad: seguir, guardar y galería — **/comunidad**
`src/lib/mision003/comunidad.ts` + `src/app/comunidad/`. Sigues a un creador, guardas
obras y tienes tu galería, con búsqueda sobre la vitrina pública.

**Decisiones que importan:** los seguidos y los guardados viven **en tu aparato**, no en
una tabla nueva de D1. La razón es de ingeniería, no de gusto: este entorno no puede
aplicar migraciones en D1 (el token de Cloudflare está atado a una IP y el esquema se
sube a mano), así que un endpoint que escribiera en una tabla inexistente rompería
producción el día del despliegue. Lo que sí se lee de la red son las obras **públicas ya
aprobadas** (`/api/creadores/obras`). Y no hay contador público de seguidores: no se
inventa fama que nadie ha ganado.

### 4.2 · Modo seguro y menores — **/comunidad**
`src/lib/mision003/seguridad.ts`. Tres interruptores: *soy menor* (oculta publicar y
moderar y enciende los otros dos), *no enseñar enlaces de fuera*, *perfil y guardados
privados*. La pantalla explica en voz alta qué hace cada uno.

**Lo que ya era verdad y ahora está comprobado:** publicar y comentar pasan por
`moderateUgc()` **en el servidor** (`/api/creadores/obras` y `/obras/[id]`): no hay
ningún camino que escriba sin moderar.

**Lo que este modo NO es, y se dice en el propio código:** no verifica edades (no hay
cuenta que verificar) y un adulto que mienta no queda bloqueado. Es una decisión de
diseño para quien lo elige, no una barrera de seguridad. Llamarlo de otra forma sería
vender humo.

### 4.3 · Retos, acontecimientos y eventos — **/comunidad**
`src/lib/mision003/reto.ts`. Un reto que **cambia solo cada semana** y es determinista
(la misma semana da el mismo reto en todos los aparatos, sin base de datos ni sorteo),
calculado sobre las categorías reales y alternando *descubrir* y *crear*. Los
acontecimientos son los `DESTACADOS` reales (versiones con puerta), no un calendario
inventado. **No hay premio material, no hay racha y no hay «vuelve mañana»**: se dice en
pantalla, con su letra pequeña.

### 4.4 · La medida agregada — **/medida** + `/api/mision003/medida`
La mitad que faltaba del punto 7. Tabla propia y mínima `m3_medida(dia, paso, n)` que se
**crea sola** con `CREATE TABLE IF NOT EXISTS` (sin migración a mano), upsert de una fila
por paso y día, y lectura de los últimos días con el embudo completo. Fail-soft de
verdad: si D1 no está, la ruta responde `ok:false` y el panel local sigue funcionando.

## 5. Lo que sigue sin estar (honesto, y ahora es corto)

| Punto | Estado | Qué falta |
|---|---|---|
| Colaboraciones entre creadores | **no hecho** | Requiere permisos por obra en servidor (tabla nueva + migración en D1). Es la pieza que **no** se puede hacer sin tocar el esquema. |
| Cuenta y seguimiento en servidor | **no hecho** | Seguir existe, pero local. Un contador público de seguidores exige cuenta y tabla: mismo muro que arriba. |
| Contenido de astronomía | **no hecho** | Deuda de contenido, no de código (§3). |
| Verificación de edad | **no hecho, a propósito** | Sin cuentas no hay nada que verificar; se declara en vez de fingirse. |

## 5. Coste y comprobaciones de la casa

- **Typecheck acotado**: `node tools/tsc-acotado.mjs nucleo --extra …` → **SIN ERRORES**.
- **Prueba de la misión**: 117 salas · 6 bloques · TODO EN PIE.
- **Peso del Worker**: lo imprime el guardián (`docs/PESO-DEL-WORKER.md`) en cada
  despliegue; esta misión añade 1 página, 2 componentes y 2 librerías puras, y **cero
  dependencias nuevas**. Las categorías son de servidor: no engordan el JavaScript del
  visitante.
- **Privacidad**: nada de esto crea cuenta, no pide correo, no usa cookies de terceros y
  se borra desde `/empezar` («Olvidar lo que este aparato recuerda de mí»).
