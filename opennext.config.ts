// ═══════════════════════════════════════════════════════════════════
// v457.3 LA CACHÉ DE VERDAD — el 1102 era la caché falsa de OpenNext.
//
// DIAGNÓSTICO (medido en producción, 22-23 nov 2026 sobre
// vanguard.vanguard-casa.workers.dev):
//   /            10 fallos de 20   (50 %)
//   /mundo        7 fallos de 15   (47 %)
//   /zona-cero    2 fallos de 6
//   /radio        1 de 6
//   Todos 503 con cuerpo «error code: 1102».
//
// No era force-dynamic: estas rutas YA tienen revalidate = false. El
// problema es que SIN opennext.config.ts OpenNext usa su caché de
// mentira (dummy incremental cache): las páginas prerenderizadas en el
// build NUNCA se copian a los assets del Worker ni se leen. Así que
// cada visita vuelve a renderizar la página entera con React dentro
// del isolate — 17-27 ms de CPU para algo que debería ser 3 ms.
// El plan gratis da 10 ms. Por eso falla al azar: según lo caliente
// que esté el isolate.
//
// LA CURA: staticAssetsIncrementalCache + enableCacheInterception.
// Las páginas prerenderizadas se sirven como archivos, sin arrancar
// el bundle de Next. Es la recomendación oficial de OpenNext para
// aplicaciones que solo sirven datos prerenderizados. La frescura la
// sigue dando GitHub Actions, que reconstruye cada 2 horas.
// ═══════════════════════════════════════════════════════════════════
import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/dist/api/overrides/incremental-cache/static-assets-incremental-cache.js";

export default defineCloudflareConfig({
  incrementalCache: staticAssetsIncrementalCache,
  enableCacheInterception: true,
});
