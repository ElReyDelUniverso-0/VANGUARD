// v476.9 · Envoltorio del horno: compila tools/hoy/hornear.ts con esbuild
// (alias de @/lib/db → doble sin BD) y lo ejecuta en Node.
// Uso: node tools/hoy/hornear.mjs
import { build } from "esbuild";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const raiz = process.cwd();
const dir = mkdtempSync(join(tmpdir(), "horno-"));
const salida = join(dir, "hornear.mjs");

await build({
  entryPoints: [resolve(raiz, "tools/hoy/hornear.ts")],
  outfile: salida,
  bundle: true,
  platform: "node",
  format: "esm",
  target: "node20",
  logLevel: "error",
  // La BD no existe fuera de Cloudflare: se sustituye por un doble vacío.
  alias: { "@/lib/db": resolve(raiz, "tools/hoy/db-stub.mjs") },
  tsconfig: resolve(raiz, "tsconfig.json"),
  external: ["better-sqlite3", "@prisma/client", ".prisma"],
});

await import(pathToFileURL(salida).href);
