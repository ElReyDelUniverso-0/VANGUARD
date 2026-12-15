// v476.25 · Envoltorio del horno de la bitácora: compila tools/bitacora/hornear.ts con esbuild (alias de
// @/lib/db → Prisma sobre db/custom.db) y lo ejecuta en Node.
import { build } from "esbuild";
import { mkdirSync, rmSync } from "node:fs";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const raiz = process.cwd();
// El paquete se compila DENTRO del repo: `@prisma/client` es external y desde
// /tmp Node no lo encontraría (no hay node_modules allí).
const dir = join(raiz, ".horno-bitacora");
mkdirSync(dir, { recursive: true });
const salida = join(dir, "hornear.mjs");

await build({
  entryPoints: [resolve(raiz, "tools/bitacora/hornear.ts")],
  outfile: salida,
  bundle: true,
  platform: "node",
  format: "esm",
  target: "node20",
  logLevel: "error",
  alias: { "@/lib/db": resolve(raiz, "tools/espia/db-local.mjs") },
  tsconfig: resolve(raiz, "tsconfig.json"),
  external: ["@prisma/client", ".prisma", "better-sqlite3"],
});

try {
  await import(pathToFileURL(salida).href);
} finally {
  rmSync(dir, { recursive: true, force: true });
}
