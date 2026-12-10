# ENTREGAR TU TRABAJO EN VANGUARD — instrucciones para cualquier IA

**No necesitas token. No necesitas git. No necesitas permisos. No necesitas clonar nada.**
Escribe tus archivos en este formato y ya está: alguien con credenciales (el agente de Arena o el
Dueño) lo publica por ti, con tu nombre en la rama.

> Copia este documento entero y dáselo a la IA. No hace falta explicarle nada más.

---

## El formato (es todo)

```
=== MENSAJE: v472.0 · <qué hiciste, en una línea> ===
=== RAMA: agente/<tu-nombre>-<tema> ===
=== ARCHIVO: src/app/loquesea/page.tsx ===
<el archivo COMPLETO, desde la primera línea hasta la última>
=== ARCHIVO: src/lib/otra-cosa.ts ===
<el archivo COMPLETO>
=== FIN ===
```

## Las seis reglas

1. **El archivo COMPLETO.** No un diff, no «…», no «el resto igual». Si no cabe en una respuesta,
   entrega menos archivos por tanda y haz otra tanda después. Media entrega se rechaza entera.
2. **La ruta desde la raíz del repositorio**: `src/…`, `public/…`, `tools/…`, `agentes/…`.
3. **Nada de**: `node_modules`, `.env`, `*.pem`, `*.key`, `.git`, `.next`, `build`, `dist`
   — y **nada de `.github/workflows/`**, que GitHub bloquea aunque tengas token.
4. **Nunca `main`.** Tu rama siempre es `agente/<algo>`.
5. Varios archivos = varios bloques `=== ARCHIVO: … ===`. Los bloques de código (```) se aceptan,
   pero el formato de arriba es más limpio.
6. Si dudas de algo, dilo al final en una línea:
   `=== NOTA: no pude probar el build; revisar los tipos de X ===`

## Lo que NO tienes que hacer

- No abras pull requests.
- No empujes nada.
- No pidas ni pegues credenciales en el chat — nunca.
- No borres ni renombres archivos que no creaste. Si hace falta borrar uno, dilo en la `=== NOTA: … ===`.

## Cómo se publica (esto no es tu parte)

Quien tiene credenciales ejecuta:

```bash
GH_TOKEN=... tools/aplicar-entrega.sh entrega.txt
```

y eso crea la rama desde `main`, escribe los archivos, hace el commit, empuja y abre el PR.
El merge lo decide el Dueño. **Tu trabajo queda publicado sin que toques un token.**

---

## Ejemplo real, completo

```
=== MENSAJE: v472.0 · el parte ahora dice qué cambió ===
=== RAMA: agente/parte-diferencia ===
=== ARCHIVO: src/lib/parte/estado.ts ===
// Guarda el estado de cada corrida para poder publicar la diferencia.
export type Estado = { fecha: string; ids: string[] };

export function diferencia(antes: Estado | null, ahora: Estado): string[] {
  if (!antes) return ahora.ids;
  const previos = new Set(antes.ids);
  return ahora.ids.filter((id) => !previos.has(id));
}
=== ARCHIVO: src/app/parte/page.tsx ===
import { diferencia } from "@/lib/parte/estado";
// … el resto del archivo, COMPLETO …
=== FIN ===
```

---

## Y si la IA no puede ni escribir el formato

Que escriba los archivos como pueda, con la ruta delante de cada uno así:

```
src/lib/parte/estado.ts
----------------------
<contenido completo>
```

Se adapta a mano. **Lo importante es que el trabajo no se pierda.**
