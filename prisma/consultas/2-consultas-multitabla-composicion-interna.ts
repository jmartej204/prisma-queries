import { PrismaClient, type Cliente, type Comercial, type Pedido } from "@prisma/client";

const prisma = new PrismaClient();

try {
  console.log("2. Consultas multitabla (Composición interna)");

  // Ejercicio 1 (SQL1): Clientes con pedidos, sin duplicados
  // Ejercicio 1 (SQL2): Clientes con pedidos, sin duplicados
  console.log("\nEjercicio 1");
  const clientesConPedidos: Pick<Cliente, "id" | "nombre" | "apellido1" | "apellido2">[] = await prisma.cliente.findMany({
    where: { pedidos: { some: {} } },
    select: { id: true, nombre: true, apellido1: true, apellido2: true },
    orderBy: [{ apellido1: "asc" }, { apellido2: "asc" }, { nombre: "asc" }, { id: "asc" }],
  });
  console.table(clientesConPedidos);

  // Ejercicio 2 (SQL1): Datos de cada pedido y su cliente
  // Ejercicio 2 (SQL2): Datos de cada pedido y su cliente
  console.log("\nEjercicio 2");
  const clientes: (Cliente & { pedidos: Pedido[] })[] = await prisma.cliente.findMany({
    where: { pedidos: { some: {} } },
    include: { pedidos: { orderBy: { id: "asc" } } },
    orderBy: [{ apellido1: "asc" }, { apellido2: "asc" }, { nombre: "asc" }, { id: "asc" }],
  });
  console.table(clientes.flatMap(({ id, pedidos, ...cliente }) =>
    pedidos.map(pedido => ({ ...pedido, cliente_id: id, ...cliente }))));

  // Ejercicio 3 (SQL1): Datos de cada pedido y su comercial
  // Ejercicio 3 (SQL2): Datos de cada pedido y su comercial
  console.log("\nEjercicio 3");
  const comerciales: (Comercial & { pedidos: Pedido[] })[] = await prisma.comercial.findMany({
    where: { pedidos: { some: {} } },
    include: { pedidos: { orderBy: { id: "asc" } } },
    orderBy: [{ apellido1: "asc" }, { apellido2: "asc" }, { nombre: "asc" }, { id: "asc" }],
  });
  console.table(comerciales.flatMap(({ id, pedidos, ...comercial }) =>
    pedidos.map(pedido => ({ ...pedido, comercial_id: id, ...comercial }))));

  // Ejercicio 4 (SQL1): Clientes con sus pedidos y el comercial asociado
  // Ejercicio 4 (SQL2): Clientes con sus pedidos y el comercial asociado
  console.log("\nEjercicio 4");
  type ClienteConComercial = Cliente & { pedidos: (Pedido & { comercial: Comercial })[] };
  const clientesConComercial: ClienteConComercial[] = await prisma.cliente.findMany({
    where: { pedidos: { some: {} } },
    include: {
      pedidos: {
        orderBy: { id: "asc" },
        include: { comercial: true },
      },
    },
    orderBy: [{ apellido1: "asc" }, { apellido2: "asc" }, { nombre: "asc" }, { id: "asc" }],
  });
  console.table(clientesConComercial.flatMap(({ pedidos, ...cliente }) =>
    pedidos.map(({ comercial, ...pedido }) => ({
      ...pedido,
      cliente_id: cliente.id,
      cliente_nombre: cliente.nombre,
      cliente_apellido1: cliente.apellido1,
      cliente_apellido2: cliente.apellido2,
      ciudad: cliente.ciudad,
      categoria: cliente.categoria,
      comercial_id: comercial.id,
      comercial_nombre: comercial.nombre,
      comercial_apellido1: comercial.apellido1,
      comercial_apellido2: comercial.apellido2,
      comision: comercial.comision,
    }))));

  // Ejercicio 5 (SQL1): Clientes con algún pedido de 2017 entre 300 y 1000 €
  // Ejercicio 5 (SQL2): Clientes con algún pedido de 2017 entre 300 y 1000 €
  console.log("\nEjercicio 5");
  const clientes2017: Cliente[] = await prisma.cliente.findMany({
    where: {
      pedidos: {
        some: {
          fecha: { gte: new Date("2017-01-01"), lt: new Date("2018-01-01") },
          total: { gte: 300, lte: 1000 },
        },
      },
    },
    orderBy: [{ apellido1: "asc" }, { apellido2: "asc" }, { nombre: "asc" }, { id: "asc" }],
  });
  console.table(clientes2017);

  // Ejercicio 6 (SQL1): Comerciales de los pedidos de María Santana Moreno
  // Ejercicio 6 (SQL2): Comerciales de los pedidos de María Santana Moreno
  console.log("\nEjercicio 6");
  const comercialesDeMaria: Pick<Comercial, "nombre" | "apellido1" | "apellido2">[] = await prisma.comercial.findMany({
    where: {
      pedidos: { some: { cliente: { nombre: "María", apellido1: "Santana", apellido2: "Moreno" } } },
    },
    select: { nombre: true, apellido1: true, apellido2: true },
    orderBy: [{ apellido1: "asc" }, { apellido2: "asc" }, { nombre: "asc" }, { id: "asc" }],
  });
  console.table(comercialesDeMaria);

  // Ejercicio 7 (SQL1): Nombres de los clientes del comercial Daniel Sáez Vega
  // Ejercicio 7 (SQL2): Nombres de los clientes del comercial Daniel Sáez Vega
  console.log("\nEjercicio 7");
  const clientesDeDaniel: Pick<Cliente, "nombre">[] = await prisma.cliente.findMany({
    where: {
      pedidos: { some: { comercial: { nombre: "Daniel", apellido1: "Sáez", apellido2: "Vega" } } },
    },
    select: { nombre: true },
    orderBy: [{ nombre: "asc" }, { id: "asc" }],
  });
  console.table(clientesDeDaniel);
} finally {
  await prisma.$disconnect();
}
