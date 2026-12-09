export function esVersion(v: unknown): v is string {
  return typeof v === "string" && /^v?\d+(?:\.\d+){1,3}$/.test(v);
}
export function compararVersiones(a: string, b: string): number {
  const na = (a.match(/\d+/g) ?? []).map(Number);
  const nb = (b.match(/\d+/g) ?? []).map(Number);
  for (let i = 0; i < Math.max(na.length, nb.length); i++) {
    if ((na[i] ?? 0) !== (nb[i] ?? 0)) return (na[i] ?? 0) - (nb[i] ?? 0);
  }
  return 0;
}
