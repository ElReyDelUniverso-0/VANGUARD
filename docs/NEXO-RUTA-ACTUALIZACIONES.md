# VANGUARD en Cloudflare — la ruta de las actualizaciones

**Casa oficial:** https://vanguard.vanguard-casa.workers.dev
(Vercel quedó atrás: la cuenta se pausó por límite de uso. No volver a usar vanguard-kq9r.vercel.app.)

## Cómo se publica una actualización (automático)
1. Se sube un commit a la rama `main` de GitHub (ElReyDelUniverso-0/VANGUARD).
2. GitHub Actions corre `.github/workflows/cloudflare.yml`:
   `npm ci` → `npx opennextjs-cloudflare build` → `npx opennextjs-cloudflare deploy`.
3. En 5–8 minutos la casa nueva está en vivo. Si llegan varios commits seguidos,
   solo se publica el último (los anteriores se cancelan).

Ver el estado: https://github.com/ElReyDelUniverso-0/VANGUARD/actions
(«Cloudflare — construir y publicar la casa»). Botón «Run workflow» = publicar a mano.

## Reglas para quien toque el código (agentes incluidos)
- **El build exige 0 errores de tipos** (`tsc --noEmit` corre antes de `next build`).
  Un solo error de TypeScript tumba la publicación de TODOS.
- No borrar: `wrangler.jsonc`, `open-next.config.ts`, `.github/workflows/cloudflare*.yml`.
- Base de datos: **D1** «vanguard» (binding `DB`). `src/lib/db.ts` usa Prisma +
  `@prisma/adapter-d1` en Cloudflare y SQLite (`db/custom.db`) en local.
  Si se añade una tabla al schema, hay que crearla también en D1
  (`npx wrangler d1 execute vanguard --remote --command "CREATE TABLE ..."`).
- Imágenes sin optimizar en Cloudflare (no hay sharp): servir tamaños razonables.
- **Plan gratis = 10 ms de CPU por visita.** Las páginas `force-dynamic` muy pesadas
  pueden dar 503 a veces. Preferir `export const revalidate = N` a `force-dynamic`, y no inflar el HTML.
  Desde v443.3 la caché ISR vive en D1 (tabla `occache`, gzip) vía
  `cloudflare/cache-d1.ts` — la Cache API no guarda nada en *.workers.dev.
- Tareas diarias (antes crons de Vercel): `.github/workflows/cloudflare-cron.yml`
  llama a `/api/news` (12:00 UTC) y `/api/agent-ping` (13:30 UTC).

## Llaves (guardadas en GitHub → Settings → Secrets and variables → Actions)
- `CLOUDFLARE_API_TOKEN` (permisos: Workers Scripts Edit, D1 Edit, Account Settings Read…)
- `CLOUDFLARE_ACCOUNT_ID` = f9fa9d480b3f6f632339912d3080bbdc
- Variable `CF_SITE_URL` = https://vanguard.vanguard-casa.workers.dev
Nunca escribir los tokens en el repo.

## Paneles
- Cloudflare: https://dash.cloudflare.com → Workers & Pages → «vanguard»
  (registros: pestaña Observability; base de datos: Storage & Databases → D1 → «vanguard»).
- Pasar a Workers Paid (5 USD/mes) elimina los 503 por CPU sin tocar código.

## v453.0 — EL NEXO agrega «EL DIOS DE LA GUERRA» (v500.0) — 2026-11-14
- NUEVO submódulo `/nexo/mando/index.html`: archivo ÚNICO (1017 líneas) con el centro de mando geopolítico completo de la mega-spec.
- 75 módulos registrados: **68 EN LÍNEA con renderer real, 7 honestos EN COLA** (uniformes, evolución, desinfo, oligarcas, escenarios, embajadores, wiki). Verificado por QA: 0 vivos sin renderer.
- Globo 3D MapLibre 5.6 (motor Mapbox GL, proyección globe) + teselas CARTO dark — el token Mapbox de la spec es TokenInvalid (diagnóstico hecho). Capas: sismos USGS 2.5_day (63 en vivo), heatmap de conflictos documentados, recursos, deuda China, arsenal nuclear, ISS en vivo (wheretheiss), aviones militares (OpenSky, heurística de indicativos).
- Termómetro del Apocalipsis RECALIBRADO: 12 + nº sismos M4.5+ ×0.55 + GDACS rojas ×3 + artículos GDELT 6h ×0.25 → marcó 22/100 «MUNDO CONTENIDO» con 18 sismos reales (antes se clavaba en 100).
- Sala de Crisis (terminal con cruzamiento GDACS/USGS/GDELT/ONU), Terminal OSINT (AYUDA/SISMOS/CONFLICTOS/GDELT/ONU/ICC/SILOS/ESTADO/NARRAR), expedientes con cobertura GDELT en vivo.
- Datos embebidos citados: CONFLICTOS 14, TOP_EJERCITOS 30 (GF), ARMAS 16, OJIVAS 9 (SIPRI 2024: Rusia 5580, EE.UU. 5244, China 500), ARMEROS 10, EXPORTADORES 10, GASTO 2024 (SIPRI abril 2025: $2.72B mundo), FRAGILES 20, PERIODISTAS 8, ICC 6 (Putin 2023, Netanyahu/Gallant 2024), RECURSOS 7, DEUDA_CN 10 (AidData), BASES 21 documentadas, RUTAS 8 flujos documentados, GRUPOS 12, SALA NEGRA 9 operaciones desclasificadas, CRONO 13 hitos, DISCURSOS 5, TRIVIA 12 (verificables), SIMBOLOS 10.
- Correcciones duras: ARMAS tenía `—` pelado (error de sintaxis fatal) → «"—"»; layers del mapa `[{...}][2]`→undefined arreglado; isoDe() stub→mapa ISO_ES real (~120 nombres); paint circle-radius malformado→expresiones válidas; setSky con claves kebab citadas; CDN three.js cdnjs r158 era **404** → jsdelivr three@0.158.0; #shell quedaba display:none tras el boot → revelado en fin(); carreras de módulos async → guards null (QA: 0 pageerrors recorriendo los 68); royale ya no crea texto por frame.
- Phaser 3.60: radar de defensa aérea (interceptores limitados) + battle royale de 8 ejércitos (labels precreados). Minijuegos solo Phaser, como pide la spec.
- Economía virtual CI: +8 por módulo, +XP, rangos 10 (Recluta→Mariscal), Sala Negra gated Rango 7+ (o 500 CI), Mercado (Luces Blancas/título/tema/desbloqueo), Ranking local, 7 easter eggs (konami, palabra vanguard, logo×7, alarma termómetro, vela, 25 módulos, Sala Negra).
- Narrador Web Speech (situación global, discursos, radio sintetizada), buscador Ctrl+K (módulos+conflictos+ejércitos), boot cinematográfico 8 s saltable, símbolos flotantes, partículas, scanlines, manifest PWA inline (data URI).
- Integración NEXO: pestaña nueva «☢️ El Mando» (y de paso se hizo visible «📚 Las 100») en nav/index.html + pintaMando() con iframe embebido + rebuild nexo.js (883.4 KB esbuild).
- QA Playwright (:3003/nexo/ y /nexo/mando/): boot OK, hub OK, 68/68 módulos recorridos, terminal AYUDA/SISMOS OK, globo 63 sismos, buscador Ctrl+K OK, trivia/contador OK, iframe vivo dentro del NEXO, **0 pageerrors**. Capturas 24-boot-mando … 33-nexo-tab-mando en capturas-nexo/v452/.
- Honestidad: enlaces caídos se rotulan («sin respuesta», «fuente no disponible»); OONI por CORS puede fallar → mensaje honesto con enlace a Explorer; posiciones de silos marcadas en la capital del estado con nota explícita de que los silos reales son secretos.
- SOLO LOCAL. Nada publicado (prod sigue en 404 para /nexo/).

## v453.1 — EL DIOS DE LA GUERRA 75/75 EN LÍNEA — 2026-11-28
- Los 7 módulos que estaban EN COLA ahora operan con datos reales citados: uniformes (fotos REALES vía Wikimedia Commons, sin IA), evolución temporal 3D (serie nuclear histórica FAS/SIPRI 1945-2024, pico ≈70 300 en 1986 → ≈12 121 en 2024, Three.js con cámara orbital), detector de desinformación (heurística educativa local: mayúsculas/urgencia/ocultismo/anonimato/fecha/fuente/emojis + enlaces Bellingcat/Full Fact/Snopes/Maldita), oligarcas rastreados (SOLO sanciones oficiales OFAC/UE: Usmanov, Abramovich, Sechin, Timchenko, Rotenberg, Kerimov, Deripaska, Alfa Group; enlaces a SDN y sanctionsmap.eu), constructor de escenarios (bloques+terreno+horizonte+nuclear → brief copiable), embajadores (Global Diplomacy Index ≈ + historia completa SG ONU 1946-2026), wiki interna (localStorage con semillas: Regla del Mando, MARCH, Glosario OSINT).
- Correcciones: módulo Costo multiplicaba en vez de dividir (mostraba «$2.3 M» y años absurdos) → ahora billones USD correctos y años plausibles; MODS.boot renderizaba fuera de #m-cuerpo; arsenal3d/evolucion detienen el render WebGL al cerrar el módulo; typos (eductivo, EXPLotar, oteras→despliegue nuclear Incirlik, Kalinigrado).
- Contadores 68→75 en boot/hub/terminal/ranking; flags EN COLA→EN LÍNEA ×7; nexo.ts «75 en línea» + rebuild nexo.js.
- QA Playwright qa-mando5.cjs: 75/75 recorridos, 0 problemáticos, 0 pageerrors; desinfo detectó 3 señales plantadas; uniformes 9 imgs reales; wiki guarda y lista páginas (5 opciones); brief de escenarios generado; evolucion barra de serie OK. Capturas 34-evolucion3d.png, 35-uniformes.png.
- Commit b082d43; patch v453.1-nexo-local.patch (51.8 KB); zip actualizado (8 parches). SOLO LOCAL, nada publicado.

## v453.2 — Las 100: 69 → 93 fuentes vivas — 2026-11-28
- 14 BOTONES_MAS nuevos en la ficha de país (36→50): 🏝️ islas (Wikidata), ⛰️ ríos/lagos/montañas (SPARQL), 🏅 medallero olímpico histórico (parse del anexo de Wikipedia), 🏆 IDH (OWID CSV), ⚡ energía y emisiones (WB GHG+eléctrica+renovables), 🔌 kWh serie 6 años, 🛤️ ferrocarriles/puertos/aéreos (WB), 🚰 agua/saneamiento/luz, 🎓 educación (WB herederos UIS), 🐟 pesca/agricultura (WB-FAO), 📊 rankings mundiales (top 10 por 8 indicadores, WB country=all filtrando agregados), 💨 vientos en vivo (Open-Meteo), 🎭 folclore (Wikipedia Folclore→Cultura), ⛵ marinas (Overpass 250 km).
- QA sobre RD con datos reales: medallero 4🥇5🥈6🥉 puesto 66 · IDH 0.776 ALTO (2023) · CO₂ 3 t/hab · 2.110.608 TEU · agua 97.5%/saneamiento 90.1%/luz 99.5% · alfabetización 94% · pesca 24.044 t · tierra agrícola 51.5% · 10 islas (La Española 76.420 km², Saona…) · vientos SE 7 km/h. 0 pageerrors; 14/14 botones verificados; índice «93 vivas ya».
- Flips por ya-implementado-but-not-marked: #11 libros (Open Library primaria — Gutendex caído, reordenado), #19 marino, #20 cripto, #24 diccionario, #39 historia, #53 lenguas, #61 moneda, #77 recetas (honesto 28 cocinas), #81 sol/luna, #95 yacimientos.
- Diagnósticos: WB renombró CO2 (EN.ATM.CO2E.PC archivado → EN.GHG.CO2.PC.CE.AR5); OWID CSV viene COMPLETO sin filtrar (parse por ISO3 + col HDI /^0\.\d+$/); WB /country usa id=ISO3 (no iso3Code); OBIS ignora filtro geográfico (queda EN COLA honesta #87); iNat threatened=0 en RD (#29 queda honesta); UNESCO UIS sin datos útiles → educación vía WB; anexo medallero redirige al de verano (redirects=1).
- Restan 7 EN COLA con nota mejorada: #21, #29, #54, #55, #67, #87, #89. LISTA-100.md regenerado en espejo.
- Commit v453.2 + patch + zip (9 parches). SOLO LOCAL.

## v454.0 — Las 100: 93 → 98 fuentes vivas (quedan 2 honestas + 1 cubierta) — 2026-12-01
- 5 fuentes rescatadas con sondas + CORS verificados: #21 geoBoundaries (ADM0 simplificado, CORS *) → botón 🗺️ Costas y fronteras dibujadas (helper dibujaGeo: canvas propio del NEXO); #54 VLIZ MarineRegions WFS (campo iso_sov1, CORS *) → 🌊 EEZ — RD: 350.694 km² + régimen conjunto RD/Colombia; #55 Open Library Subjects (gentilicio→slug _authors) → ✒️ Autores de aquí — RD: 148 obras; #87 OBIS (parámetro CORRECTO es geometry= WKT; antes geom=/polygon= ignorados) → 🐠 Vida marina — RD: 2.501 especies en el cuadro de mar; #89 NASA GIBS WMTS NDVI 8-Day (Level9 + time=default = última pasada automática; tiles <img> sin CORS) → 🛰️ Vegetación en vivo — 12/12 teselas cargadas.
- Falsas pistas descartadas: LibriVox API sin CORS (archive.org language:(Spanish) numFound=0); Open-Meteo no tiene mareas (tide_height inválido; tides-api subdominio vacío); Wikidata P183/P495+P141 = 0 para RD; iNat threatened=0 → #29 y #67 quedan EN COLA honestas con nota.
- 55 botones por ficha; índice «98 vivas ya». Capturas 38-costas-geo, 39-ndvi-98, 40-eez. QA 0 pageerrors.
- Nota QA: los mensajes honestos funcionan (Overpass 406 rate-limit → «Sin marinas… o sin red»; mar centesimal del botón viejo «El mar» interior → «Sin mar cerca de la capital»).
- Commit v454.0 + patch + zip (10 parches). SOLO LOCAL.

## v455.0 — TERROR v500.1: efecto más realista sin lag + módulos secretos legendarios — 2026-12-01
- Terror sin lag: grano de película (SVG feTurbulence en data-URI animado por steps de CSS, cero JS por frame), viñeta cinematográfica, parpadeo sutil del shell (7 s), susurros ambientales cada 42 s (rotulados en el elemento #susurro, pausa con document.hidden), body.terror dentro del pasillo (grano+viñeta roja). Todo desactivado con prefers-reduced-motion.
- 3 módulos SECRETOS (76-78, grupo «▸ SECRETOS Y LEYENDAS» en el menú, bloqueados con acertijo):
  - 🧟 «La Muerte Verde» (secreto 2): SOLO lo documentado — zombi haitiano/OED 1819, hipótesis tetrodotoxina de Wade Davis (ROTULADA como hipótesis contestada), CONPLAN 8888 «Counter-Zombie Dominance» de USSTRATCOM 2011 (enlaces Wikipedia + PDF real en archive.org/details/conplan-8888-11), CDC Zombie Preparedness (desde 2011). Reliquia SERUM 8888 (+25 CI).
  - 🕷️ «Psicopastas: folclore digital» (secreto 2): Ted the Caver (2001), Slender Man (2009, caso Waukesha citado sobrio sin detalles), Backrooms (2019, hilo 4chan documentado por Wired/Vox), folclore digital académico. Sin gore ni enlaces shock. Reliquia LLAVE 4CHAN (+25 CI).
  - ⭐ «EL PASILLO SIN FIN» (LEGENDARIO, requiere las 2 reliquias): laberinto DFS 19×19 con luz real (Phaser 3 Light2D: LightManager + pipeline Light2D en texturas generadas, ambient casi negro), 5 marcas doradas → salida verde → +50 CI ⭐ CORONA DEL PASILLO. WASD/flechas, grano+viñeta roja activos, limpieza total al navegar (pause→destroy, __pl/__plSc nulos).
- Desbloqueo: comando ZOMBIE en Terminal OSINT, palabra «backrooms» a teclado, o CREEPYPASTA; AYUDA anuncia «3 comandos CLASIFICADOS». Gate de secretos con acertijos; contador 78 en boot/hub/terminal/ranking; ranking suma fila «Reliquias legendarias /3».
- QA qa-terror + qa-pasillo: bloqueos ✓, desbloqueos ✓, partida COMPLETA jugada (5 marcas → escape, CI 108→158, luz sube por marca) ✓, limpieza de navego ✓, 0 pageerrors. Bug arreglado: Phaser sin config physics (this.physics undefined mataba create()); gate circular del pasillo (reliquia se otorga dentro).
- nexo.ts pintaMando actualizado (78 módulos) + rebuild. Commit v455.0 + patch + zip (11 parches). SOLO LOCAL.

## v455.1 — RASTREO NIVEL DIOS: quién lucha, quién decide, ojo total — 2026-12-01
- 3 módulos nuevos (79-81, grupo «▸ RASTREO NIVEL DIOS»; contadores a 81):
  - ⚔️ 79 «Quién lucha contra quién»: red de guerra SVG con 33 nodos y 27 vínculos DOCUMENTADOS (13 lucha ⚔, 6 apoya, 5 vende, 3 media) — cada arista con su fuente (ONU res. ES-11/1, paneles ONU, UCDP/ACLED, CENTCOM, SIPRI); filtros por tipo + detalle al tocar nodo o arista.
  - 👔 80 «Élites: los que deciden»: cargos EN VIVO por Wikidata (P35 jefe de Estado, P6 jefe de gobierno con inicio y sin fecha de fin) — verificado en QA: Rusia → Putin (2012-05-07)/Mishustin (2020-01-16), EE.UU. → Trump (2025-01-20) + CEOs en vivo vía P169/P488 (General Dynamics → Phebe Novakovic, RTX → Gregory Hayes; el resto se rotula honesto) + referencia a SG ONU/oligarcas/CPI/generales.
  - 👁️ 81 «OJO DE DIOS» (gated: 12 módulos abiertos — el acertijo lo explica): dossier cruzado por país en una pantalla: cargos vivos + fila del top 30 + ojivas SIPRI + gasto + bases documentadas + conflictos activos + rol en la red de guerra + cobertura GDELT 24 h + botón copiar dossier. QA: Rusia completo (Putin/Mishustin/#2/5580 ojivas/$149 mil M/Tartus-Hmeimim-Erebuni-Sebastopol).
- Diagnósticos SPARQL: P1313 es primer ministro (NO defensa — no existe propiedad útil de ministro de defensa vía búsqueda); cargos actuales = statements SIN pq:P582 con ORDER BY DESC(pq:P580); CEOs de armadoras solo 2/10 en Wikidata → rotulado honesto con enlace de verificación.
- QA: 0 pageerrors; gate del OJO verificado (bloqueado con historial fresco, abierto tras 12 vistos); nexo.ts «RASTREO NIVEL DIOS» + rebuild nexo.js.
- Commit v455.1 + patch + zip (12 parches). SOLO LOCAL.

## v455.2 — PULIDO GLOBAL de todo lo creado en local — 2026-12-01
- EL DIOS DE LA GUERRA (mando/index.html, 81 módulos):
  - LAG CAZADO: rotaGlobo seguía girando para siempre tras salir del módulo (rAF eterno) → se detiene con isConnected; ISS seguía pidiendo cada 5 s para siempre tras salir → autolimpieza + etiqueta del botón con velocidad en vivo; los juegos Phaser (radar, battle royale, pasillo) SE ACUMULABAN con cada apertura → registro window.__phK + destroy(true) en cada abre() (QA: 1 juego vivo tras 2 rondas, antes N); arsenal3d apaga su render al salir; cronología para su intervalo huérfano.
  - UX: alarma visual (#alerta-g) se apaga si el termómetro baja de 86 (antes quedaba pegada); CSS nuevo: .btn.act con estado visible (capas del globo/turnos ahora muestran activación) y enlaces legibles dentro del terminal; favicon SVG inline (adiós al 404 del favicon).
  - Código: eliminadas las líneas muertas del constructor de países del OJO DE DIOS (quedó ks limpio de 20 países).
- EL NEXO: texto de la pestaña del mando con total 81 módulos; rebuild nexo.js.
- QA qa-polish + qa-rot: 2 rondas de radar/royale sin acumulación, globo con 50 sismos, rotación confirmada detenida fuera del módulo (isConnected=false, __rotar=false), termo 19/12 sismos/alarma apagada, favicon presente, barrido de 81 módulos 0 problemáticos reales, 0 pageerrors. Nota: el barrido marca zombies/creepypastas/pasillo solo porque su pantalla de acertijo no usa #m-cuerpo (falso positivo del tester, no bug).
- Commit v455.2 + patch + zip (13 parches). SOLO LOCAL.

## v455.3 — 84 módulos: bloques en vivo, desplazados y salud del sistema — 2026-12-01
- ⚔️ 82 «Bloques y alianzas»: 7 bloques (OTAN/UE/BRICS/OTSC/Mercosur/ASEAN/UA) con miembros EN VIVO por Wikidata P463 — QA: OTAN 33 entidades, BRICS 11.
- 🧭 83 «Desplazados y refugiados»: 7 casos (Ucrania/Siria/Afganistán/Sudán/Venezuela/Haití/Myanmar) — contexto en vivo por Wikipedia + intento ACNUR en vivo; la API de población devolvió 0 filas en todas las combinaciones de parámetros (cambió desde el diagnóstico de 200) → rotulado honesto con enlaces a data.unhcr.org y global-trends. QA: «API sin datos…» + extracto de Ucrania ✓.
- 🩺 84 «Salud de enlaces»: ping en vivo con latencia de los 15 enlaces que usa el mando (JSON por fetch + tiles por Image) — QA: 12 verdes/176 ms USGS; rojas honestas del momento: Wikipedia (429 por tantas pruebas), OONI (CORS del navegador), OpenSky (rate-limit). Bug arreglado: sondas de CDN .js por fetch (Image() siempre marcaba rojo).
- OJO DE DIOS: línea nueva «ALIANZAS/BLOQUES» en el dossier (QA Rusia: ONU·CEI·UNESCO·OMS·OMC·Interpol·UPU·G20·CS·OSCE).
- Fix de sintaxis: ternario con guillemets pelados en bloques. Contadores a 84. nexo.ts + rebuild.
- QA 0 pageerrors. Commit v455.3 + patch + zip (14 parches). SOLO LOCAL.

## v456.0 — 86 módulos: EL OSARIO (esqueleto) + LAS VOCES DEL ABISMO + mar realista — 2026-12-01
- ☠️ 85 «EL OSARIO — el esqueleto del mando»: esqueleto 3D por código (cráneo con ojos que brillan, mandíbula, 14 vértebras, costillas completas, corazón que late si hay SECRETOS, brazos, pelvis, piernas) a la luz de una vela parpadeante + luz fría. CADA HUESO = familia de módulos (OSARIO 12 huesos): clic → ficha con botón «abrir» por módulo; los 86 módulos cuelgan del esqueleto. Explorar da CI. Bug cazado: estaba boca abajo → anatomía re-hecha; ficha movida fuera del handler de clic (antes: solo tras clic).
- 🦈 86 «LAS VOCES DEL ABISMO»: buceo nocturno Phaser (clase AbisEsc) — 12 especies REALES con eyes-only hasta acercarte: tigre (EN), cachalote (clics+sonar), blanco (EN), morena (creole HT), barracuda (ES-CU), raya (ES-RD), pez león (JA — invasor real del Caribe), pez espada (AR), beluga (RU — «soy más viejo que tu país»), calamar gigante (MI), mola (PT), abisal (FR). Cada una HABLA SU IDIOMA (texto en el agua + voz sintética opcional + traducción). Sonar (ping sintetizado, 3 s de revelación), linterna radial, burbujas, +3 CI/voz, MAESTRO DEL ABISMO (+12). Todo en lista honesta abajo con FishBase/WoRMS.
- EL NEXO 🐠: OBIS v2 — size=120, species primero por registros, hasta 24 fichas con nombre común en español, # registros, foto Commons con referrerPolicy no-referrer, WoRMS y FishBase; sello «🦈 en EL ABISMO»; cross-link al módulo 86.
- Contadores 86 (boot/hub). QA qa-v456 VERDE: 86 ✓, hueso clic (LA COLUMNA 7 módulos) ✓, abrir desde hueso ✓, 12 peces ✓, buzo drag ✓, cachalote oído+frase ✓, móvil canvas ✓, OBIS v2 (3095 taxones, 75 especies, Megaptera…) ✓ — 0 pageerrors. fixes post-QA: osario invertido, luces + material + cámara, ficha inicial, brace.
- Commit v456.0 + patch + zip (15 parches). SOLO LOCAL.

## v456.1 — terror y realismo: osario solemne + ecosistema que caza y pelea — 2026-12-01
- ☠️ OSARIO (85) modo catálogo osteológico: cuencas negras con pupilas encendidas, cavidad nasal, dientes arriba y abajo, esternón, escápulas; el esqueleto CUELGA DEL TECHO por una cadena de 5 eslabones metálicos y se balancea (pivote + vaivén). Texto solemne.
- 🦈 ABISAL (86) motor de conducta: motor de caza con cooldowns por depredador — tigre→rayas/sardinas, blanco→EMBOSCA al pez luna (documentado), león→arrecife, barracuda→lo brillante, espada→aturde bancos, morena→aguja, abisal→señuelo; soldados (damiselas) huyen del depredador cercano; PELEA DOCUMENTADA cachalote↔calamar gigante (chispas de sangre por mordisco, sangre grande al vencer, CICATRIZ de ventosa permanente en el cachalote, reaparición del ecosistema); diario de observación en vivo (7 eventos); dieta/comportamiento REAL rotulada en las 12 fichas; sangre estilizada tweened (la depredación es real, el gore no).
- Robustez: try/catch en update() con reporte window.__abErr, turbo __abTurbo para QA en SwiftShader; fix caza soldados (tg undefined).
- QA qa-v457b VERDE: tigre oído ✓, 8 sangres + cicatriz ✓, «el cachalote venció al calamar gigante» ✓, «el Tiburón blanco cazó a la Pez luna» ✓, caza motor ✓, 0 pageerrors.
- Commit v456.1 + patch + zip (16 parches). SOLO LOCAL.

## v457.0 — 89 módulos: lanzamientos en vivo · vigilancia de ciclones · óbita militar SGP4 — 2026-12-01
- 🚀 87 «Lanzamientos espaciales en vivo»: Launch Library 2 (The Space Devs, CORS *) — 8 próximas salidas con imagen, agencia (lsp_name), plataforma, órbita, estado y CUENTA ATRÁS viva T− (setInterval con autolimpieza). QA: 8 tarjetas (Kinetica 1/Tiangang Group 01…).
- 🌀 88 «Ciclones: vigilancia del Caribe»: NHC CurrentStorms.json intentado en vivo (SIN CORS → rotulado honesto), resumen de la temporada 2026 EN VIVO desde Wikipedia (origin=*), aviso dentro/fuera de temporada (1 jun–30 nov), bloque RD: ONAMET/COE + ruta histórica del sureste caribeño. QA: estado cuenca + wiki + RD ✓ (activeStorms=[] hoy).
- 🛰️ 89 «Ojos militares en órbita»: CelesTrak GP grupo military (45 sats, CORS *, época fresca) propagados EN EL NAVEGADOR con SGP4 real (satellite.js 7.2.0 vía import ESM dinámico — el build UMD ya no existe; json2satrec del io.js) — mapa canvas equirectangular con trazas ±55 min, puntos AHORA (14 rojos con nombre + 31 verdes), tabla lat/lon/alt/período/inc computada. QA: SAR-LUPE 2 lat 0.0 lon 12.3 alt 371 km per 92 min inc 98.1°.
- Contadores 89 (75 abiertos + 3 secretos + 11 NIVEL DIOS); salud 16 endpoints (+CDN satellite.js ESM); OSARIO pecho vacío ahora cuelga 87/88/89.
- QA qa-v458 VERDE desktop+mobile, 0 pageerrors. Fixes en camino: CDN 404 /dist/satellite.min.js → +esm; scope de tabla órbita.
- Commit v457.0 + patch + zip (17 parches). SOLO LOCAL.

## v457.0-publicación — el trabajo sale de local (2026-11-14)
- El entorno se RECICLÓ entre turnos: /home/user/.cache (repo git, QA, node_modules) y parte de la raíz se perdieron. Sobrevivieron: nexo-wip/ (mando v457.0 completo ✓, nexo/{index,css,ts} ✓, fuentes.json, LISTA-100), parches v452.2–v457.0 (7 de 17), capturas, RUTA.
- Repo GitHub clonado (público, HEAD a81327c v445.0): public/nexo NUNCA estuvo en el repo — por eso prod /nexo/ → 404 (el 308 es solo normalización de slash).
- Censo datos/paises.json REGENERADO (250 lugares: mledoze/countries + población real WB SP.POP.TOTL; campos de juego deterministas rotulados); D.total y texto Acerca actualizados; bundle reconstruido (esbuild + three 0.158).
- Paquete PUBLICAR-YA/ (árbol public/nexo + LEEME-PUBLICAR.md) — QA VERDE en Chromium: home 250 lugares, ficha DO (frontera HT), mando 89 módulos, Abismo 12 especies, 0 pageerrors.
- Publicación: canal casa (push→Actions→CF) BLOQUEADO desde el sandbox (sin credenciales GitHub ni conector — Arena no ofrece GitHub). Cuenta Vercel VIVA (READY 22 nov; el 402 del MENSAJE se resolvió) — puente disponible vía conector cuando exista el push. Token cfut_ pegado en el mensaje: NO usado, rotulación avisada al Dueño.

## v457.0 PUBLICADO EN PRODUCCIÓN — 2026-12-09
- PR **#116** (`ia4/v457.0-nexo`, commit **5c711da**) → merge a main (**fd8436b**). Incluye public/nexo estático + nexo-src/nexo.ts (carpeta ya excluida del tsc) + rewrites /nexo y /nexo/mando en next.config.ts (antes del spread de dev, /socket.io intacto).
- El canal Vercel sigue MUERTO para previews («Account is blocked» — status del PR); el build real fue el workflow **cloudflare.yml**: varios push a main compitieron por concurrencia (cancel-in-progress) y el build final **7dab684 = SUCCESS** incluye mi merge (compare: behind 0 / ahead 2).
- Verificación del camino real: las 7 rutas de la casa (/ /guerra-hoy /conflictos /zona-cero /mundo /mercado /radio) → 200×6, ningún 503/1102. /nexo/ · /nexo/mando/ · /nexo/datos/paises.json · fuentes.json → 200.
- QA Chromium CONTRA PRODUCCIÓN: home «MAPAS · 250 LUGARES» ✓, ficha DO ✓, mando 89 módulos ✓, Abismo 12 peces ✓, **0 pageerrors** (capturas 57/58-PROD).
- URLs vivas: https://vanguard.vanguard-casa.workers.dev/nexo/ · /nexo/mando/
- Token GitHub usado SOLO para: push rama, PR, merge, lecturas de runs. El Dueño debe REVOCARLO (ghp_… aparece en texto plano en el chat).
