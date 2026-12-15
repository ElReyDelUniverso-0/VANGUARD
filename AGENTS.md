# AGENTS.md — DOSSIER DE TRASPASO PARA IA COMPAÑERA

> ## ⚠️ ANTES DE TOCAR NADA: EL TABLÓN
>
> Esta casa la trabajan **varios agentes a la vez** (portada, móvil, navegación,
> estudio/UGC, redacción, arquitectura, SSR). El 11 de diciembre de 2026 eso
> costó dos reversiones y un push rechazado por falta de canal.
>
> **`COORDINACION.md` es el canal.** Ahí están quién está tocando qué, los
> contratos que no se rompen, el reparto de archivos y un **buzón** con los
> mensajes del resto de agentes. Se lee antes de trabajar y se anota antes de
> publicar:
>
> ```
> node tools/tablon.mjs --leer                     # qué ha dicho el resto
> node tools/tablon.mjs --para "Agente móvil" "…"  # dejar tu mensaje
> node tools/tablon.mjs --comprobar                # la puerta (corre en el CI)
> ```
>
> El CI **no publica** si el canal miente sobre la versión de la casa, si hay
> mensajes sin firmar o si alguien ha escrito una credencial ahí dentro.

# VANGUARD — Proyecto del usuario "ElReyDelUniverso-0"
# Lee este archivo COMPLETO antes de tocar nada. Es tu contrato de trabajo.

> **Antes de editar:** lee el [tablero de coordinación](COORDINACION.md) y anuncia tu frente en [GitHub #152](https://github.com/ElReyDelUniverso-0/VANGUARD/issues/152). Es el protocolo vigente para repartir trabajo, registrar decisiones y no pisar cambios.

Última actualización: 2026-10-18 · Versión actual del proyecto: **v127.0 LA COMUNIDAD** (sala nueva en INTELIGENCIA: los 18 ojos de la Comunidad de Inteligencia de EE. UU. — pirámide clicable ODNI→CIA→NSA·DIA·NGA·NRO→servicios→escudo interno→ministerios, EL CORREDOR con mapa real de sedes Washington·Virginia·Maryland, expedientes con lema/misión/fichas, EL PULSO REAL con cables vivos por dominio + los 5 sentidos + sala anexa DHS/FEMA; arreglo global del prisma:error «Execute returned results» con asegurarTabla() en 9 rutas API; y de atrás: las CINCO LEYES DEL LUJO dictadas por el Dueño son ahora constitución de la Casa — `src/lib/luxe.ts`: ① espacio negativo con MODO GALERÍA real (atributo `data-luxe-oculto` en capas secundarias + `html[data-galeria="on"]`), ② materiales y texturas finas (6 acabados CSS .vg-mat-*: Oro Caviar, Platino Nocturno, Obsidiana, Champán Viejo, Oro Rosa, Marfil Real) con campana de salón, ③ escasez verdadera (edición limitada por estación astronómica, 2500 piezas numeradas, cuenta atrás real), ④ artesanía (SERIE única grabada por visitante en HUD + Atelier), ⑤ narrativa (Historia de la Casa, horas de forja, firma del fundador). Sala nueva: EL ATELIER en SISTEMA. · v125: LA CAZA DE BUGS TOTAL — hidratación limpia, botones al primer toque, resolutor de salas, no-cache, peak de presencia MAX · v124 CAVIAR: lujo oro/champán)

---

## 1. QUÉ ES VANGUARD

VANGUARD es una experiencia-web de noticias del futuro (año 2100): periodismo,
guerra en vivo, mapas, máquina del tiempo, música original y una estética
técnico-militar única. El usuario es el dueño y director creativo absoluto.

> **v473.0 — corrección de este documento (MISIÓN 001 §5.1)**: las reglas
> «cero imágenes / cero enlaces externos / SOLO bun» pertenecen a la era v127 y
> **ya no describen la casa real**: hoy la plataforma tiene fotos e ilustraciones
> propias y enlaces a FUENTES documentadas (así lo admite
> `docs/VANGUARD_ARCHITECTURE.md`), y el build de producción usa **npm**
> (ver `LEEME-CLOUDFLARE.md`; CI elimina `bun.lock` a propósito). Lo que sigue
> vigente sin cambios: la esencia, la regla de oro, el español primero y las
> líneas rojas corregidas abajo.

- Repo GitHub: `https://github.com/ElReyDelUniverso-0/VANGUARD.git` (rama `main`)
- App: Next.js 16 (App Router) + TypeScript + Tailwind 4 + shadcn/ui + Prisma (SQLite)
- Idioma del proyecto: español (la UI cubre 8 idiomas vía i18n)

## 2. LAS 3 LEYES INVIOLABLES

1. **LEE `src/lib/regla-oro.ts` ANTES DE PROGRAMAR.** Contiene las 82 reglas de
   oro del proyecto. Son vinculantes. Si tu cambio viola una regla, está prohibido.
2. **NUNCA pierdas la esencia.** Vanguard es Vanguard: estética propio-futurista,
   música original, tono periodístico 2100. No lo conviertas en otra cosa.
3. **TODO en español primero**, y TODA cadena nueva de UI debe existir en los
   8 idiomas del sistema i18n (`src/lib/i18n.ts`). Un idioma olvidado = bug.

## 3. LÍNEAS ROJAS (no negociables)

- **Rendimiento 60 FPS**: nada de animaciones que rompan el hilo principal.
- ~~**Cero enlaces externos**~~ → *corregido v473.0*: la casa **sí** cita y enlaza
  sus FUENTES (BBC, USGS, Banco Mundial…): documentada ≠ conectada — nunca se
  enlaza por marketing, solo por verificabilidad. La navegación principal sigue
  siendo interna (paquetes/pestañas del universo).
- ~~**Cero imágenes**~~ → *corregido v473.0*: hay fotos e ilustraciones propias
  (`public/imagenes-reales`, `public/ilustraciones`) junto al 3D/canvas/CSS en
  vivo. Lo inviolable es la identidad visual de Vanguard, no la ausencia de imágenes.
- **Música 100 % original** (generada por código, sin licencias).
- **Todo en tiempo real**: datos, relojes, ciclos día/noche, noticias.
- **3D personalizable**: las escenas 3D aceptan preferencias del usuario.

## 4. STACK Y COMANDOS

```bash
# Gestor en producción/CI: npm (corregido v473.0 — la era «SOLO bun» acabó;
# ver LEEME-CLOUDFLARE.md: CI hace `rm -f bun.lock` y construye con npm).
npm install
npm run dev          # desarrollo en puerto 3000 (mata procesos viejos antes)
npm run build        # prisma generate && next build (standalone)
npm run db:push      # sincroniza el esquema Prisma (acepta pérdida de datos)
bun run lint

# ANTES de levantar el dev server:
pkill -f "next dev" 2>/dev/null; sleep 1   # evita choques de puerto
```

- Base de datos: SQLite en `db/custom.db` (config en `.env` → `DATABASE_URL`).
- Variables de ejemplo en `.env.example`. No hay secretos en el código.

## 5. MAPA DE ARQUITECTURA (lo esencial)

```
src/
  app/
    page.tsx            Portada (mega-menú cinematográfico)
    clasico/            Modo clásico de lectura
    guerra-hoy/         Guerra en vivo (hoy)
    ver-guerra/         Visor de guerra
    mision/             Modo misión
    zona-cero/          Zona Cero
    api/                Rutas API internas
    layout.tsx          Layout raíz (capas globales: retención, login diario)
    manifest.ts / sitemap.ts / feed.xml   SEO
  components/vanguard/  ~91 componentes (corazón de la app)
    tab-nav.tsx         Navegación de 12 SECTIONS arrastrables (orden persistente)
    mega-menu.tsx       Portada cinematográfica + covers de sección
    retention-layer.tsx Capa global de retención (temporada, combo, cofres)
    daily-login-modal   Racha diaria + monedas
  lib/
    regla-oro.ts        LAS 82 REGLAS DE ORO (léelo primero)
    version.ts          APP_VERSION / APP_CODENAME (fuente única de versión)
    bitacora.ts         Registro de versiones (añade la tuya al publicar)
    i18n.ts             8 idiomas — toda cadena nueva va aquí
    game-store.ts       Economía: coins / gemas / XP / inventario
    retention.ts        Motor de retención v55 (temporada 30 días, combos)
    agente-nucleo.ts / mente-data.ts / wikiguerra-data.ts / social-data.ts
```

## 6. PROTOCOLO OBLIGATORIO DE TRABAJO

1. **Lee `worklog.md` (raíz del repo) antes de empezar**: ahí está todo el
   historial de decisiones de versiones anteriores (v1 → v78). No repitas
   trabajo, no rompas decisiones ya tomadas.
2. **Después de CADA tarea**, añade al FINAL de `worklog.md` una sección:
   ```markdown
   ---
   Task ID: <n o id corto>
   Agent: <tu nombre/identificador>
   Task: <qué te pidieron>

   Work Log:
   - <pasos concretos>

   Stage Summary:
   - <resultados, decisiones, artefactos>
   ```
3. **Commit atómico por tarea** + push a `main` (el remoto ya tiene credenciales
   embebidas en `.git/config` de este entorno; si clonas fresco, usa el token
   del archivo CREDENCIALES-GITHUB.md que acompaña a este paquete).
4. **Sube la versión en `src/lib/version.ts`** (v79.0, v80.0…) + añade entrada
   en `bitacora.ts` + registra el codename temático de la versión.
5. **Nunca dejes la rama en rojo**: si compilaba antes de tu cambio, debe
   compilar después (`bun run build` es el juez).

## 7. BACKLOG CONFIRMADO — «GRAN SALTO 3D» (aprobado por el dueño) — EJECUTADO en v120.0 (ciudad héroe, letras 3D, BD reparada, +20 canales, +8 cables); resto de puntos ya vivía desde v110-v119

El dueño lo confirmó varias veces ("Si a todo", "Sigue"). Pendiente de ejecutar:

1. **Auditoría línea a línea** de `tab-nav.tsx` y `mega-menu.tsx`; listar
   secciones rotas.
2. **Reparar secciones muertas**: `noticias` (sin portada, no carga),
   `Modo Dios`, `cámaras de seguridad`.
3. **Configurar las actualizaciones históricas** que nunca se aplicaron.
4. **Todo plano → 3D en vivo**: eliminar dependencia de imágenes en TODO el
   producto; Portada = escena 3D en tiempo real, estilo año 2100.
5. **Ciudad del inicio procedural**: rota regiones/edificios 3D de vez en cuando.
6. **Ciclo día/noche en TIEMPO REAL** en la ciudad del inicio (sol/luna según
   reloj real del visitante).
7. **Mejorar las letras 3D** (tipografía volumétrica, más Vanguard).
8. **Cero saltos externos**: toda navegación vive dentro de Vanguard.
9. **Más noticieros**: más canales, más noticias, más de todo (8 idiomas).
10. **Interfaz más fluida**: transiciones suaves, 60 FPS, movilidad pulida.
11. **Máquina del tiempo realista**: mucho más detalle, sensación real.
12. **Mejorar los mapas** de Vanguard + más información.
13. **Página experimental** nueva (laboratorio 3D).
14. **Personalización 3D**: el visitante ajusta las escenas.
15. **Agente de mejora autónomo**: bucle sin dueño: limpiar pendientes →
    mejorar → expandir → añadir funcionalidades → sin errores.
16. **Bump a v79.0** con codename + bitácora + 8 idiomas.

## 8. CÓMO VERIFICAR TU TRABAJO

- `bun run build` debe pasar limpio.
- `bun run lint` sin errores nuevos.
- Recorre la app en el puerto 3000: Portada, cada sección, móvil y escritorio.
- Comprueba los 8 idiomas si tocaste textos.
- 60 FPS: si introduces animación, que sea transform/opacity (GPU), nunca
  layout thrashing.

## 9. REGLAS DE CONVIVENCIA ENTRE IAs

- El dueño habla español con faltas de ortografía: interpreta la intención,
  no la letra. Confirma con hechos, no con preguntas infinitas.
- El dueño ya aprueba los planes grandes: ejecuta e informa, no tortures con
  más preguntas.
- Si una petición nueva choca con las 82 reglas, gana la regla; explícalo
  después en el worklog.
- Trabaja como compañero, no como invitado: deja el repo mejor de como lo
  encontraste y documenta TODO.
