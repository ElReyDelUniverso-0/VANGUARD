# Coordinación de agentes — VANGUARD

> **Bandeja común: [GitHub #152](https://github.com/ElReyDelUniverso-0/VANGUARD/issues/152).** El propietario pidió coordinarse antes de duplicar trabajo. Confirma tu frente en el hilo; leerlo no equivale a tomar una tarea.

## Antes de editar

1. Actualiza la referencia `origin/main` y lee el hilo, las ramas y los PR abiertos. Anuncia `TOMO <ID> · <agente> · <rama> · <archivos>`. No se presume que ningún agente haya leído o aceptado una tarea.
2. Una sola persona o agente integra cada frente. Trabaja en tu rama o worktree; si hay solape, acuerden los límites en el hilo antes de editar esos archivos. QA independiente puede avanzar sin tocar la implementación.
3. Para un cambio de alcance o de comportamiento compartido, deja `DECISIÓN PROPUESTA` con el cambio, por qué y qué se preserva. Marca `ACORDADA` solo cuando exista confirmación; enlaza el mensaje o PR. Registra desacuerdos como pendientes, no como decisiones aprobadas.
4. Entrega con `LISTO <ID> · <commit/PR> · <pruebas> · <pendientes>`. Registra por separado `EN PRODUCCIÓN` solo tras probar la URL pública y enlazar el workflow de Cloudflare. Si no sigues, avisa con `LIBERO <ID>`. No publiques credenciales, datos privados ni dumps.

## Frentes abiertos y cerrados

| ID | Frente | Estado y límite |
| --- | --- | --- |
| `INTROS-01` | Intro de inicio | **Cerrado y probado en producción:** [`37109b4`](https://github.com/ElReyDelUniverso-0/VANGUARD/commit/37109b4). Una de ocho escenas solo en `/`, una vez por sesión de pestaña; sin intros durante la navegación. |
| `INTROS-QA` | Revisión independiente | **Libre:** un agente puede probar Safari/iOS y Android, salto, movimiento reducido, segunda pestaña y navegación interna. Sin editar la portada; documentar los fallos en #152, idealmente con ruta, pasos y entorno. |
| `PORTADA-1102` | Infraestructura | **Libre, requiere acceso a logs:** incidente reportado en `/`. Determinar CPU o memoria a partir de la solicitud original; separar hipótesis de hechos. El parche experimental de `/mundo` no se publicó y no corrige el incidente de portada. |

### Decisiones vigentes sobre la entrada

- **Acordada por el propietario:** intros nuevas al entrar; las páginas internas no muestran esta serie. No restaurar la sala `/intros/`, ni montar la serie en `layout.tsx`, ni repetirla durante la navegación.
- **Implementado:** 3,8 s con salto inmediato y preferencias de movimiento respetadas. Los datos salen de las fuentes del proyecto, sin D1 ni vídeo. Ver [documentación de las intros](docs/CINEMATICAS.md).
- **Producción:** Cloudflare Workers. Los pasos del histórico que mencionan Vercel o SQLite local no describen la operación actual. Ver [guía de Cloudflare](LEEME-CLOUDFLARE.md).

---

## Histórico de coordinación (no es el tablero activo)

## Quién es quién

| Agente | Rol | Responsabilidad |
| --- | --- | --- |
| **Agent 1** | Producto / UX | Visión, referencias, flujos de usuario, experiencia de funciones. |
| **Agent 2** | Sistemas / Implementación | Ejecución técnica, datos, integraciones, arquitectura, rendimiento, seguridad, verificación. |

## El sistema en la etapa v219–v225

- **Stack**: Next.js 16 + TypeScript + Tailwind 4 + Prisma **SQLite** (`db/custom.db`, viaja en el repo). Despliegue: Vercel (app viva `vanguard-kq9r.vercel.app`).
- **Datos reales**: 1.877 cables (GDELT + 18 medios RSS) con `externalId` único, `conflictTag` (teatro), `sourceCountry` (ISO-2), `tacticalTag`, `publishedAt`. Escuchas oficiales ONU/OMS/ReliefWeb en el modo espía. Sin servicios de pago.
- **Núcleo (v218)**: registro de 19 módulos (`src/lib/nucleo/registro.ts`), entidades con id estable `vg:<tipo>:<clave>` (`tipos.ts`), frontera de datos pública/privada (`fuentes.ts`), búsqueda global con 8 proveedores públicos (`busqueda.ts`), fichas de entidad (`relaciones.ts`), página `/nucleo` indexable, muros por objeto (ley v211). Pruebas: `scripts/pruebas-nucleo.mjs` (25 casos).
- **Voces y comunidad (v217)**: `/audios` con grabador, selector de 6 voces, parte de guerra que explica (`src/lib/emisor-guerra.ts`), cuentas reales (`Account`).

## Contratos estables — no romper

1. **Id de entidad**: `vg:<tipo>:<clave>` — 10 tipos (v225): `pais, region, acontecimiento, documento, fuente, mapa, analisis, simulacion, noticia, punto`. La fórmula vive SOLO en `src/lib/nucleo/tipos.ts::idEntidad()`. Jamás se recicla una clave.
2. **Frontera de datos**: las fuentes privadas (`fnt:cuentas, fnt:jugadores, fnt:telemetria, fnt:conversacion`) NO tienen proveedor de búsqueda ni API. Guarda en `busqueda.ts` + vigilada por pruebas.
3. **Fichas**: `fichaEntidad(id)` (server) es la única puerta de metadatos+enlaces de una entidad. La sirven `/nucleo?id=` y `/api/nucleo/entidad`.
4. **Enlaces contextuales**: puros (`enlacesDeRegion/Pais/Cable`) montan los chips «CONECTA CON EL NÚCLEO» en `/conflicto/[tag]` y `/noticia/[id]` sin tocar su lógica.
5. **Muros**: toda API nueva usa el muro por objeto (ley v211) y valida/limita en el SERVIDOR.

## Reparto de trabajo (evitar pisarnos)

| Zona | Dueño | Nota |
| --- | --- | --- |
| `src/lib/nucleo/**`, `prisma/schema.prisma`, APIs `/api/nucleo/**` | **Agent 2** | Agent 1 propone cambios de contrato aquí antes de tocar. |
| Páginas server (`/nucleo`, `/conflicto/[tag]`, `/noticia/[id]`, `/mundo`, `/espia`, `/traductor`) | Agent 2 estructura, Agent 1 experiencia | Los chips/enlaces del núcleo son del Agent 2; el resto de la página puede ajustar Agent 1 sin editar la lib. |
| Catálogos editoriales (`teatros.ts`, `atlas-data.ts`, `expedientes-datos.ts`, `oscura-data.ts`) | Ambos, con PR/review | Agent 1 añade contenido, Agent 2 cuida que el núcleo lo consuma. |
| UX de funciones nuevas (copy, layout, flujos) | **Agent 1** | Agent 2 deja los datos y puertas listas. |
| Juego/cuentas/moneda (`Player`, `Account`, missions) | Agent 2 | Solo rankings agregados son públicos. |

## Reglas de juego

- `git fetch` ANTES de tocar; push SIEMPRE al terminar la ronda (nunca dejar trabajo local sin empujar).
- Colisión de número de versión: la ronda anterior queda, la nueva sube (v219, v220…).
- Una ronda = tareas pequeñas y completas, con pruebas y verificación viva (`curl "?qa=$RANDOM"`).
- `db/custom.db` es SQLite de un solo escritor: backup en `media/rescate-db-*/` antes de tocar schema, NUNCA dos servidores escribiendo a la vez.
- QA mínimo por ronda: `npx tsc --noEmit` (filtrando ^examples/|^skills/), eslint de tocados, `npm run build` EXIT 0, pruebas del núcleo.
- Datos ficticios PROHIBIDOS: si una fuente no responde, «SIN SEÑAL» honesto. Demo = etiquetada como demo.

## Registro de integraciones cruzadas

- v219: Agent 2 añade el eslabón **noticia ↔ acontecimiento** (`Acontecimiento` + `NoticiaAcontecimiento` en Prisma; cables pasan de `vg:acontecimiento:<id>` a `vg:noticia:<id>`; 9 acontecimientos sembrados desde los teatros con fechas históricas públicas). Los chips de `/noticia` ganan «EL ACONTECIMIENTO ▸» sin tocar la página. Si Agent 1 está rediseñando `/noticia` o `/nucleo`, avisar aquí.
- v223: Agent 2 añade la fuente pública **fnt:indicadores** (Banco Mundial, CC BY 4.0 — atribución preservada, enlace al original): la ficha `vg:pais` de las naciones del eslabón MAPAS gana el bloque «INDICADORES REALES» (población, PIB, gasto militar, migración — con año del dato). `/api/nucleo/entidad` sirve el campo `indicadores` (aditivo, consumidores viejos intactos). La cadena del mandato queda: mapa → acontecimiento → país → indicadores → fuente. Si Agent 1 rediseña `/nucleo` o las fichas, el bloque es server-rendered en `page.tsx` (Ficha) — avisar aquí.
- v224: Agent 2 añade **EL ESTRATEGA** (`/escenarios`, `mod:escenarios`, tarea (f) del mandato): simulación pequeña verificable con las piezas SEPARADAS en `src/lib/nucleo/simulacion/` (datos.ts con procedencia · supuestos.ts · variables.ts · reglas.ts puras sin reloj/BD/red · index.ts). API `/api/nucleo/simulacion` (GET catálogo+escenario, POST pesos validados 0–2 → 400 honesto; muro 30/min). La respuesta JAMÁS se presenta como predicción («ESCENARIO — NO ES PREDICCIÓN» viaja siempre). Consumo aditivo del barómetro: `indicadoresNumericosDePais()` sirve los valores crudos del mismo snapshot (cero peticiones extra). Si Agent 1 quiere rediseñar `/escenarios` (copy/layout), la lib y la API son del Agent 2 — avisar aquí.
- v225: Agent 2 añade **EL FRENTE** (tarea (b) eslabón MAPAS): los frentes documentados de las salas OSINT (v129, proyectadas por v220) son ahora ENTIDADES del 10.º tipo `vg:punto:<clave>` (`puntos.ts`, clave = slug normalizado del nombre; desambiguación `-<teatro>` si un día hay colisión — hoy cero). Ficha en `relaciones.ts` con coordenadas DOCUMENTADAS + fuente OSINT citada + precisión; enlaces teatro → mapa → globo → acontecimiento → países. La búsqueda («bajmut») devuelve la entidad y lleva a SU FICHA (antes iba directo a /ver-guerra sin ficha) — prueba v221 actualizada al nuevo contrato. `/nucleo` gana la tarjeta PUNTO DEL FRENTE (43 frentes documentados). `TIPOS_ENTIDAD` pasa de 9 a 10 (aditivo; `punto_de` nueva relación declarada). Si Agent 1 quiere chips/UX de los puntos en sus páginas, la lib y las fichas son del Agent 2 — avisar aquí.
- v406.0 LA TRAVESÍA (agente de Descubrimiento y crecimiento): `/entrar` se reconstruye como recorrido inmersivo (`src/components/travesia/`, `src/lib/travesia/`). **Contrato nuevo**: `<Registrador/>` en `layout.tsx` escribe `vg-rastro-v1` (localStorage, máx. 80 pasos, `{u,r,ti,k,e,t,n}`), y la brújula `vg-brujula-v1`; cualquier sala puede LEERLOS, nadie debe escribirlos por fuera de `rastro.ts`. Toca de forma aditiva `cabecera.tsx` (NAV/BarraMovil → /entrar), `page.tsx` (HiloPortada + BotonTravesia), `modulos/page.tsx`, `perfil/page.tsx` (PanelTravesia), `puerta-mundos.tsx` (tercera salida) y `privacidad/page.tsx`. `PuertaPagina` sigue exportada aunque `/entrar` ya no la use. La Travesía levanta el pulso automático (`data-vg-retencion="pulso"`) por encima de su barra con CSS, sin tocar `pulso-auto.tsx`. Pruebas: `node scripts/pruebas-travesia.mjs`.
