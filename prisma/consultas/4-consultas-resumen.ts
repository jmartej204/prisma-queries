import { PrismaClient, type Cliente, type Comercial, type Pedido } from "@prisma/client";

type TotalAgregado = { total: number | null };
type IdentidadCliente = Pick<Cliente, "id" | "nombre" | "apellido1" | "apellido2">;
type IdentidadComercial = Pick<Comercial, "id" | "nombre" | "apellido1" | "apellido2">;
type RecuentoCliente = IdentidadCliente & { _count: { pedidos: number } };

const prisma = new PrismaClient();

try {
  console.log("4. Consultas resumen");

  // Ejercicio 1: Importe total de todos los pedidos
  console.log("\nEjercicio 1");
  const suma: { _sum: TotalAgregado } = await prisma.pedido.aggregate({ _sum: { total: true } });
  console.table([{ suma: suma._sum.total }]);

  // Ejercicio 2: Importe medio de los pedidos
  console.log("\nEjercicio 2");
  const media: { _avg: TotalAgregado } = await prisma.pedido.aggregate({ _avg: { total: true } });
  console.table([{ media: media._avg.total }]);

  // Ejercicio 3: Número de comerciales distintos en los pedidos
  console.log("\nEjercicio 3");
  const agruparComerciales = prisma.pedido.groupBy({ by: ["idComercial"] });
  const comerciales: Pick<Pedido, "idComercial">[] = await agruparComerciales;
  console.table([{ total_comerciales: comerciales.length }]);

  // Ejercicio 4: Número total de clientes
  console.log("\nEjercicio 4");
  const totalClientes: number = await prisma.cliente.count();
  console.table([{ total_clientes: totalClientes }]);

  // Ejercicio 5: Mayor importe de un pedido
  console.log("\nEjercicio 5");
  const maximo: { _max: TotalAgregado } = await prisma.pedido.aggregate({ _max: { total: true } });
  console.table([{ maximo: maximo._max.total }]);

  // Ejercicio 6: Menor importe de un pedido
  console.log("\nEjercicio 6");
  const minimo: { _min: TotalAgregado } = await prisma.pedido.aggregate({ _min: { total: true } });
  console.table([{ minimo: minimo._min.total }]);

  // Ejercicio 7: Categoría máxima por ciudad
  console.log("\nEjercicio 7");
  type CategoriaPorCiudad = Pick<Cliente, "ciudad"> & { _max: Pick<Cliente, "categoria"> };
  const agruparCategorias = prisma.cliente.groupBy({
    by: ["ciudad"],
    _max: { categoria: true },
    orderBy: { ciudad: "asc" },
  });
  const categorias: CategoriaPorCiudad[] = await agruparCategorias;
  console.table(categorias.map(({ ciudad, _max }) => ({ ciudad, categoria_maxima: _max.categoria })));

  // Ejercicio 8: Importe máximo por cliente y día
  console.log("\nEjercicio 8");
  type GrupoDiario = Pick<Pedido, "idCliente" | "fecha"> & { _max: TotalAgregado };
  const agruparPedidos = prisma.pedido.groupBy({
    by: ["idCliente", "fecha"],
    where: { fecha: { not: null } },
    _max: { total: true },
    orderBy: [{ idCliente: "asc" }, { fecha: "asc" }],
  });
  const grupos: GrupoDiario[] = await agruparPedidos;
  const clientes: IdentidadCliente[] = await prisma.cliente.findMany({
    where: { id: { in: Array.from(new Set(grupos.map(grupo => grupo.idCliente))) } },
    select: { id: true, nombre: true, apellido1: true, apellido2: true },
  });
  const clientesPorId = new Map(clientes.map(cliente => [cliente.id, cliente]));
  const maximosDiarios = grupos.flatMap(({ idCliente, fecha, _max }) => {
    const cliente = clientesPorId.get(idCliente);
    return cliente ? [{ ...cliente, fecha, maximo: _max.total }] : [];
  });
  console.table(maximosDiarios);

  // Ejercicio 9: Importe máximo por cliente y día, solo si supera 2000 €
  console.log("\nEjercicio 9");
  console.table(maximosDiarios.filter(({ maximo }) => maximo !== null && maximo > 2000));

  // Ejercicio 10: Importe máximo por comercial el 2016-08-17
  console.log("\nEjercicio 10");
  type ComercialConTotales = IdentidadComercial & { pedidos: Pick<Pedido, "total">[] };
  const comercialesEnLaFecha: ComercialConTotales[] = await prisma.comercial.findMany({
    where: { pedidos: { some: { fecha: new Date("2016-08-17") } } },
    select: {
      id: true,
      nombre: true,
      apellido1: true,
      apellido2: true,
      pedidos: {
        where: { fecha: new Date("2016-08-17") },
        orderBy: { total: "desc" },
        take: 1,
        select: { total: true },
      },
    },
    orderBy: { id: "asc" },
  });
  console.table(comercialesEnLaFecha.map(({ pedidos, ...comercial }) =>
    ({ ...comercial, total: pedidos[0].total })));

  // Ejercicio 11: Número de pedidos por cliente, incluidos los que tienen cero
  console.log("\nEjercicio 11");
  const recuentos: RecuentoCliente[] = await prisma.cliente.findMany({
    select: {
      id: true,
      nombre: true,
      apellido1: true,
      apellido2: true,
      _count: { select: { pedidos: true } },
    },
    orderBy: { id: "asc" },
  });
  console.table(recuentos.map(({ _count, ...cliente }) => ({ ...cliente, numero_pedidos: _count.pedidos })));

  // Ejercicio 12: Número de pedidos por cliente en 2017
  console.log("\nEjercicio 12");
  const recuentos2017: RecuentoCliente[] = await prisma.cliente.findMany({
    select: {
      id: true,
      nombre: true,
      apellido1: true,
      apellido2: true,
      _count: {
        select: {
          pedidos: {
            where: { fecha: { gte: new Date("2017-01-01"), lt: new Date("2018-01-01") } },
          },
        },
      },
    },
    orderBy: { id: "asc" },
  });
  console.table(recuentos2017.map(({ _count, ...cliente }) => ({ ...cliente, numero_pedidos: _count.pedidos })));

  // Ejercicio 13: Importe máximo por cliente, o cero si no tiene pedidos
  console.log("\nEjercicio 13");
  type ClienteConTotales = Pick<Cliente, "id" | "nombre" | "apellido1"> & { pedidos: Pick<Pedido, "total">[] };
  const clientesConMaximos: ClienteConTotales[] = await prisma.cliente.findMany({
    select: {
      id: true,
      nombre: true,
      apellido1: true,
      pedidos: { orderBy: { total: "desc" }, take: 1, select: { total: true } },
    },
    orderBy: { id: "asc" },
  });
  console.table(clientesConMaximos.map(({ pedidos, ...cliente }) =>
    ({ ...cliente, maximo: pedidos[0]?.total ?? 0 })));

  // Ejercicio 14: Pedido de mayor valor por año, incluidos los empates
  console.log("\nEjercicio 14");
  const pedidosConFecha: Pedido[] = await prisma.pedido.findMany({
    where: { fecha: { not: null } },
    orderBy: { id: "asc" },
  });
  // Prisma no agrupa por el año de una fecha; se calcula el año en TypeScript.
  const porAnio = new Map<number, { cantidad: number; maximos: Pedido[] }>();
  for (const pedido of pedidosConFecha) {
    if (pedido.fecha === null) continue;
    const anio = pedido.fecha.getUTCFullYear();
    const grupo = porAnio.get(anio);
    if (!grupo) {
      porAnio.set(anio, { cantidad: 1, maximos: [pedido] });
      continue;
    }

    grupo.cantidad++;
    if (pedido.total > grupo.maximos[0].total) grupo.maximos = [pedido];
    else if (pedido.total === grupo.maximos[0].total) grupo.maximos.push(pedido);
  }
  const anios = [...porAnio].sort(([a], [b]) => a - b);
  console.table(anios.flatMap(([anio, { maximos }]) => maximos.map(pedido => ({ anio, ...pedido }))));

  // Ejercicio 15: Número total de pedidos por año
  console.log("\nEjercicio 15");
  console.table(anios.map(([anio, { cantidad }]) => ({ anio, numero_pedidos: cantidad })));
} finally {
  await prisma.$disconnect();
}
