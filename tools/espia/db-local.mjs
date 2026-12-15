// v476.15 · El horno de espía corre en Node (CI), no en el Worker: aquí la BD
// es el `db/custom.db` que viaja con el repo, abierto con Prisma por ruta
// absoluta (la relativa se resuelve contra prisma/ y no la encuentra).
import path from "node:path";
import { PrismaClient } from "@prisma/client";

const url = "file:" + path.resolve(process.cwd(), "db/custom.db");
export const db = new PrismaClient({ datasources: { db: { url } } });
