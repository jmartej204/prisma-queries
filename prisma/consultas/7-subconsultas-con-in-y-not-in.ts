import { PrismaClient, type Cliente, type Comercial, type Pedido } from "@prisma/client";

const prisma = new PrismaClient();

try {
  console.log("7. Subconsultas con IN y NOT IN");

  // Ejercicio 1: Clientes sin pedidos con NOT IN
  console.log("\nEjercicio 1");
  const agruparClientes = prisma.pedido.groupBy({ by: ["idCliente"] });
  const clientesConPedidos: Pick<Pedido, "idCliente">[] = await agruparClientes;
  const clientesSinPedidos: Cliente[] = await prisma.cliente.findMany({
    where: { id: { notIn: clientesConPedidos.map(({ idCliente }) => idCliente) } },
    orderBy: [{ apellido1: "asc" }, { apellido2: "asc" }, { nombre: "asc" }, { id: "asc" }],
  });
  console.table(clientesSinPedidos);

  // Ejercicio 2: Comerciales sin pedidos con NOT IN
  console.log("\nEjercicio 2");
  const agruparComerciales = prisma.pedido.groupBy({ by: ["idComercial"] });
  const comercialesConPedidos: Pick<Pedido, "idComercial">[] = await agruparComerciales;
  const comercialesSinPedidos: Comercial[] = await prisma.comercial.findMany({
    where: { id: { notIn: comercialesConPedidos.map(({ idComercial }) => idComercial) } },
    orderBy: [{ apellido1: "asc" }, { apellido2: "asc" }, { nombre: "asc" }, { id: "asc" }],
  });
  console.table(comercialesSinPedidos);
} finally {
  await prisma.$disconnect();
}
