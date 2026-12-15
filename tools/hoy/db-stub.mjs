// v476.9 · El horno corre en Node, no en el Worker: aquí no hay Prisma ni D1.
// `notas.ts` usa la BD solo como respaldo cuando la red cae; este doble
// devuelve vacío para que el horno pueda reutilizar EL MISMO lector de medios
// de la casa (una sola implementación, ni una línea duplicada).
export const db = {
  newsItem: {
    findMany: async () => [],
    findFirst: async () => null,
  },
};
