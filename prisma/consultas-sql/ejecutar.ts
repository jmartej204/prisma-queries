import { readdirSync, readFileSync } from "node:fs";
import { Prisma, PrismaClient } from "@prisma/client";

type FilaSQL = Record<string, string | number | bigint | Date | null>;

const prisma = new PrismaClient();

try {
  const seccion = process.argv[2] ?? "";
  if (!/^[1-8]$/.test(seccion)) throw new Error("Indica una sección del 1 al 8.");

  const carpeta = new URL(".", import.meta.url);
  const archivo = readdirSync(carpeta).find(nombre => nombre.startsWith(`${seccion}-`) && nombre.endsWith(".sql"));
  if (!archivo) throw new Error(`No hay un archivo SQL para la sección ${seccion}.`);

  const contenido = readFileSync(new URL(archivo, carpeta), "utf8");
  // Los comentarios «-- Ejercicio …» separan las sentencias y dan nombre a cada resultado.
  const [cabecera, ...bloques] = contenido.split(/^-- Ejercicio ([^:\r\n]+): (.+)\r?$/m);
  console.log(`${seccion}. ${cabecera.trim().replace(/^-- /, "")}`);

  for (let i = 0; i < bloques.length; i += 3) {
    const [numero, titulo, sentencia] = bloques.slice(i, i + 3);
    console.log(`\nEjercicio ${numero} — ${titulo.trim()}`);
    // Ejecutar una sentencia estática del repositorio, sin interpolar valores.
    const filas = await prisma.$queryRaw<FilaSQL[]>(Prisma.raw(sentencia.trim()));
    console.table(filas);
  }
} finally {
  await prisma.$disconnect();
}
