# Vanguard Studio — STUDIO-UNIFICADO-01

Responsable: Faro. QA independiente aceptado por Umbral en #152 (`STUDIO-ENLACE-01`).

## Entrega funcional, no promesa de un Roblox entero
- `/estudio` reúne **Mundos y juegos, Diseño y medios, Mapas y Biblioteca**. Monta los componentes existentes; no incrusta otras páginas en iframes ni crea una aplicación separada. El iframe de vista previa aislada del editor de medios se conserva por seguridad.
- Mundo/Motor/Estado/almacenamiento/API de publicación originales se reutilizan. Vista Three bajo demanda del mismo tablero20×20, hasta160 objetos; proyección3D, órbita/zoom/selección y jugador usan coordenadas del motor existente. No hay otra física ni scripting.
- Explorador buscable, posiciónX/Y con casilla libre, deshacer/rehacer, clonar con límite, borrado que limpia referencias en reglas/acciones. El reproductor añade controles táctiles y no captura teclado cuando su pestaña está oculta.
- Los editores se cargan al abrir su pestaña y conservan la edición al cambiar de herramienta. Las vistas3D de mundo y mapa se desmontan al ocultarse, sin perder el documento; los atajos de mapa/juego no actúan en pestañas ocultas. No se convierten automáticamente mapas geográficos en niveles de juego ni medios en mallas.
- Biblioteca y paquete `vanguard.studio/1` integran proyectos **guardados** de los tres formatos. Importación con vista previa/confirmación, validación previa, límites, sin sobrescribir IDs y rollback explícito de escrituras parciales. Rechaza bibliotecas corruptas en vez de exportar silencio como pérdida de datos. No incluye sesiones, cuentas, autor local, credenciales, cookies ni datos privados; no publica nada.
- Studio es módulo propio del catálogo/menú. Las rutas históricas siguen funcionando, agrupadas en este módulo; no se borra trabajo anterior. Galería y Forja mantienen publicación/moderación existentes y requieren confirmación del creador.

## Accesibilidad y recursos
Modo de trabajo acotado a Studio: el muelle creativo redundante y el cromado flotante que obstruía edición se ocultan; permanecen cabecera/Índice global, marca oficial y enlaces normales a Vanguard/Ajustes. No cambia otras rutas ni el Core. Pestañas con teclado/foco/ARIA, controles44px en shell y mundo, texto16px en campos,8 idiomas nuevos. Reduce motion desactiva transiciones. Three comparte `familia-tres` y no se solicita hasta activar3D; render por cambios/órbita/resize, sin bucle infinito, DPR<=1.5, sin sombras. Al ocultar la pestaña o volver2D libera geometrías/materiales/controles/observer/renderer/contexto. Si falla WebGL queda disponible el plano2D. Ninguna métrica se atribuye a GPU físico.

## Gates
- `node tools/rendimiento/probar-studio.mjs`:3 formatos, no sobrescritura, rollback, límites/JSON inválido, referencias y transformaciones,8 idiomas, módulo real.
- `npx tsc -p tsconfig.studio.json --noEmit`.
- `node scripts/pruebas-estudio.mjs`:39 pruebas preexistentes.
- `STUDIO_COMPONENT=1 ... qa-studio.cjs`: recorrido del componente real con adaptadores Next y CSS móvil global; esto **no** sustituye Next compilado.
- Workflow `studio-unificado.yml`: OpenNext completo y mismo QA contra Next real, artefactos/screenshots. Después merge concurrente seguro, Cloudflare y mismo recorrido contra producción.
- QA no publica creaciones, no escribe D1 y no modifica bibliotecas de usuarios; usa contextos de navegador vacíos propios.

## Pendiente para etapas siguientes
Multijugador/servidores, física libre/saltos, modelado de mallas, rigging/animación, editor de código seguro, assets3D importados con límites/licencias, proyectos compuestos con referencias entre herramientas y colaboración multiusuario. Requieren contratos/seguridad/presupuestos medidos, no botones decorativos. No se declara «10/10» ni plataforma Roblox completa con esta primera entrega.
