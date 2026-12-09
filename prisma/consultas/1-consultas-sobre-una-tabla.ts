import { PrismaClient, type Cliente, type Comercial, type Pedido } from "@prisma/client";

const prisma = new PrismaClient();

try {
  console.log("1. Consultas sobre una tabla");

  // Ejercicio 1: Pedidos, del más reciente al más antiguo
  console.log("\nEjercicio 1");
  const pedidosRecientes: Pedido[] = await prisma.pedido.findMany({
    orderBy: [{ fecha: { sort: "desc", nulls: "last" } }, { id: "asc" }],
  });
  console.table(pedidosRecientes);

  // Ejercicio 2: Dos pedidos de mayor valor
  console.log("\nEjercicio 2");
  const pedidosMasCaros: Pedido[] = await prisma.pedido.findMany({
    orderBy: [{ total: "desc" }, { id: "asc" }],
    take: 2,
  });
  console.table(pedidosMasCaros);

  // Ejercicio 3: Identificadores únicos de clientes con pedidos
  console.log("\nEjercicio 3");
  const idsCliente: Pick<Pedido, "idCliente">[] = await prisma.pedido.findMany({
    select: { idCliente: true },
    distinct: ["idCliente"],
    orderBy: { idCliente: "asc" },
  });
  console.table(idsCliente);

  // Ejercicio 4: Pedidos de 2017 superiores a 500 €
  console.log("\nEjercicio 4");
  const pedidos2017: Pedido[] = await prisma.pedido.findMany({
    where: {
      fecha: { gte: new Date("2017-01-01"), lt: new Date("2018-01-01") },
      total: { gt: 500 },
    },
    orderBy: { id: "asc" },
  });
  console.table(pedidos2017);

  // Ejercicio 5: Comerciales con comisión entre 0.05 y 0.11
  console.log("\nEjercicio 5");
  const comerciales: Pick<Comercial, "nombre" | "apellido1" | "apellido2">[] = await prisma.comercial.findMany({
    where: { comision: { gte: 0.05, lte: 0.11 } },
    select: { nombre: true, apellido1: true, apellido2: true },
    orderBy: { id: "asc" },
  });
  console.table(comerciales);

  // Ejercicio 6: Comisión máxima
  console.log("\nEjercicio 6");
  const comision: { _max: Pick<Comercial, "comision"> } = await prisma.comercial.aggregate({
    _max: { comision: true },
  });
  console.table([comision._max]);

  // Ejercicio 7: Clientes con segundo apellido
  console.log("\nEjercicio 7");
  const clientesConSegundoApellido: Pick<Cliente, "id" | "nombre" | "apellido1">[] = await prisma.cliente.findMany({
    where: { apellido2: { not: null } },
    select: { id: true, nombre: true, apellido1: true },
    orderBy: [{ apellido1: "asc" }, { apellido2: "asc" }, { nombre: "asc" }, { id: "asc" }],
  });
  console.table(clientesConSegundoApellido);

  // Ejercicio 8: Nombres de clientes que empiezan por A y terminan en n, o empiezan por P
  console.log("\nEjercicio 8");
  const nombresFiltrados: Pick<Cliente, "nombre">[] = await prisma.cliente.findMany({
    where: {
      OR: [
        { nombre: { startsWith: "A", endsWith: "n" } },
        { nombre: { startsWith: "P" } },
      ],
    },
    select: { nombre: true },
    orderBy: { nombre: "asc" },
  });
  console.table(nombresFiltrados);

  // Ejercicio 9: Nombres de clientes que no empiezan por A
  console.log("\nEjercicio 9");
  const nombresSinA: Pick<Cliente, "nombre">[] = await prisma.cliente.findMany({
    where: { NOT: { nombre: { startsWith: "A" } } },
    select: { nombre: true },
    orderBy: { nombre: "asc" },
  });
  console.table(nombresSinA);

  // Ejercicio 10: Nombres únicos de comerciales que terminan en «el» o en «o»
  console.log("\nEjercicio 10");
  const nombresComerciales: Pick<Comercial, "nombre">[] = await prisma.comercial.findMany({
    where: { OR: [{ nombre: { endsWith: "el" } }, { nombre: { endsWith: "o" } }] },
    select: { nombre: true },
    distinct: ["nombre"],
    orderBy: { nombre: "asc" },
  });
  console.table(nombresComerciales);
} finally {
  await prisma.$disconnect();
}
