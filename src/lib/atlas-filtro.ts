/** Filtro local: compara el nombre y capital originales; no traduce ni añade países. */
export function textoAtlas(texto: string): string {
  return texto.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().trim();
}

export type ClaveAtlas = { texto: string; siglas: string[] };

export function filtrarAtlas<T extends ClaveAtlas>(fichas: readonly T[], entrada: string): readonly T[] {
  const q = textoAtlas(entrada);
  if (!q) return fichas;
  const exactas = fichas.filter((ficha) => ficha.siglas.includes(q));
  if (exactas.length) return exactas;
  const palabras = q.split(/\s+/);
  return fichas.filter((ficha) => palabras.every((p) => ficha.texto.includes(p)));
}
