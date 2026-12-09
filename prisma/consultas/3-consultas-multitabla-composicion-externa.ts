import { PrismaClient, type Cliente, type Comercial, type Pedido } from "@prisma/client";

const prisma = new PrismaClient();

try {
  console.log("3. Consultas multitabla (Composición externa)");

  // Ejercicio 1 (LEFT JOIN): Todos los clientes y sus pedidos
  // Ejercicio 1 (RIGHT JOIN): Todos los clientes y sus pedidos
  console.log("\nEjercicio 1");
  const clientes: (Cliente & { pedidos: Pedido[] })[] = await prisma.cliente.findMany({
    include: { pedidos: { orderBy: { id: "asc" } } },
    orderBy: [{ apellido1: "asc" }, { apellido2: "asc" }, { nombre: "asc" }, { id: "asc" }],
  });
  console.table(clientes.flatMap(({ pedidos, ...cliente }) =>
    (pedidos.length ? pedidos : [null]).map(pedido => ({
      ...cliente,
      pedido_id: pedido?.id ?? null,
      total: pedido?.total ?? null,
      fecha: pedido?.fecha ?? null,
      idCliente: pedido?.idCliente ?? null,
      idComercial: pedido?.idComercial ?? null,
    }))));

  // Ejercicio 2 (LEFT JOIN): Todos los comerciales y sus pedidos
  // Ejercicio 2 (RIGHT JOIN): Todos los comerciales y sus pedidos
  console.log("\nEjercicio 2");
  const comerciales: (Comercial & { pedidos: Pedido[] })[] = await prisma.comercial.findMany({
    include: { pedidos: { orderBy: { id: "asc" } } },
    orderBy: [{ apellido1: "asc" }, { apellido2: "asc" }, { nombre: "asc" }, { id: "asc" }],
  });
  console.table(comerciales.flatMap(({ pedidos, ...comercial }) =>
    (pedidos.length ? pedidos : [null]).map(pedido => ({
      ...comercial,
      pedido_id: pedido?.id ?? null,
      total: pedido?.total ?? null,
      fecha: pedido?.fecha ?? null,
      idCliente: pedido?.idCliente ?? null,
      idComercial: pedido?.idComercial ?? null,
    }))));

  // Ejercicio 3 (LEFT JOIN): Clientes sin pedidos
  // Ejercicio 3 (RIGHT JOIN): Clientes sin pedidos
  console.log("\nEjercicio 3");
  const clientesSinPedidos: Cliente[] = await prisma.cliente.findMany({
    where: { pedidos: { none: {} } },
    orderBy: [{ apellido1: "asc" }, { apellido2: "asc" }, { nombre: "asc" }, { id: "asc" }],
  });
  console.table(clientesSinPedidos);

  // Ejercicio 4 (LEFT JOIN): Comerciales sin pedidos
  // Ejercicio 4 (RIGHT JOIN): Comerciales sin pedidos
  console.log("\nEjercicio 4");
  const comercialesSinPedidos: Comercial[] = await prisma.comercial.findMany({
    where: { pedidos: { none: {} } },
    orderBy: [{ apellido1: "asc" }, { apellido2: "asc" }, { nombre: "asc" }, { id: "asc" }],
  });
  console.table(comercialesSinPedidos);

  // Ejercicio 5 (LEFT JOIN): Clientes y comerciales sin pedidos, distinguidos por tipo
  // Ejercicio 5 (RIGHT JOIN): Clientes y comerciales sin pedidos, distinguidos por tipo
  console.log("\nEjercicio 5");
  const personasSinPedidos = [
    ...clientesSinPedidos.map(({ id, nombre, apellido1, apellido2 }) =>
      ({ tipo: "cliente", id, nombre, apellido1, apellido2 })),
    ...comercialesSinPedidos.map(({ id, nombre, apellido1, apellido2 }) =>
      ({ tipo: "comercial", id, nombre, apellido1, apellido2 })),
  ];
  const alfabeto = new Intl.Collator("es");
  personasSinPedidos.sort((a, b) =>
    alfabeto.compare(a.apellido1, b.apellido1)
    || Number(a.apellido2 === null) - Number(b.apellido2 === null)
    || alfabeto.compare(a.apellido2 ?? "", b.apellido2 ?? "")
    || alfabeto.compare(a.nombre, b.nombre)
    || alfabeto.compare(a.tipo, b.tipo)
    || a.id - b.id);
  console.table(personasSinPedidos);

  // Ejercicio 6: ¿Se puede usar NATURAL LEFT JOIN o NATURAL RIGHT JOIN?
  console.log("\nEjercicio 6");
  console.log("No directamente. NATURAL JOIN compararía pedido.id con cliente.id o comercial.id, " +
    "pero pedido.id identifica al propio pedido. Prisma usa las relaciones declaradas " +
    "en el esquema, que enlazan pedido.id_cliente y pedido.id_comercial con sus claves respectivas.");
} finally {
  await prisma.$disconnect();
}
