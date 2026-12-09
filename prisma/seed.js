// Seed: carga los mismos datos del script MySQL original.
// Uso: npm run seed  (o npx prisma db seed)
const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

async function main() {
  // Limpieza (orden inverso por las FK)
  await prisma.pedido.deleteMany();
  await prisma.cliente.deleteMany();
  await prisma.comercial.deleteMany();

  // ---- cliente ----
  const clientes = [
    { id: 1, nombre: "Aarón", apellido1: "Rivero", apellido2: "Gómez", ciudad: "Almería", categoria: 100 },
    { id: 2, nombre: "Adela", apellido1: "Salas", apellido2: "Díaz", ciudad: "Granada", categoria: 200 },
    { id: 3, nombre: "Adolfo", apellido1: "Rubio", apellido2: "Flores", ciudad: "Sevilla", categoria: null },
    { id: 4, nombre: "Adrián", apellido1: "Suárez", apellido2: null, ciudad: "Jaén", categoria: 300 },
    { id: 5, nombre: "Marcos", apellido1: "Loyola", apellido2: "Méndez", ciudad: "Almería", categoria: 200 },
    { id: 6, nombre: "María", apellido1: "Santana", apellido2: "Moreno", ciudad: "Cádiz", categoria: 100 },
    { id: 7, nombre: "Pilar", apellido1: "Ruiz", apellido2: null, ciudad: "Sevilla", categoria: 300 },
    { id: 8, nombre: "Pepe", apellido1: "Ruiz", apellido2: "Santana", ciudad: "Huelva", categoria: 200 },
    { id: 9, nombre: "Guillermo", apellido1: "López", apellido2: "Gómez", ciudad: "Granada", categoria: 225 },
    { id: 10, nombre: "Daniel", apellido1: "Santana", apellido2: "Loyola", ciudad: "Sevilla", categoria: 125 },
  ];
  await prisma.cliente.createMany({ data: clientes });

  // ---- comercial ----
  const comerciales = [
    { id: 1, nombre: "Daniel", apellido1: "Sáez", apellido2: "Vega", comision: 0.15 },
    { id: 2, nombre: "Juan", apellido1: "Gómez", apellido2: "López", comision: 0.13 },
    { id: 3, nombre: "Diego", apellido1: "Flores", apellido2: "Salas", comision: 0.11 },
    { id: 4, nombre: "Marta", apellido1: "Herrera", apellido2: "Gil", comision: 0.14 },
    { id: 5, nombre: "Antonio", apellido1: "Carretero", apellido2: "Ortega", comision: 0.12 },
    { id: 6, nombre: "Manuel", apellido1: "Domínguez", apellido2: "Hernández", comision: 0.13 },
    { id: 7, nombre: "Antonio", apellido1: "Vega", apellido2: "Hernández", comision: 0.11 },
    { id: 8, nombre: "Alfredo", apellido1: "Ruiz", apellido2: "Flores", comision: 0.05 },
  ];
  await prisma.comercial.createMany({ data: comerciales });

  // ---- pedido ----
  const pedidos = [
    { id: 1, total: 150.5, fecha: new Date("2017-10-05"), idCliente: 5, idComercial: 2 },
    { id: 2, total: 270.65, fecha: new Date("2016-09-10"), idCliente: 1, idComercial: 5 },
    { id: 3, total: 65.26, fecha: new Date("2017-10-05"), idCliente: 2, idComercial: 1 },
    { id: 4, total: 110.5, fecha: new Date("2016-08-17"), idCliente: 8, idComercial: 3 },
    { id: 5, total: 948.5, fecha: new Date("2017-09-10"), idCliente: 5, idComercial: 2 },
    { id: 6, total: 2400.6, fecha: new Date("2016-07-27"), idCliente: 7, idComercial: 1 },
    { id: 7, total: 5760, fecha: new Date("2015-09-10"), idCliente: 2, idComercial: 1 },
    { id: 8, total: 1983.43, fecha: new Date("2017-10-10"), idCliente: 4, idComercial: 6 },
    { id: 9, total: 2480.4, fecha: new Date("2016-10-10"), idCliente: 8, idComercial: 3 },
    { id: 10, total: 250.45, fecha: new Date("2015-06-27"), idCliente: 8, idComercial: 2 },
    { id: 11, total: 75.29, fecha: new Date("2016-08-17"), idCliente: 3, idComercial: 7 },
    { id: 12, total: 3045.6, fecha: new Date("2017-04-25"), idCliente: 2, idComercial: 1 },
    { id: 13, total: 545.75, fecha: new Date("2019-01-25"), idCliente: 6, idComercial: 1 },
    { id: 14, total: 145.82, fecha: new Date("2017-02-02"), idCliente: 6, idComercial: 1 },
    { id: 15, total: 370.85, fecha: new Date("2019-03-11"), idCliente: 1, idComercial: 5 },
    { id: 16, total: 2389.23, fecha: new Date("2019-03-11"), idCliente: 1, idComercial: 5 },
  ];
  await prisma.pedido.createMany({ data: pedidos });

  console.log("Seed completado: 10 clientes, 8 comerciales, 16 pedidos.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());