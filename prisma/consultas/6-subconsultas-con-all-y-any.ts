import { PrismaClient, type Cliente, type Comercial, type Pedido } from "@prisma/client";

const prisma = new PrismaClient();

try {
  console.log("6. Subconsultas con ALL y ANY");

  // Ejercicio 1: Pedido más caro, sin MAX, ORDER BY ni LIMIT
  console.log("\nEjercicio 1");
  const pedidos: Pedido[] = await prisma.pedido.findMany();
  let masCaros: Pedido[] = [];
  for (const pedido of pedidos) {
    if (masCaros.length === 0 || pedido.total > masCaros[0].total) masCaros = [pedido];
    else if (pedido.total === masCaros[0].total) masCaros.push(pedido);
  }
  console.table(masCaros);

  // Ejercicio 2: Clientes sin pedidos con ALL
  console.log("\nEjercicio 2");
  const clientesSinPedidos: Cliente[] = await prisma.cliente.findMany({
    where: { pedidos: { none: {} } },
    orderBy: [{ apellido1: "asc" }, { apellido2: "asc" }, { nombre: "asc" }, { id: "asc" }],
  });
  console.table(clientesSinPedidos);

  // Ejercicio 3: Comerciales sin pedidos con ALL
  console.log("\nEjercicio 3");
  const comercialesSinPedidos: Comercial[] = await prisma.comercial.findMany({
    where: { pedidos: { none: {} } },
    orderBy: [{ apellido1: "asc" }, { apellido2: "asc" }, { nombre: "asc" }, { id: "asc" }],
  });
  console.table(comercialesSinPedidos);
} finally {
  await prisma.$disconnect();
}
