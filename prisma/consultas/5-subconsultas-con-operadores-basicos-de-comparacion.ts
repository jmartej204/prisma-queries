import { PrismaClient, type Cliente, type Pedido } from "@prisma/client";

type TotalAgregado = { total: number | null };

const prisma = new PrismaClient();

try {
  console.log("5. Subconsultas con operadores básicos de comparación");

  // Ejercicio 1: Pedidos de Adela Salas Díaz
  console.log("\nEjercicio 1");
  const pedidosDeAdela: Pedido[] = await prisma.pedido.findMany({
    where: { cliente: { nombre: "Adela", apellido1: "Salas", apellido2: "Díaz" } },
    orderBy: { id: "asc" },
  });
  console.table(pedidosDeAdela);

  // Ejercicio 2: Número de pedidos de Daniel Sáez Vega
  console.log("\nEjercicio 2");
  const numeroPedidos: number = await prisma.pedido.count({
    where: { comercial: { nombre: "Daniel", apellido1: "Sáez", apellido2: "Vega" } },
  });
  console.table([{ numero_pedidos: numeroPedidos }]);

  // Ejercicio 3: Clientes que hicieron el pedido más caro de 2019
  console.log("\nEjercicio 3");
  const maximo: { _max: TotalAgregado } = await prisma.pedido.aggregate({
    where: { fecha: { gte: new Date("2019-01-01"), lt: new Date("2020-01-01") } },
    _max: { total: true },
  });
  const clientesConPedidoMaximo: Cliente[] = maximo._max.total === null
    ? []
    : await prisma.cliente.findMany({
        where: {
          pedidos: {
            some: {
              fecha: { gte: new Date("2019-01-01"), lt: new Date("2020-01-01") },
              total: maximo._max.total,
            },
          },
        },
        orderBy: { id: "asc" },
      });
  console.table(clientesConPedidoMaximo);

  // Ejercicio 4: Fecha e importe del pedido más barato de Pepe Ruiz Santana
  console.log("\nEjercicio 4");
  const minimo: { _min: TotalAgregado } = await prisma.pedido.aggregate({
    where: { cliente: { nombre: "Pepe", apellido1: "Ruiz", apellido2: "Santana" } },
    _min: { total: true },
  });
  const pedidosMinimosDePepe: Pick<Pedido, "fecha" | "total">[] = minimo._min.total === null
    ? []
    : await prisma.pedido.findMany({
        where: {
          cliente: { nombre: "Pepe", apellido1: "Ruiz", apellido2: "Santana" },
          total: minimo._min.total,
        },
        select: { fecha: true, total: true },
        orderBy: { fecha: "asc" },
      });
  console.table(pedidosMinimosDePepe);

  // Ejercicio 5: Clientes y pedidos de 2017 con importe igual o superior a la media de 2017
  console.log("\nEjercicio 5");
  const promedio: { _avg: TotalAgregado } = await prisma.pedido.aggregate({
    where: { fecha: { gte: new Date("2017-01-01"), lt: new Date("2018-01-01") } },
    _avg: { total: true },
  });
  const pedidosDesdeLaMedia: (Pedido & { cliente: Cliente })[] = promedio._avg.total === null
    ? []
    : await prisma.pedido.findMany({
        where: {
          fecha: { gte: new Date("2017-01-01"), lt: new Date("2018-01-01") },
          total: { gte: promedio._avg.total },
        },
        include: { cliente: true },
        orderBy: [{ idCliente: "asc" }, { id: "asc" }],
      });
  console.table(pedidosDesdeLaMedia.map(({ cliente, id, ...pedido }) =>
    ({ ...cliente, pedido_id: id, ...pedido })));
} finally {
  await prisma.$disconnect();
}
