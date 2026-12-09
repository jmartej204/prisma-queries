import { PrismaClient, type Cliente, type Comercial } from "@prisma/client";

const prisma = new PrismaClient();

try {
  console.log("8. Subconsultas con EXISTS y NOT EXISTS");

  // Ejercicio 1: Clientes sin pedidos con NOT EXISTS
  console.log("\nEjercicio 1");
  const clientesSinPedidos: Cliente[] = await prisma.cliente.findMany({
    where: { pedidos: { none: {} } },
    orderBy: [{ apellido1: "asc" }, { apellido2: "asc" }, { nombre: "asc" }, { id: "asc" }],
  });
  console.table(clientesSinPedidos);

  // Ejercicio 2: Comerciales sin pedidos con NOT EXISTS
  console.log("\nEjercicio 2");
  const comercialesSinPedidos: Comercial[] = await prisma.comercial.findMany({
    where: { pedidos: { none: {} } },
    orderBy: [{ apellido1: "asc" }, { apellido2: "asc" }, { nombre: "asc" }, { id: "asc" }],
  });
  console.table(comercialesSinPedidos);
} finally {
  await prisma.$disconnect();
}
